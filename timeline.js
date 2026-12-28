/* RWG scope timeline: weekly checkups (assets watched, changed), risk assessments & pre-screenings, access control
   reports and FiRM market adjustments (the RWG's proposals) on one shared time axis, the RWG's internal work as three
   further rows (dates only), DeFi exploits per month as context and milestone markers (events and the RWG's tools). It is the
   second half of the page's opening:
   no visible headline (the hero above introduces it), a colour mark beside each row title instead of a legend, one
   small range control above it (6 months, 1 year, 2 years), the "RWG A.I. tools" key and "Show the data" under it.
   Plain JS, inline SVG, no library, no external resource.
   Styles: timeline.css (uses the site's CSS variables). Text is inserted with textContent only.

   Use:  var t = renderScopeTimeline(container, buildScopeTimelineData({ weekly, collateral, studies, documents,
         adjustments?, milestones, exploits?, internal? }), { title?, animate?, tools?, toolsTitle?, toolsNote?, range?, onRange?, trend? });
         t.destroy() before drawing it again. title = the figure's accessible name.
   - weekly:     { date, observed, changed, unchanged? } per weekly checkup (or /api/reports items with summary.stats);
                 observed = assets watched; a week given unchanged: null shows no "no change" count
   - collateral: the /api/reports "collateral" items; each is plotted at its study date, studies[basename]; an
                 asset with no study date falls back to its EARLIER report's scan date (assessed.reportDate), else
                 its only report's (report.reportDate)
   - studies:    { basename: "YYYY-MM-DD" }, each asset's access control study date
   - documents:  [{ date, name, label, published?, pending?, own?, publishedOn? }] (only dated ones are plotted; one
                 labelled "Parameter Refresh: ..." goes to the row "Parameter Refresh Assessments" instead). published: true = the
                 date is the document's publication date (else its upload date); pending: true = not yet on GitHub;
                 own: true = date is the date the document itself gives (publishedOn: its publication date, if known)
   - adjustments: [{ date, label, href?, published?, pending?, defeated? }], the RWG's proposals (label "Proposal N:
                 <title>"): the row "FiRM Market Adjustments". A mark with an href opens it: a click (on the mark or
                 its tooltip), Enter, or on a phone a second tap (the first shows its tooltip, which a tap also
                 opens); "Show the data" links each one. defeated: true = "Defeated" after its date (tooltip, table).
   - milestones: [{ date, label, detail }], the events and tools (launch: one such object, kept for older
                 callers); none is computed from the data. A milestone with
                 tool: true is one of the RWG's tools ({ short, name, detail }):
                 a filled diamond, its short name under the axis (opts.tools "label") or a number in a strip above
                 the chart (opts.tools "number"; "auto" = numbers on phones and under 900 px), and one row in the key under the
                 chart. A milestone with axis: false is listed in "Show the data" only.
   - exploits:   the saved DefiLlama file { read_utc, months: [{ month: "YYYY-MM", count, usd }] }: DeFi exploits per
                 month, context for the RWG's rows. One bar per month standing on the time axis, a tooltip per month.
                 The axis stays the RWG's own: only the months it shows are drawn. Without the file the chart is
                 drawn without this row. opts.trend (months, 2 or more; none by default) draws one thin line over
                 the bars: the rolling average of that many months ending with each month (months before
                 the range count too). The month in progress counts as far as it has run, from its 15th day
                 on: its stretch of the line is dashed and ends in an open point, and its average reads "to date".
                 The line has no visible name (the analyst, 2026-12-24): each month's tooltip and "Show the data"
                 give the average, and the drawing's own label reads it.
   - internal:   the saved file { checklists: { weekly: [dates], eom: [dates] }, audit_bench: [dates],
                 launch_checklists: [dates] }: dates only, nothing to open. Three dot rows, each marked
                 "Internal" under its title. Without the file: no such row.
   Range: opts.range "6m" | "1y" | "all" (default "all"); every row, the exploits, the milestones, the tools key and
   "Show the data" follow it. opts.onRange(id) is called when the visitor changes it. */
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var DAY = 864e5;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var ISO = /^\d{4}-\d{2}-\d{2}$/;
  var STRIP_H = [96, 128], BAR_W = 28;      // DeFi exploits: the highest bar on phones and on wide screens; the widest bar
  var RANGES = [{ id: "6m", label: "6 months", months: 6 }, { id: "1y", label: "1 year", months: 12 }, { id: "all", label: "2 years", months: 0 }];
  var OVERVIEW = 36;                       // a range of more months than this is an overview: a year axis, no line across the rows
                                           // (2 years, from January 2025, keeps its month axis through 2027)
  var OVERVIEW_PX = 16;                    // ... and so is a range with less room than this per month (px)
  var LABEL_GAP = 20;                      // two labels in one row stand at least this far apart, so they never read as one (px)
  var LABEL_CLEAR = 20;                    // a label left of its own line stays this far from another milestone's line (px)
  var TODATE_FROM = 15;                    // the month in progress enters the average from this day on (earlier, too little of it has run)
  var LINE_RISE = 12;                      // a milestone's line starts this far above the top gridline (px)
  var TOOL_GAP = 21;                       // numbered tools: the least distance between two numbers in the strip
  var uid = 0;

  function ts(iso) { return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.name || "").localeCompare(String(b.name || "")); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }
  function monthName(ym) { return MONTH[+ym.slice(5, 7) - 1] + " " + ym.slice(0, 4); }
  function s(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(tag, cls, text, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ---------- data ---------- */
  function buildScopeTimelineData(src) {
    src = src || {};
    var weekly = (src.weekly || []).map(function (w) {
      var st = (w.summary && w.summary.stats) || w;
      return { date: w.date, observed: +st.observed, changed: +st.changed, noUnchanged: w.unchanged === null };
    }).filter(function (w) { return ISO.test(w.date || "") && isFinite(w.observed) && w.observed > 0; }).sort(byDate);
    weekly.forEach(function (w) { if (!isFinite(w.changed) || w.changed < 0) w.changed = 0; if (w.changed > w.observed) w.changed = w.observed; });
    var top = 0;                             // a week that watched more assets than any week before it (over all weeks, not one range)
    weekly.forEach(function (w) { w.high = w.observed > top; if (w.high) top = w.observed; });

    var studies = src.studies || {};
    var reports = (src.collateral || []).map(function (c) {
      var r = c.report || {}, m = c.meta || {}, a = c.assessed || null;
      var study = studies[c.basename];
      var earlier = !!(a && ISO.test(a.reportDate || ""));
      var date = ISO.test(study || "") ? study : earlier ? a.reportDate : r.reportDate;
      return { date: date, name: m.asset || r.symbol || c.basename || "Report", study: ISO.test(study || "") };
    }).filter(function (r) { return ISO.test(r.date || ""); }).sort(byDate);

    var allDocs = (src.documents || []).filter(function (d) { return ISO.test(d.date || ""); }).sort(byDate);
    // The Parameter Refresh Assessments (the tool's own documents, labelled "Parameter Refresh: <market>") have a row of
    // their own (the analyst, 2026-12-27), so they leave the documents row and are plotted once.
    var isRefresh = function (d) { return /^Parameter Refresh\b/.test(d.label || ""); };
    var documents = allDocs.filter(function (d) { return !isRefresh(d); }), refreshes = allDocs.filter(isRefresh);
    // The RWG's proposals; a link only to a web page (https).
    var adjustments = (src.adjustments || []).filter(function (a) { return ISO.test(a.date || ""); }).map(function (a) {
      return { date: a.date, label: String(a.label || "Proposal"), href: /^https:\/\//.test(a.href || "") ? a.href : null, published: !!a.published, pending: !!a.pending, defeated: !!a.defeated };
    }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.label.localeCompare(b.label, "en", { numeric: true }); });

    // Nothing is computed here: the first weekly checkup is the date of the Weekly Access Control Checkup tool
    // (given with the other tools). No "first risk assessment" and no "N assets watched" milestone (the analyst's
    // word, 2026-12-24): the step label on the columns already shows the count.
    var milestones = [];
    (src.milestones || []).concat(src.launch ? [src.launch] : []).forEach(function (m) {
      if (m && ISO.test(m.date || "")) milestones.push(m);
    });
    milestones.sort(byDate);

    // DeFi exploits per month (DefiLlama, saved on the site). The month the file was read in is a part month.
    var ex = src.exploits || {};
    var read = /^\d{4}-\d{2}-\d{2}/.test(ex.read_utc || "") ? ex.read_utc.slice(0, 10) : "";
    var exploits = (Array.isArray(ex.months) ? ex.months : []).filter(function (m) {
      return m && /^\d{4}-\d{2}$/.test(m.month || "") && isFinite(+m.count) && +m.count >= 0;
    }).map(function (m) {
      return { month: m.month, count: +m.count, usd: m.usd != null && isFinite(+m.usd) ? +m.usd : null, toDay: read.slice(0, 7) === m.month ? +read.slice(8, 10) : 0 };
    }).sort(function (a, b) { return a.month < b.month ? -1 : 1; });

    // Internal work: dates only (the documents themselves are not published). One row per kind; head = the title
    // as it stands left of the plot ("\n" where it may break).
    var inl = src.internal || {}, cl = inl.checklists || {};
    function days(a, extra) {
      return (Array.isArray(a) ? a : []).filter(function (d) { return typeof d === "string" && ISO.test(d); })
        .map(function (d) { var o = { date: d }; if (extra) o[extra] = true; return o; });
    }
    var internal = [
      { key: "checklists", title: "Risk Observer Checklists", one: "Risk Observer Checklist", items: days(cl.weekly).concat(days(cl.eom, "eom")).sort(byDate) },
      { key: "audits", title: "A.I. Audit Bench", one: "A.I. Audit Bench", items: days(inl.audit_bench).sort(byDate) },
      { key: "launches", title: "Production Integrity Checklists", head: "Production Integrity\nChecklists", one: "Production Integrity Checklist", items: days(inl.launch_checklists).sort(byDate) }
    ].filter(function (r) { return r.items.length; });
    return { weekly: weekly, documents: documents, refreshes: refreshes, reports: reports, adjustments: adjustments, milestones: milestones, exploits: exploits, exploitsRead: read, internal: internal };
  }

  var SRC_URL = "https://defillama.com/hacks";
  function monthOf(e) {                    // "November 2026"; the month the file was read in: "1 to 24 December 2026"
    return (e.toDay ? "1 to " + e.toDay + " " : "") + monthName(e.month);
  }
  function money(v) {
    if (v == null) return "";
    var a = Math.abs(v), f = function (n, u) { return "$" + (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)) + u; };
    return a >= 1e9 ? f(a / 1e9, "B") : a >= 1e6 ? f(a / 1e6, "M") : a >= 1e3 ? f(a / 1e3, "K") : "$" + Math.round(a);
  }
  // Positions at least gap apart, in the same order, each as near its own x as its neighbours allow (lo..hi).
  function spread(xsIn, gap, lo, hi) {
    var cl = xsIn.map(function (x) { return { xs: [x], c: x }; });
    function fit(c) {
      var w = (c.xs.length - 1) * gap, mean = c.xs.reduce(function (a, b) { return a + b; }, 0) / c.xs.length;
      c.c = Math.max(lo + w / 2, Math.min(hi - w / 2, mean));
    }
    cl.forEach(fit);
    for (var again = true; again;) {
      again = false;
      for (var i = 0; i < cl.length - 1; i++) {
        var a = cl[i], b = cl[i + 1];
        if ((b.c - (b.xs.length - 1) * gap / 2) - (a.c + (a.xs.length - 1) * gap / 2) < gap - 0.01) {
          a.xs = a.xs.concat(b.xs); fit(a); cl.splice(i + 1, 1); again = true; break;
        }
      }
    }
    var out = [];
    cl.forEach(function (c) { var l = c.c - (c.xs.length - 1) * gap / 2; c.xs.forEach(function (_, k) { out.push(l + k * gap); }); });
    return out;
  }

  /* ---------- render ---------- */
  function renderScopeTimeline(container, data, opts) {
    opts = opts || {};
    var reduce = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var toolMode = opts.tools === "number" || opts.tools === "auto" ? opts.tools : "label";
    var onAxis = function (m) { return m.axis !== false; };
    var all = [].concat(data.weekly, data.documents, data.refreshes || [], data.reports, data.adjustments || [], data.milestones.filter(onAxis),
      (data.internal || []).reduce(function (a, r) { return a.concat(r.items); }, [])).map(function (x) { return x.date; }).sort();
    if (!all.length) { container.textContent = "No data for the timeline."; return { destroy: function () {}, redraw: function () {}, range: function () { return null; } }; }
    var first = all[0], last = all[all.length - 1];
    var LY = +last.slice(0, 4), LM = +last.slice(5, 7) - 1;
    var T0 = Date.UTC(+first.slice(0, 4), +first.slice(5, 7) - 1, 1);
    var T1 = Date.UTC(LY, LM + 1, 1);                                    // first day after the last month

    /* The exploits' rolling average: the mean of the trendN months ending with a month. Months before the
       range count (the saved file reaches back further than the axis); a month the file does not list within its
       span had no exploit. No value where the file does not reach back far enough. The month in progress (the
       part month, always the last) counts as far as it has run, from its 15th day on: its value is "to date".
       Before that it has no value (a few days counted as a whole month would pull the line down for no reason),
       and the line ends at the last whole month. */
    var trendN = opts.trend >= 2 ? Math.round(opts.trend) : 0;
    var trendName = trendN + "-month average";
    var xCount = {}, xPart = {}, xFirst = data.exploits && data.exploits.length ? data.exploits[0].month : "";
    (data.exploits || []).forEach(function (e) { xCount[e.month] = e.toDay ? null : e.count; if (e.toDay >= TODATE_FROM) xPart[e.month] = e.count; });
    function trendOf(ym) {
      if (!trendN || !xFirst) return null;
      for (var k = 0, sum = 0; k < trendN; k++) {
        var mk = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1 - k, 1)).toISOString().slice(0, 7);
        if (mk < xFirst) return null;
        if (xCount[mk] === null) { if (k || xPart[mk] == null) return null; sum += xPart[mk]; }   // the part month counts only as its own month
        else sum += xCount[mk] || 0;
      }
      return sum / trendN;
    }
    function avgText(a, e) { return a.toFixed(1) + (e && e.toDay ? " (to date)" : ""); }

    /* The view: what one range shows. Every row, the exploits, the milestones and the tools follow it. A range
       reaches back from the last month with any mark; "2 years" (everything listed) starts at the first. */
    function viewOf(id) {
      var rg = RANGES.filter(function (r) { return r.id === id; })[0] || RANGES[RANGES.length - 1];
      var t0 = rg.months ? Math.max(T0, Date.UTC(LY, LM - rg.months + 1, 1)) : T0;
      var inR = function (x) { var t = ts(x.date); return t >= t0 && t < T1; };
      var v = { id: rg.id, t0: t0, t1: T1, W: data.weekly.filter(inR), D: data.documents.filter(inR), P: (data.refreshes || []).filter(inR), R: data.reports.filter(inR), A: (data.adjustments || []).filter(inR), Mall: data.milestones.filter(inR) };
      v.M = v.Mall.filter(onAxis);
      v.tools = v.M.filter(function (m) { return m.tool; });
      v.I = (data.internal || []).map(function (r) { return { key: r.key, title: r.title, head: r.head, one: r.one, items: r.items.filter(inR) }; })
        .filter(function (r) { return r.items.length; });
      v.X = (data.exploits || []).filter(function (e) { var t = ts(e.month + "-01"); return t >= t0 && t < T1; });
      v.XA = v.X.map(function (e) { return trendOf(e.month); });
      v.trendName = trendN ? trendName : "";
      var d0 = new Date(t0);
      v.months = (LY - d0.getUTCFullYear()) * 12 + LM - d0.getUTCMonth() + 1;
      v.overview = v.months > OVERVIEW;
      v.from = iso(t0); v.to = iso(T1 - DAY);
      return v;
    }
    function summaryOf(v) {
      var W = v.W, D = v.D, R = v.R, A = v.A, X = v.X, DU = D.filter(function (d) { return !d.pending; });
      var hi = X.reduce(function (m, e) { return !m || e.count > m.count ? e : m; }, null);
      return "Timeline from " + monthName(v.from) + " to " + monthName(v.to) + ". "
        + (W.length ? plural(W.length, "weekly checkup") + " from " + W[0].date + " to " + W[W.length - 1].date + "; assets watched grew from "
          + W[0].observed + " to " + W[W.length - 1].observed + ". " : "")
        + (D.length ? "Risk assessments & pre-screenings: " + plural(D.length, "document") + ", from " + D[0].date + " to " + D[D.length - 1].date
          + (DU.length < D.length ? ", " + (D.length - DU.length) + " of them not yet on GitHub" : "") + ". " : "")
        + (v.P.length ? plural(v.P.length, "parameter refresh assessment") + ", from " + v.P[0].date + " to " + v.P[v.P.length - 1].date
          + (v.P.some(function (d) { return d.pending; }) ? ", " + v.P.filter(function (d) { return d.pending; }).length + " of them not yet on GitHub" : "") + ". " : "")
        + (R.length ? plural(R.length, "access control study", "access control studies") + ", one per asset at its study date, from " + R[0].date + " to " + R[R.length - 1].date + ". " : "")
        + (A.length ? "FiRM Market Adjustments: " + plural(A.length, "RWG proposal") + ", from " + A[0].date + " to " + A[A.length - 1].date + ". " : "")
        + v.I.map(function (r) { return r.title + " (internal): " + r.items.length + ", from " + r.items[0].date + " to " + r.items[r.items.length - 1].date + ". "; }).join("")
        + (v.Mall.length ? "Milestones: " + v.Mall.map(function (m) { return m.label + " " + m.date; }).join("; ") + "." : "")
        + (X.length ? " DeFi exploits per month, counted by DefiLlama: " + (X.length <= 12
          ? X.map(function (e) { return e.count + (e.toDay ? " to date in " : " in ") + MONTH[+e.month.slice(5, 7) - 1]; }).join(", ")
          : X[0].count + " in " + monthName(X[0].month) + ", " + X[X.length - 1].count + (X[X.length - 1].toDay ? " to date in " : " in ") + monthName(X[X.length - 1].month) + ", the most " + hi.count + " in " + monthName(hi.month)) + "." : "")
        + (function () {
          var k = v.XA.map(function (a, i) { return a == null ? -1 : i; }).filter(function (i) { return i >= 0; });
          if (k.length < 2) return "";
          var a = k[0], b = k[k.length - 1];
          return " Their " + trendName + ": " + avgText(v.XA[a]) + " in " + monthName(X[a].month) + ", " + avgText(v.XA[b], X[b]) + " in " + monthName(X[b].month) + ".";
        })();
    }
    var V = viewOf(opts.range);

    container.textContent = "";
    var fig = h("figure", "st", null, container);

    // No visible headline (the analyst's word, 2026-12-24): the hero above introduces the chart. The figure keeps
    // an accessible name; the drawing's own label (below) reads every value.
    fig.setAttribute("aria-label", opts.title || "Coverage timeline");

    /* The range: one small segmented control, native radio buttons (Tab reaches the group, the arrow keys move). */
    var bar = h("div", "st-bar", null, fig);
    var grp = h("div", "st-range", null, bar);
    grp.setAttribute("role", "radiogroup");
    grp.setAttribute("aria-label", "Time range");
    var radioName = "st-range-" + (++uid);
    RANGES.forEach(function (r) {
      var lab = h("label", null, null, grp);
      var inp = h("input", null, null, lab);
      inp.type = "radio"; inp.name = radioName; inp.value = r.id; inp.checked = r.id === V.id;
      h("span", null, r.label, lab).setAttribute("data-t", r.label);
      inp.addEventListener("change", function () { if (inp.checked) setRange(r.id); });
    });

    var plot = h("div", "st-plot", null, fig);
    plot.tabIndex = 0;
    plot.setAttribute("role", "group");
    // The how-to lives here only (no visible hint line under the chart).
    plot.setAttribute("aria-label", "Timeline marks. Hover or tap a mark for its details; with the keyboard, use the arrow keys to move between marks, Enter to open a proposal and Escape to close.");
    var tip = h("div", "st-tip", null, plot);
    tip.hidden = true;
    var key = h("div", "st-tools", null, fig);
    var live = h("div", "sr-only", null, fig);
    live.setAttribute("aria-live", "polite");
    var det = h("details", "st-table", null, fig);
    h("summary", null, "Show the data", det);
    var detBody = h("div", null, null, det);
    function fill() {                       // the parts under the drawing that follow the range
      toolKey(key, V.tools, opts.toolsTitle || "RWG A.I. tools", opts.toolsNote);
      dataTables(detBody, data, V);
    }
    fill();

    // Final state at once: reduced motion, a redraw (opts.animate === false), no IntersectionObserver, or an
    // automated browser (a static capture may be taken before the chart scrolls into view).
    var still = reduce || opts.animate === false || !("IntersectionObserver" in root) || !!(root.navigator && root.navigator.webdriver);
    var state = { animated: still, marks: [], lanes: [], active: null, width: 0, svg: null, src: null };

    function setRange(id) {
      if (id === V.id) return;
      V = viewOf(id);
      fill();
      state.width = 0;
      draw();
      if (typeof opts.onRange === "function") opts.onRange(V.id);
    }

    function draw() {
      var width = Math.floor(plot.clientWidth);
      if (!width || width === state.width) return;
      state.width = width;
      if (state.svg) state.svg.remove();
      if (state.src) { state.src.remove(); state.src = null; }
      hideTip();
      state.marks = []; state.lanes = []; state.active = null;
      var W = V.W, D = V.D, R = V.R, M = V.M, X = V.X, tools = V.tools, t0 = V.t0, t1 = V.t1;
      var compact = width < 640;
      fig.classList.toggle("st-narrow", compact);
      fig.classList.toggle("st-mid", !compact && width < 900);
      var x0 = compact ? 24 : 204, x1 = width - (compact ? 8 : 14);
      var xs = function (d) { return x0 + (ts(d) - t0) / (t1 - t0) * (x1 - x0); };
      var pxDay = (x1 - x0) / ((t1 - t0) / DAY), pxMonth = (x1 - x0) / V.months;
      // An overview also where the months are too narrow for lines across the rows (2 years on a phone: the
      // milestones' lines would crowd every row).
      var overview = V.overview || pxMonth < OVERVIEW_PX;
      // 2 years, and any range with too little room per day (under 2 px): dots stack per month, one mark per
      // document still (by day, most dots would have to stack with their neighbours).
      var dense = pxDay < 2 || V.id === "all";
      var delay = function (x, plus) { return Math.round((x - x0) / (x1 - x0) * 1100 + (plus || 0)) + "ms"; };
      var numOf = function (m) { return tools.indexOf(m) + 1; };

      // st-pre goes on at creation: text is measured during the draw, which computes styles, and a class added
      // afterwards would start a transition the wrong way.
      var svg = s("svg", { class: state.animated ? "st-svg" : "st-svg st-pre", width: width, role: "img", "aria-label": summaryOf(V) }, null);
      plot.insertBefore(svg, tip);
      state.svg = svg;
      var gBack = s("g", { class: "st-back" }, svg);      // gridlines, milestone lines
      var gData = s("g", { class: "st-data" }, svg);
      var gText = s("g", { class: "st-text" }, svg);
      var y = 6;

      /* Milestone labels, laid out before anything is drawn: whether the tools' short names fit under the axis
         decides whether the tools are numbered instead (a strip of numbers above the chart, the key numbered).
         A label sits right of its own line; left of it where that alone leaves no room; on a phone also against
         the right edge or under its line. The fewest rows win in which no label touches another label or
         another milestone's line, and no label left of its own line stands just right of another's line (it
         would read as that line's label). */
      function measure(list) {
        return list.slice().reverse().map(function (ms) {
          var x = xs(ms.date);
          var t = s("text", { class: ms.tool ? "st-ml st-mlt" : "st-ml" }, gText, ms.tool ? (ms.short || ms.label) : ms.label);
          var w = t.getComputedTextLength();
          var cands = [["start", x + 8, x + 8 + w]];
          if (compact && x + 8 + w > width) cands.push(["clamp", width - w, width]);
          cands.push(["end", x - 8 - w, x - 8]);
          if (compact) { var ul = Math.max(0, Math.min(width - w, x - w / 2)); cands.push(["under", ul, ul + w]); }
          return { ms: ms, x: x, t: t, w: w, cands: cands.filter(function (c) { return c[1] >= 0 && c[2] <= width; }) };
        });
      }
      // Is the line at x just left of a label that stands left of its own line? (That label would read as x's.)
      function misread(lab, x) { return lab.anchor === "end" && x < lab.l && lab.l - x < LABEL_CLEAR; }
      function clear(a, b) {
        if (a.row === b.row) return (a.r + LABEL_GAP < b.l || a.l - LABEL_GAP > b.r) && !misread(a, b.x) && !misread(b, a.x);
        var up = a.row < b.row ? a : b, low = up === a ? b : a;       // low's line crosses up's row
        return (low.x < up.l - 6 || low.x > up.r + 6) && !misread(up, low.x);
      }
      // side: "start" = every label right of its line; "mostly" = right of its line, and only a label with no
      // room there (one near the right edge) left of it; none = any place the label fits.
      function places(it, side) {
        if (!side) return it.cands;
        var right = it.cands.filter(function (c) { return c[0] === "start"; });
        return side === "start" || right.length ? right : it.cands.filter(function (c) { return c[0] === "end"; });
      }
      function solve(L, maxRows, side) {
        var out = [], nodes = 0;
        function go(i) {
          if (i === L.length) return true;
          if (++nodes > 40000) return false;
          var cs = places(L[i], side);
          for (var a = 0; a < cs.length; a++) for (var row = 0; row < maxRows; row++) {
            var c = { x: L[i].x, row: row, anchor: cs[a][0], l: cs[a][1], r: cs[a][2] };
            if (out.every(function (p) { return clear(p, c); })) { out.push(c); if (go(i + 1)) return true; out.pop(); }
          }
          return false;
        }
        return go(0) ? out : null;
      }
      function layout(list) {
        var L = measure(list), sol = null, n;
        // Wide screens: every label right of its line (a tidy staircase) while that takes four rows or fewer; then
        // the same with the labels that have no room there left of their lines.
        if (!compact) ["start", "mostly"].forEach(function (side) {
          for (n = 1; n <= Math.min(4, L.length) && !sol; n++) sol = solve(L, n, side);
        });
        for (n = 1; n <= L.length && !sol; n++) sol = solve(L, n, null);
        return { L: L, sol: sol };
      }
      // "auto": numbers on phones and on mid widths (a plot under 900 px), where the tools' full names crowd.
      var numbered = tools.length > 0 && (toolMode === "number" || (toolMode === "auto" && (compact || width < 900)));
      var lay = null;
      if (!numbered) {
        lay = layout(M);
        // No room for the names, or more than four rows of them: numbers instead.
        if (tools.length && (!lay.sol || lay.sol.some(function (c) { return c.row > 3; }))) { lay.L.forEach(function (it) { it.t.remove(); }); lay = null; numbered = true; }
      }
      if (!lay) lay = layout(M.filter(function (ms) { return !ms.tool; }));
      if (!lay.sol) lay.sol = lay.L.map(function (it, i) {          // last resort: a row each, kept inside the width
        var l = Math.max(0, Math.min(width - it.w, it.x + 8));
        return { x: it.x, row: i, anchor: "under", l: l, r: l + it.w };
      });
      key.classList.toggle("st-tools-n", numbered);
      fig.setAttribute("data-tools", numbered ? "number" : "label");
      fig.setAttribute("data-range", V.id);
      /* Numbered tools, the spacing rule: two numbers never touch. Where the dates are closer than a number is wide
         (a long range on a phone), the numbers move apart in their strip, in date order, each joined to its own
         date by a short line. */
      var toolX = tools.map(function (ms) { return xs(ms.date); });
      var toolAt = numbered ? spread(toolX, TOOL_GAP, 10, width - 10) : toolX;
      var lead = numbered && (overview || toolAt.some(function (x, i) { return Math.abs(x - toolX[i]) > 0.5; }));

      // Lines of a title or subtitle ("\n" marks where it may break). On phones it is one line when it fits.
      var IND = 17;                            // row titles start right of their colour mark
      function lines(text, cls) {
        var parts = String(text).split("\n");
        if (!compact || parts.length === 1) return compact ? [parts.join(" ")] : parts;
        var t = s("text", { x: 0, y: -50, class: cls }, gText, parts.join(" "));
        var fits = t.getComputedTextLength() <= width - IND - 4;
        t.remove();
        return fits ? [parts.join(" ")] : parts;
      }
      // The row's colour mark, beside the first line of its title: it stands in for a legend.
      function swatch(key, yy) {
        var g = s("g", { class: "st-sw", "aria-hidden": "true" }, gText);
        if (key === "weekly") {
          s("path", { d: colPath(1, yy - 11, 9, 5, 2), class: "st-f-weekly-soft" }, g);
          s("rect", { x: 1, y: yy - 5, width: 9, height: 6, class: "st-f-weekly" }, g);
        } else if (key === "exploits") s("path", { d: colPath(1, yy - 11, 9, 12, 2), class: "st-f-exploits" }, g);
        else s("circle", { cx: 5.5, cy: yy - 4.5, r: 4.5, class: "st-f-" + key }, g);
      }
      function laneHead(key, title, sub, withKey) {     // phones: the head sits above its lane
        if (!compact) return;
        lines(title, "st-lt").forEach(function (l, i) { if (!i) swatch(key, y + 13); s("text", { x: IND, y: y + 13, class: "st-lt" }, gText, l); y += 18; });
        if (sub) lines(sub, "st-ls").forEach(function (l) { s("text", { x: IND, y: y + 12, class: "st-ls" }, gText, l); y += 16; });
        if (withKey) { legendKey(IND, y + 12); y += 18; }
        y += 8;
      }
      function sideHeight(title, sub, withKey) {
        return 14 + (lines(title).length - 1) * 18 + (sub ? 4 + lines(sub).length * 16 : 0) + (withKey ? 22 : 0) + 4;
      }
      function sideHead(lane, title, sub, withKey) {  // wide screens: the head sits left of its lane
        if (compact) return;
        var ty = lane.top + 14;
        swatch(lane.key, ty);
        lines(title).forEach(function (l, i) { s("text", { x: IND, y: ty + i * 18, class: "st-lt" }, gText, l); });
        ty += (lines(title).length - 1) * 18;
        if (sub) lines(sub).forEach(function (l, i) { s("text", { x: IND, y: ty + 20 + i * 16, class: "st-ls" }, gText, l); });
        if (sub) ty += 4 + lines(sub).length * 16;
        if (withKey) legendKey(IND, ty + 22);
      }
      // The one key the columns need: the solid part is the assets whose access controls changed that week (the full
      // column is the line under the row title, "Assets watched"); the rest of the column is the assets with no change.
      function legendKey(x, yy) {
        var g = s("g", { class: "st-key" }, gText);
        s("rect", { x: x, y: yy - 9, width: 10, height: 10, rx: 2, class: "st-f-weekly" }, g);
        s("text", { x: x + 15, y: yy, class: "st-ls" }, g, "access control changes");
      }

      // "Source: DefiLlama" is a real link, so it is HTML laid over the drawing (the drawing itself is one image
      // to assistive technology). Its text baseline sits at yy; right = true sets it against the right edge.
      function sourceLink(x, yy, right) {
        var e = h("span", "st-src", "Source: ", plot);
        var a = h("a", null, "DefiLlama", e); a.href = SRC_URL; a.rel = "noopener";
        e.style.top = (yy - 12) + "px";
        if (right) e.style.right = "0px"; else e.style.left = x + "px";
        state.src = e;
      }

      // The first row's plot begins here. Numbered tools: one strip above it holds the numbers, clear of the
      // labels under it (and of the short lines that join moved numbers to their dates).
      var stripY = 0, yTop = -1, yLine = 0;
      function plotTop(pad) {
        if (yTop >= 0) return;
        if (numbered) { stripY = y + 11; y += 24 + (lead ? 12 : 0); }
        yTop = y; yLine = y + (pad || 0);
      }

      /* The weekly row: one column per weekly checkup, height = assets watched, solid part = changed. */
      function weeklyLane() {
        if (!W.length) return;
        if (yTop >= 0) y += compact ? 22 : 26;
        var lane = { key: "weekly", marks: [] };
        laneHead("weekly", "Weekly Access Control\nCheckups", "Assets watched", true);
        var scopeH = compact ? 112 : 150, labelPad = 22;
        plotTop(labelPad);
        lane.top = y; y += labelPad;
        var yTopPlot = y;
        var maxObs = W.reduce(function (m, w) { return Math.max(m, w.observed); }, 0);
        // The scale ends above the highest count: a full column never stands on the top line, and its label has room.
        var yMax = Math.max(4, Math.ceil((maxObs + 1) / 4) * 4);
        var base = y + scopeH;
        lane.base = base;
        var yv = function (v) { return base - v / yMax * scopeH; };
        for (var tv = 0; tv <= yMax; tv += 4) {
          s("line", { x1: x0, x2: x1, y1: yv(tv), y2: yv(tv), class: tv === 0 ? "st-base" : "st-grid" }, gBack);
          s("text", { x: x0 - 8, y: yv(tv) + 4, class: "st-tick", "text-anchor": "end" }, gText, String(tv));
        }
        // A column takes most of its week; where a week is under 5px wide the columns touch and read as one shape.
        var slot = 7 * pxDay, tight = slot < 5;
        var cw = tight ? slot : Math.max(3, Math.min(22, Math.round(slot * 0.62)));
        var rad = tight ? 0 : cw >= 10 ? 4 : 2;
        var stepLabels = [];
        W.forEach(function (w) {
          var cx = xs(w.date), xl = cx - cw / 2;
          var g = s("g", { class: "st-col st-mark" }, gData);
          g.style.transitionDelay = delay(cx);
          var hc = (w.changed / yMax) * scopeH, ht = (w.observed / yMax) * scopeH;
          var unchanged = w.observed - w.changed;
          // The 2px surface gap is carved from the upper part, so the column's total height stays exact.
          if (unchanged > 0) {
            var uTop = base - ht, uBot = w.changed > 0 ? base - hc - 2 : base;
            s("path", { d: colPath(xl, uTop, cw, uBot - uTop, rad), class: "st-f-weekly-soft" }, g);
            s("path", { d: capPath(xl, uTop, cw, rad), class: "st-cap" }, g);   // the watched count in strong ink
          }
          if (w.changed > 0) s("path", { d: colPath(xl, base - hc, cw, hc, unchanged > 0 ? 0 : rad), class: "st-f-weekly" }, g);
          s("rect", { x: cx - slot / 2, y: yTopPlot - labelPad, width: slot, height: base - yTopPlot + labelPad, class: "st-hit" }, g);
          lane.marks.push({ lane: "weekly", x: cx, y: base - ht, base: base, node: g, item: w,
            tip: { value: plural(w.observed, "asset") + " watched", key: "weekly",
              line: w.noUnchanged ? w.changed + " changed" : w.changed + " changed \u00b7 " + unchanged + " no change",
              foot: "Weekly checkup \u00b7 " + w.date } });
          if (w.high) stepLabels.push({ x: cx, y: base - ht, v: w.observed });
        });
        // Labels where the watched count reaches a new high; when two collide, the later (higher) one stays.
        var kept = [];
        stepLabels.forEach(function (l) {
          var t = s("text", { x: l.x, y: l.y - 7, class: "st-step st-fade", "text-anchor": "middle" }, gText, String(l.v));
          t.style.transitionDelay = delay(l.x, 380);   // as its column arrives
          l.node = t; l.w = t.getComputedTextLength();
          var prev = kept[kept.length - 1];
          if (prev && l.x - l.w / 2 < prev.x + prev.w / 2 + 6) { prev.node.remove(); kept.pop(); }
          kept.push(l);
        });
        sideHead(lane, "Weekly Access Control\nCheckups", "Assets watched", true);
        state.lanes.push(lane);
        y = base;
      }

      /* The dot rows: dots on a baseline, one per document, asset or proposal. A dot stands at its day; dots too
         close to stand side by side (the same day, or days less than a dot apart) stack in one column at their
         mean position. At 2 years, and where a day is under 2 px wide, the dots of one month stack over that month
         instead (smaller where the months are narrow). Either way each stays one whole mark. */
      function dotLane(key, title, sub, items, tipOf) {
        if (!items.length) return;
        if (yTop >= 0) y += compact ? 22 : 26;
        var ln = { key: key, marks: [] };
        laneHead(key, title, sub, false);
        plotTop(0);
        var r = dense ? Math.max(2, Math.min(4.5, pxMonth / 2 - 0.5)) : 5, step = 2 * r + 1;
        var ring = r >= 4 ? 2 : r >= 2.5 ? 1 : 0.5;
        // The columns, in date order (the items come sorted): one per month (dense), else a run of dots each less
        // than step from the one before it. Every dot of a column has the column's x.
        var cols = [], levels = 0;
        items.forEach(function (it) {
          var x = xs(it.date), bin = it.date.slice(0, 7), c = cols[cols.length - 1];
          if (dense) { var a = ts(bin + "-01"), d = new Date(a); x = (xs(iso(a)) + xs(iso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)))) / 2; }
          if (c && (dense ? c.bin === bin : x - c.last < step)) c.items.push(it);
          else cols.push(c = { bin: bin, items: [it], sum: 0 });
          c.last = x; c.sum += x;
          levels = Math.max(levels, c.items.length);
        });
        var placed = [];
        cols.forEach(function (c) {
          var x = dense ? c.last : c.sum / c.items.length;
          c.items.forEach(function (it, lv) { placed.push({ it: it, x: x, lv: lv }); });
        });
        var hgt = Math.max(compact ? 30 : 46, 14 + levels * step, compact ? 0 : sideHeight(title, sub, false));
        ln.top = y; ln.base = y + hgt;
        s("line", { x1: x0, x2: x1, y1: ln.base, y2: ln.base, class: "st-base" }, gBack);
        placed.forEach(function (p) {
          var cy = ln.base - r - 3 - p.lv * step;
          var g = s("g", { class: "st-dot st-mark" }, gData);
          g.style.transitionDelay = delay(p.x);
          s("circle", { cx: p.x, cy: cy, r: r, "stroke-width": ring, class: "st-f-" + key + " st-ring" }, g);
          ln.marks.push({ lane: key, x: p.x, y: cy, node: g, item: p.it, tip: tipOf(p.it), href: p.it.href || null });
        });
        ln.marks.sort(function (a, b) { return a.x - b.x || b.y - a.y; });
        y = ln.base;
        sideHead(ln, title, sub, false);
        state.lanes.push(ln);
        return ln;
      }
      /* The rows: the weekly columns on top (the one row with a scale: the headline panel), then the dot rows
         newest first: the row whose first mark is the most recent stands highest and the longest-running one at
         the bottom, next to the time axis, so the chart reads as layers added over time. The order comes from
         every mark there is, not from the range shown, so it is the same at every range. */
      function firstOf(list) { return list && list.length ? list[0].date : ""; }
      // A document's tooltip: its asset, what it is, and its date (its own date where the chart plots that).
      function docTip(key) {
        return function (d) {
          return { value: d.name, key: key, line: d.label || "Document",
            foot: d.own ? "Dated \u00b7 " + d.date + (d.publishedOn ? " \u00b7 published " + d.publishedOn : "")
              : (d.published ? "Published" : d.pending ? "Dated" : "Uploaded") + " \u00b7 " + d.date + (d.pending ? " \u00b7 not yet on GitHub" : "") };
        };
      }
      var laneRows = [
        { first: "9999", draw: weeklyLane },
        { first: firstOf(data.documents), draw: function () { dotLane("documents", "Risk assessments &\npre-screenings", null, D, docTip("documents")); } },
        { first: firstOf(data.refreshes), draw: function () { dotLane("refreshes", "Parameter Refresh\nAssessments", null, V.P, docTip(null)); } },
        { first: firstOf(data.reports), draw: function () {
          dotLane("reports", "Access control reports", "Study date of each asset", R, function (r) {
            return { value: r.name, key: "reports", line: r.study ? "Access control study" : "Report", foot: (r.study ? "Study date" : "Scanned") + " \u00b7 " + r.date };
          });
        } },
        // The RWG's proposals: a row of their own (the analyst, 2026-12-24), each mark a link to its proposal.
        { first: firstOf(data.adjustments), draw: function () {
          dotLane("adjustments", "FiRM Market Adjustments", null, V.A, function (a) {
            return { value: a.label, key: null, line: "", go: !!a.href,
              foot: (a.published ? "Proposed" : "Uploaded") + " \u00b7 " + a.date + (a.defeated ? " \u00b7 Defeated" : "") + (a.pending ? " \u00b7 not yet on GitHub" : "") };
          });
        } }
      ].concat((data.internal || []).map(function (all) {
        // The internal rows: drawn as the other dot rows are, one colour per kind of work, "Internal" under each
        // title. Dates only: a dot has a tooltip and nothing to open.
        return { first: firstOf(all.items), draw: function () {
          var row = V.I.filter(function (r) { return r.key === all.key; })[0];
          if (row) dotLane(row.key, row.head || row.title, "Internal", row.items, function (it) {
            return { value: row.one, key: null, line: it.eom ? "End of month" : "", foot: "Internal \u00b7 " + it.date };
          });
        } };
      }));
      laneRows.sort(function (p, q) { return p.first < q.first ? 1 : p.first > q.first ? -1 : 0; });
      laneRows.forEach(function (r) { r.draw(); });

      /* DeFi exploits: one bar per month standing on the time axis (the axis is its baseline), one tone. Tall
         enough that the volume reads; the highest month fills the height. Every bar carries its count; where the
         counts would crowd (an overview, a year on a small phone) only the highest does. */
      var axisY = y + 16;
      if (X.length) {
        y += compact ? 34 : 46;                // the context row stands apart from the RWG's own rows
        var XA = V.XA, hasTrend = XA.filter(function (a) { return a != null; }).length > 1;
        var maxX = Math.max(X.reduce(function (m, e) { return Math.max(m, e.count); }, 0), hasTrend ? Math.max.apply(null, XA.map(function (a) { return a || 0; })) : 0) || 1;
        var peak = X.reduce(function (m, e) { return !m || e.count > m.count ? e : m; }, null);
        var xln = { key: "exploits", marks: [] };
        var stripH = compact ? STRIP_H[0] : STRIP_H[1], xPad = 18;      // xPad: room for the count on the highest bar
        if (compact) {
          swatch("exploits", y + 13);
          s("text", { x: IND, y: y + 13, class: "st-lt" }, gText, "DeFi exploits");
          sourceLink(0, y + 13, true);
          y += 18 + 8;
        }
        plotTop(0);
        xln.top = y; xln.base = y + stripH + xPad;
        if (!compact) {
          swatch("exploits", xln.top + 14);
          s("text", { x: IND, y: xln.top + 14, class: "st-lt" }, gText, "DeFi exploits");
          sourceLink(IND, xln.top + 34, false);
        }
        var gx = s("g", { class: "st-x" }, gData);
        var everyCount = !overview && pxMonth >= 26;
        var centre = function (e) {
          var ta = ts(e.month + "-01"), dm = new Date(ta), tb = Date.UTC(dm.getUTCFullYear(), dm.getUTCMonth() + 1, 1);
          return (xs(iso(ta)) + xs(iso(tb))) / 2;
        };
        /* The rolling average: one thin line through the months' centres, on the bars' own scale, over the bars
           (a hairline of the page's colour on each side keeps it whole where it crosses a bar). No name beside it.
           pts: the whole months, a solid line. ptPart: the month in progress, joined by a dashed stretch. */
        var pts = [], ptPart = null;
        if (hasTrend) X.forEach(function (e, i) {
          if (XA[i] == null) return;
          var p = [centre(e), xln.base - XA[i] / maxX * stripH];
          if (e.toDay) ptPart = p; else pts.push(p);
        });
        if (!pts.length) ptPart = null;
        var ptsAll = ptPart ? pts.concat([ptPart]) : pts;
        function lineTop(l, r) {              // the line's highest point between two x (null: no line there)
          var top = null, at = function (yy) { if (top == null || yy < top) top = yy; };
          for (var i = 0; i < ptsAll.length; i++) {
            var p = ptsAll[i], q = ptsAll[i + 1];
            if (p[0] >= l && p[0] <= r) at(p[1]);
            if (q) [l, r].forEach(function (x) { if (x > p[0] && x < q[0]) at(p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])); });
          }
          return top;
        }
        X.forEach(function (e, xi) {
          var ta = ts(e.month + "-01"), dm = new Date(ta), tb = Date.UTC(dm.getUTCFullYear(), dm.getUTCMonth() + 1, 1);
          var ma = xs(iso(ta)), mb = xs(iso(tb)), cx = (ma + mb) / 2;
          // A bar over its month (never the whole month's width); the whole month is its pointer target.
          var bw = Math.max(1.5, Math.min(BAR_W, (mb - ma) >= 11 ? Math.round((mb - ma) * 0.56) : (mb - ma) * 0.62)), ht = e.count / maxX * stripH;
          var g = s("g", { class: "st-col st-mark" }, gx);
          g.style.transitionDelay = delay(cx);
          s("path", { d: colPath(cx - bw / 2, xln.base - ht, bw, Math.max(1, ht), bw >= 10 ? 4 : bw >= 5 ? 2 : 0), class: "st-f-exploits" }, g);
          if (everyCount || e === peak) {
            var tl = s("text", { x: cx, y: xln.base - ht - 5, class: "st-xl st-fade", "text-anchor": "middle" }, gText, String(e.count));
            tl.style.transitionDelay = delay(cx, 380);
            var half = tl.getComputedTextLength() / 2;       // the count stays inside the drawing
            if (cx + half > width) { tl.setAttribute("x", width); tl.setAttribute("text-anchor", "end"); }
            // Where the line would run through the count, the count stands just over the line instead.
            var lt = lineTop(cx - half - 3, cx + half + 3), bt = xln.base - ht;
            if (lt != null && lt > bt - 18 && lt < bt + 1) tl.setAttribute("y", lt - 5);
          }
          xln.marks.push({ lane: "exploits", x: cx, y: xln.base - ht - 14, xl: ma, xr: mb, node: g, item: e,
            tip: { value: plural(e.count, "DeFi exploit"), key: "exploits", line: e.usd == null ? "" : money(e.usd) + " lost",
              more: hasTrend && XA[xi] != null ? { key: "trend", line: trendName + " " + avgText(XA[xi], e) } : null, foot: monthOf(e) } });
        });
        if (ptsAll.length > 1) {
          var gt = s("g", { class: "st-trend st-fade", "aria-hidden": "true" }, gData);
          gt.style.transitionDelay = "700ms";
          var pathOf = function (list) { return list.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(""); };
          var pe = pts[pts.length - 1];      // a small point where the solid line ends: the last whole month
          if (pts.length > 1) {
            s("path", { d: pathOf(pts), class: "st-trend-case" }, gt);
            s("path", { d: pathOf(pts), class: "st-trend-line" }, gt);
          }
          if (ptPart) {                      // the month in progress: a dashed stretch to an open point
            s("path", { d: pathOf([pe, ptPart]), class: "st-trend-case" }, gt);
            s("path", { d: pathOf([pe, ptPart]), class: "st-trend-line st-trend-part" }, gt);
            s("circle", { cx: ptPart[0].toFixed(1), cy: ptPart[1].toFixed(1), r: 2.5, class: "st-trend-open" }, gt);
          }
          s("circle", { cx: pe[0].toFixed(1), cy: pe[1].toFixed(1), r: 2.5, class: "st-trend-end" }, gt);
        }
        state.lanes.push(xln);
        y = xln.base; axisY = y;
      }
      if (yTop < 0) plotTop(0);

      /* The time axis. Up to three years: a tick and a name per month; January carries the year instead; where the
         names would touch (narrow phones), every second (or third) month is named. An overview: a tick and a
         name per year, a small tick per quarter, and a faint line up each year's start. */
      s("line", { x1: x0, x2: x1, y1: axisY, y2: axisY, class: "st-axis" }, gBack);
      var months = [], yearX = [];
      for (var mt = t0; mt < t1;) {
        var d = new Date(mt), next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
        months.push({ t: mt, x: xs(iso(mt)), nx: xs(iso(next)), m: d.getUTCMonth(), y: d.getUTCFullYear() });
        mt = next;
      }
      if (!overview) {
        months.forEach(function (o) {
          s("line", { x1: o.x, x2: o.x, y1: axisY, y2: axisY + 5, class: "st-axis" }, gBack);
          o.node = s("text", { x: (o.x + o.nx) / 2, y: axisY + 19, class: o.m ? "st-month" : "st-month st-year", "text-anchor": "middle" }, gText, o.m ? MON[o.m] : String(o.y));
          o.w = o.node.getComputedTextLength();
        });
        var need = months.reduce(function (m, o) { return Math.max(m, o.w); }, 0) + 8;
        var every = months.length ? Math.max(1, Math.ceil(need / (months[0].nx - months[0].x))) : 1;
        var jan = months.map(function (o) { return o.m; }).indexOf(0);       // a named January stays named
        if (every > 1) months.forEach(function (o, i) { if ((i - Math.max(0, jan) + 12 * every) % every) o.node.remove(); });
      } else {
        var perQ = pxMonth * 3 >= 9;
        months.forEach(function (o, i) {
          if (!o.m && i) {
            yearX.push(o.x);                     // its faint line up the rows is drawn below, broken at any text
            s("line", { x1: o.x, x2: o.x, y1: axisY, y2: axisY + 7, class: "st-axis" }, gBack);
          } else if (!i) s("line", { x1: o.x, x2: o.x, y1: axisY, y2: axisY + 5, class: "st-axis" }, gBack);
          else if (perQ && o.m % 3 === 0) s("line", { x1: o.x, x2: o.x, y1: axisY, y2: axisY + 3, class: "st-axis" }, gBack);
        });
        var yr = null;
        months.concat([null]).forEach(function (o) {
          if (o && yr && o.y === yr.y) { yr.b = o.nx; return; }
          if (yr) {
            var t = s("text", { x: (yr.a + yr.b) / 2, y: axisY + 19, class: "st-month st-year", "text-anchor": "middle" }, gText, String(yr.y));
            if (t.getComputedTextLength() + 8 > yr.b - yr.a) t.remove();        // a part year too narrow for its name
          }
          yr = o ? { y: o.y, a: o.x, b: o.nx } : null;
        });
      }
      s("line", { x1: x1, x2: x1, y1: axisY, y2: axisY + 5, class: "st-axis" }, gBack);

      /* Milestones: an event is an outline diamond on the axis, a tool a filled one (or its number in the strip
         above the chart), each with its label under the axis (laid out above). Up to three years a dashed line runs
         from just above the top gridline down to the label; in an overview the milestones stand too close for that, so
         the line starts at the axis and no line crosses the rows. */
      var mlane = { key: "milestones", marks: [] };
      var rowTop = axisY + 40, rowH = 18, placedM = [];
      function tipOf(ms) {
        return ms.tool ? { value: ms.name || ms.label, key: null, line: ms.detail || "", foot: "Tool \u00b7 " + ms.date }
          : { value: ms.label, key: null, line: ms.detail || "", foot: "Milestone \u00b7 " + ms.date };
      }
      lay.L.forEach(function (it, i) {
        var c = lay.sol[i], ly = rowTop + c.row * rowH, own = c.anchor === "under" || c.anchor === "clamp";
        it.t.setAttribute("x", c.anchor === "start" ? it.x + 8 : c.anchor === "end" ? it.x - 8 : c.anchor === "clamp" ? width : c.l);
        it.t.setAttribute("y", ly);
        it.t.setAttribute("text-anchor", c.anchor === "start" || c.anchor === "under" ? "start" : "end");
        // The line rises a little past the top gridline (where there is room above it), as it runs past the axis below.
        placedM.push({ x: it.x, row: c.row, ya: overview ? axisY + 5 : Math.max(yTop, yLine - LINE_RISE), yb: own ? ly - 13 : ly - 3, tool: !!it.ms.tool });
        mlane.marks.push({ lane: "milestones", x: it.x, y: ly - 12, node: it.t, box: { l: c.l - 4, r: c.r + 4, t: ly - 14, b: ly + 5 }, item: it.ms, tip: tipOf(it.ms) });
      });
      // The diamonds on the axis: the events first, so a tool's diamond lies over a close neighbour.
      placedM.filter(function (p) { return !p.tool; }).concat(placedM.filter(function (p) { return p.tool; })).forEach(function (p) {
        var k = p.tool ? 4.25 : 3.25;
        s("rect", { x: p.x - k, y: axisY - k, width: 2 * k, height: 2 * k, transform: "rotate(45 " + p.x + " " + axisY + ")", class: p.tool ? "st-mdot st-mtool" : "st-mdot st-mevent" }, gText);
      });
      // Numbered tools: the number sits in its diamond in the strip above the chart. A moved number is joined to
      // its date by a short line; from there the dashed line runs down to the axis (in an overview the short line
      // ends in a point over the date, and nothing crosses the rows).
      if (numbered) tools.forEach(function (ms, i) {
        var x = toolX[i], dx = toolAt[i];
        var g = s("g", { class: "st-tool" }, gText);
        s("rect", { x: dx - 6.5, y: stripY - 6.5, width: 13, height: 13, rx: 1.5, transform: "rotate(45 " + dx + " " + stripY + ")", class: "st-tdot" }, g);
        s("text", { x: dx, y: stripY + 3.9, class: "st-tnum", "text-anchor": "middle" }, g, String(numOf(ms)));
        var ya = stripY + 12;
        if (lead) { ya = stripY + 22; s("line", { x1: dx, x2: x, y1: stripY + 10.5, y2: ya, class: "st-lead" }, gBack); }
        if (overview) s("circle", { cx: x, cy: ya, r: 1.75, class: "st-pin" }, gBack);
        else placedM.push({ x: x, row: -1, ya: ya, yb: axisY, tool: true });
        mlane.marks.push({ lane: "milestones", x: dx, y: stripY, node: g, box: { l: dx - 10.5, r: dx + 10.5, t: stripY - 11, b: stripY + 11 }, item: ms, tip: tipOf(ms) });
      });
      mlane.marks.sort(function (a, b) { return a.x - b.x; });
      // Each milestone's dashed line, and an overview's faint line up each year's start, is broken wherever it would
      // cross any text (a lane title, a step label, a month name, another label, the source link).
      var boxes = [].slice.call(gText.querySelectorAll("text")).map(function (te) { return te.getBBox(); });
      if (state.src) boxes.push({ x: state.src.offsetLeft, y: state.src.offsetTop, width: state.src.offsetWidth, height: state.src.offsetHeight });
      function brokenLine(x, ya, yb, cls) {
        var cuts = boxes.filter(function (b) { return x >= b.x - 4 && x <= b.x + b.width + 4; })
          .map(function (b) { return [b.y - 3, b.y + b.height + 3]; }).sort(function (a, b) { return a[0] - b[0]; });
        cuts.forEach(function (c) {
          if (c[1] <= ya || c[0] >= yb) return;
          if (c[0] > ya + 2) s("line", { x1: x, x2: x, y1: ya, y2: c[0], class: cls }, gBack);
          ya = Math.max(ya, c[1]);
        });
        if (yb > ya + 2) s("line", { x1: x, x2: x, y1: ya, y2: yb, class: cls }, gBack);
      }
      placedM.forEach(function (p) { brokenLine(p.x, p.ya, p.yb, "st-mline"); });
      yearX.forEach(function (x) { brokenLine(x, yLine, axisY, "st-yline"); });
      var rows = placedM.reduce(function (m, p) { return Math.max(m, p.row + 1); }, 0);
      mlane.top = rowTop - 14; mlane.base = rowTop + (rows - 1) * rowH + 6;
      if (mlane.marks.length) state.lanes.push(mlane);
      var H = Math.ceil(rows ? mlane.base + 8 : axisY + 28);
      svg.setAttribute("height", H);
      svg.setAttribute("viewBox", "0 0 " + width + " " + H);

      state.marks = state.lanes.reduce(function (a, l) { return a.concat(l.marks); }, []);
    }

    // A 2px line along a column's top edge (inset 1px so the stroke stays inside the column), corners included.
    function capPath(x, y0, w, r) {
      var xi = x + 1, wi = w - 2, yi = y0 + 1, ri = Math.max(0, Math.min(r - 1, wi / 2));
      if (!ri) return "M" + x + "," + yi + "H" + (x + w);
      return "M" + xi + "," + (yi + ri) + "A" + ri + "," + ri + " 0 0 1 " + (xi + ri) + "," + yi + "H" + (xi + wi - ri)
        + "A" + ri + "," + ri + " 0 0 1 " + (xi + wi) + "," + (yi + ri);
    }
    function colPath(x, y0, w, hh, r) {
      if (hh <= 0) return "";
      r = Math.min(r, w / 2, hh);
      if (!r) return "M" + x + "," + (y0 + hh) + "V" + y0 + "H" + (x + w) + "V" + (y0 + hh) + "Z";
      return "M" + x + "," + (y0 + hh) + "V" + (y0 + r) + "A" + r + "," + r + " 0 0 1 " + (x + r) + "," + y0
        + "H" + (x + w - r) + "A" + r + "," + r + " 0 0 1 " + (x + w) + "," + (y0 + r) + "V" + (y0 + hh) + "Z";
    }

    /* ---------- tooltip, pointer and keyboard ---------- */
    function showTip(m, fromKey) {
      if (state.active && state.active !== m) state.active.node.classList.remove("is-hot");
      state.active = m;
      m.node.classList.add("is-hot");
      tip.textContent = "";
      h("strong", null, m.tip.value, tip);
      if (m.tip.line) {
        var row = h("span", "st-tip-row", null, tip);
        if (m.tip.key) { var k = h("i", "st-tip-key st-k-" + m.tip.key, null, row); k.setAttribute("aria-hidden", "true"); }
        h("span", null, m.tip.line, row);
      }
      if (m.tip.more) {
        var row2 = h("span", "st-tip-row", null, tip);
        h("i", "st-tip-key st-k-" + m.tip.more.key, null, row2).setAttribute("aria-hidden", "true");
        h("span", null, m.tip.more.line, row2);
      }
      var foot = h("span", "st-tip-foot", m.tip.foot, tip);
      if (m.tip.go && m.href) { foot.appendChild(document.createTextNode(" \u00b7 GitHub")); h("span", null, " \u2197", foot).setAttribute("aria-hidden", "true"); }
      plot.classList.toggle("st-go", !!m.href);              // a mark that opens a page: the pointer says so
      tip.classList.toggle("st-tip-go", !!m.href);           // ... and its tooltip takes a click or tap, which opens it
      tip.hidden = false;
      // Measured at the plot's left edge, the whole width free (where it last stood could wrap it), the width rounded
      // up: where it goes, it does not wrap.
      tip.style.left = "0px";
      var pw = plot.clientWidth, tw = Math.ceil(tip.getBoundingClientRect().width), th = tip.offsetHeight, left, top;
      if (m.lane === "weekly") {
        // Beside the column, never over it: right of it, else left of it, else (a narrow phone) under the
        // lane's baseline, where it cannot cover the column either.
        if (m.x + 14 + tw <= pw) { left = m.x + 14; top = Math.max(0, m.y - 6); }
        else if (m.x - 14 - tw >= 0) { left = m.x - 14 - tw; top = Math.max(0, m.y - 6); }
        else { left = Math.max(0, Math.min(pw - tw, m.x - tw / 2)); top = m.base + 10; }
      } else {
        left = Math.max(0, Math.min(pw - tw, m.x - tw / 2));
        // Above the mark's whole column; in a dot row, above every dot of the row under it (8 px to spare, more than a
        // dot's radius), so it never covers another dot of its row.
        var topY = m.y, dotRow = /^(documents|refreshes|reports|adjustments|checklists|audits|launches)$/.test(m.lane);
        state.marks.forEach(function (o) { if (o.lane === m.lane && (dotRow ? o.x > left - 8 && o.x < left + tw + 8 : o.x === m.x) && o.y < topY) topY = o.y; });
        top = topY - th - 12;
        if (top < 0) top = m.y + 18;
      }
      tip.style.left = Math.round(left) + "px";
      tip.style.top = Math.round(top) + "px";
      // One full stop between the parts: a tool's detail already ends with one.
      if (fromKey) live.textContent = [m.tip.value, m.tip.line, m.tip.more && m.tip.more.line, m.tip.foot, m.tip.go && m.href ? "Enter opens it on GitHub" : ""].filter(Boolean)
        .map(function (t) { return String(t).replace(/\.$/, ""); }).join(". ");
    }
    function hideTip() {
      if (state.active) state.active.node.classList.remove("is-hot");
      state.active = null;
      tip.hidden = true;
      plot.classList.remove("st-go");
      tip.classList.remove("st-tip-go");
    }
    // A mark with a link (a FiRM Market Adjustments proposal) opens it in this tab; Ctrl, Cmd or Shift: a new one.
    function openMark(m, e) {
      if (!m || !m.href) return;
      if (e && (e.ctrlKey || e.metaKey || e.shiftKey)) root.open(m.href, "_blank", "noopener");
      else root.location.assign(m.href);
    }
    function nearest(px, py) {
      for (var i = 0; i < state.lanes.length; i++) {
        var ln = state.lanes[i], best = null, bd = Infinity;
        if (ln.key === "milestones") {
          ln.marks.forEach(function (m) { if (px >= m.box.l && px <= m.box.r && py >= m.box.t && py <= m.box.b) best = m; });
          if (best) return best;
          continue;
        }
        if (ln.key === "exploits") {                       // the month under the pointer, the whole month wide
          if (py >= ln.top - 2 && py <= ln.base + 4) ln.marks.forEach(function (m) { if (px >= m.xl && px < m.xr) best = m; });
          if (best) return best;
          continue;
        }
        if (py < ln.top - 8 || py > ln.base + 8) continue;
        ln.marks.forEach(function (m) {
          var dd = ln.key === "weekly" ? Math.abs(m.x - px) : Math.hypot(m.x - px, m.y - py);
          if (dd < bd) { bd = dd; best = m; }
        });
        if (best && bd <= (ln.key === "weekly" ? 14 : 16)) return best;
      }
      return null;
    }
    var lastPointer = 0, pressType = "", pressFrom = null;
    function onPointer(e) {
      if (!state.svg) return;
      if (tip.contains(e.target)) return;                 // on a proposal's tooltip (only it takes the pointer): its mark stays
      var r = state.svg.getBoundingClientRect();
      var m = nearest(e.clientX - r.left, e.clientY - r.top);
      if (m) { if (m !== state.active) showTip(m); } else hideTip();
    }
    plot.addEventListener("pointermove", onPointer);
    plot.addEventListener("pointerdown", function (e) { lastPointer = Date.now(); pressType = e.pointerType; pressFrom = state.active; onPointer(e); });
    // A click opens the mark its tooltip shows. A touch shows the tooltip first; a second tap on that mark, or a tap
    // on its tooltip, opens it.
    plot.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) return;          // the source link is its own
      var m = state.active;
      if (!m || !m.href || (pressType === "touch" && m !== pressFrom)) return;
      openMark(m, e);
    });
    plot.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hideTip(); });
    // Keyboard focus opens the latest mark of the first row; a tap or click (which also focuses the chart) does not.
    plot.addEventListener("focus", function () {
      var kb;
      try { kb = plot.matches(":focus-visible"); } catch (_) { kb = Date.now() - lastPointer > 1500; }
      if (!kb || state.active) return;
      var ln = state.lanes[0];
      if (ln && ln.marks.length) showTip(ln.marks[ln.marks.length - 1], true);
    });
    plot.addEventListener("blur", hideTip);
    plot.addEventListener("keydown", function (e) {
      if (e.target !== plot) return;                        // a key pressed on the source link is the link's own
      var a = state.active, lanes = state.lanes.filter(function (l) { return l.marks.length; });
      if (!lanes.length) return;
      if (!a) a = lanes[0].marks[lanes[0].marks.length - 1];
      var li = lanes.map(function (l) { return l.key; }).indexOf(a.lane), ln = lanes[li], i = ln.marks.indexOf(a), next = null;
      if (e.key === "ArrowRight") next = ln.marks[Math.min(ln.marks.length - 1, i + 1)];
      else if (e.key === "ArrowLeft") next = ln.marks[Math.max(0, i - 1)];
      else if (e.key === "Home") next = ln.marks[0];
      else if (e.key === "End") next = ln.marks[ln.marks.length - 1];
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var ni = li + (e.key === "ArrowDown" ? 1 : -1);
        if (ni < 0 || ni >= lanes.length) return;          // past the first or last row: the page scrolls as usual
        next = lanes[ni].marks.reduce(function (b, m) { return !b || Math.abs(m.x - a.x) < Math.abs(b.x - a.x) ? m : b; }, null);
      } else if (e.key === "Escape") { hideTip(); return; }
      else if (e.key === "Enter") { if (state.active && state.active.href) { e.preventDefault(); openMark(state.active, e); } return; }
      else return;
      e.preventDefault();
      if (next) showTip(next, true);
    });

    /* ---------- first draw, resize, the one-time grow-in ---------- */
    draw();
    var io = null, ro = null;
    function finish() {
      if (io) { io.disconnect(); io = null; }
      if (state.animated) return;
      state.animated = true;
      if (state.svg) state.svg.classList.remove("st-pre");
    }
    function play() {
      if (state.animated) return;
      state.animated = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (state.svg) state.svg.classList.remove("st-pre"); }); });
    }
    if (!state.animated) {
      io = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { if (io) { io.disconnect(); io = null; } play(); }
      }, { threshold: 0.3 });
      io.observe(plot);
      root.addEventListener("beforeprint", finish);       // a print shows the final state (timeline.css does too)
    }
    function onResize() { draw(); }
    if ("ResizeObserver" in root) {
      var pending = 0;
      ro = new ResizeObserver(function () { cancelAnimationFrame(pending); pending = requestAnimationFrame(draw); });
      ro.observe(plot);
    } else root.addEventListener("resize", onResize);
    return {
      redraw: function () { state.width = 0; draw(); },
      range: function () { return V.id; },
      destroy: function () {
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        root.removeEventListener("resize", onResize);
        root.removeEventListener("beforeprint", finish);
      }
    };
  }

  /* ---------- the tools key: one row per tool of the range, straight under the chart ---------- */
  function toolKey(box, tools, title, note) {
    box.textContent = "";
    box.hidden = !tools.length;
    if (!tools.length) return;
    var head = h("p", "st-th", null, box);
    h("i", "st-td", null, head).setAttribute("aria-hidden", "true");
    h("span", null, title, head);
    var ul = h("ul", "st-tl", null, box);
    ul.setAttribute("aria-label", title);
    tools.forEach(function (ms, i) {
      var li = h("li", null, null, ul);
      var b = h("span", "st-tb", null, li);            // the number: shown only where the chart numbers the tools
      h("i", null, null, b).setAttribute("aria-hidden", "true");
      h("b", null, String(i + 1), b);
      h("b", "st-tn", ms.name || ms.label, li);
      h("time", null, ms.date, li).setAttribute("datetime", ms.date);
      var tx = h("span", "st-tx", null, li);            // a date in the description never breaks at its hyphens
      String(ms.detail || "").split(/(\d{4}-\d{2}-\d{2})/).forEach(function (part, j) { if (part) h("span", j % 2 ? "st-nw" : null, part, tx); });
    });
    if (note) h("p", "st-tnote", note, box);          // one line under the key (what is still to come)
  }

  /* ---------- the table view: every value of the range without hover ---------- */
  function dataTables(det, data, v) {
    det.textContent = "";
    function table(caption, heads, rows) {
      if (!rows.length) return;
      var wrap = h("div", "st-table-wrap", null, det);
      var t = h("table", null, null, wrap);
      h("caption", null, caption, t);
      var tr = h("tr", null, null, h("thead", null, null, t));
      heads.forEach(function (x) { var th = h("th", null, x, tr); th.scope = "col"; });
      var tb = h("tbody", null, null, t);
      // A cell is its text, or { text, href?, after? }: a link (a proposal on GitHub) or a date, then plain text. A
      // date stays whole; the text after it may go under it where the column is narrow.
      rows.forEach(function (r) {
        var row = h("tr", null, null, tb);
        r.forEach(function (c, i) {
          var o = !!c && typeof c === "object";
          var cell = h(i === 0 ? "th" : "td", null, o ? null : c, row);
          if (i === 0) cell.scope = "row";
          if (o) {
            if (c.href) { var a = h("a", null, c.text, cell); a.href = c.href; a.rel = "noopener"; }
            else { h("span", "st-nw", c.text, cell); cell.className = "st-wrap"; }
            if (c.after) cell.appendChild(document.createTextNode(c.after));
          }
        });
      });
    }
    table("Weekly checkups", ["Date", "Assets watched", "Changed"],
      v.W.map(function (w) { return [w.date, String(w.observed), String(w.changed)]; }));
    var docRow = function (d) {
      return [d.date, d.name, (d.label || "") + (d.own ? " (the document's date" + (d.publishedOn ? "; published " + d.publishedOn : "") + ")" : d.pending ? (d.published ? " (not yet on GitHub)" : " (not yet on GitHub; the document's date)") : d.published ? "" : " (upload date)")];
    };
    table("Risk assessments & pre-screenings (publication date)", ["Published", "Asset", "Document"], v.D.map(docRow));
    table("Parameter Refresh Assessments (publication date)", ["Published", "Asset", "Document"], v.P.map(docRow));
    table("Access control reports (study date of each asset)", ["Study date", "Asset"],
      v.R.map(function (r) { return [r.date, r.name]; }));
    table("FiRM Market Adjustments (RWG proposals)", ["Proposed", "Proposal"],
      v.A.map(function (a) {
        var note = a.pending ? " (not yet on GitHub)" : a.published ? "" : " (upload date)";
        return [a.defeated ? { text: a.date, after: " \u00b7\u00a0Defeated" } : a.date, a.href ? { text: a.label, href: a.href, after: note } : a.label + note];
      }));
    table("Internal work (dates only)", ["Date", "Kind"],
      v.I.reduce(function (a, r) { return a.concat(r.items.map(function (it) { return { date: it.date, name: r.one + (it.eom ? ", end of month" : "") }; })); }, [])
        .sort(byDate).map(function (it) { return [it.date, it.name]; }));
    table("Milestones", ["Date", "Milestone", "Detail"],
      v.Mall.map(function (m) { return [m.date, m.label, m.detail || ""]; }));
    table("DeFi exploits per month (source: DefiLlama" + (data.exploitsRead ? ", read " + data.exploitsRead : "") + ")", ["Month", "Exploits", "USD lost"].concat(v.trendName ? [v.trendName] : []),
      v.X.map(function (e, i) { return [e.month, String(e.count), money(e.usd)].concat(v.trendName ? [v.XA[i] == null ? "" : v.XA[i].toFixed(1) + (e.toDay ? " (to date)" : "")] : []); }));
  }

  root.buildScopeTimelineData = buildScopeTimelineData;
  root.renderScopeTimeline = renderScopeTimeline;
})(window);
