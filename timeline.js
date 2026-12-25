/* RWG scope timeline: weekly checkups (assets watched, changed), risk assessments & pre-screenings and access
   control reports on one shared month axis, with DeFi exploits per month as context and milestone markers (events
   and the RWG's tools). It is the second half of the page's opening: no visible headline (the hero above introduces
   it), a colour mark beside each row title instead of a legend, the "RWG tools" key and "Show the data" under it.
   Plain JS, inline SVG, no library, no external resource.
   Styles: timeline.css (uses the site's CSS variables). Text is inserted with textContent only.

   Use:  var t = renderScopeTimeline(container, buildScopeTimelineData({ weekly, collateral, studies, documents,
         milestones, exploits? }), { title?, animate?, tools?, trend? });   t.destroy() before drawing it again. title = the
         figure's accessible name.
   - weekly:     { date, observed, changed, unchanged? } per weekly checkup (or /api/reports items with summary.stats);
                 observed = assets watched; a week given unchanged: null shows no "no change" count
   - collateral: the /api/reports "collateral" items; each is plotted at its study date, studies[basename]; an
                 asset with no study date falls back to its EARLIER report's scan date (assessed.reportDate), else
                 its only report's (report.reportDate)
   - studies:    { basename: "YYYY-MM-DD" }, each asset's access control study date
   - documents:  [{ date, name, label }] (only dated ones are plotted)
   - milestones: [{ date, label, detail }], the milestones the data cannot compute (launch: one such object, kept
                 for older callers); the one the data computes is the first weekly checkup. A milestone with
                 tool: true is one of the RWG's tools ({ short, name, detail }):
                 a filled diamond, its short name under the axis (opts.tools "label") or a number in a strip above
                 the chart (opts.tools "number"; "auto" = numbers on phones), and one row in the key under the
                 chart. A milestone with axis: false is listed in "Show the data" only.
   - exploits:   the saved DefiLlama file { read_utc, months: [{ month: "YYYY-MM", count, usd }] }: DeFi exploits per
                 month, context for the RWG's rows. One bar per month standing on the month axis, its count on top,
                 a tooltip per month. The axis stays the RWG's own: only the months it already shows are drawn.
                 Without the file the chart is drawn without this row. opts.trend (months, 2 or more; none by
                 default) draws one thin line over the bars: the rolling average of that many whole months ending
                 with each month (months before the axis count too; the part month has no point, so the line ends
                 at the last whole month). The line has no visible name (the analyst, 2026-12-24): each month's
                 tooltip and "Show the data" give the average, and the drawing's own label reads it. */
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var DAY = 864e5;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var ISO = /^\d{4}-\d{2}-\d{2}$/;
  var STRIP_H = [72, 96], BAR_W = 28;      // DeFi exploits: the highest bar on phones and on wide screens; the widest bar

  function ts(iso) { return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.name || "").localeCompare(String(b.name || "")); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }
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

    var studies = src.studies || {};
    var reports = (src.collateral || []).map(function (c) {
      var r = c.report || {}, m = c.meta || {}, a = c.assessed || null;
      var study = studies[c.basename];
      var earlier = !!(a && ISO.test(a.reportDate || ""));
      var date = ISO.test(study || "") ? study : earlier ? a.reportDate : r.reportDate;
      return { date: date, name: m.asset || r.symbol || c.basename || "Report", study: ISO.test(study || "") };
    }).filter(function (r) { return ISO.test(r.date || ""); }).sort(byDate);

    var documents = (src.documents || []).filter(function (d) { return ISO.test(d.date || ""); }).sort(byDate);

    // No "first risk assessment" milestone (the analyst's word, 2026-12-24): years of earlier assessments are not
    // uploaded yet, so the first upload is not the first assessment.
    var milestones = [];
    if (weekly.length) {
      milestones.push({ date: weekly[0].date, label: "First weekly checkup", detail: "The first Weekly Access Control Checkup" });
      // No "N assets watched" milestone (the analyst, 2026-12-24): the step label on the columns already shows the count.
    }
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
    return { weekly: weekly, documents: documents, reports: reports, milestones: milestones, exploits: exploits, exploitsRead: read };
  }

  var SRC_URL = "https://defillama.com/hacks";
  function monthOf(e) {                    // "November 2026"; the month the file was read in: "1 to 24 December 2026"
    return (e.toDay ? "1 to " + e.toDay + " " : "") + MONTH[+e.month.slice(5, 7) - 1] + " " + e.month.slice(0, 4);
  }
  function money(v) {
    if (v == null) return "";
    var a = Math.abs(v), f = function (n, u) { return "$" + (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)) + u; };
    return a >= 1e9 ? f(a / 1e9, "B") : a >= 1e6 ? f(a / 1e6, "M") : a >= 1e3 ? f(a / 1e3, "K") : "$" + Math.round(a);
  }

  /* ---------- render ---------- */
  function renderScopeTimeline(container, data, opts) {
    opts = opts || {};
    var reduce = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var W = data.weekly, D = data.documents, R = data.reports, Mall = data.milestones;
    var M = Mall.filter(function (m) { return m.axis !== false; });
    var toolMode = opts.tools === "number" || opts.tools === "auto" ? opts.tools : "label";
    var tools = M.filter(function (m) { return m.tool; });
    function numOf(m) { return tools.indexOf(m) + 1; }
    var DU = D.filter(function (d) { return !d.pending; });   // uploaded documents (pending ones are dated, not uploaded)
    var all = [].concat(W, D, R, M).map(function (x) { return x.date; }).sort();
    if (!all.length) { container.textContent = "No data for the timeline."; return { destroy: function () {}, redraw: function () {} }; }
    var first = all[0], last = all[all.length - 1];
    var t0 = Date.UTC(+first.slice(0, 4), +first.slice(5, 7) - 1, 1);
    var t1 = Date.UTC(+last.slice(0, 4), +last.slice(5, 7), 1);           // first day after the last month
    var startName = MONTH[+first.slice(5, 7) - 1] + " " + first.slice(0, 4);
    var lastW = W[W.length - 1], firstW = W[0];
    var maxObs = W.reduce(function (m, w) { return Math.max(m, w.observed); }, 0);
    // DeFi exploits: only the months the axis already shows.
    var X = (data.exploits || []).filter(function (e) { var t = ts(e.month + "-01"); return t >= t0 && t < t1; });
    /* The exploits' rolling average: the mean of the trendN whole months ending with a month. Months before the
       axis count (the saved file reaches back further than the axis); a month the file does not list within its
       span had no exploit. No value where the file does not reach back far enough, or for the part month. */
    var trendN = opts.trend >= 2 ? Math.round(opts.trend) : 0;
    var trendName = trendN + "-month average";
    var xCount = {}, xFirst = data.exploits && data.exploits.length ? data.exploits[0].month : "";
    (data.exploits || []).forEach(function (e) { xCount[e.month] = e.toDay ? null : e.count; });
    function trendOf(ym) {
      if (!trendN || !xFirst) return null;
      for (var k = 0, sum = 0; k < trendN; k++) {
        var mk = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1 - k, 1)).toISOString().slice(0, 7);
        if (mk < xFirst || xCount[mk] === null) return null;
        sum += xCount[mk] || 0;
      }
      return sum / trendN;
    }
    function avgText(a) { return a.toFixed(1); }
    var XA = X.map(function (e) { return trendOf(e.month); });
    var XK = XA.map(function (a, i) { return a == null ? -1 : i; }).filter(function (i) { return i >= 0; });   // the months with an average
    var hasTrend = XK.length > 1;
    // The bars' scale also holds the line (an average is never above the highest whole month, but the part month may be lower).
    var maxX = Math.max(X.reduce(function (m, e) { return Math.max(m, e.count); }, 0), hasTrend ? Math.max.apply(null, XA.map(function (a) { return a || 0; })) : 0) || 1;

    container.textContent = "";
    var fig = h("figure", "st", null, container);

    // No visible headline (the analyst's word, 2026-12-24): the hero above introduces the chart. The figure keeps
    // an accessible name; the drawing's own label (below) reads every value.
    fig.setAttribute("aria-label", opts.title || "Coverage timeline");

    var plot = h("div", "st-plot", null, fig);
    plot.tabIndex = 0;
    plot.setAttribute("role", "group");
    // The how-to lives here only (no visible hint line under the chart).
    plot.setAttribute("aria-label", "Timeline marks. Hover or tap a mark for its details; with the keyboard, use the arrow keys to move between marks and Escape to close.");
    var tip = h("div", "st-tip", null, plot);
    tip.hidden = true;
    var key = toolKey(fig, tools, opts.toolsTitle || "RWG tools");
    var live = h("div", "sr-only", null, fig);
    live.setAttribute("aria-live", "polite");
    dataTables(fig, data, X, trendN ? trendName : "", XA);

    var summary = "Timeline from " + startName + " to " + MONTH[+last.slice(5, 7) - 1] + " " + last.slice(0, 4) + ". "
      + (W.length ? plural(W.length, "weekly checkup") + " from " + firstW.date + " to " + lastW.date + "; assets watched grew from "
        + firstW.observed + " to " + lastW.observed + ". " : "")
      + (DU.length ? plural(DU.length, "risk assessment or pre-screening", "risk assessments and pre-screenings") + " uploaded from " + DU[0].date + " to " + DU[DU.length - 1].date
        + (DU.length < D.length ? ", and " + plural(D.length - DU.length, "finished document") + " not yet on GitHub" : "") + ". " : "")
      + (R.length ? plural(R.length, "access control study", "access control studies") + ", one per asset at its study date, from " + R[0].date + " to " + R[R.length - 1].date + ". " : "")
      + (Mall.length ? "Milestones: " + Mall.map(function (m) { return m.label + " " + m.date; }).join("; ") + "." : "")
      + (X.length ? " DeFi exploits per month, counted by DefiLlama: " + X.map(function (e) { return e.count + " in " + MONTH[+e.month.slice(5, 7) - 1]; }).join(", ") + "." : "")
      + (hasTrend ? " Their " + trendName + ": " + avgText(XA[XK[0]]) + " in " + MONTH[+X[XK[0]].month.slice(5, 7) - 1] + " " + X[XK[0]].month.slice(0, 4)
        + ", " + avgText(XA[XK[XK.length - 1]]) + " in " + MONTH[+X[XK[XK.length - 1]].month.slice(5, 7) - 1] + " " + X[XK[XK.length - 1]].month.slice(0, 4) + "." : "");

    // Final state at once: reduced motion, a redraw (opts.animate === false), no IntersectionObserver, or an
    // automated browser (a static capture may be taken before the chart scrolls into view).
    var still = reduce || opts.animate === false || !("IntersectionObserver" in root) || !!(root.navigator && root.navigator.webdriver);
    var state = { animated: still, marks: [], lanes: [], active: null, width: 0, svg: null, src: null };

    function draw() {
      var width = Math.floor(plot.clientWidth);
      if (!width || width === state.width) return;
      state.width = width;
      if (state.svg) state.svg.remove();
      if (state.src) { state.src.remove(); state.src = null; }
      hideTip();
      state.marks = []; state.lanes = []; state.active = null;
      var compact = width < 640;
      fig.classList.toggle("st-narrow", compact);
      fig.classList.toggle("st-mid", !compact && width < 900);
      var x0 = compact ? 24 : 204, x1 = width - (compact ? 8 : 14);
      var xs = function (d) { return x0 + (ts(d) - t0) / (t1 - t0) * (x1 - x0); };
      var pxDay = (x1 - x0) / ((t1 - t0) / DAY);

      // st-pre goes on at creation: text is measured during the draw, which computes styles, and a class added
      // afterwards would start a transition the wrong way.
      var svg = s("svg", { class: state.animated ? "st-svg" : "st-svg st-pre", width: width, role: "img", "aria-label": summary }, null);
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
         another milestone's line. */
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
      function clear(a, b) {
        if (a.row === b.row) return a.r + 10 < b.l || a.l - 10 > b.r;
        var up = a.row < b.row ? a : b, low = up === a ? b : a;       // low's line crosses up's row
        return low.x < up.l - 6 || low.x > up.r + 6;
      }
      function solve(L, maxRows, rightOnly) {
        var out = [], nodes = 0;
        function go(i) {
          if (i === L.length) return true;
          if (++nodes > 40000) return false;
          var it = L[i];
          for (var a = 0; a < (rightOnly ? Math.min(1, it.cands.length) : it.cands.length); a++) for (var row = 0; row < maxRows; row++) {
            if (rightOnly && it.cands[a][0] !== "start") break;
            var c = { x: it.x, row: row, anchor: it.cands[a][0], l: it.cands[a][1], r: it.cands[a][2] };
            if (out.every(function (p) { return clear(p, c); })) { out.push(c); if (go(i + 1)) return true; out.pop(); }
          }
          return false;
        }
        return go(0) ? out : null;
      }
      function layout(list) {
        var L = measure(list), sol = null;
        // Wide screens: every label right of its line (a tidy staircase) while that takes four rows or fewer.
        if (!compact) for (var n = 1; n <= Math.min(4, L.length) && !sol; n++) sol = solve(L, n, true);
        for (n = 1; n <= L.length && !sol; n++) sol = solve(L, n, false);
        return { L: L, sol: sol };
      }
      var numbered = tools.length > 0 && (toolMode === "number" || (toolMode === "auto" && compact));
      var lay = null;
      if (!numbered) {
        lay = layout(M);
        if (!lay.sol && tools.length) { lay.L.forEach(function (it) { it.t.remove(); }); lay = null; numbered = true; }   // no room: numbers
      }
      if (!lay) lay = layout(M.filter(function (ms) { return !ms.tool; }));
      if (!lay.sol) lay.sol = lay.L.map(function (it, i) {          // last resort: a row each, kept inside the width
        var l = Math.max(0, Math.min(width - it.w, it.x + 8));
        return { x: it.x, row: i, anchor: "under", l: l, r: l + it.w };
      });
      if (key) key.classList.toggle("st-tools-n", numbered);
      fig.setAttribute("data-tools", numbered ? "number" : "label");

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
      // The one key the columns need: the solid part is the assets that changed (the full column is the row title,
      // "Assets watched"); the rest of the column is the assets with no change.
      function legendKey(x, yy) {
        var g = s("g", { class: "st-key" }, gText);
        s("rect", { x: x, y: yy - 9, width: 10, height: 10, rx: 2, class: "st-f-weekly" }, g);
        s("text", { x: x + 15, y: yy, class: "st-ls" }, g, "changed");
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

      /* Lane 1: one column per weekly checkup, height = assets watched, solid part = changed. */
      var lane = { key: "weekly", marks: [] };
      laneHead("weekly", "Assets watched", null, true);
      var scopeH = compact ? 112 : 150, labelPad = 22;
      // Numbered tools: one strip above the chart holds the numbers, clear of the step labels under it.
      var stripY = y + 11;
      if (numbered) y += 24;
      lane.top = y; y += labelPad;
      var yTopPlot = y;
      var yMax = Math.max(4, Math.ceil(maxObs / 4) * 4);
      var base = y + scopeH;
      lane.base = base;
      var yv = function (v) { return base - v / yMax * scopeH; };
      for (var tv = 0; tv <= yMax; tv += 4) {
        s("line", { x1: x0, x2: x1, y1: yv(tv), y2: yv(tv), class: tv === 0 ? "st-base" : "st-grid" }, gBack);
        s("text", { x: x0 - 8, y: yv(tv) + 4, class: "st-tick", "text-anchor": "end" }, gText, String(tv));
      }
      var slot = 7 * pxDay;
      var cw = Math.max(3, Math.min(16, Math.round(slot * 0.62)));
      var rad = cw >= 10 ? 4 : 2;
      var hi = 0, stepLabels = [];
      W.forEach(function (w) {
        var cx = xs(w.date), xl = cx - cw / 2;
        var g = s("g", { class: "st-col st-mark" }, gData);
        g.style.transitionDelay = Math.round((cx - x0) / (x1 - x0) * 1100) + "ms";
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
        if (w.observed > hi) { stepLabels.push({ x: cx, y: base - ht, v: w.observed }); hi = w.observed; }
      });
      // Labels where the watched count reaches a new high; when two collide, the later (higher) one stays.
      var kept = [];
      stepLabels.forEach(function (l) {
        var t = s("text", { x: l.x, y: l.y - 7, class: "st-step st-fade", "text-anchor": "middle" }, gText, String(l.v));
        t.style.transitionDelay = Math.round((l.x - x0) / (x1 - x0) * 1100 + 380) + "ms";   // as its column arrives
        l.node = t; l.w = t.getComputedTextLength();
        var prev = kept[kept.length - 1];
        if (prev && l.x - l.w / 2 < prev.x + prev.w / 2 + 6) { prev.node.remove(); kept.pop(); }
        kept.push(l);
      });
      sideHead(lane, "Assets watched", null, true);
      state.lanes.push(lane);
      y = base;

      /* Lanes 2 and 3: dots on a baseline. Only dots of the same day stack; dots on nearby days stay on the
         baseline side by side. */
      function dotLane(key, title, sub, items, tipOf) {
        y += compact ? 22 : 26;
        var ln = { key: key, marks: [] };
        laneHead(key, title, sub, false);
        var step = 11, perDay = {}, levels = 0;
        var placed = items.map(function (it) {
          var lv = perDay[it.date] || 0;
          perDay[it.date] = lv + 1;
          levels = Math.max(levels, lv + 1);
          return { it: it, x: xs(it.date), lv: lv };
        });
        var hgt = Math.max(compact ? 30 : 46, 14 + levels * step, compact ? 0 : sideHeight(title, sub, false));
        ln.top = y; ln.base = y + hgt;
        s("line", { x1: x0, x2: x1, y1: ln.base, y2: ln.base, class: "st-base" }, gBack);
        placed.forEach(function (p) {
          var cy = ln.base - 8 - p.lv * step;
          var g = s("g", { class: "st-dot st-mark" }, gData);
          g.style.transitionDelay = Math.round((p.x - x0) / (x1 - x0) * 1100) + "ms";
          s("circle", { cx: p.x, cy: cy, r: 5, class: "st-f-" + key + " st-ring" }, g);
          ln.marks.push({ lane: key, x: p.x, y: cy, node: g, item: p.it, tip: tipOf(p.it) });
        });
        ln.marks.sort(function (a, b) { return a.x - b.x || b.y - a.y; });
        y = ln.base;
        sideHead(ln, title, sub, false);
        state.lanes.push(ln);
        return ln;
      }
      dotLane("documents", "Risk assessments &\npre-screenings", null, D, function (d) {
        return { value: d.name, key: "documents", line: d.label || "Document",
          foot: d.pending ? "Dated \u00b7 " + d.date + " \u00b7 not yet on GitHub" : "Uploaded \u00b7 " + d.date };
      });
      dotLane("reports", "Access control reports", "Study date of each asset", R, function (r) {
        return { value: r.name, key: "reports", line: r.study ? "Access control study" : "Report", foot: (r.study ? "Study date" : "Scanned") + " \u00b7 " + r.date };
      });

      /* DeFi exploits: one bar per month standing on the month axis (the axis is its baseline), the month's count
         on top of every bar, one tone. Tall enough that the volume reads; the highest month fills the height. */
      var axisY = y + 16;
      if (X.length) {
        y += compact ? 22 : 26;
        var xln = { key: "exploits", marks: [] };
        var stripH = compact ? STRIP_H[0] : STRIP_H[1], xPad = 18;      // xPad: room for the count on the highest bar
        if (compact) {
          swatch("exploits", y + 13);
          s("text", { x: IND, y: y + 13, class: "st-lt" }, gText, "DeFi exploits");
          sourceLink(0, y + 13, true);
          y += 18 + 8;
        }
        xln.top = y; xln.base = y + stripH + xPad;
        if (!compact) {
          swatch("exploits", xln.top + 14);
          s("text", { x: IND, y: xln.top + 14, class: "st-lt" }, gText, "DeFi exploits");
          sourceLink(IND, xln.top + 34, false);
        }
        var gx = s("g", { class: "st-x" }, gData);
        var centre = function (e) {
          var ta = ts(e.month + "-01"), dm = new Date(ta), tb = Date.UTC(dm.getUTCFullYear(), dm.getUTCMonth() + 1, 1);
          return (xs(iso(ta)) + xs(iso(tb))) / 2;
        };
        /* The rolling average: one thin line through the months' centres, on the bars' own scale, over the bars
           (a hairline of the page's colour on each side keeps it whole where it crosses a bar). No name beside it. */
        var pts = [];
        if (hasTrend) X.forEach(function (e, i) { if (XA[i] != null) pts.push([centre(e), xln.base - XA[i] / maxX * stripH]); });
        function lineTop(l, r) {              // the line's highest point between two x (null: no line there)
          var top = null, at = function (yy) { if (top == null || yy < top) top = yy; };
          for (var i = 0; i < pts.length; i++) {
            var p = pts[i], q = pts[i + 1];
            if (p[0] >= l && p[0] <= r) at(p[1]);
            if (q) [l, r].forEach(function (x) { if (x > p[0] && x < q[0]) at(p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])); });
          }
          return top;
        }
        X.forEach(function (e, xi) {
          var ta = ts(e.month + "-01"), dm = new Date(ta), tb = Date.UTC(dm.getUTCFullYear(), dm.getUTCMonth() + 1, 1);
          var ma = xs(iso(ta)), mb = xs(iso(tb)), cx = (ma + mb) / 2;
          // A bar over its month name (never the whole month's width); the whole month is its pointer target.
          var bw = Math.max(6, Math.min(BAR_W, Math.round((mb - ma) * 0.56))), ht = e.count / maxX * stripH;
          var g = s("g", { class: "st-col st-mark" }, gx);
          g.style.transitionDelay = Math.round((cx - x0) / (x1 - x0) * 1100) + "ms";
          s("path", { d: colPath(cx - bw / 2, xln.base - ht, bw, Math.max(1, ht), bw >= 10 ? 4 : 2), class: "st-f-exploits" }, g);
          var tl = s("text", { x: cx, y: xln.base - ht - 5, class: "st-xl st-fade", "text-anchor": "middle" }, gText, String(e.count));
          tl.style.transitionDelay = Math.round((cx - x0) / (x1 - x0) * 1100 + 380) + "ms";
          // Where the line would run through the count, the count stands just over the line instead.
          var half = tl.getComputedTextLength() / 2, lt = lineTop(cx - half - 3, cx + half + 3), bt = xln.base - ht;
          if (lt != null && lt > bt - 18 && lt < bt + 1) tl.setAttribute("y", lt - 5);
          xln.marks.push({ lane: "exploits", x: cx, y: xln.base - ht - 14, xl: ma, xr: mb, node: g, item: e,
            tip: { value: plural(e.count, "DeFi exploit"), key: "exploits", line: e.usd == null ? "" : money(e.usd) + " lost",
              more: hasTrend && XA[xi] != null ? { key: "trend", line: trendName + " " + avgText(XA[xi]) } : null, foot: monthOf(e) } });
        });
        if (pts.length > 1) {
          var gt = s("g", { class: "st-trend st-fade", "aria-hidden": "true" }, gData);
          gt.style.transitionDelay = "700ms";
          var dpath = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); }).join("");
          s("path", { d: dpath, class: "st-trend-case" }, gt);
          s("path", { d: dpath, class: "st-trend-line" }, gt);
          var pe = pts[pts.length - 1];      // a small point where the line ends: the last whole month
          s("circle", { cx: pe[0].toFixed(1), cy: pe[1].toFixed(1), r: 2.5, class: "st-trend-end" }, gt);
        }
        state.lanes.push(xln);
        y = xln.base; axisY = y;
      }

      /* Month axis. Where the names would touch (narrow phones), every second (or third) month is named. */
      s("line", { x1: x0, x2: x1, y1: axisY, y2: axisY, class: "st-axis" }, gBack);
      var months = [];
      for (var mt = t0; mt < t1;) {
        var d = new Date(mt), next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
        var mx = xs(iso(mt)), nx = xs(iso(next));
        s("line", { x1: mx, x2: mx, y1: axisY, y2: axisY + 5, class: "st-axis" }, gBack);
        var mtx = s("text", { x: (mx + nx) / 2, y: axisY + 19, class: "st-month", "text-anchor": "middle" }, gText, MON[d.getUTCMonth()]);
        months.push({ node: mtx, w: mtx.getComputedTextLength(), span: nx - mx });
        mt = next;
      }
      s("line", { x1: x1, x2: x1, y1: axisY, y2: axisY + 5, class: "st-axis" }, gBack);
      var need = months.reduce(function (m, o) { return Math.max(m, o.w); }, 0) + 8;
      var every = months.length ? Math.max(1, Math.ceil(need / months[0].span)) : 1;
      if (every > 1) months.forEach(function (o, i) { if (i % every) o.node.remove(); });

      /* Milestones: a dashed line from the top of the lanes to its label under the axis (laid out above). An event
         is an outline diamond on the axis; a tool is a filled one, or its number in the strip above the chart. */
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
        placedM.push({ x: it.x, row: c.row, ya: yTopPlot, yb: own ? ly - 13 : ly - 3, tool: !!it.ms.tool });
        mlane.marks.push({ lane: "milestones", x: it.x, y: ly - 12, node: it.t, box: { l: c.l - 4, r: c.r + 4, t: ly - 14, b: ly + 5 }, item: it.ms, tip: tipOf(it.ms) });
      });
      // The diamonds on the axis: the events first, so a tool's diamond lies over a close neighbour.
      placedM.filter(function (p) { return !p.tool; }).concat(placedM.filter(function (p) { return p.tool; })).forEach(function (p) {
        var k = p.tool ? 4.25 : 3.25;
        s("rect", { x: p.x - k, y: axisY - k, width: 2 * k, height: 2 * k, transform: "rotate(45 " + p.x + " " + axisY + ")", class: p.tool ? "st-mdot st-mtool" : "st-mdot st-mevent" }, gText);
      });
      // Numbered tools: the number sits in its diamond in the strip above the chart; the line runs down to the axis.
      if (numbered) tools.forEach(function (ms) {
        var x = xs(ms.date);
        var g = s("g", { class: "st-tool" }, gText);
        s("rect", { x: x - 6.5, y: stripY - 6.5, width: 13, height: 13, rx: 1.5, transform: "rotate(45 " + x + " " + stripY + ")", class: "st-tdot" }, g);
        s("text", { x: x, y: stripY + 3.9, class: "st-tnum", "text-anchor": "middle" }, g, String(numOf(ms)));
        placedM.push({ x: x, row: -1, ya: stripY + 12, yb: axisY, tool: true });
        mlane.marks.push({ lane: "milestones", x: x, y: stripY, node: g, box: { l: x - 11, r: x + 11, t: stripY - 11, b: stripY + 11 }, item: ms, tip: tipOf(ms) });
      });
      mlane.marks.sort(function (a, b) { return a.x - b.x; });
      // Each milestone's dashed line runs from the top gridline down to its label, broken wherever it would
      // cross any text (a lane title, a step label, a month name, another label, the source link).
      var boxes = [].slice.call(gText.querySelectorAll("text")).map(function (te) { return te.getBBox(); });
      if (state.src) boxes.push({ x: state.src.offsetLeft, y: state.src.offsetTop, width: state.src.offsetWidth, height: state.src.offsetHeight });
      placedM.forEach(function (p) {
        var cuts = boxes.filter(function (b) { return p.x >= b.x - 4 && p.x <= b.x + b.width + 4; })
          .map(function (b) { return [b.y - 3, b.y + b.height + 3]; }).sort(function (a, b) { return a[0] - b[0]; });
        var ya = p.ya, yb = p.yb;
        cuts.forEach(function (c) {
          if (c[1] <= ya || c[0] >= yb) return;
          if (c[0] > ya + 2) s("line", { x1: p.x, x2: p.x, y1: ya, y2: c[0], class: "st-mline" }, gBack);
          ya = Math.max(ya, c[1]);
        });
        if (yb > ya + 2) s("line", { x1: p.x, x2: p.x, y1: ya, y2: yb, class: "st-mline" }, gBack);
      });
      var rows = placedM.reduce(function (m, p) { return Math.max(m, p.row + 1); }, 0);
      mlane.top = rowTop - 14; mlane.base = rowTop + (rows - 1) * rowH + 6;
      state.lanes.push(mlane);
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
      h("span", "st-tip-foot", m.tip.foot, tip);
      tip.hidden = false;
      var pw = plot.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight, left, top;
      if (m.lane === "weekly") {
        // Beside the column, never over it: right of it, else left of it, else (a narrow phone) under the
        // lane's baseline, where it cannot cover the column either.
        if (m.x + 14 + tw <= pw) { left = m.x + 14; top = Math.max(0, m.y - 6); }
        else if (m.x - 14 - tw >= 0) { left = m.x - 14 - tw; top = Math.max(0, m.y - 6); }
        else { left = Math.max(0, Math.min(pw - tw, m.x - tw / 2)); top = m.base + 10; }
      } else {
        left = Math.max(0, Math.min(pw - tw, m.x - tw / 2));
        top = m.y - th - 12;
        if (top < 0) top = m.y + 18;
      }
      tip.style.left = Math.round(left) + "px";
      tip.style.top = Math.round(top) + "px";
      // One full stop between the parts: a tool's detail already ends with one.
      if (fromKey) live.textContent = [m.tip.value, m.tip.line, m.tip.more && m.tip.more.line, m.tip.foot].filter(Boolean)
        .map(function (t) { return String(t).replace(/\.$/, ""); }).join(". ");
    }
    function hideTip() {
      if (state.active) state.active.node.classList.remove("is-hot");
      state.active = null;
      tip.hidden = true;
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
    var lastPointer = 0;
    function onPointer(e) {
      if (!state.svg) return;
      var r = state.svg.getBoundingClientRect();
      var m = nearest(e.clientX - r.left, e.clientY - r.top);
      if (m) { if (m !== state.active) showTip(m); } else hideTip();
    }
    plot.addEventListener("pointermove", onPointer);
    plot.addEventListener("pointerdown", function (e) { lastPointer = Date.now(); onPointer(e); });
    plot.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hideTip(); });
    // Keyboard focus opens the latest week; a tap or click (which also focuses the chart) does not.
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
      var svg = state.svg;
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (svg) svg.classList.remove("st-pre"); }); });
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
      destroy: function () {
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        root.removeEventListener("resize", onResize);
        root.removeEventListener("beforeprint", finish);
      }
    };
  }

  /* ---------- the tools key: one row per tool, straight under the chart ---------- */
  function toolKey(fig, tools, title) {
    if (!tools.length) return null;
    var box = h("div", "st-tools", null, fig);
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
    return box;
  }

  /* ---------- the table view: every value without hover ---------- */
  function dataTables(fig, data, exploits, trendName, averages) {
    var det = h("details", "st-table", null, fig);
    h("summary", null, "Show the data", det);
    function table(caption, heads, rows) {
      if (!rows.length) return;
      var wrap = h("div", "st-table-wrap", null, det);
      var t = h("table", null, null, wrap);
      h("caption", null, caption, t);
      var tr = h("tr", null, null, h("thead", null, null, t));
      heads.forEach(function (x) { var th = h("th", null, x, tr); th.scope = "col"; });
      var tb = h("tbody", null, null, t);
      rows.forEach(function (r) { var row = h("tr", null, null, tb); r.forEach(function (c, i) { h(i === 0 ? "th" : "td", null, c, row); if (i === 0) row.firstChild.scope = "row"; }); });
    }
    table("Weekly checkups", ["Date", "Assets watched", "Changed"],
      data.weekly.map(function (w) { return [w.date, String(w.observed), String(w.changed)]; }));
    table("Risk assessments & pre-screenings (upload date)", ["Uploaded", "Asset", "Document"],
      data.documents.map(function (d) { return [d.date, d.name, (d.label || "") + (d.pending ? " (not yet on GitHub; the document's date)" : "")]; }));
    table("Access control reports (study date of each asset)", ["Study date", "Asset"],
      data.reports.map(function (r) { return [r.date, r.name]; }));
    table("Milestones", ["Date", "Milestone", "Detail"],
      data.milestones.map(function (m) { return [m.date, m.label, m.detail || ""]; }));
    table("DeFi exploits per month (source: DefiLlama" + (data.exploitsRead ? ", read " + data.exploitsRead : "") + ")", ["Month", "Exploits", "USD lost"].concat(trendName ? [trendName] : []),
      (exploits || []).map(function (e, i) { return [e.month, String(e.count), money(e.usd)].concat(trendName ? [averages[i] == null ? "" : averages[i].toFixed(1)] : []); }));
  }

  root.buildScopeTimelineData = buildScopeTimelineData;
  root.renderScopeTimeline = renderScopeTimeline;
})(window);
