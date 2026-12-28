/* RWG Reports directory page. No framework, no build step.
   Two sources:
   - /api/reports (this site's function): the weekly checkups and the access control reports, each card read
     from the report files themselves; the newest week carries its Net text and verdicts (digest).
   - GitHub's API, called by the visitor's browser (each visitor has their own rate limit): the file list of
     InverseFinance/Risk-Assessments. Cached in sessionStorage for an hour. If GitHub cannot be reached the
     page uses reports/assessments_fallback.json, a saved copy of the same list.
     Each document shows its publication date, from the saved list's "published" dates. A document not listed there
     shows its upload date instead (the day of the first commit that touched its path): from the saved list's
     "uploaded" dates, then from this browser's localStorage, and only for a document none of them knows, from
     GitHub's commits API (the result is kept in localStorage: an upload date never changes).
   The chart under the hero (timeline.js, the "Scope over time" chart: the second half of the page's opening) is drawn
   from the same data, with no fetch of its own: the weekly checkups and access control reports from /api/reports, the
   documents and their dates from the list above (its RWG proposals on their own row, FiRM Market Adjustments, and
   in no card, each with its on-chain title from the saved list), the internal rows and the DeFi exploits from two
   files saved on this site. The hero holds the totals;
   the chart shows time and growth.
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
  // Folder (or file) -> the name table's "<protocol> <short>". A file entry wins over its folder. A document in
  // Archive/ (the back-filled documents, the analyst's layout of 2026-12-24) is named from its folder under
  // Archive/, so an asset's documents at the root and in Archive/ share one card.
  const FOLDERS = {
    "Monolith_sSwanUSD": ["Monolith", "sSwanUSD"],
    "Monolith_sinvUSD": ["Monolith", "sinvUSD"],
    "Resupply_reUSD": ["Resupply", "reUSD"],
    "reUSD_protocol": ["re.xyz", "reUSD"],
    "crvUSD-Risk-Refresh-Assessment": ["Curve", "crvUSD"],
    "sUSDe-Risk-Refresh-Assessment": ["Ethena", "sUSDe"],
    "yvyBOLD": ["Yearn", "ysyBOLD"],
    "Pendle_PT-USDe": ["Pendle", "PT-USDe"],
    // The back-fill's house folders (Archive/<folder>/).
    "Aladdin_aCVX": ["Aladdin", "aCVX"],
    "BitGo_wBTC": ["BitGo", "wBTC"],
    "Coinbase_cbBTC": ["Coinbase", "cbBTC"],
    "Compound_COMP": ["Compound", "COMP"],
    "Convex_CVX": ["Convex", "CVX"],
    "Convex_cvxCRV": ["Convex", "cvxCRV"],
    "Convex_cvxFXS": ["Convex", "cvxFXS"],
    "Curve_CRV": ["Curve", "CRV"],
    "Curve_crvUSD": ["Curve", "crvUSD"],
    "Curve_DOLA-FRAXBP-LP": ["Curve", "DOLA/FRAXBP LP"],
    "Curve_DOLA-FRAXpyUSD-LP": ["Curve", "DOLA/FRAXpyUSD LP"],
    "Curve_DOLA-sUSDS-LP": ["Curve", "DOLA/sUSDS LP"],
    "Elixir_deUSD": ["Elixir", "deUSD"],
    "Ethena_sUSDe": ["Ethena", "sUSDe"],
    "EtherFi_eETH": ["ether.fi", "eETH"],
    "Frax_sFRAX": ["Frax", "sFRAX"],
    "Inverse_Anchor": ["Inverse", "Anchor"],
    "Inverse_Bridges": ["Inverse", "Bridges"],
    "Inverse_Counterparties": ["Inverse", "Counterparties"],
    "Inverse_DBR": ["Inverse", "DBR"],
    "Inverse_DOLA-Feds": ["Inverse", "DOLA Feds"],
    "Inverse_FiRM-Markets": ["Inverse", "FiRM Markets"],
    "Inverse_Fuse-Pools": ["Inverse", "Fuse Pools"],
    "Inverse_INV": ["Inverse", "INV"],
    "Inverse_Methodology": ["Inverse", "Methodology"],
    "Inverse_Protocol-Reviews": ["Inverse", "Protocol Reviews"],
    "Lido_stETH": ["Lido", "stETH"],
    "Maker_DAI": ["Maker/Sky", "DAI"],
    "Olympus_gOHM": ["Olympus", "gOHM"],
    "OpenEden_USDO": ["OpenEden", "USDO"],
    "Paxos_PYUSD": ["Paxos", "PYUSD"],
    "Pendle_PT-sUSDe": ["Pendle", "PT-sUSDe"],
    "Resolv_USR": ["Resolv", "USR"],
    "StakeDAO_sdCRV": ["Stake DAO", "sdCRV"],
    "Synthetix_sUSD": ["Synthetix", "sUSD"],
    "Uniswap_UNI": ["Uniswap", "UNI"],
    "Yearn_yCRV": ["Yearn", "yCRV"],
    "Yearn_yETH": ["Yearn", "yETH"]
  };
  const FILES = {
    "scrvUSD-sDOLA_Parameter_Refresh_Assessment.md": ["Curve", "scrvUSD"],
    "frxUSD_sfrxUSD_pre_screening.md": ["Frax", "frxUSD & sfrxUSD"]
  };
  const ALIASES = { "ysyBOLD": ["yvyBOLD"] };
  const KINDS = {
    "Pre-screening": { cls: "k-pre", rank: 1 }, "Assessment": { cls: "k-ass", rank: 2 }, "Refresh": { cls: "k-ref", rank: 3 },
    "Addendum": { cls: "k-add", rank: 4 }, "Memo": { cls: "k-memo", rank: 5 }, "Log": { cls: "k-log", rank: 6 }, "Document": { cls: "k-doc", rank: 7 },
    "Proposal": { cls: "k-prop", rank: 8 }, "Blog post": { cls: "k-blog", rank: 9 }
  };
  // The RWG's posts on the Inverse blog, by file name.
  const BLOG_POSTS = new Set(["October_10th_Stress_Test_FiRM_Performance_Analysis.md"]);
  // The RWG's proposals as the chain records them, by number: { title, state }, from the saved list's "proposals"
  // (laid in when the list arrives, before any proposal is labelled).
  let onChain = {};

  function cleanName(s) { return String(s).replace(/\.md$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim(); }
  function kindOf(file) {
    if (/^Proposal_\d+_/.test(file)) return "Proposal";
    if (BLOG_POSTS.has(file)) return "Blog post";
    if (/addendum/i.test(file)) return "Addendum";
    if (/mitigation[_-]?log|[_-]log[_.-]/i.test(file)) return "Log";
    if (/refresh|^revised[_-]/i.test(file)) return "Refresh";
    if (/pre[_-]?screening/i.test(file)) return "Pre-screening";
    if (/protocol[_-]change|memo|summary/i.test(file)) return "Memo";
    if (/assessment|^assessing[_-]risk/i.test(file)) return "Assessment";
    return "Document";
  }
  // Words of a file name as a sentence, without the asset's own name (it is the card's title).
  function words(stem, drop) {
    const w = stem.split(/[_\s]+/).filter((x) => x && !drop.has(x.toLowerCase()))
      .map((x) => (/^[A-Z][a-z]+$/.test(x) || /^[a-z]+$/.test(x)) ? x.toLowerCase() : x);
    const s = w.join(" ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  // Is this the card's own asset? ("yvyBOLD" on the Yearn ysyBOLD card, "DOLA-FRAXBP-LP" on Curve DOLA/FRAXBP LP.)
  function ownAsset(x, short) {
    return [short, ...(ALIASES[short] || [])].join(" & ").split(/\s*&\s*/).some((n) => norm(n) === norm(x));
  }
  // A document's own title: its file name in words, as written, without the card's asset name in front.
  function titleOf(stem, short) {
    const w = stem.split(/_+/).filter(Boolean);
    return (w.length > 2 && ownAsset(w[0], short) ? w.slice(1) : w).join(" ");
  }
  // A label never repeats the row's date: a file name's own date ("_2026-05-19") is left out, as the row shows the date
  // on its "Published" line.
  function labelOf(kind, file, short) {
    const stem = file.replace(/\.md$/i, "").replace(/[_-]\d{4}-\d{2}-\d{2}$/, "");
    const drop = new Set([short, ...(ALIASES[short] || [])].join(" & ").split(/\s*&\s*/).map((x) => x.toLowerCase()));
    let label;
    if (kind === "Assessment") {
      // "FiRM_Risk_Assessment_<asset>_<protocol>": the usual name. Another asset than the card's own is named
      // ("Risk Assessment: DOLA-crvUSD-LP"); a file named any other way shows its own title.
      const m = /^FiRM_(?:Risk_)?Assessment_(.+?)_+[A-Za-z.]+$/.exec(stem);
      label = !m ? titleOf(stem, short) : ownAsset(m[1], short) ? "Risk Assessment" : "Risk Assessment: " + m[1];
    } else if (kind === "Pre-screening") label = "Pre-screening";
    else if (kind === "Refresh") {
      const p = /^(.*?)[_-]Parameter[_-]Refresh/i.exec(stem);
      // "Revised_Risk_Assessment_of_<assets>_FiRM_Market(s)_<month>_<year>": the assets are named unless they are
      // the card's own; the month is the row's own date.
      const r = /^Revised_Risk_Assessment_of_(.+?)_FiRM_Markets?(?:_|$)/.exec(stem);
      label = p ? "Parameter Refresh: " + p[1]
        : r ? "Revised Risk Assessment" + (ownAsset(r[1], short) ? "" : ": " + r[1].replace(/_+/g, " "))
          : /^Revised[_-]/i.test(stem) ? titleOf(stem, short) : "Risk Refresh Assessment";
    } else if (kind === "Addendum") label = /relisting/i.test(stem) ? "Relisting addendum" : "Addendum";
    else if (kind === "Memo" && /protocol[_-]change/i.test(stem)) label = "Protocol change memo";
    else if (kind === "Proposal") label = stem.replace(/^Proposal_(\d+)_+(.*)$/, (m, id, t) => {
      // "Proposal 259: Update Price Feed ...", never "Proposal 259: Proposal to Update ...": its on-chain title,
      // punctuation kept. One the saved list does not know reads its title from its file name, which holds no
      // colon: "RWG Housekeeping: <title>" gets it back, as the proposal's heading reads.
      if (onChain[id]) return "Proposal " + id + ": " + onChain[id].title.replace(/^Proposal to /i, "");
      const s = t.replace(/_+/g, " ").replace(/^Proposal to /i, "").replace(/^RWG Housekeeping /, "RWG Housekeeping: ");
      return "Proposal " + id + ": " + s.charAt(0).toUpperCase() + s.slice(1);
    });
    else if (kind === "Document" || kind === "Blog post") label = titleOf(stem, short);
    else label = words(stem.replace(/[_-]?\d{4}-\d{2}-\d{2}/, ""), drop) || cleanName(stem);
    return label;
  }

  // A file in Archive/ ends in its publication date (<name>_<YYYY-MM-DD>.md): its kind and label read the name
  // without that date (the row shows the date as its publication date); "file" stays the name on GitHub.
  const ARCHIVE = "Archive";
  function docFromPath(p) {
    const all = p.split("/"), file = all[all.length - 1], archived = all.length > 1 && all[0] === ARCHIVE;
    const parts = archived ? all.slice(1) : all, folder = parts.length > 1 ? parts[0] : "";
    const name = archived ? file.replace(/_\d{4}-\d{2}-\d{2}(\.md)$/i, "$1") : file;
    const hit = FILES[name] || FOLDERS[folder] || null;
    const protocol = hit ? hit[0] : "";
    const short = hit ? hit[1] : cleanName(folder || name);
    const kind = kindOf(name);
    const num = kind === "Proposal" ? /^Proposal_(\d+)_/.exec(name)[1] : "";
    return {
      path: p, file, name, protocol, short, title: protocol ? protocol + " " + short : short, kind,
      label: labelOf(kind, name, short),
      // A proposal the governance site records as defeated: the chart says so after its date.
      defeated: !!(num && onChain[num] && onChain[num].state === "Defeated"),
      url: REPO_URL + "/blob/main/" + p.split("/").map(encodeURIComponent).join("/")
    };
  }
  // Not documents: the README files, and the root INDEX.md (the repository's list of every document).
  function isDoc(p) { return /\.md$/i.test(p) && !/(^|\/)readme\.md$/i.test(p) && !/^index\.md$/i.test(p); }
  // The RWG's proposals (Proposal_<id>_...) are in no card: the chart shows them on their own row, FiRM Market
  // Adjustments (the analyst, 2026-12-24).
  function proposalsOf(paths) { return paths.filter(isDoc).map(docFromPath).filter((d) => d.kind === "Proposal"); }
  // One card per name; its documents newest first (a document with no date yet comes first: it is new to the list).
  function groupDocs(paths) {
    const byTitle = new Map();
    paths.filter(isDoc).map(docFromPath).filter((d) => d.kind !== "Proposal").forEach((d) => {
      if (!byTitle.has(d.title)) byTitle.set(d.title, { title: d.title, protocol: d.protocol, short: d.short, id: "ra-" + slug(d.title), docs: [], reports: [] });
      byTitle.get(d.title).docs.push(d);
    });
    const groups = [...byTitle.values()].sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));
    groups.forEach(sortDocs);
    return groups;
  }
  // Newest first; on one day the later step first (a log before its assessment), then by name.
  function sortDocs(g) {
    g.docs.sort((p, q) => (dateOf(q.path) || "9").localeCompare(dateOf(p.path) || "9") || (KINDS[q.kind].rank - KINDS[p.kind].rank) || p.name.localeCompare(q.name));
  }
  // The year of a card's newest document ("" while none of its documents has a date).
  function yearOf(g) { return g.docs.reduce((y, d) => { const v = dateOf(d.path).slice(0, 4); return v > y ? v : y; }, ""); }
  // "Frax frxUSD & sfrxUSD" answers to "Frax frxUSD" and "Frax sfrxUSD". Exact names only, so Resupply reUSD
  // and re.xyz reUSD never cross.
  function namesOf(g) { return g.short.split(/\s*&\s*/).map((s) => (g.protocol ? g.protocol + " " : "") + s); }

  function raCard(g) {
    const list = g.docs.map((d) => {
      const k = KINDS[d.kind];
      // The kind, where the label does not say it; on a narrow phone it stands above "GitHub" (site.css).
      const kindWord = new RegExp(d.kind.replace("-", "[- ]?"), "i").test(d.label) ? "" : '<span class="gk">' + esc(d.kind) + '<span class="gd"> · </span></span>';
      return '<li><a href="' + esc(d.url) + '" rel="noopener" title="' + esc(d.file) + '">'
        + '<span class="doc-l"><span class="kind ' + k.cls + '"><span>' + esc(d.label).replace(/(\S*-\S*)/g, '<span class="nw">$1</span>') + "</span></span>"
        + '<span class="up" data-path="' + esc(d.path) + '">' + upHtml(d.path) + "</span></span>"
        + '<span class="go">' + kindWord + 'GitHub<span aria-hidden="true"> &#8599;</span></span>'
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

  /* ----- Publication dates, else upload dates ----- */
  // path -> "YYYY-MM-DD". published: the saved list's publication dates. uploaded: starts from this browser's cache;
  // the saved list's upload dates are laid over it when it arrives. A document shows its publication date; one the
  // saved list does not know shows its upload date.
  let published = {};
  // path -> "YYYY-MM-DD": a document the chart plots at its own date (the saved list's "dated"); its row keeps its publication date.
  let dated = {};
  let uploaded = readUploadedCache();

  function dateOf(path) { return published[path] || uploaded[path] || ""; }
  function upHtml(path) {
    const d = dateOf(path);
    return d ? (published[path] ? "Published" : "Uploaded") + ' <time datetime="' + esc(d) + '">' + esc(d) + "</time>" : "";
  }
  function cleanDates(o) {
    const out = {};
    if (o && typeof o === "object" && !Array.isArray(o)) {
      Object.keys(o).forEach((k) => { if (typeof o[k] === "string" && ISO_DAY.test(o[k])) out[k] = o[k]; });
    }
    return out;
  }
  // The saved list's proposals: "<number>": { title, state? }; anything else is left out.
  function cleanChain(o) {
    const out = {};
    if (o && typeof o === "object" && !Array.isArray(o)) {
      Object.keys(o).forEach((k) => {
        const v = o[k];
        if (/^\d+$/.test(k) && v && typeof v.title === "string" && v.title.trim()) out[k] = { title: v.title.trim(), state: typeof v.state === "string" ? v.state : "" };
      });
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
      if (!el.firstChild) el.innerHTML = upHtml(el.getAttribute("data-path"));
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
  // Called once the rows are on the page (the saved list's dates are in by then). Asks GitHub only for shown
  // paths with no date yet, one at a time, and stops at a rate limit. A date found this way can move its card to
  // another year, so the cards are drawn again at the end.
  async function loadDates(paths) {
    let added = false;
    for (const p of paths) {
      if (dateOf(p)) continue;
      try {
        const d = await lookupUploaded(p);
        if (d) { uploaded[p] = d; saveUploaded(p, d); fillDates(); added = true; }
      } catch (e) {
        if (e.status === 403 || e.status === 429) break;
      }
    }
    if (added) { groups.forEach(sortDocs); renderCards(); drawChart(); }
  }

  /* ======================= Scope over time (timeline.js) ======================= */
  // The chart's milestones: the RWG's tools and one event (timeline.js computes none).
  // tool: true = one of the RWG's tools (short = its label under the axis, name and detail = its row in the
  // "RWG A.I. tools" key under the chart), each at the day of its first output. axis: false = listed in "Show the
  // data" only. Trustfall: its first scan (Ethena USDe) and the first commit of the scanner's repository came the
  // same evening; its first published assessment (the frxUSD and sfrxUSD pre-screening, posted on the Inverse forum
  // on 2026-04-30) is told in its key row. Launch: the first commit of this site's repository.
  const MILESTONES = [
    { date: "2026-03-25", label: "Tool: Trustfall", short: "Trustfall", name: "Trustfall", tool: true,
      detail: "The RWG's access control scanner; first scan that evening, on Ethena USDe; first used in a published assessment on 2026-04-30." },
    { date: "2026-04-30", label: "Trustfall in assessments", detail: "The first published assessment built on Trustfall reports: the Frax frxUSD and sfrxUSD pre-screening.", axis: false },
    { date: "2026-06-08", label: "Tool: Weekly Access Control Checkup", short: "Weekly Access Control Checkup", name: "Weekly Access Control Checkup", tool: true,
      detail: "Every Monday: what changed in each asset's access controls, from the week's Trustfall scans, curated by the RWG; first checkup on 9 assets." },
    { date: "2026-06-29", label: "Landing page launched", detail: "The report site went live, with the weekly checkups and the access control reports in one place." },
    { date: "2026-09-02", label: "Tool: A.I. Audit Bench", short: "A.I. Audit Bench", name: "A.I. Audit Bench", tool: true,
      detail: "A.I.-assisted pre-production code audits, each reviewed by the RWG; first audit finished that day." },
    { date: "2026-10-13", label: "Tool: Production Integrity Checklist", short: "Production Integrity Checklist", name: "Production Integrity Checklist", tool: true,
      detail: "Checks each new FiRM market once it is live (contracts, parameters, fork tests, price feed); first run on Yearn ysyBOLD." },
    { date: "2026-11-06", label: "Tool: Parameter Refresh Assessment", short: "Parameter Refresh Assessment", name: "Parameter Refresh Assessment", tool: true,
      detail: "Reviews a live market's parameters against its risk assessment; first refresh on Curve scrvUSD-sDOLA." },
    { date: "2026-12-21", label: "Tool: Weekly Market Risk Checklist", short: "Weekly Market Risk Checklist", name: "Weekly Market Risk Checklist", tool: true,
      detail: "The upgraded Risk Observer Checklist: a wider weekly read of DOLA and FiRM's collateral, values audited before posting; first edition that day." }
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
  // The RWG's internal work, dates only (the documents themselves are not published): three rows of the chart,
  // each marked "Internal". The chart is drawn without them if the file is missing or cannot be read.
  const INTERNAL_URL = "reports/timeline_internal.json";
  let apiData = null, chart = null, chartKey = "", savedList = null, exploitsData = null, internalData = null;
  let chartRange = "all";                  // 6m | 1y | all: the visitor's choice, kept when the chart is drawn again

  // Drawn as soon as /api/reports and the saved list (same site) are in, so nothing waits for GitHub: until
  // GitHub's list arrives the documents come from the saved list. Drawn again, without animation, only if the
  // live list or a date found later changes what the chart shows.
  function drawChart() {
    const el = $("scope-timeline");
    if (!el) return;
    if (typeof window.renderScopeTimeline !== "function") { el.innerHTML = '<p class="note">The timeline could not be drawn.</p>'; return; }
    if (reportsFailed || !apiData) { el.innerHTML = '<p class="note">The timeline could not be drawn: the report directory did not load.</p>'; return; }
    const savedPaths = savedList && Array.isArray(savedList.paths) ? savedList.paths : [];
    const docGroups = groups || groupDocs(savedPaths);
    const docs = docGroups.reduce((a, g) => a.concat(g.docs), []);
    const props = proposals || proposalsOf(savedPaths);
    // A document or proposal the saved list dates but GitHub's list does not hold yet: on the chart only, at its
    // publication date, with no link.
    const have = new Set(docs.concat(props).map((d) => d.path));
    const later = savedPaths.filter((p) => isDoc(p) && published[p] && !have.has(p)).map(docFromPath);
    const laterDocs = later.filter((d) => d.kind !== "Proposal"), laterProps = later.filter((d) => d.kind === "Proposal");
    const known = docs.concat(laterDocs);
    const data = window.buildScopeTimelineData({
      weekly: (Array.isArray(apiData.weekly) ? apiData.weekly : []).map((w) => {
        const k = counts(w);
        return { date: w.date, observed: k.watched, changed: k.changed, unchanged: k.unchanged };
      }),
      collateral: Array.isArray(apiData.collateral) ? apiData.collateral : [],
      studies: STUDY,
      documents: docs.map((d) => ({ date: dated[d.path] || dateOf(d.path), name: d.title, label: d.label, published: !!published[d.path], own: !!dated[d.path], publishedOn: dated[d.path] ? published[d.path] || "" : "" }))
        .concat(laterDocs.map((d) => ({ date: dated[d.path] || published[d.path], name: d.title, label: d.label, published: true, pending: true, own: !!dated[d.path], publishedOn: dated[d.path] ? published[d.path] : "" })))
        .concat(PENDING_DOCS.filter((p) => !known.some((d) => p.match(d.path))).map((p) => ({ date: p.date, name: p.name, label: p.label, pending: true }))),
      // The FiRM Market Adjustments row: each mark opens its proposal on GitHub.
      adjustments: props.map((d) => ({ date: dateOf(d.path), label: d.label, href: d.url, published: !!published[d.path], defeated: d.defeated }))
        .concat(laterProps.map((d) => ({ date: published[d.path], label: d.label, published: true, pending: true, defeated: d.defeated }))),
      milestones: MILESTONES,
      exploits: exploitsData,
      internal: internalData
    });
    // The tiles for the work the chart shows beside the cards: the RWG's proposals and the three internal rows
    // (what the chart plots, so from January 2025). A tile with nothing to count stays hidden.
    const dates = (a) => (Array.isArray(a) ? a.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)).length : 0);
    const inl = internalData || {}, cl = inl.checklists || {};
    // plus: a count the page starts in January 2025 (the work itself began earlier) reads "33+".
    [["n-adj", props.length + laterProps.length, true], ["n-audits", dates(inl.audit_bench)], ["n-launches", dates(inl.launch_checklists)],
      ["n-checklists", dates(cl.weekly) + dates(cl.eom), true]].forEach(([id, n, plus]) => {
      const b = $(id);
      if (b) { b.textContent = n + (plus ? "+" : ""); b.parentNode.hidden = !n; }
    });
    const key = JSON.stringify(data);
    if (chart && key === chartKey) return;
    const redraw = !!chart;
    chartKey = key;
    if (chart) chart.destroy();
    chart = window.renderScopeTimeline(el, data, { animate: !redraw, tools: "number", toolsTitle: "RWG A.I. tools", toolsNote: "Showcase articles on these tools are coming soon.",
      range: chartRange, onRange: (r) => { chartRange = r; }, trend: 3 });
  }

  /* ======================= Find an asset ======================= */
  let cards = [], groups = null, proposals = null, query = "", reportsFailed = false;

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
    // The year groups: one with no match is hidden; while a search is on, the others are open (and go back after).
    document.querySelectorAll("#ra details.yr").forEach((d) => {
      d.hidden = !!q && !d.querySelector(".acard:not([hidden])");
      if (q) { if (!d.dataset.was) d.dataset.was = d.open ? "open" : "shut"; d.open = true; }
      else if (d.dataset.was) { d.open = d.dataset.was === "open"; delete d.dataset.was; }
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
      // The hero counts assessments & pre-screenings only: a blog post is listed in the section, not counted there.
      // "+": the list starts in January 2025; the RWG's earlier assessments are not in it.
      const nRa = groups.reduce((a, g) => a + g.docs.filter((d) => d.kind !== "Blog post").length, 0);
      $("n-ra").textContent = nRa ? nRa + "+" : "0";
      $("ra").innerHTML = groups.length ? raYears(groups) : '<p class="note">No documents could be listed.</p>';
    }
    applyFilter();
  }

  // The cards by the year of each card's newest document, newest year first and open; an earlier year opens on
  // its own line (the year). One year only: the cards with no line above them. A card with no dated document yet
  // stays with the newest year.
  function raYears(list) {
    const grid = (gs) => '<div class="agrid">' + gs.map(raCard).join("") + "</div>";
    const newest = list.reduce((y, g) => { const v = yearOf(g); return v > y ? v : y; }, "");
    const years = new Map();
    list.forEach((g) => { const y = yearOf(g) || newest; if (!years.has(y)) years.set(y, []); years.get(y).push(g); });
    if (years.size < 2) return grid(list);
    return [...years.keys()].sort().reverse().map((y) =>
      '<details class="older yr"' + (y === newest ? " open" : "") + "><summary>" + esc(y) + "</summary>" + grid(years.get(y)) + "</details>").join("");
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
    const year = target && target.closest ? target.closest("details") : null;
    if (year) year.open = true;                           // a link into a closed year: open it, then the jump lands
    if (target) setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
  trackNav();

  const reportsP = fetch("/api/reports", { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  // The saved list: its paths when GitHub cannot be reached, its dates always. null if it cannot be read.
  const fallbackP = fetch(FALLBACK_URL, { cache: "no-store" })
    .then((r) => { if (!r.ok) throw new Error("fallback " + r.status); return r.json(); }).catch(() => null);
  const raP = loadAssessmentPaths();
  const exploitsP = fetch(EXPLOITS_URL, { cache: "no-store" })
    .then((r) => { if (!r.ok) throw new Error("exploits " + r.status); return r.json(); })
    .then((j) => { exploitsData = j; }).catch(() => null);
  const internalP = fetch(INTERNAL_URL, { cache: "no-store" })
    .then((r) => { if (!r.ok) throw new Error("internal " + r.status); return r.json(); })
    .then((j) => { internalData = j; }).catch(() => null);
  // The saved list's dates, laid in once: the cards and the chart both read them.
  const datesP = fallbackP.then((saved) => {
    savedList = saved;
    published = cleanDates(saved && saved.published);
    dated = cleanDates(saved && saved.dated);
    uploaded = Object.assign({}, uploaded, cleanDates(saved && saved.uploaded));
    onChain = cleanChain(saved && saved.proposals);
  });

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

  // The chart needs nothing from GitHub to start: the reports, the saved list (its paths and dates) and the two
  // saved files.
  const chartP = Promise.all([reportsDone, datesP, exploitsP, internalP]).then(drawChart);

  Promise.all([raP, datesP]).then(([res]) => {
    groups = groupDocs(res.paths);
    proposals = proposalsOf(res.paths);
    $("ra-note").innerHTML = res.failed
      ? 'The list could not be loaded. <a href="' + REPO_URL + '" rel="noopener">Browse the repository on GitHub</a>.'
      : res.live ? "Listed live from the repository on GitHub."
        : "GitHub could not be reached, so this is the list saved on " + '<span class="nw">' + esc(res.asOf) + "</span>" + '. <a href="' + REPO_URL + '" rel="noopener">The repository</a> may hold newer documents.';
    return reportsDone.then(renderCards).then(() => chartP).then(drawChart)
      .then(() => loadDates(groups.reduce((a, g) => a.concat(g.docs.map((d) => d.path)), []).concat(proposals.map((d) => d.path))));
  });
})();
