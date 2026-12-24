/* RWG scope timeline: weekly checkups (assets watched, changed), risk assessments & pre-screenings and access
   control reports on one shared month axis, with milestone markers. It is the second half of the page's opening:
   one computed headline (time and growth; the hero above holds the totals), a colour mark beside each row title
   instead of a legend, and "Show the data" under it. Plain JS, inline SVG, no library, no external resource.
   Styles: timeline.css (uses the site's CSS variables). Text is inserted with textContent only.

   Use:  var t = renderScopeTimeline(container, buildScopeTimelineData({ weekly, collateral, documents, launch }),
         { title?, animate? });   t.destroy() before drawing it again.
   - weekly:     { date, observed, changed, unchanged? } per weekly checkup (or /api/reports items with summary.stats);
                 observed = assets watched; a week given unchanged: null shows no "no change" count
   - collateral: the /api/reports "collateral" items; each is plotted at its EARLIER report's scan date
                 (assessed.reportDate) or, with no earlier report, at its only report's (report.reportDate)
   - documents:  [{ date, name, label }] (only dated ones are plotted)
   - launch:     { date, label, detail }, a milestone the data cannot compute; the others are computed:
                 the first upload, the first weekly checkup, the first week with the most assets watched. */
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var uid = 0;
  var DAY = 864e5;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var ISO = /^\d{4}-\d{2}-\d{2}$/;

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

    var reports = (src.collateral || []).map(function (c) {
      var r = c.report || {}, m = c.meta || {}, a = c.assessed || null;
      var earlier = !!(a && ISO.test(a.reportDate || ""));
      return { date: earlier ? a.reportDate : r.reportDate, name: m.asset || r.symbol || c.basename || "Report", earlier: earlier };
    }).filter(function (r) { return ISO.test(r.date || ""); }).sort(byDate);

    var documents = (src.documents || []).filter(function (d) { return ISO.test(d.date || ""); }).sort(byDate);

    var milestones = [];
    if (documents.length) {
      var d0 = documents[0];
      milestones.push({ date: d0.date, label: "First risk assessment",
        detail: d0.name + (d0.label ? ", " + d0.label : "") + ": the first document uploaded to the Risk Assessments repository" });
    }
    if (weekly.length) {
      milestones.push({ date: weekly[0].date, label: "First weekly checkup", detail: "The first Weekly Access Control Checkup" });
      var max = weekly.reduce(function (m, w) { return Math.max(m, w.observed); }, 0);
      var at = weekly.map(function (w) { return w.observed; }).indexOf(max);
      if (at > 0) {
        var since = weekly.slice(at).every(function (w) { return w.observed === max; });
        milestones.push({ date: weekly[at].date, label: max + " assets watched",
          detail: since ? max + " assets watched every week since" : "The first week with " + max + " assets watched" });
      }
    }
    if (src.launch && ISO.test(src.launch.date || "")) milestones.push(src.launch);
    milestones.sort(byDate);
    return { weekly: weekly, documents: documents, reports: reports, milestones: milestones };
  }

  /* ---------- render ---------- */
  function renderScopeTimeline(container, data, opts) {
    opts = opts || {};
    var reduce = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var W = data.weekly, D = data.documents, R = data.reports, M = data.milestones;
    var all = [].concat(W, D, R, M).map(function (x) { return x.date; }).sort();
    if (!all.length) { container.textContent = "No data for the timeline."; return { destroy: function () {}, redraw: function () {} }; }
    var first = all[0], last = all[all.length - 1];
    var t0 = Date.UTC(+first.slice(0, 4), +first.slice(5, 7) - 1, 1);
    var t1 = Date.UTC(+last.slice(0, 4), +last.slice(5, 7), 1);           // first day after the last month
    var startName = MONTH[+first.slice(5, 7) - 1] + " " + first.slice(0, 4);
    var lastW = W[W.length - 1], firstW = W[0];
    var maxObs = W.reduce(function (m, w) { return Math.max(m, w.observed); }, 0);

    container.textContent = "";
    var fig = h("figure", "st", null, container);

    // One headline, computed from the data: the first date and how the watched assets grew. The page's hero holds
    // the totals; the chart shows only time and growth (no count boxes, no separate legend).
    var growth = W.length && lastW.observed !== firstW.observed
      ? ": coverage grew from " + firstW.observed + " to " + plural(lastW.observed, "watched asset")
      : W.length ? ": " + plural(lastW.observed, "watched asset") : "";
    var headline = h("p", "st-title", opts.title || "Since " + startName + growth, fig);
    headline.id = "st-title-" + (++uid);
    fig.setAttribute("aria-labelledby", headline.id);

    var plot = h("div", "st-plot", null, fig);
    plot.tabIndex = 0;
    plot.setAttribute("role", "group");
    // The how-to lives here only (no visible hint line under the chart).
    plot.setAttribute("aria-label", "Timeline marks. Hover or tap a mark for its details; with the keyboard, use the arrow keys to move between marks and Escape to close.");
    var tip = h("div", "st-tip", null, plot);
    tip.hidden = true;
    var live = h("div", "sr-only", null, fig);
    live.setAttribute("aria-live", "polite");
    dataTables(fig, data);

    var summary = "Timeline from " + startName + " to " + MONTH[+last.slice(5, 7) - 1] + " " + last.slice(0, 4) + ". "
      + (W.length ? plural(W.length, "weekly checkup") + " from " + firstW.date + " to " + lastW.date + "; assets watched grew from "
        + firstW.observed + " to " + lastW.observed + ". " : "")
      + (D.length ? plural(D.length, "risk assessment or pre-screening", "risk assessments and pre-screenings") + " uploaded from " + D[0].date + " to " + D[D.length - 1].date + ". " : "")
      + (R.length ? plural(R.length, "access control report") + ", plotted at the scan date of each asset's earlier or only report, from " + R[0].date + " to " + R[R.length - 1].date + ". " : "")
      + (M.length ? "Milestones: " + M.map(function (m) { return m.label + " " + m.date; }).join("; ") + "." : "");

    // Final state at once: reduced motion, a redraw (opts.animate === false), no IntersectionObserver, or an
    // automated browser (a static capture may be taken before the chart scrolls into view).
    var still = reduce || opts.animate === false || !("IntersectionObserver" in root) || !!(root.navigator && root.navigator.webdriver);
    var state = { animated: still, marks: [], lanes: [], active: null, width: 0, svg: null };

    function draw() {
      var width = Math.floor(plot.clientWidth);
      if (!width || width === state.width) return;
      state.width = width;
      if (state.svg) state.svg.remove();
      hideTip();
      state.marks = []; state.lanes = []; state.active = null;
      var compact = width < 640;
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
        } else s("circle", { cx: 5.5, cy: yy - 4.5, r: 4.5, class: "st-f-" + key }, g);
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
      // "Assets watched"). No "no change" entry: in the weeks 2026-10-19 to 2026-12-21 one watched asset (Liquity
      // BOLD) has no verdict of its own in the reports.
      function legendKey(x, yy) {
        var g = s("g", { class: "st-key" }, gText);
        s("rect", { x: x, y: yy - 9, width: 10, height: 10, rx: 2, class: "st-f-weekly" }, g);
        s("text", { x: x + 15, y: yy, class: "st-ls" }, g, "changed");
      }

      /* Lane 1: one column per weekly checkup, height = assets watched, solid part = changed. */
      var lane = { key: "weekly", marks: [] };
      laneHead("weekly", "Assets watched", null, true);
      var scopeH = compact ? 112 : 150, labelPad = 22;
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
        return { value: d.name, key: "documents", line: d.label || "Document", foot: "Uploaded \u00b7 " + d.date };
      });
      dotLane("reports", "Access control reports", "Scan date of each asset's\nearlier or only report", R, function (r) {
        return { value: r.name, key: "reports", line: r.earlier ? "Earlier report" : "Only report", foot: "Scanned \u00b7 " + r.date };
      });

      /* Month axis. Where the names would touch (narrow phones), every second (or third) month is named. */
      var axisY = y + 16;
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

      /* Milestones: a dashed line from the top of the lanes to its label under the axis. Labels are placed
         latest first, on the first row where they touch no other label and no other milestone's line. */
      var mlane = { key: "milestones", marks: [] };
      var rowTop = axisY + 40, rowH = 18, placedM = [];
      M.slice().reverse().forEach(function (ms) {
        var x = xs(ms.date);
        var t = s("text", { class: "st-ml" }, gText, ms.label);
        var w = t.getComputedTextLength();
        var choice = null;
        // Right of its own line on any row first; left of it only where the right side runs out of room.
        [["start", x + 8, x + 8 + w], ["end", x - 8 - w, x - 8]].some(function (c) {
          if (c[1] < 0 || c[2] > width) return false;
          for (var row = 0; row < 8 && !choice; row++) {
            var ok = placedM.every(function (p) {
              if (p.row === row) return c[2] + 10 < p.l || c[1] - 10 > p.r;
              if (p.row > row) return p.x < c[1] - 6 || p.x > c[2] + 6;      // p's line crosses this row
              return x < p.l - 6 || x > p.r + 6;                                 // this line crosses p's row
            });
            if (ok) choice = { row: row, anchor: c[0], l: c[1], r: c[2] };
          }
          return !!choice;
        });
        if (!choice) choice = { row: placedM.length, anchor: "start", l: x + 8, r: x + 8 + w };
        var ly = rowTop + choice.row * rowH;
        t.setAttribute("x", choice.anchor === "start" ? x + 8 : x - 8);
        t.setAttribute("y", ly);
        t.setAttribute("text-anchor", choice.anchor);
        s("rect", { x: x - 3.5, y: axisY - 3.5, width: 7, height: 7, transform: "rotate(45 " + x + " " + axisY + ")", class: "st-mdot" }, gText);
        placedM.push({ x: x, row: choice.row, l: choice.l, r: choice.r, ly: ly });
        mlane.marks.push({ lane: "milestones", x: x, y: ly - 12, node: t, box: { l: choice.l - 4, r: choice.r + 4, t: ly - 14, b: ly + 5 }, item: ms,
          tip: { value: ms.label, key: null, line: ms.detail || "", foot: "Milestone \u00b7 " + ms.date } });
      });
      mlane.marks.sort(function (a, b) { return a.x - b.x; });
      // Each milestone's dashed line runs from the top gridline down to its label, broken wherever it would
      // cross any text (a lane title, a step label, a month name, another label).
      var boxes = [].slice.call(gText.querySelectorAll("text")).map(function (te) { return te.getBBox(); });
      placedM.forEach(function (p) {
        var cuts = boxes.filter(function (b) { return p.x >= b.x - 4 && p.x <= b.x + b.width + 4; })
          .map(function (b) { return [b.y - 3, b.y + b.height + 3]; }).sort(function (a, b) { return a[0] - b[0]; });
        var ya = yTopPlot, yb = p.ly - 3;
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
      if (fromKey) live.textContent = [m.tip.value, m.tip.line, m.tip.foot].filter(Boolean).join(". ");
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

  /* ---------- the table view: every value without hover ---------- */
  function dataTables(fig, data) {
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
      data.documents.map(function (d) { return [d.date, d.name, d.label || ""]; }));
    table("Access control reports (scan date of each asset's earlier or only report)", ["Scan date", "Asset", "Report"],
      data.reports.map(function (r) { return [r.date, r.name, r.earlier ? "Earlier report" : "Only report"]; }));
    table("Milestones", ["Date", "Milestone", "Detail"],
      data.milestones.map(function (m) { return [m.date, m.label, m.detail || ""]; }));
  }

  root.buildScopeTimelineData = buildScopeTimelineData;
  root.renderScopeTimeline = renderScopeTimeline;
})(window);
