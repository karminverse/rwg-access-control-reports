/* RWG Reports directory page. No framework, no build step.
   Two sources:
   - /api/reports (this site's function): the weekly checkups and the access control reports, each card read
     from the report files themselves; the newest week carries its Net text and verdicts (digest).
   - GitHub's API, called by the visitor's browser (each visitor has their own rate limit): the file list of
     InverseFinance/Risk-Assessments. Cached in sessionStorage for an hour. If GitHub cannot be reached the
     page uses reports/assessments_fallback.json, a saved copy of the same list.
     Each document's upload date (the day of the first commit that touched its path) comes from the saved list's
     "uploaded" dates, then from this browser's localStorage, and only for a document neither of them knows, from
     GitHub's commits API (the result is kept in localStorage: an upload date never changes).
   The chart under the hero (timeline.js, the "Scope over time" chart: the second half of the page's opening) is drawn
   from the same data, with no fetch of its own: the weekly checkups and access control reports from /api/reports, the
   documents and their upload dates from the list above. The hero holds the totals; the chart shows time and growth.
   Watched counts are each report's own count: the page adds nothing (no asset is counted through another). */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);

  const WEEKLY_NAME = "Weekly Access Control Checkup";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const VISIBLE_MONTHS = 3;
  const REPO = "InverseFinance/Risk-Assessments";
  const REPO_URL = "https://github.com/" + REPO;
  const TREE_API = "https://api.github.com/repos/" + REPO + "/git/trees/main?recursive=1";
  const FALLBACK_URL = "reports/assessments_fallback.json";
  const CACHE_KEY = "rwg-ra-tree-v1";
  const CACHE_MS = 60 * 60 * 1000;
  const COMMITS_API = "https://api.github.com/repos/" + REPO + "/commits?per_page=100&path=";
  const UPLOADED_KEY = "rwg-ra-uploaded-v1";
  const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, ""); }
  // Clean addresses: /weekly/<date> and /collateral/<name>; anything else through ?file=.
  function viewerHref(p) {
    const m = /^\/?reports\/(weekly|collateral)\/([A-Za-z0-9._-]+)\.md$/i.exec(String(p));
    return m ? "/" + m[1].toLowerCase() + "/" + m[2] : "/viewer.html?file=" + encodeURIComponent(p);
  }
  function shortDate(d) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
    return m ? MONTHS[Number(m[2]) - 1].slice(0, 3) + " " + Number(m[3]) : d;
  }

  /* ======================= Weekly ======================= */
  function stat(s, k) { const v = s && s.stats ? s.stats[k] : undefined; return Number.isFinite(v) ? v : null; }

  // { watched, changed, unchanged } for one weekly item: the report's own counts (null where the report has none).
  // No asset is counted through another (the analyst, 2026-12-24: no pairing anywhere).
  function counts(item) {
    const s = item.summary || {};
    return { watched: stat(s, "observed"), changed: stat(s, "changed"), unchanged: stat(s, "no-change") };
  }

  // A verdict names the asset as the report writes it ("USDe", "sUSDe (StakedUSDeV2)", "Resupply reUSD");
  // show the card's name-table form when exactly one card answers to it.
  function nameResolver(cards) {
    const map = new Map(), dup = new Set();
    const add = (k, name) => {
      k = String(k || "").toLowerCase().trim();
      if (!k) return;
      if (map.has(k) && map.get(k) !== name) dup.add(k); else map.set(k, name);
    };
    cards.forEach((c) => { add(c.name, c.name); add(c.symbol, c.name); add(c.basename, c.name); add(c.short, c.name); });
    return (raw) => {
      const k = String(raw).replace(/\s*\([^)]*\)\s*$/, "").toLowerCase().trim();
      return (map.has(k) && !dup.has(k)) ? map.get(k) : raw;
    };
  }

  function sentences(text) {
    return String(text || "").replace(/([.!?])\s+(?=[A-Z(])/g, "$1\u0000").split("\u0000").map((s) => s.trim()).filter(Boolean);
  }

  function renderLatest(item, resolve) {
    const s = item.summary || {}, dg = item.digest || {};
    const k = counts(item), obs = k.watched, ch = k.changed, nc = k.unchanged;
    const meta = [];
    if (s.baseline) meta.push("<span>Review window <b>" + esc(s.baseline) + "</b> to <b>" + esc(item.date) + "</b></span>");
    if (obs != null) meta.push("<span><b>" + obs + "</b> assets watched</span>");
    if (ch != null) meta.push("<span><b>" + ch + "</b> changed</span>");
    if (nc != null) meta.push("<span><b>" + nc + "</b> unchanged</span>");

    const fromMsg = Array.isArray(dg.key) && dg.key.length > 0;
    const net = fromMsg ? dg.key : sentences(dg.net);
    const dev = net.length ? "<h4>" + (fromMsg ? "Key developments" : "Key points") + '</h4><ul class="dev">' + net.map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" : "";
    const hl = Array.isArray(dg.highlights) ? dg.highlights : [];
    const ver = hl.length
      ? '<h4>Changed this week</h4><ul class="verdicts">' + hl.map((v) => {
        const k = v.verdict === "WATCH" ? "watch" : v.verdict === "NOTE" ? "note" : "neutral";
        return '<li><span class="v v-' + k + '">' + esc(v.verdict) + "</span>" + esc(resolve(v.asset)) + "</li>";
      }).join("") + "</ul>" : "";
    const unch = '<p class="unchanged">' + (nc != null ? plural(nc, "other asset") + " with no change. " : "") + "The report gives the reason for each verdict.</p>";
    const cover = item.cover
      ? '<figure class="cover"><a href="' + esc(item.cover) + '"><img src="' + esc(item.cover) + '" width="1600" height="900" alt="Cover of the ' + esc(item.date) + ' checkup. Its key points and changed assets are listed in text on this page."></a>'
        + "<figcaption>The week's cover. Select it to open it full size.</figcaption></figure>"
      : "";

    $("latest").innerHTML =
      '<article class="hero" aria-labelledby="h-latest">'
      + '<div class="hero-head"><div><span class="tag">Latest</span><h3 id="h-latest">' + WEEKLY_NAME + "</h3></div>"
      + '<div class="date"><time datetime="' + esc(item.date) + '">' + esc(item.date) + "</time></div>"
      + '<div class="meta">' + meta.join("") + "</div></div>"
      + '<div class="hero-body' + (cover ? "" : " no-cover") + '"><div>' + dev + ver + unch
      // One button: the viewer shows the report with the page header, a way back, and its own "Raw Markdown" link.
      + '<div class="actions"><a class="btn primary lg" href="' + esc(viewerHref(item.href)) + '">Read the report</a></div></div>'
      + cover + "</div></article>";
  }

  function weekTile(item, latest) {
    const k = counts(item), obs = k.watched, ch = k.changed;
    const pct = (obs && ch != null) ? Math.round(100 * ch / obs) : 0;
    const label = (latest ? "Latest: " : "") + WEEKLY_NAME + " " + item.date + (obs != null && ch != null ? ": " + ch + " of " + obs + " assets changed" : "");
    return '<li class="wk' + (latest ? " latest" : "") + '">'
      + '<a class="wk-main" href="' + esc(viewerHref(item.href)) + '" aria-label="' + esc(label) + '">'
      + '<span class="wk-date">' + esc(item.date) + "</span>" + (latest ? '<span class="wk-latest">Latest</span>' : "")
      + '<span class="bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span></a>'
      + '<div class="wk-foot"><span aria-hidden="true">' + (ch != null && obs != null ? ch + " of " + obs + " changed" : "") + "</span></div></li>";
  }

  function monthGroups(items) {
    const groups = [];
    items.forEach((it) => {
      const key = String(it.date || "").slice(0, 7);
      let g = groups[groups.length - 1];
      if (!g || g.key !== key) { g = { key, items: [] }; groups.push(g); }
      g.items.push(it);
    });
    return groups;
  }
  function monthName(key) { const [y, mo] = key.split("-"); return (MONTHS[Number(mo) - 1] || key) + " " + y; }
  function monthBlock(g, latestDate) {
    return '<li class="month"><h4>' + esc(monthName(g.key)) + "<span>" + plural(g.items.length, "checkup") + "</span></h4>"
      + '<ul class="weeks">' + g.items.map((it) => weekTile(it, it.date === latestDate)).join("") + "</ul></li>";
  }

  function renderWeekly(items, resolve) {
    $("pill-weekly").textContent = plural(items.length, "checkup");
    $("n-weekly").textContent = items.length;
    if (!items.length) { $("latest").innerHTML = '<p class="note">No weekly checkups yet.</p>'; $("n-latest").textContent = "–"; return; }
    const latest = items[0];
    $("n-latest").innerHTML = '<a href="' + esc(viewerHref(latest.href)) + '"><time datetime="' + esc(latest.date) + '"><span class="d-long">' + esc(latest.date) + '</span><span class="d-short">' + esc(shortDate(latest.date)) + "</span></time></a>";
    renderLatest(latest, resolve);
    const groups = monthGroups(items);
    const head = groups.slice(0, VISIBLE_MONTHS), rest = groups.slice(VISIBLE_MONTHS);
    let html = '<ol class="timeline" aria-labelledby="h-all">' + head.map((g) => monthBlock(g, latest.date)).join("") + "</ol>";
    if (rest.length) {
      const n = rest.reduce((a, g) => a + g.items.length, 0);
      const first = rest[rest.length - 1].key, last = rest[0].key;
      const span = MONTHS[Number(first.slice(5)) - 1] + (first.slice(0, 4) !== last.slice(0, 4) ? " " + first.slice(0, 4) : "") + " to " + monthName(last);
      html += '<details class="older"><summary>Show ' + plural(n, "earlier checkup") + " (" + esc(span) + ")</summary>"
        + '<ol class="timeline">' + rest.map((g) => monthBlock(g, latest.date)).join("") + "</ol></details>";
    }
    $("timeline").innerHTML = html;
  }

  /* ======================= Access Control Reports ======================= */
  const STATUS_LABEL = { "reviewed": "Reviewed", "in-review": "In review", "monitoring": "Monitoring", "parked": "Parked" };

  function cardModel(item) {
    const m = item.meta || {}, r = item.report || {};
    const name = m.asset || r.symbol || item.basename;
    const protocol = m.protocol || "";
    const short = protocol && name.startsWith(protocol + " ") ? name.slice(protocol.length + 1) : name;
    let sub = m.subtitle || r.token || "";
    if (sub === short || sub === name) sub = "";
    return { item, m, r, name, protocol, short, sub, symbol: r.symbol || "", basename: item.basename, id: "acr-" + slug(item.basename), related: [] };
  }

  function acrCard(c, showStatus) {
    const r = c.r, m = c.m;
    const badges = [];
    if (r.proxy) {
      if (r.proxy.upgradable) badges.push('<span class="badge upg">Upgradable' + (r.proxy.kind ? " · " + esc(r.proxy.kind) : "") + "</span>");
      else if (r.proxy.fixedLogic) badges.push('<span class="badge imm">Proxy, logic fixed</span>');
      else badges.push('<span class="badge imm">Not upgradable</span>');
    }
    if (r.controlSurface === "hybrid") {
      const n = /^(\d+)/.exec(r.controlDetail || "");
      badges.push('<span class="badge hyb">Hybrid' + (n ? " · " + plural(Number(n[1]), "off-chain dependency", "off-chain dependencies") : "") + "</span>");
    } else if (r.controlSurface === "on-chain") badges.push('<span class="badge">On-chain control</span>');

    const s = r.surface || {};
    const cell = (label, v, warn) => Number.isFinite(v)
      ? "<div" + (warn ? ' class="warn"' : "") + "><dt>" + label + "</dt><dd>" + v
        + (warn ? '<span class="flag" aria-hidden="true">!</span><span class="sr-only"> (flagged)</span>' : "") + "</dd></div>" : "";
    const stats = '<dl class="stats">' + cell("Contracts", s.contracts) + cell("Privileged functions", s.privilegedFns)
      + cell("EOA holders", s.eoaHolders, s.eoaWarn) + cell("Critical roles", s.criticalRoles, s.criticalWarn) + "</dl>";
    const status = (showStatus && m.status) ? '<span class="status s-' + esc(slug(m.status)) + '">' + esc(STATUS_LABEL[m.status] || m.status) + "</span>" : "";

    let related = "";
    if (c.related === null) related = "";
    else if (c.related.length) related = '<p class="xref">Risk assessments: ' + c.related.map((g) =>
      '<a href="#' + g.id + '" data-xref="' + g.id + '">' + esc(g.title) + " (" + g.docs.length + ")</a>").join(", ") + "</p>";
    else related = '<p class="xref none">No linked risk assessment yet</p>';

    const it = c.item;
    const logo = it.logo ? '<img class="logo" src="' + esc(it.logo) + '" alt="" width="36" height="36" decoding="async">' : "";
    // An asset in the weekly checkup shows its latest weekly scan; the earlier report, kept unchanged in
    // reports/collateral/assessed/, stays one click away. It is labelled "Earlier report" on every card: the page
    // cannot tell which scan a risk assessment relied on.
    const a = it.assessed;
    const scanned = r.reportDate ? '<span class="scanned">Scanned <time datetime="' + esc(r.reportDate) + '">' + esc(r.reportDate) + "</time></span>" : "";
    let earlier = "";
    if (a && a.md) {
      const d = a.reportDate || "";
      earlier = '<a class="earlier" href="' + esc(viewerHref(a.md)) + '" aria-label="' + esc(c.name) + ": the earlier report"
        + (d ? ", " + esc(d) : "") + '">Earlier report' + (d ? ': <time datetime="' + esc(d) + '">' + esc(d) + "</time>" : "") + "</a>";
    }
    const when = earlier ? '<div class="when">' + scanned + earlier + "</div>" : scanned;
    return '<article class="card" id="' + c.id + '" tabindex="-1">'
      + '<div class="card-top"><div class="card-title">' + logo + "<div><h3>" + esc(c.name) + "</h3>" + (c.sub ? '<div class="subtitle">' + esc(c.sub) + "</div>" : "") + "</div></div>" + status + "</div>"
      + '<p class="summary">' + esc(m.summary || "") + "</p>"
      + '<div class="badges">' + badges.join("") + "</div>" + stats + related
      + '<div class="card-foot"><div class="actions">'
      + '<a class="btn primary sm" href="' + esc(it.href) + '" aria-label="Open the ' + esc(c.name) + ' access control report">Open report</a>'
      + (it.md ? '<a class="btn sm" href="' + esc(viewerHref(it.md)) + '" aria-label="' + esc(c.name) + ' report as Markdown">Markdown</a>' : "")
      + "</div>" + when
      + "</div></article>";
  }

  /* ======================= Risk Assessments & Pre-screenings ======================= */
  // Folder (or file) -> the name table's "<protocol> <short>". A file entry wins over its folder.
  const FOLDERS = {
    "Monolith_sSwanUSD": ["Monolith", "sSwanUSD"],
    "Monolith_sinvUSD": ["Monolith", "sinvUSD"],
    "Resupply_reUSD": ["Resupply", "reUSD"],
    "reUSD_protocol": ["re.xyz", "reUSD"],
    "crvUSD-Risk-Refresh-Assessment": ["Curve", "crvUSD"],
    "sUSDe-Risk-Refresh-Assessment": ["Ethena", "sUSDe"],
    "yvyBOLD": ["Yearn", "ysyBOLD"],
    "Pendle_PT-USDe": ["Pendle", "PT-USDe"]
  };
  const FILES = {
    "scrvUSD-sDOLA_Parameter_Refresh_Assessment.md": ["Curve", "scrvUSD"],
    "frxUSD_sfrxUSD_pre_screening.md": ["Frax", "frxUSD & sfrxUSD"]
  };
  const ALIASES = { "ysyBOLD": ["yvyBOLD"] };
  const KINDS = {
    "Pre-screening": { cls: "k-pre", rank: 1 }, "Assessment": { cls: "k-ass", rank: 2 }, "Refresh": { cls: "k-ref", rank: 3 },
    "Addendum": { cls: "k-add", rank: 4 }, "Memo": { cls: "k-memo", rank: 5 }, "Log": { cls: "k-log", rank: 6 }, "Document": { cls: "", rank: 7 }
  };

  function cleanName(s) { return String(s).replace(/\.md$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim(); }
  function kindOf(file) {
    if (/addendum/i.test(file)) return "Addendum";
    if (/mitigation[_-]?log|[_-]log[_.-]/i.test(file)) return "Log";
    if (/refresh/i.test(file)) return "Refresh";
    if (/pre[_-]?screening/i.test(file)) return "Pre-screening";
    if (/protocol[_-]change|memo|summary/i.test(file)) return "Memo";
    if (/assessment/i.test(file)) return "Assessment";
    return "Document";
  }
  // Words of a file name as a sentence, without the asset's own name (it is the card's title).
  function words(stem, drop) {
    const w = stem.split(/[_\s]+/).filter((x) => x && !drop.has(x.toLowerCase()))
      .map((x) => (/^[A-Z][a-z]+$/.test(x) || /^[a-z]+$/.test(x)) ? x.toLowerCase() : x);
    const s = w.join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function labelOf(kind, file, short) {
    const stem = file.replace(/\.md$/i, "");
    const date = (/(\d{4}-\d{2}-\d{2})/.exec(stem) || [])[1] || "";
    const drop = new Set([short, ...(ALIASES[short] || [])].join(" & ").split(/\s*&\s*/).map((x) => x.toLowerCase()));
    let label;
    if (kind === "Assessment") label = "Risk Assessment";
    else if (kind === "Pre-screening") label = "Pre-screening";
    else if (kind === "Refresh") {
      const p = /^(.*?)[_-]Parameter[_-]Refresh/i.exec(stem);
      label = p ? "Parameter Refresh: " + p[1] : "Risk Refresh Assessment";
    } else if (kind === "Addendum") label = /relisting/i.test(stem) ? "Relisting addendum" : "Addendum";
    else if (kind === "Memo" && /protocol[_-]change/i.test(stem)) label = "Protocol change memo";
    else label = words(stem.replace(/[_-]?\d{4}-\d{2}-\d{2}/, ""), drop) || cleanName(stem);
    return date ? label + ", " + date : label;
  }

  function docFromPath(p) {
    const parts = p.split("/"), file = parts[parts.length - 1], folder = parts.length > 1 ? parts[0] : "";
    const hit = FILES[file] || FOLDERS[folder] || null;
    const protocol = hit ? hit[0] : "";
    const short = hit ? hit[1] : cleanName(folder || file);
    const kind = kindOf(file);
    return {
      path: p, file, protocol, short, title: protocol ? protocol + " " + short : short, kind,
      label: labelOf(kind, file, short),
      url: REPO_URL + "/blob/main/" + p.split("/").map(encodeURIComponent).join("/")
    };
  }
  function groupDocs(paths) {
    const byTitle = new Map();
    paths.filter((p) => /\.md$/i.test(p) && !/(^|\/)readme\.md$/i.test(p)).map(docFromPath).forEach((d) => {
      if (!byTitle.has(d.title)) byTitle.set(d.title, { title: d.title, protocol: d.protocol, short: d.short, id: "ra-" + slug(d.title), docs: [], reports: [] });
      byTitle.get(d.title).docs.push(d);
    });
    const groups = [...byTitle.values()].sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));
    groups.forEach((g) => g.docs.sort((p, q) => (KINDS[p.kind].rank - KINDS[q.kind].rank) || p.file.localeCompare(q.file)));
    return groups;
  }
  // "Frax frxUSD & sfrxUSD" answers to "Frax frxUSD" and "Frax sfrxUSD". Exact names only, so Resupply reUSD
  // and re.xyz reUSD never cross.
  function namesOf(g) { return g.short.split(/\s*&\s*/).map((s) => (g.protocol ? g.protocol + " " : "") + s); }

  function raCard(g) {
    const list = g.docs.map((d) => {
      const k = KINDS[d.kind];
      const kindWord = new RegExp(d.kind.replace("-", "[- ]?"), "i").test(d.label) ? "" : d.kind + " · ";
      return '<li><a href="' + esc(d.url) + '" rel="noopener" title="' + esc(d.file) + '">'
        + '<span class="doc-l"><span class="kind ' + k.cls + '"><span>' + esc(d.label).replace(/(\S*-\S*)/g, '<span class="nw">$1</span>') + "</span></span>"
        + '<span class="up" data-path="' + esc(d.path) + '">' + upHtml(uploaded[d.path]) + "</span></span>"
        + '<span class="go">' + esc(kindWord) + 'GitHub<span aria-hidden="true"> &#8599;</span></span>'
        + '<span class="sr-only"> (file ' + esc(d.file) + ", opens on GitHub)</span></a></li>";
    }).join("");
    const back = g.reports.length ? '<p class="xref">Access control report: ' + g.reports.map((c) =>
      '<a href="#' + c.id + '" data-xref="' + c.id + '">' + esc(c.name) + "</a>").join(", ") + "</p>" : "";
    return '<article class="acard" id="' + g.id + '" tabindex="-1"><div><h3>' + esc(g.title) + '</h3><div class="proto">' + plural(g.docs.length, "document") + "</div></div>"
      + '<ul class="docs">' + list + "</ul>" + back + "</article>";
  }

  async function loadAssessmentPaths() {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (c && Array.isArray(c.paths) && Date.now() - c.t < CACHE_MS) return { paths: c.paths, live: true };
    } catch (_) { /* no storage: read again */ }
    try {
      const r = await fetch(TREE_API);
      if (!r.ok) throw new Error("GitHub " + r.status);
      const j = await r.json();
      if (!j || !Array.isArray(j.tree)) throw new Error("no tree");
      const paths = j.tree.filter((e) => e.type === "blob").map((e) => e.path);
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), paths })); } catch (_) { /* full or blocked */ }
      return { paths, live: true };
    } catch (e) {
      const j = await fallbackP;
      return j ? { paths: Array.isArray(j.paths) ? j.paths : [], live: false, asOf: j.as_of || "" } : { paths: [], live: false, failed: true };
    }
  }

  /* ----- Upload dates ----- */
  // path -> "YYYY-MM-DD". Starts from this browser's cache; the saved list's dates are laid over it when it arrives.
  let uploaded = readUploadedCache();

  function upHtml(d) { return d ? 'Uploaded <time datetime="' + esc(d) + '">' + esc(d) + "</time>" : ""; }
  function cleanDates(o) {
    const out = {};
    if (o && typeof o === "object" && !Array.isArray(o)) {
      Object.keys(o).forEach((k) => { if (typeof o[k] === "string" && ISO_DAY.test(o[k])) out[k] = o[k]; });
    }
    return out;
  }
  function readUploadedCache() {
    try { return cleanDates(JSON.parse(localStorage.getItem(UPLOADED_KEY) || "null")); } catch (_) { return {}; }
  }
  function saveUploaded(path, date) {
    try {
      const o = readUploadedCache(); o[path] = date;
      localStorage.setItem(UPLOADED_KEY, JSON.stringify(o));
    } catch (_) { /* no storage: looked up again next visit */ }
  }
  // Writes the known dates into the rows on the page (renderCards may have redrawn them).
  function fillDates() {
    document.querySelectorAll("#ra .up[data-path]").forEach((el) => {
      const d = uploaded[el.getAttribute("data-path")];
      if (d && !el.firstChild) el.innerHTML = upHtml(d);
    });
  }
  // The oldest commit that touched the path: the last item of the last page (GitHub lists newest first).
  async function lookupUploaded(path) {
    const r = await fetch(COMMITS_API + encodeURIComponent(path));
    if (!r.ok) { const e = new Error("GitHub " + r.status); e.status = r.status; throw e; }
    let list = await r.json();
    if (Array.isArray(list) && list.length === 100) {
      const m = /<(https:\/\/api\.github\.com\/[^>]+)>;\s*rel="last"/.exec(r.headers.get("Link") || "");
      if (m) {
        const r2 = await fetch(m[1]);
        if (!r2.ok) { const e = new Error("GitHub " + r2.status); e.status = r2.status; throw e; }
        list = await r2.json();
      }
    }
    const last = Array.isArray(list) && list.length ? list[list.length - 1] : null;
    const d = String((last && last.commit && last.commit.committer && last.commit.committer.date) || "").slice(0, 10);
    return ISO_DAY.test(d) ? d : "";
  }
  // Called once the rows are on the page. Asks GitHub only for shown paths with no date yet, one at a time,
  // and stops at a rate limit.
  async function loadDates(paths) {
    const saved = await fallbackP;
    await exploitsP;
    uploaded = Object.assign({}, uploaded, cleanDates(saved && saved.uploaded));
    fillDates();
    drawChart();
    let added = false;
    for (const p of paths) {
      if (uploaded[p]) continue;
      try {
        const d = await lookupUploaded(p);
        if (d) { uploaded[p] = d; saveUploaded(p, d); fillDates(); added = true; }
      } catch (e) {
        if (e.status === 403 || e.status === 429) break;
      }
    }
    if (added) drawChart();
  }

  /* ======================= Scope over time (timeline.js) ======================= */
  // The milestones the data cannot compute (timeline.js computes the other one: the first weekly checkup).
  // tool: true = one of the RWG's tools (short =
  // its label under the axis, name and detail = its row in the "RWG tools" key under the chart). axis: false = listed
  // in "Show the data" only. Trustfall: the first commit of the scanner's repository (its first scan, USDe, ran that
  // same evening); its first published assessment (the Ethena sUSDe Risk Refresh, uploaded to GitHub on
  // 2026-04-27) is told in its key row. Launch: the first commit of this site's repository.
  const MILESTONES = [
    { date: "2026-03-25", label: "Tool: Trustfall", short: "Trustfall", name: "Trustfall", tool: true,
      detail: "The RWG's access control scanner; its first scan, that same evening, was Ethena USDe; first used in a published assessment on 2026-04-27." },
    { date: "2026-04-27", label: "Trustfall in assessments", detail: "The first published assessment built on Trustfall reports: the Ethena sUSDe Risk Refresh", axis: false },
    { date: "2026-06-29", label: "Landing page launched", detail: "The report site went live, with the weekly checkups and the access control reports in one place." },
    { date: "2026-09-02", label: "Tool: A.I. Audit bench", short: "Audit bench", name: "A.I. Audit bench", tool: true,
      detail: "A.I.-assisted pre-production code audits, each reviewed by the RWG; the first finished on 2026-09-02." },
    { date: "2026-10-13", label: "Tool: Production Integrity Checklist", short: "Integrity checklist", name: "Production Integrity Checklist", tool: true,
      detail: "Checks each new FiRM market once it is live (contracts, parameters, fork tests, price feed); first run on Yearn ysyBOLD." },
    { date: "2026-11-06", label: "Tool: Parameter refresh", short: "Parameter refresh", name: "Parameter refresh", tool: true,
      detail: "Reviews a live market's parameters against its risk assessment; the first was Curve scrvUSD-sDOLA." }
  ];
  // Each asset's access control study date (approved by the analyst 2026-12-24): the day its review was signed off
  // as its profile records it (reviewed set to true; the block where one was kept, converted on chain), else the
  // Trustfall pin of its pre-screening, else of its risk assessment. Keyed by report basename. An asset not listed
  // here is plotted at the scan date of its earlier or only report until its date is added.
  const STUDY = {
    DOLA: "2026-04-16", frxUSD: "2026-04-16", sfrxUSD: "2026-04-17", USDe: "2026-04-19", StakedUSDeV2: "2026-04-19",
    rewardVault: "2026-05-16", crvUSD: "2026-05-28", scrvUSD: "2026-06-03", reUSD: "2026-07-01",
    Resupply_reUSD: "2026-07-27", Monolith_invUSD: "2026-08-13", BOLD: "2026-09-10", ysyBOLD: "2026-09-13",
    fxUSD: "2026-10-11", fxSAVE: "2026-11-13"
  };
  // The Access Control Reports cards follow the same timeline: by STUDY date, the newest first (the analyst,
  // 2026-12-24). An asset missing from STUDY comes last; equal dates keep the order /api/reports gives.
  function byStudy(a, b) { const x = STUDY[a.basename] || "", y = STUDY[b.basename] || ""; return x === y ? 0 : x > y ? -1 : 1; }
  // Documents the RWG has finished but not yet put on GitHub, plotted on the chart only (no card, no link) at the
  // date the document itself gives, until a path in the repository matches; then the repository's entry replaces it.
  // The ysyBOLD parameter refresh (a Google Doc for now) cites its data as of 10 December 2026.
  const PENDING_DOCS = [
    { date: "2026-12-10", name: "Yearn ysyBOLD", label: "Parameter Refresh: ysyBOLD", match: (p) => /(ysy|yvy)BOLD/i.test(p) && /(Parameter|Risk)[ _-]?Refresh/i.test(p) }
  ];
  // DeFi exploits per month, saved from DefiLlama (https://defillama.com/hacks) and loaded from this site: context
  // for the chart's own rows. The chart is drawn without that row if the file is missing or cannot be read.
  const EXPLOITS_URL = "reports/defi_exploits.json";
  let apiData = null, chart = null, chartKey = "", savedList = null, exploitsData = null;

  // Drawn as soon as /api/reports and the saved list (same site) are in, so nothing waits for GitHub: until
  // GitHub's list arrives the documents come from the saved list. Drawn again, without animation, only if the
  // live list or a date found later changes what the chart shows.
  function drawChart() {
    const el = $("scope-timeline");
    if (!el) return;
    if (typeof window.renderScopeTimeline !== "function") { el.innerHTML = '<p class="note">The timeline could not be drawn.</p>'; return; }
    if (reportsFailed || !apiData) { el.innerHTML = '<p class="note">The timeline could not be drawn: the report directory did not load.</p>'; return; }
    const docGroups = groups || groupDocs(savedList && Array.isArray(savedList.paths) ? savedList.paths : []);
    const docs = docGroups.reduce((a, g) => a.concat(g.docs), []);
    const data = window.buildScopeTimelineData({
      weekly: (Array.isArray(apiData.weekly) ? apiData.weekly : []).map((w) => {
        const k = counts(w);
        return { date: w.date, observed: k.watched, changed: k.changed, unchanged: k.unchanged };
      }),
      collateral: Array.isArray(apiData.collateral) ? apiData.collateral : [],
      studies: STUDY,
      documents: docs.map((d) => ({ date: uploaded[d.path], name: d.title, label: d.label }))
        .concat(PENDING_DOCS.filter((p) => !docs.some((d) => p.match(d.path))).map((p) => ({ date: p.date, name: p.name, label: p.label, pending: true }))),
      milestones: MILESTONES,
      exploits: exploitsData
    });
    const key = JSON.stringify(data);
    if (chart && key === chartKey) return;
    const redraw = !!chart;
    chartKey = key;
    if (chart) chart.destroy();
    chart = window.renderScopeTimeline(el, data, { animate: !redraw, tools: "auto", trend: 3 });
  }

  /* ======================= Find an asset ======================= */
  let cards = [], groups = null, query = "", reportsFailed = false;

  function hit(hay, q) {
    const toks = q.split(/\s+/).map(norm).filter(Boolean);
    if (!toks.length) return true;
    const h = norm(hay.join(" "));
    return toks.every((t) => h.includes(t));
  }
  function applyFilter() {
    const q = query.trim();
    $("q-clear").hidden = !q;
    let shownC = 0, shownG = 0;
    cards.forEach((c) => {
      const el = document.getElementById(c.id); if (!el) return;
      const ok = hit([c.name, c.protocol, c.sub, c.symbol, c.basename], q);
      el.hidden = !ok; if (ok) shownC++;
    });
    (groups || []).forEach((g) => {
      const el = document.getElementById(g.id); if (!el) return;
      const ok = hit([g.title, g.protocol], q);
      el.hidden = !ok; if (ok) shownG++;
    });
    const emptyMsg = (what) => "No " + what + " matches \u201c" + esc(q) + '\u201d. <button type="button" class="btn sm" data-clear>Clear the search</button>';
    const ae = $("acr-empty"), re = $("ra-empty");
    ae.hidden = !(q && cards.length && !shownC); if (!ae.hidden) ae.innerHTML = emptyMsg("access control report");
    re.hidden = !(q && groups && groups.length && !shownG); if (!re.hidden) re.innerHTML = emptyMsg("risk assessment or pre-screening");
    $("q-count").textContent = q
      ? "Showing " + shownC + " of " + plural(cards.length, "access control report") + (groups ? " and " + shownG + " of " + plural(groups.length, "assessment & pre-screening card") : "") + "."
      : "Filters the Access Control Reports and the Risk Assessments & Pre-screenings.";
  }
  function clearSearch() { query = ""; $("q").value = ""; applyFilter(); }

  /* ======================= Render both card sections ======================= */
  function renderCards() {
    if (groups) {
      const byName = new Map();
      groups.forEach((g) => { g.reports = []; namesOf(g).forEach((n) => { if (!byName.has(n)) byName.set(n, []); byName.get(n).push(g); }); });
      cards.forEach((c) => { c.related = byName.get(c.name) || []; c.related.forEach((g) => g.reports.push(c)); });
      // The back-links in the name order the assessment cards use (the cards' study-date order put Frax sfrxUSD first).
      groups.forEach((g) => g.reports.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" })));
    } else cards.forEach((c) => { c.related = null; });

    // If /api/reports failed, the Access Control Reports section keeps its error and its "–" counts:
    // an empty list would read as "0 reports", which is not true.
    if (!reportsFailed) {
      const statuses = new Set(cards.map((c) => c.m.status || ""));
      const showStatus = statuses.size > 1;
      const allReviewed = cards.length && statuses.size === 1 && statuses.has("reviewed");
      $("pill-acr").textContent = plural(cards.length, "report") + (allReviewed ? " · all reviewed" : "");
      $("n-acr").textContent = cards.length;
      $("acr").innerHTML = cards.length ? '<div class="grid">' + cards.map((c) => acrCard(c, showStatus)).join("") + "</div>" : '<p class="note">No access control reports yet.</p>';
    }
    if (groups) {
      const n = groups.reduce((a, g) => a + g.docs.length, 0);
      $("pill-ra").textContent = plural(n, "document");
      $("n-ra").textContent = n;
      $("ra").innerHTML = groups.length ? '<div class="agrid">' + groups.map(raCard).join("") + "</div>" : '<p class="note">No documents could be listed.</p>';
    }
    applyFilter();
  }

  /* ======================= Nav: mark the section in view ======================= */
  function trackNav() {
    const links = [...document.querySelectorAll(".mainnav a")];
    if (!("IntersectionObserver" in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const scroller = document.querySelector(".mainnav");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const a = map.get(e.target.id); if (!a) return;
        links.forEach((l) => l.removeAttribute("aria-current"));
        a.setAttribute("aria-current", "true");
        // The phone nav scrolls sideways: keep the current label in view.
        if (scroller && scroller.scrollWidth > scroller.clientWidth) {
          scroller.scrollTo({ left: Math.max(0, a.offsetLeft - 12), behavior: "smooth" });
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    map.forEach((a, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ======================= Start ======================= */
  $("q").addEventListener("input", (e) => { query = e.target.value; applyFilter(); });
  $("q-clear").addEventListener("click", () => { clearSearch(); $("q").focus(); });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-clear], a[data-xref]") : null;
    if (!t) return;
    if (t.hasAttribute("data-clear")) { clearSearch(); $("q").focus(); return; }
    const target = document.getElementById(t.getAttribute("data-xref"));
    if (target && target.hidden) clearSearch();          // a link into a filtered-out card: show it first
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
  trackNav();

  const reportsP = fetch("/api/reports", { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  // The saved list: its paths when GitHub cannot be reached, its upload dates always. null if it cannot be read.
  const fallbackP = fetch(FALLBACK_URL, { cache: "no-store" })
    .then((r) => { if (!r.ok) throw new Error("fallback " + r.status); return r.json(); }).catch(() => null);
  const raP = loadAssessmentPaths();
  const exploitsP = fetch(EXPLOITS_URL, { cache: "no-store" })
    .then((r) => { if (!r.ok) throw new Error("exploits " + r.status); return r.json(); })
    .then((j) => { exploitsData = j; }).catch(() => null);

  // Settles only after the reports are drawn (or the error is shown), so the assessments step below always
  // knows whether the reports failed.
  const reportsDone = reportsP.then((d) => {
    apiData = d;
    cards = (Array.isArray(d.collateral) ? d.collateral : []).map(cardModel).sort(byStudy);   // by study date, the newest first
    renderWeekly(Array.isArray(d.weekly) ? d.weekly : [], nameResolver(cards));
    renderCards();
  }).catch(() => {
    reportsFailed = true; cards = [];
    const msg = '<p class="error">Could not load the report directory. This page needs the <code>/api/reports</code> function: view it on the Vercel deployment, or run <code>vercel dev</code> locally.</p>';
    $("latest").innerHTML = msg; $("timeline").innerHTML = "";
    $("acr").innerHTML = '<p class="error">Could not load the access control reports. Try the page again in a moment.</p>';
  });

  // The chart needs nothing from GitHub to start: the reports and the saved list (its paths and upload dates).
  Promise.all([reportsDone, fallbackP, exploitsP]).then(([, saved]) => {
    savedList = saved;
    uploaded = Object.assign({}, uploaded, cleanDates(saved && saved.uploaded));
    drawChart();
  });

  raP.then((res) => {
    groups = groupDocs(res.paths);
    $("ra-note").innerHTML = res.failed
      ? 'The list could not be loaded. <a href="' + REPO_URL + '" rel="noopener">Browse the repository on GitHub</a>.'
      : res.live ? "Listed live from the repository on GitHub."
        : "GitHub could not be reached, so this is the list saved on " + '<span class="nw">' + esc(res.asOf) + "</span>" + '. <a href="' + REPO_URL + '" rel="noopener">The repository</a> may hold newer documents.';
    return reportsDone.then(renderCards).then(() => loadDates(groups.reduce((a, g) => a.concat(g.docs.map((d) => d.path)), [])));
  });
})();
