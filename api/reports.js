const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = process.cwd();
const REPORTS_DIR = path.join(ROOT, "reports");
const WEEKLY_NAME = "Weekly Access Control Checkup";

async function listFiles(dir, pattern) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && pattern.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  } catch (error) {
    if (error && error.code === "ENOENT") return [];
    throw error;
  }
}

async function loadManifest() {
  let raw;
  try {
    raw = await fs.readFile(path.join(REPORTS_DIR, "manifest.json"), "utf8");
  } catch (error) {
    // ENOENT is the documented "manifest intentionally absent" case — degrade
    // silently. Anything else (failed bundling, EACCES) means we are serving
    // un-enriched cards by accident, so surface it in the function logs.
    if (!error || error.code !== "ENOENT") {
      console.warn("manifest.json read failed:", error && (error.code || error.message));
    }
    return { collateral: {}, weekly: {} };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      collateral: parsed.collateral || {},
      weekly: parsed.weekly || {}
    };
  } catch (error) {
    console.warn("manifest.json parse error (enrichment skipped):", error && error.message);
    return { collateral: {}, weekly: {} };
  }
}

function basenameOf(filename) {
  return filename.replace(/\.(html?|md)$/i, "");
}

// Read the first `bytes` of a file as UTF-8 (header-only; reports are large).
async function readHead(filePath, bytes) {
  try {
    const fh = await fs.open(filePath, "r");
    try {
      const buf = Buffer.alloc(bytes);
      const { bytesRead } = await fh.read(buf, 0, bytes, 0);
      return buf.toString("utf8", 0, bytesRead);
    } finally {
      await fh.close();
    }
  } catch (_) {
    return "";
  }
}

// "1 ⚠️" -> { n: 1, warn: true }   |   "0" -> { n: 0, warn: false }
function parseStat(value) {
  const num = (value.match(/-?\d[\d,]*/) || [null])[0];
  return {
    n: num === null ? null : Number(num.replace(/,/g, "")),
    warn: /⚠/.test(value)
  };
}

// Parse the Markdown report header + Surface Summary into card facts.
// Everything here is read straight from the report the analyst published —
// no hand-maintained duplication.
async function parseReportHead(mdPath) {
  const head = await readHead(mdPath, 6144);
  if (!head) return null;

  const meta = {};        // metadata table (key -> value)
  const surface = {};     // surface summary table (key -> value)
  let inSurface = false;
  let title = "";

  for (const raw of head.split(/\r?\n/)) {
    const line = raw.trim();

    if (!title) {
      const t = line.match(/^#\s+(.*\S)/);
      if (t) title = t[1].trim();
    }
    if (/^###\s+Surface Summary/i.test(line)) { inSurface = true; continue; }
    if (inSurface && /^##\s/.test(line)) inSurface = false; // next section ends it

    const row = line.match(/^\|\s*([^|]+?)\s*\|\s*(.*?)\s*\|$/);
    if (row) {
      const key = row[1].trim();
      const val = row[2].trim();
      if (/^-+$/.test(key) || key.toLowerCase() === "field") continue; // header / separator
      if (inSurface) surface[key] = val;
      else if (!(key in meta)) meta[key] = val;
    }
  }

  // token / symbol from the title: "... Access Control Report — <Token> (<SYM>)"
  let token = "", symbol = "";
  const tm = title.match(/Access Control Report\s+[—-]\s+(.*?)\s*\(([^)]+)\)\s*$/);
  if (tm) { token = tm[1].trim(); symbol = tm[2].trim(); }

  // control surface
  const csRaw = meta["Control Surface"] || "";
  let controlSurface = null, controlDetail = "";
  if (/on-chain/i.test(csRaw)) controlSurface = "on-chain";
  else if (/hybrid/i.test(csRaw)) {
    controlSurface = "hybrid";
    const d = csRaw.match(/hybrid\s*[—-]\s*(.*\S)/i);
    if (d) controlDetail = d[1].trim();
  }

  // proxy / upgradability
  const pxRaw = meta["Proxy Status"] || "";
  let proxy = null;
  if (/immutable/i.test(pxRaw)) {
    // "YES ... (immutable: logic address is a bytecode constant)": a proxy whose logic cannot be
    // replaced, so it is not upgradable (Yearn ysyBOLD). fixedLogic lets the page say so.
    const impl = (pxRaw.match(/0x[0-9a-fA-F]{40}/) || [null])[0];
    proxy = { upgradable: false, fixedLogic: /yes/i.test(pxRaw), kind: null, impl: impl || null };
  } else if (/yes/i.test(pxRaw)) {
    let kind = (pxRaw.match(/\b(UUPS|Transparent\w*|Beacon)\b/i) || [null])[0];
    if (kind && /^transparent/i.test(kind)) kind = "Transparent"; // tidy the long form
    const impl = (pxRaw.match(/0x[0-9a-fA-F]{40}/) || [null])[0];
    proxy = { upgradable: true, kind: kind || null, impl: impl || null };
  } else if (pxRaw) {
    proxy = { upgradable: false, kind: null, impl: null };
  }

  const dateRaw = meta["Report Date"] || "";
  const reportDate = (dateRaw.match(/\d{4}-\d{2}-\d{2}/) || [""])[0];
  const address = (meta["Contract"] || "").replace(/[`\s]/g, "") || null;

  const eoa = parseStat(surface["EOA Holders"] || "");
  const crit = parseStat(surface["Critical Roles"] || "");

  return {
    token: token || (meta["Token"] || "").replace(/\s*\([^)]*\)\s*$/, "").trim(),
    symbol,
    name: meta["Name"] || "",
    address,
    chain: meta["Chain"] || "",
    controlSurface,
    controlDetail,
    proxy,
    reportDate,
    surface: {
      contracts: parseStat(surface["Contracts"] || "").n,
      roles: parseStat(surface["Role slots"] || surface["Roles"] || "").n,
      privilegedFns: parseStat(surface["Privileged Fns"] || "").n,
      eoaHolders: eoa.n,
      eoaWarn: eoa.warn,
      criticalRoles: crit.n,
      criticalWarn: crit.warn
    }
  };
}

// The shared name table's protocols ("<protocol> <short>"), with the other spellings a report
// may use. A protocol read from a report is shown in the table's form when it is one of these.
const PROTOCOLS = [
  ["Inverse", ["Inverse Finance"]], ["Monolith", []], ["Curve", ["Curve Finance"]],
  ["Yield Basis", ["YieldBasis"]], ["Resupply", ["Resupply Finance"]], ["re.xyz", ["Re Protocol"]],
  ["Convex", ["Convex Finance"]], ["Yearn", ["Yearn Finance"]], ["Liquity", []], ["Ethena", []],
  ["Pendle", []], ["Frax", ["Frax Finance"]], ["Stake DAO", ["StakeDAO"]], ["f(x) Protocol", []]
];
function tableProtocol(raw) {
  const s = String(raw || "").trim().toLowerCase();
  for (const [name, other] of PROTOCOLS) {
    for (const n of [name, ...other]) {
      const k = n.toLowerCase();
      if (s === k || s.startsWith(k + " ") || s.startsWith(k + "(")) return name;
    }
  }
  return null;
}

// A report with no manifest entry still gets a full card. Trustfall writes the
// profile's protocol and archetype into every report ("From protocol profile:
// <protocol> / <name> (<archetype>)") and marks the Analyst Focus Areas heading
// "Profile reviewed" or "Not yet reviewed"; this reads those back. A manifest
// entry, when there is one, is used exactly as written instead.
async function metaFromReport(mdPath, report) {
  const text = await readHead(mdPath, 131072);
  const meta = { source: "report" };
  const prof = text.match(/^>\s*\*From protocol profile:\s*(.+?)\s\/\s\S+\s\((.*)\)\*\s*$/m);
  if (prof && prof[1] !== "?") meta.protocol = tableProtocol(prof[1]) || prof[1].trim();
  if (prof && prof[2] && prof[2] !== "Unknown") {
    const s = prof[2].trim();
    meta.summary = s.charAt(0).toUpperCase() + s.slice(1) + (/[.!?]$/.test(s) ? "" : ".");
  }
  meta.status = /^##\s+Analyst Focus Areas.*Profile reviewed/m.test(text) ? "reviewed" : "in-review";
  if (report && report.token) meta.subtitle = report.token;
  // Display name in the name table's form, "<protocol> <short>", so a colliding short such as
  // reUSD never shows on its own; a protocol the table does not know is used as the report writes it.
  const proto = prof && prof[1] !== "?" ? (tableProtocol(prof[1]) || prof[1].trim().split(" (")[0]) : null;
  if (proto && report && report.symbol) meta.asset = proto + " " + report.symbol;
  return meta;
}

// Strip the Markdown a weekly checkup uses inline: bold, italics, code and links (the text stays).
function plainText(md) {
  return String(md)
    .replace(/\[([^\]]*)\]\(<[^>]*>\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*|__/g, "")
    .replace(/(^|\s)\*(\S[^*]*\S|\S)\*(?=\s|[.,;:]|$)/g, "$1$2")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// The newest checkup's card is read from the report itself: the "Net:" paragraph (the lead
// near the top) and the Risk Highlights list, one "- **<asset>** (...) **<VERDICT>**" item per
// changed asset. Nothing is hand-written for the page.
async function digestWeekly(filePath) {
  const text = await readHead(filePath, 262144);
  const lines = text.split(/\r?\n/);
  const digest = { net: "", highlights: [] };

  const netAt = lines.findIndex((l) => /^\s*(\*\*)?Net:/.test(l));
  if (netAt >= 0) {
    const para = [];
    for (let i = netAt; i < lines.length && lines[i].trim() !== ""; i++) para.push(lines[i].trim());
    digest.net = plainText(para.join(" ")).replace(/^Net:\s*/, "");
  }

  let start = lines.findIndex((l) => /^##\s+Risk Highlights/i.test(l));
  if (start < 0) start = netAt;
  if (start >= 0) {
    let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l));
    if (end < 0) end = lines.length;
    let item = null;
    const flush = () => {
      if (!item) return;
      const v = item.text.match(/\*\*(WATCH|NOTE|LENDER-NEUTRAL)\*\*/);
      if (v) digest.highlights.push({ asset: item.asset, verdict: v[1] });
      item = null;
    };
    for (let i = start + 1; i < end; i++) {
      const l = lines[i];
      const top = l.match(/^[-*]\s+\*\*([^*]+?)\*\*/);
      if (top) { flush(); item = { asset: top[1].replace(/[:\s]+$/, "").trim(), text: l }; continue; }
      if (item && /^\s+\S/.test(l) && !/^\s+[-*]\s/.test(l)) item.text += " " + l.trim();
      else if (item) flush();
    }
    flush();
  }
  return digest;
}

// Compact summary of a weekly checkup from its header lines.
async function summariseWeekly(filePath) {
  const summary = { title: WEEKLY_NAME, h1: "", date: "", baseline: "", scanner: "", stats: {} };
  const head = await readHead(filePath, 2048);
  if (!head) return summary;

  for (const line of head.split(/\r?\n/)) {
    // The report's own H1 is kept as h1. The page shows one name for every week (older H1s say
    // "Collateral Integrity Checkup"), with the date beside it, never "<name>:" with a dangling colon.
    const titleM = line.match(/^#\s+(.*\S)/);
    if (titleM && !summary.h1) summary.h1 = titleM[1].trim();

    if (/observed\s+\d+\s*\|/i.test(line)) {
      // One "<word> <number>" per "|" segment; "Baseline accepted 2026-12-14" is not a count.
      for (const seg of line.split("|")) {
        const m = seg.trim().match(/^([a-z][a-z-]*)\s+(\d+)$/i);
        if (m) summary.stats[m[1].toLowerCase()] = Number(m[2]);
      }
    }
    const baseM = line.match(/baseline[^|]*?(\d{4}-\d{2}-\d{2})/i);
    if (baseM && !summary.baseline) summary.baseline = baseM[1];
    const scanM = line.match(/scanner\s+([^|@]+@\s*[0-9a-f]+)/i);
    if (scanM && !summary.scanner) summary.scanner = scanM[1].trim();
  }
  return summary;
}

async function exists(filePath) {
  try { return (await fs.stat(filePath)).isFile(); } catch (_) { return false; }
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  try {
    const manifest = await loadManifest();
    const collateralDir = path.join(REPORTS_DIR, "collateral");
    const weeklyDir = path.join(REPORTS_DIR, "weekly");

    // ---- FiRM collateral assessments (HTML primary, MD sibling self-enriches the card) ----
    const collHtml = await listFiles(collateralDir, /\.html?$/i);
    const collMdList = await listFiles(collateralDir, /\.md$/i);
    // Case-insensitive sibling lookup that preserves the real on-disk casing.
    const collMdByLower = new Map(collMdList.map((n) => [n.toLowerCase(), n]));

    // De-duplicate by basename so a stray crvUSD.htm next to crvUSD.html
    // cannot emit two cards for one asset (prefer the .html).
    const byBase = new Map();
    for (const filename of collHtml) {
      const base = basenameOf(filename);
      const existing = byBase.get(base);
      if (existing && /\.html$/i.test(existing) && /\.htm$/i.test(filename)) continue;
      byBase.set(base, filename);
    }

    // reports/collateral/assessed/ keeps the earlier report, unchanged, under the same
    // basename, when a newer weekly scan has replaced it. Those files never become cards (listFiles
    // reads files only, so the subfolder is not listed above); they hang off their asset's card.
    const assessedDir = path.join(collateralDir, "assessed");
    const assessedHtmlByLower = new Map((await listFiles(assessedDir, /\.html?$/i)).map((n) => [n.toLowerCase(), n]));
    const assessedMdByLower = new Map((await listFiles(assessedDir, /\.md$/i)).map((n) => [n.toLowerCase(), n]));

    const collateral = await Promise.all([...byBase.entries()].map(async ([base, filename]) => {
      const realMd = collMdByLower.get(`${base}.md`.toLowerCase());
      const report = realMd ? await parseReportHead(path.join(collateralDir, realMd)) : null;
      const oldMd = assessedMdByLower.get(`${base}.md`.toLowerCase());
      let assessed = null;
      if (oldMd) {
        const oldHtml = assessedHtmlByLower.get(`${base}.html`.toLowerCase()) || assessedHtmlByLower.get(`${base}.htm`.toLowerCase());
        const oldReport = await parseReportHead(path.join(assessedDir, oldMd));
        assessed = {
          href: oldHtml ? `/reports/collateral/assessed/${encodeURIComponent(oldHtml)}` : null,
          md: `/reports/collateral/assessed/${encodeURIComponent(oldMd)}`,
          reportDate: (oldReport && oldReport.reportDate) || ""
        };
      }
      const meta = manifest.collateral[base]
        || (realMd ? await metaFromReport(path.join(collateralDir, realMd), report) : null);
      // The asset's logo, only if reports/logos/<basename>.png exists (same rule as the weekly covers).
      const logoFile = `${base}.png`;
      const logo = (await exists(path.join(REPORTS_DIR, "logos", logoFile))) ? `/reports/logos/${encodeURIComponent(logoFile)}` : null;
      return {
        basename: base,
        filename,
        href: `/reports/collateral/${encodeURIComponent(filename)}`,
        md: realMd ? `/reports/collateral/${encodeURIComponent(realMd)}` : null,
        logo,
        report,
        meta,
        ...(assessed ? { assessed } : {})
      };
    }));

    collateral.sort((a, b) => {
      const oa = (a.meta && Number.isFinite(a.meta.order)) ? a.meta.order : 9999;
      const ob = (b.meta && Number.isFinite(b.meta.order)) ? b.meta.order : 9999;
      if (oa !== ob) return oa - ob;
      return a.basename.localeCompare(b.basename, undefined, { sensitivity: "base" });
    });

    // ---- Weekly access-control reports (dated MD) ----
    // A week's Discord message (<date>.message.md) sits beside its report; it is not a report.
    const weeklyMd = (await listFiles(weeklyDir, /\.md$/i)).filter((n) => !/\.message\.md$/i.test(n));
    const weekly = [];
    for (const filename of weeklyMd) {
      const base = basenameOf(filename);
      const dateM = base.match(/(\d{4}-\d{2}-\d{2})/);
      const summary = await summariseWeekly(path.join(weeklyDir, filename));
      weekly.push({
        basename: base,
        filename,
        date: dateM ? dateM[1] : "",
        href: `/reports/weekly/${encodeURIComponent(filename)}`,
        summary,
        meta: manifest.weekly[base] || null
      });
    }
    weekly.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.basename.localeCompare(b.basename)));

    // The newest week carries its digest (Net paragraph, changed assets and verdicts) and, when
    // reports/weekly/<date>.png exists, its cover.
    if (weekly.length) {
      const w = weekly[0];
      w.digest = await digestWeekly(path.join(weeklyDir, w.filename));
      // The week's "Key developments" (the same lines as its cover and Discord message), when
      // reports/weekly/<date>.message.md exists; the card falls back to the Net paragraph.
      const msg = path.join(weeklyDir, `${w.basename}.message.md`);
      if (await exists(msg)) {
        const mlines = (await readHead(msg, 65536)).split(/\r?\n/);
        const at = mlines.findIndex((l) => /^\s*(\*\*)?Key developments/i.test(l));
        const key = [];
        let i0 = at + 1;
        while (at >= 0 && i0 < mlines.length && mlines[i0].trim() === "") i0++;   // a blank line after the heading
        for (let i = i0; at >= 0 && i < mlines.length && mlines[i].trim() !== ""; i++) {
          const m = mlines[i].match(/^\s*[-*]\s+(.*\S)/);
          if (m) key.push(plainText(m[1]));
        }
        if (key.length) w.digest.key = key;
      }
      const png = `${w.basename}.png`;
      w.cover = (await exists(path.join(weeklyDir, png))) ? `/reports/weekly/${encodeURIComponent(png)}` : null;
    }

    // ---- Markdown source files (secondary; AI inputs) ----
    const markdown = [...collMdList].sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    ).map((filename) => {
      const base = basenameOf(filename);
      return {
        basename: base,
        filename,
        href: `/reports/collateral/${encodeURIComponent(filename)}`,
        meta: manifest.collateral[base] || null
      };
    });

    res.status(200).json({
      collateral,
      weekly,
      markdown,
      counts: {
        collateral: collateral.length,
        weekly: weekly.length,
        markdown: markdown.length
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to read reports directory." });
  }
};
