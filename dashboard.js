/* Dashboard, KPI cards and before/after comparison. Every number is computed here from
   window.GK_COLS (Dataset 1 = y 0, 2025; Dataset 2 = y 1, 2026). */
(function () {
  'use strict';
  var C = window.GK_COLS, M = window.GK_META, N = M.n;
  var css = getComputedStyle(document.documentElement);
  var col = function (n) { return css.getPropertyValue(n).trim(); };
  var COL = { before: col('--before'), after: col('--after'), ink: col('--ink'), muted: col('--muted'), line: 'rgba(17,26,62,.08)', violet: col('--violet'), blue: col('--blue'),
    brands: [col('--b0'), col('--b1'), col('--b2')], plats: ['#2a78d6', '#14213d', '#e8a33d'] };
  var YC = [COL.before, COL.after], YN = ['2025 (before)', '2026 (after, simulated)'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.Chart) {
    Chart.defaults.font.family = "'Inter', 'Segoe UI', system-ui, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = COL.muted;
    Chart.defaults.borderColor = COL.line;
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.legend.labels.boxHeight = 12;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.tooltip.backgroundColor = COL.ink;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.animation.duration = reduce ? 0 : 1100;
    Chart.defaults.animation.easing = 'easeOutQuart';
    Chart.defaults.maintainAspectRatio = false;
  }

  // ---------------------------------------------------------------- data helpers
  function filter(f) {
    var out = [];
    for (var i = 0; i < N; i++) {
      if (f.y != null && f.y !== 'both' && C.y[i] !== +f.y) continue;
      if (f.b != null && f.b >= 0 && C.b[i] !== f.b) continue;
      if (f.p != null && f.p >= 0 && C.p[i] !== f.p) continue;
      if (f.pk != null && f.pk >= 0 && C.pk[i] !== f.pk) continue;
      out.push(i);
    }
    return out;
  }
  function byYear(idx) { var a = [[], []]; idx.forEach(function (i) { a[C.y[i]].push(i); }); return a; }
  function mean(idx, fn) { if (!idx.length) return null; var s = 0; for (var k = 0; k < idx.length; k++) s += fn(idx[k]); return s / idx.length; }
  var KF = {
    acc: function (idx) { return mean(idx, function (i) { return C.ok[i]; }) * 100; },
    par: function (idx) { return mean(idx, function (i) { return C.pr[i] - (C.rf[i] ? C.sub[i] : 0); }); },
    ratio: function (idx) { var pk = idx.filter(function (i) { return C.pk[i]; }); return mean(pk.length ? pk : idx, function (i) { return C.r[i]; }); },
    'var': function (idx) { return mean(idx, function (i) { return C.v[i]; }); },
    rt: function (idx) { return mean(idx, function (i) { return C.rt[i]; }); },
    rf: function (idx) { return mean(idx, function (i) { return C.rf[i]; }) * 100; }
  };
  function kpi(key, idx) { if (!idx.length) return null; var v = KF[key](idx); return v == null || isNaN(v) ? null : v; }
  function fmt(k, v) {
    if (v == null) return '–';
    var d = GK.kpis.filter(function (x) { return x.key === k; })[0];
    var s = v.toFixed(d.dec);
    return d.unit === '$' ? '$' + s : s + d.unit;
  }
  var full = byYear(filter({}));
  window.GKD = { C: C, M: M, filter: filter, byYear: byYear, kpi: kpi, fmt: fmt, full: full, COL: COL };

  // ---------------------------------------------------------------- shared tooltip
  var tip = document.createElement('div'); tip.className = 'tip'; document.body.appendChild(tip);
  function showTip(e, html) { tip.innerHTML = html; tip.style.opacity = 1; var x = e.clientX + 14, y = e.clientY + 14; if (x + 200 > innerWidth) x = e.clientX - 200; tip.style.left = x + 'px'; tip.style.top = y + 'px'; }
  function hideTip() { tip.style.opacity = 0; }
  window.GKD.showTip = showTip; window.GKD.hideTip = hideTip;

  // ---------------------------------------------------------------- dashboard state
  var S = { y: 'both', b: -1, p: -1, pk: -1, lineKpi: 'acc', drill: -1, heat: 'count' };
  var charts = {}, built = false;
  var $ = function (id) { return document.getElementById(id); };

  function years() { return S.y === 'both' ? [0, 1] : [+S.y]; }
  function cur() { return filter({ y: S.y, b: S.b, p: S.p, pk: S.pk }); }

  function makeChart(id, cfg) { if (charts[id]) charts[id].destroy(); charts[id] = new Chart($(id), cfg); return charts[id]; }

  // ---------------------------------------------------------------- KPI row
  function renderKpis(idx) {
    var yy = byYear(idx), row = $('kpiRow'); if (!row) return;
    if (!row.children.length) {
      row.innerHTML = GK.kpis.map(function (k) {
        return '<div class="kc glass" data-k="' + k.key + '"><span class="kn">' + k.name + '</span><div class="kv2"><span class="kb"></span><span class="ka"></span></div><span class="kd"></span><span class="kt">Target ' + k.targetText + '</span></div>';
      }).join('');
    }
    GK.kpis.forEach(function (k) {
      var el = row.querySelector('[data-k="' + k.key + '"]');
      var v0 = kpi(k.key, yy[0]), v1 = kpi(k.key, yy[1]);
      var kb = el.querySelector('.kb'), ka = el.querySelector('.ka'), kd = el.querySelector('.kd');
      if (S.y === 'both') {
        kb.textContent = fmt(k.key, v0) + ' →'; kb.hidden = false;
        tweenText(ka, v1, k); ka.classList.remove('single0');
        if (v0 != null && v1 != null) {
          var d = v1 - v0, good = k.dir === 'up' ? d >= 0 : d <= 0;
          kd.className = 'kd ' + (good ? 'good' : 'bad');
          kd.textContent = (d >= 0 ? '▲ +' : '▼ −') + (k.unit === '$' ? '$' + Math.abs(d).toFixed(2) : Math.abs(d).toFixed(k.dec) + (k.unit === '%' ? ' pts' : k.unit)) + ' (' + (d >= 0 ? '+' : '−') + Math.abs(d / v0 * 100).toFixed(1) + '%)';
        } else kd.textContent = '';
      } else {
        var y = +S.y, v = y ? v1 : v0;
        kb.hidden = true; tweenText(ka, v, k); ka.classList.toggle('single0', y === 0);
        var met = v == null ? null : (k.dir === 'up' ? v >= k.target : v <= k.target);
        kd.className = 'kd ' + (met ? 'good' : 'bad'); kd.textContent = v == null ? '' : (met ? '● Meets target' : '● Below target');
      }
    });
  }
  function tweenText(el, v, k) {
    if (v == null) { el.textContent = '–'; return; }
    var from = parseFloat(el.dataset.v || v);
    el.dataset.v = v;
    if (reduce || !window.gsap) { el.textContent = fmt(k.key, v); return; }
    var o = { x: from };
    gsap.to(o, { x: v, duration: .9, ease: 'power3.out', onUpdate: function () { el.textContent = fmt(k.key, o.x); } });
  }

  // ---------------------------------------------------------------- charts
  var divider = { id: 'divider', afterDatasetsDraw: function (c) {
    if (!c.options.plugins.divider) return;
    var x = (c.scales.x.getPixelForValue(11) + c.scales.x.getPixelForValue(12)) / 2, a = c.chartArea, ctx = c.ctx;
    ctx.save(); ctx.strokeStyle = COL.ink; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, a.top); ctx.lineTo(x, a.bottom); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = COL.ink; ctx.font = '600 11px Inter, system-ui, sans-serif'; ctx.fillText('App goes live, Jan 1, 2026', Math.min(x + 6, a.right - 150), a.top + 12); ctx.restore();
  } };

  function lineChart(idx) {
    var k = GK.kpis.filter(function (x) { return x.key === S.lineKpi; })[0];
    var labels = [], data = [[], []];
    for (var y = 0; y < 2; y++) for (var m = 0; m < 12; m++) labels.push(MONTHS[m] + ' ' + (y ? '26' : '25'));
    var yy = byYear(idx);
    [0, 1].forEach(function (y) {
      var bym = []; for (var m = 0; m < 12; m++) bym.push([]);
      yy[y].forEach(function (i) { bym[C.m[i]].push(i); });
      for (var j = 0; j < 24; j++) data[y].push(null);
      bym.forEach(function (arr, m) { if (years().indexOf(y) >= 0) data[y][y * 12 + m] = kpi(k.key, arr); });
    });
    var tgt = labels.map(function () { return k.target; });
    var ds = [0, 1].filter(function (y) { return years().indexOf(y) >= 0; }).map(function (y) {
      return { label: YN[y], data: data[y], borderColor: YC[y], backgroundColor: YC[y] + '22', fill: true, tension: .35, borderWidth: 2.5, pointRadius: 3, pointHoverRadius: 6, spanGaps: false };
    });
    ds.push({ label: 'Target ' + k.targetText, data: tgt, borderColor: COL.ink, borderDash: [3, 4], borderWidth: 1.2, pointRadius: 0, fill: false });
    makeChart('cLine', { type: 'line', data: { labels: labels, datasets: ds },
      options: { interaction: { mode: 'index', intersect: false }, plugins: { divider: true, legend: { position: 'bottom' },
        tooltip: { callbacks: { label: function (c) { return c.raw == null ? null : c.dataset.label + ': ' + fmt(k.key, c.raw); } }, filter: function (i) { return i.raw != null; } } },
        scales: { y: { grace: '12%', ticks: { callback: function (v) { return fmt(k.key, v); }, maxTicksLimit: 6 } }, x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } } } },
      plugins: [divider] });
    var v0 = kpi(k.key, yy[0]), v1 = kpi(k.key, yy[1]);
    var txt = {
      acc: 'Accuracy in 2026 averages ' + fmt('acc', v1) + ' against ' + fmt('acc', v0) + ' in 2025, but single months still swing by several points. One month is not a trend, so the owner should judge on three-month averages.',
      par: 'Profit kept per order averages ' + fmt('par', v1) + ' in 2026 against ' + fmt('par', v0) + '. Prices did not change: the gain comes from fewer refunds.',
      ratio: 'Orders waiting per staff member in the rush fall from ' + fmt('ratio', v0) + ' to ' + fmt('ratio', v1) + ', under the target of 2, because tickets move faster and three staff-hours move into the peaks.',
      'var': 'Orders run ' + fmt('var', v1) + ' past their quoted time in 2026 against ' + fmt('var', v0) + ' in 2025, under the 5-minute target.',
      rt: 'The average rating moves from ' + fmt('rt', v0) + ' to ' + fmt('rt', v1) + ', the low end of the gain reported in Acrelec\'s pilots.',
      rf: 'The refund rate halves from ' + fmt('rf', v0) + ' to ' + fmt('rf', v1) + ', since refunds only happen on wrong orders.'
    }[k.key];
    if (S.y !== 'both') txt = (S.y === '0' ? '2025: ' : '2026: ') + k.name + ' averages ' + fmt(k.key, S.y === '0' ? v0 : v1) + ' with the current filters (target ' + k.targetText + ').';
    $('iLine').textContent = txt;
  }

  function areaChart(idx) {
    var yy = byYear(idx), labels = []; for (var h = 0; h < 24; h++) labels.push(h + ':00');
    var ds = years().map(function (y) {
      var c = new Array(24).fill(0); yy[y].forEach(function (i) { c[C.h[i]]++; });
      return { label: YN[y], data: c, borderColor: YC[y], backgroundColor: YC[y] + '30', fill: 'origin', tension: .4, pointRadius: 0, pointHoverRadius: 5, borderWidth: 2 };
    });
    makeChart('cArea', { type: 'line', data: { labels: labels, datasets: ds },
      options: { interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.raw + ' orders'; } } } },
        scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 8, maxRotation: 0 } }, y: { beginAtZero: true, title: { display: true, text: 'Orders' } } } } });
  }

  function donutChart(idx) {
    var yy = byYear(idx);
    var ds = years().map(function (y) {
      var c = [0, 0, 0]; yy[y].forEach(function (i) { c[C.p[i]]++; });
      return { label: y ? '2026' : '2025', data: c, backgroundColor: COL.plats, borderColor: '#fff', borderWidth: 3, hoverOffset: 8 };
    });
    makeChart('cDonut', { type: 'doughnut', data: { labels: M.platforms, datasets: ds },
      options: { cutout: '58%', plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { var t = c.dataset.data.reduce(function (a, b) { return a + b; }, 0); return c.dataset.label + ' · ' + c.label + ': ' + c.raw + ' (' + (c.raw / t * 100).toFixed(1) + '%)'; } } } } } });
    $('donutCenter').innerHTML = '<span><b>' + idx.length.toLocaleString() + '</b>orders</span>';
    $('donutNote').textContent = S.y === 'both' ? 'Share of orders by platform. Inner ring 2025, outer ring 2026.' : 'Share of orders by platform, ' + (S.y === '0' ? '2025.' : '2026.');
  }

  function brandChart(idx) {
    var yy = byYear(idx), labels, groups, colorsFor;
    if (S.drill < 0) {
      labels = M.brands; groups = function (i) { return C.b[i]; };
    } else {
      var items = []; M.items.forEach(function (n, j) { if (M.itemBrand[j] === S.drill) items.push(j); });
      labels = items.map(function (j) { return M.items[j]; });
      groups = function (i) { return items.indexOf(C.it[i]); };
    }
    var ds = years().map(function (y) {
      var sums = labels.map(function () { return [0, 0]; });
      yy[y].forEach(function (i) { var g = groups(i); if (g >= 0) { sums[g][0] += C.pr[i] - (C.rf[i] ? C.sub[i] : 0); sums[g][1]++; } });
      return { label: YN[y], data: sums.map(function (s) { return s[1] ? +(s[0] / s[1]).toFixed(2) : null; }), backgroundColor: YC[y], borderRadius: 6, maxBarThickness: 44 };
    });
    makeChart('cBrand', { type: 'bar', data: { labels: labels, datasets: ds },
      options: { indexAxis: S.drill < 0 ? 'x' : 'y', interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': $' + (c.raw || 0).toFixed(2); } } } },
        scales: { x: { grid: { display: S.drill >= 0 }, ticks: S.drill >= 0 ? { callback: function (v) { return '$' + v; } } : {} }, y: { beginAtZero: true, grid: { display: S.drill < 0 }, ticks: S.drill < 0 ? { callback: function (v) { return '$' + v; } } : {} } },
        onHover: function (e, el) { e.native.target.style.cursor = el.length && S.drill < 0 ? 'pointer' : 'default'; },
        onClick: function (e, el) { if (S.drill < 0 && el.length) { S.drill = el[0].index; $('drillBack').hidden = false; setTimeout(function () { brandChart(cur()); }, 0); } } } });
    var yy2 = byYear(idx);
    if (S.drill < 0) {
      var v = M.brands.map(function (n, b) { return [kpi('acc', yy2[0].filter(function (i) { return C.b[i] === b; })), kpi('acc', yy2[1].filter(function (i) { return C.b[i] === b; }))]; });
      $('iBrand').textContent = 'Refunds pull profit down most where accuracy is weakest: Flame and Bun accuracy is ' + fmt('acc', v[2][0]) + ' in 2025 and ' + fmt('acc', v[2][1]) + ' in 2026. Click a brand to see which menu items carry its margin.';
    } else {
      $('iBrand').textContent = M.brands[S.drill] + ': large entrees carry the margin, while drinks and small sides earn the least per order. The menu engineering view helps the owner price and promote the right items.';
    }
  }

  function compareChart(idx) {
    var yy = byYear(idx);
    var ds = years().map(function (y) {
      return { label: YN[y], data: [0, 1].map(function (pk) { return +kpi('acc', yy[y].filter(function (i) { return C.pk[i] === pk; })).toFixed(1); }), backgroundColor: YC[y], borderRadius: 6, maxBarThickness: 56 };
    });
    makeChart('cCompare', { type: 'bar', data: { labels: ['Off-peak hours', 'Peak hours (11–13, 18–20)'], datasets: ds },
      options: { plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.raw + '%'; } } } },
        scales: { y: { min: 70, max: 100, ticks: { callback: function (v) { return v + '%'; } } }, x: { grid: { display: false } } } } });
  }

  function histChart(idx) {
    var yy = byYear(idx), edges = []; for (var e = -6; e <= 20; e += 2) edges.push(e);
    var labels = edges.map(function (e, i) { return i === edges.length - 1 ? '≥ ' + e : e + ' to ' + (e + 2); });
    var ds = years().map(function (y) {
      var c = new Array(edges.length).fill(0);
      yy[y].forEach(function (i) { var v = C.v[i], k = Math.floor((v + 6) / 2); if (k < 0) k = 0; if (k > edges.length - 1) k = edges.length - 1; c[k]++; });
      var n = yy[y].length || 1;
      return { label: YN[y], data: c.map(function (x) { return +(x / n * 100).toFixed(1); }), backgroundColor: YC[y] + 'cc', borderRadius: 4, barPercentage: 1, categoryPercentage: .85 };
    });
    makeChart('cHist', { type: 'bar', data: { labels: labels, datasets: ds },
      options: { plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { title: function (c) { return c[0].label + ' min vs quote'; }, label: function (c) { return c.dataset.label + ': ' + c.raw + '% of orders'; } } } },
        scales: { y: { beginAtZero: true, ticks: { callback: function (v) { return v + '%'; } } }, x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 }, title: { display: true, text: 'Minutes past quoted prep time' } } } } });
  }

  function ratingChart(idx) {
    var yy = byYear(idx);
    var ds = years().map(function (y) {
      return { label: YN[y], data: [1, 0].map(function (ok) { var a = yy[y].filter(function (i) { return C.ok[i] === ok; }); return a.length ? +kpi('rt', a).toFixed(2) : null; }), backgroundColor: YC[y], borderRadius: 6, maxBarThickness: 56 };
    });
    makeChart('cRating', { type: 'bar', data: { labels: ['Correct orders', 'Wrong orders'], datasets: ds },
      options: { plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.raw + ' stars'; } } } },
        scales: { y: { min: 1, max: 5, ticks: { stepSize: 1 } }, x: { grid: { display: false } } } } });
  }

  function heat(idx) {
    var el = $('heat'), yy = byYear(idx), metric = S.heat;
    var ys = years();
    var cells = ys.map(function (y) {
      var g = []; for (var d = 0; d < 7; d++) { g.push([]); for (var h = 0; h < 24; h++) g[d].push([]); }
      yy[y].forEach(function (i) { g[C.dw[i]][C.h[i]].push(i); });
      return g.map(function (row) { return row.map(function (a) {
        if (metric === 'count') return a.length;
        if (!a.length) return null;
        if (metric === 'ratio') return mean(a, function (i) { return C.r[i]; });
        return kpi('acc', a);
      }); });
    });
    var all = []; cells.forEach(function (g) { g.forEach(function (r) { r.forEach(function (v) { if (v != null) all.push(v); }); }); });
    var lo = metric === 'acc' ? 60 : 0, hi = metric === 'acc' ? 100 : Math.max.apply(null, all.concat([1]));
    if (metric === 'ratio') hi = Math.max(3, hi);
    function color(v) {
      if (v == null) return 'rgba(17,26,62,.04)';
      var t = Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
      if (metric === 'acc') t = 1 - t; // darker = more mistakes
      var a = [238, 241, 246], b = metric === 'count' ? [20, 33, 61] : [192, 57, 43];
      var c = a.map(function (x, k) { return Math.round(x + (b[k] - x) * Math.pow(t, .85)); });
      return 'rgb(' + c.join(',') + ')';
    }
    var unit = metric === 'count' ? ' orders' : metric === 'ratio' ? ' orders per staff' : '% correct';
    var html = '';
    ys.forEach(function (y, gi) {
      if (ys.length > 1) html += '<div class="hl" style="grid-column:1/-1;color:' + YC[y] + ';margin-top:' + (gi ? '10px' : '0') + '">' + (y ? '2026 · after' : '2025 · before') + '</div>';
      html += '<div></div>'; for (var h = 0; h < 24; h++) html += '<div class="hh">' + (h % 3 === 0 ? h : '') + '</div>';
      for (var d = 0; d < 7; d++) {
        html += '<div class="hl">' + M.dow[d] + '</div>';
        for (var h2 = 0; h2 < 24; h2++) {
          var v = cells[gi][d][h2];
          var vt = v == null ? 'no orders' : (metric === 'count' ? v : v.toFixed(metric === 'acc' ? 1 : 2)) + unit;
          html += '<div class="hc" style="background:' + color(v) + '" data-t="' + (y ? '2026' : '2025') + ' · ' + M.dow[d] + ' ' + h2 + ':00 · ' + vt + '"></div>';
        }
      }
    });
    el.innerHTML = html;
    var lg = $('heatLegend');
    var lowL = metric === 'acc' ? 'Fewer mistakes' : 'Low', hiL = metric === 'acc' ? 'More mistakes' : 'High';
    lg.innerHTML = '<span>' + lowL + '</span><span class="bar" style="background:linear-gradient(90deg,' + color(metric === 'acc' ? hi : lo) + ',' + color(metric === 'acc' ? lo : hi) + ')"></span><span>' + hiL + '</span>';
    var txt = { count: 'Friday and Saturday dinners are the busiest cells in both years: demand is unchanged, so the improvement has to come from how the kitchen copes.',
      ratio: 'The staffing ratio is highest in the rush cells. In 2026 those cells cool down because orders move faster and three staff-hours shift into 11, 13 and 20 h.',
      acc: 'Darker cells have more wrong orders. In 2025 they cluster in the lunch and dinner rush; in 2026 the whole grid lightens.' }[metric];
    $('iHeat').textContent = txt;
  }

  function renderAll() {
    var idx = cur();
    $('fCount').textContent = idx.length.toLocaleString() + ' orders in view';
    renderKpis(idx);
    if (!built) return;
    lineChart(idx); areaChart(idx); donutChart(idx); brandChart(idx); compareChart(idx); histChart(idx); ratingChart(idx); heat(idx);
  }

  // ---------------------------------------------------------------- filters
  function segBind(id, fn) {
    var g = $(id); if (!g) return;
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      Array.prototype.forEach.call(g.children, function (x) { x.classList.toggle('on', x === b); });
      fn(b.dataset.v);
      if (window.gsap && !reduce) gsap.fromTo(b, { scale: .92 }, { scale: 1, duration: .35, ease: 'back.out(3)' });
    });
  }
  function initFilters() {
    M.brands.forEach(function (n, i) { $('fBrand').insertAdjacentHTML('beforeend', '<option value="' + i + '">' + n + '</option>'); });
    M.platforms.forEach(function (n, i) { $('fPlat').insertAdjacentHTML('beforeend', '<option value="' + i + '">' + n + '</option>'); });
    GK.kpis.forEach(function (k) { $('lineKpi').insertAdjacentHTML('beforeend', '<option value="' + k.key + '">' + k.name + '</option>'); });
    segBind('fYear', function (v) { S.y = v; renderAll(); });
    segBind('fPeak', function (v) { S.pk = +v; renderAll(); });
    segBind('heatMetric', function (v) { S.heat = v; if (built) heat(cur()); });
    $('fBrand').addEventListener('change', function (e) { S.b = +e.target.value; S.drill = -1; $('drillBack').hidden = true; renderAll(); });
    $('fPlat').addEventListener('change', function (e) { S.p = +e.target.value; renderAll(); });
    $('lineKpi').addEventListener('change', function (e) { S.lineKpi = e.target.value; lineChart(cur()); });
    $('drillBack').addEventListener('click', function () { S.drill = -1; $('drillBack').hidden = true; brandChart(cur()); });
    $('fReset').addEventListener('click', function () {
      S.y = 'both'; S.b = -1; S.p = -1; S.pk = -1; S.drill = -1; $('drillBack').hidden = true;
      $('fBrand').value = '-1'; $('fPlat').value = '-1';
      [['fYear', 'both'], ['fPeak', '-1']].forEach(function (p) { Array.prototype.forEach.call($(p[0]).children, function (x) { x.classList.toggle('on', x.dataset.v === p[1]); }); });
      renderAll();
    });
    $('heat').addEventListener('mousemove', function (e) { var c = e.target.closest('.hc'); if (c) showTip(e, c.dataset.t); else hideTip(); });
    $('heat').addEventListener('mouseleave', hideTip);
  }

  // ---------------------------------------------------------------- KPI section cards
  function kpiCards() {
    var el = $('kpiCards'); if (!el) return;
    el.innerHTML = GK.kpis.map(function (k) {
      var v0 = kpi(k.key, full[0]), v1 = kpi(k.key, full[1]);
      var met = k.dir === 'up' ? v1 >= k.target : v1 <= k.target;
      var lo = Math.min(v0, v1, k.target) * .85, hi = Math.max(v0, v1, k.target) * 1.08;
      var pct = function (v) { return ((v - lo) / (hi - lo) * 100).toFixed(1) + '%'; };
      return '<article class="kcard glass tilt"><div class="top"><span class="mini-label">' + (k.dir === 'up' ? 'Higher is better' : 'Lower is better') + '</span>' +
        (met ? '<span class="met"><i data-lucide="check"></i>Target met</span>' : '') + '</div><h3>' + k.name + '</h3><p class="formula">' + k.formula + '</p>' +
        '<div class="vals"><span class="v0">' + fmt(k.key, v0) + '</span><span class="arrow">→</span><span class="v1" data-kv="' + v1 + '" data-key="' + k.key + '">' + fmt(k.key, v1) + '</span></div>' +
        '<div class="kbar" aria-hidden="true"><i class="b0" style="width:' + pct(v0) + '"></i><i class="b1" style="width:' + pct(v1) + '"></i><i class="tg" style="left:' + pct(k.target) + '"></i></div>' +
        '<p class="tgt">2025 → 2026 (simulated) · target ' + k.targetText + ' (black mark)</p><p class="why">' + k.why + '</p></article>';
    }).join('');
  }

  // ---------------------------------------------------------------- comparison section
  var cmpY = 0, morph = {};
  function cmpBuild() {
    var el = $('cmp'); if (!el) return;
    el.innerHTML = GK.kpis.map(function (k) {
      return '<div class="cm glass" data-k="' + k.key + '"><span class="lab">' + k.name + '</span><span class="val"></span><div class="track"><span class="fill"></span><span class="tgt"></span></div><div class="delta"><span>Target ' + k.targetText + '</span><span class="d"></span></div></div>';
    }).join('');
    var tb = $('cmpTable').querySelector('tbody');
    tb.innerHTML = GK.kpis.map(function (k) {
      var v0 = kpi(k.key, full[0]), v1 = kpi(k.key, full[1]), d = v1 - v0, met = k.dir === 'up' ? v1 >= k.target : v1 <= k.target;
      var dTxt = (d >= 0 ? '+' : '−') + (k.unit === '$' ? '$' + Math.abs(d).toFixed(2) : Math.abs(d).toFixed(k.dec) + (k.unit === '%' ? ' pts' : k.unit));
      return '<tr><td><b>' + k.name + '</b></td><td>' + k.targetText + '</td><td>' + fmt(k.key, v0) + '</td><td><b>' + fmt(k.key, v1) + '</b></td><td>' + dTxt + '</td><td>' + (d / v0 * 100 >= 0 ? '+' : '−') + Math.abs(d / v0 * 100).toFixed(1) + '%</td><td><span class="st ' + (met ? 'done' : 'prog') + '">' + (met ? 'Target met' : 'Not met') + '</span></td></tr>';
    }).join('');
    cmpSet(0, true);
  }
  function cmpSet(y, instant) {
    cmpY = y;
    var sw = $('ySwitch'); sw.classList.toggle('y1', y === 1);
    Array.prototype.forEach.call(sw.querySelectorAll('button'), function (b) { var on = +b.dataset.y === y; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    GK.kpis.forEach(function (k) {
      var el = document.querySelector('.cm[data-k="' + k.key + '"]'); if (!el) return;
      var v0 = kpi(k.key, full[0]), v1 = kpi(k.key, full[1]), v = y ? v1 : v0;
      var lo = Math.min(v0, v1, k.target) * .8, hi = Math.max(v0, v1, k.target) * 1.1;
      var p = function (x) { return ((x - lo) / (hi - lo) * 100).toFixed(1) + '%'; };
      el.querySelector('.fill').style.width = p(v); el.querySelector('.fill').style.background = YC[y];
      el.querySelector('.tgt').style.left = p(k.target);
      var val = el.querySelector('.val'); val.style.color = YC[y];
      var from = parseFloat(val.dataset.v || v); val.dataset.v = v;
      if (instant || reduce || !window.gsap) val.textContent = fmt(k.key, v);
      else { var o = { x: from }; gsap.to(o, { x: v, duration: .9, ease: 'power3.inOut', onUpdate: function () { val.textContent = fmt(k.key, o.x); } }); }
      var d = v1 - v0;
      el.querySelector('.d').textContent = y ? ((d >= 0 ? '+' : '−') + Math.abs(d / v0 * 100).toFixed(1) + '% vs 2025') : '2025 baseline';
    });
    morphCharts(y);
  }
  function morphCharts(y) {
    if (!morph.brand) return;
    var accB = M.brands.map(function (n, b) { return +kpi('acc', full[y].filter(function (i) { return C.b[i] === b; })).toFixed(1); });
    var parP = M.platforms.map(function (n, p) { return +kpi('par', full[y].filter(function (i) { return C.p[i] === p; })).toFixed(2); });
    [[morph.brand, accB], [morph.plat, parP]].forEach(function (x) { x[0].data.datasets[0].data = x[1]; x[0].data.datasets[0].backgroundColor = YC[y]; x[0].data.datasets[0].label = y ? '2026 (simulated)' : '2025 (original)'; x[0].update(); });
  }
  function morphBuild() {
    if (morph.brand) return;
    morph.brand = new Chart($('cMorphBrand'), { type: 'bar', data: { labels: M.brands, datasets: [{ label: '2025', data: [0, 0, 0], backgroundColor: COL.before, borderRadius: 8, maxBarThickness: 70 }] },
      options: { animation: { duration: reduce ? 0 : 900, easing: 'easeInOutCubic' }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + c.raw + '%'; } } } }, scales: { y: { min: 70, max: 100, ticks: { callback: function (v) { return v + '%'; } } }, x: { grid: { display: false } } } } });
    morph.plat = new Chart($('cMorphPlat'), { type: 'bar', data: { labels: M.platforms, datasets: [{ label: '2025', data: [0, 0, 0], backgroundColor: COL.before, borderRadius: 8, maxBarThickness: 70 }] },
      options: { animation: { duration: reduce ? 0 : 900, easing: 'easeInOutCubic' }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': $' + c.raw.toFixed(2); } } } }, scales: { y: { beginAtZero: true, ticks: { callback: function (v) { return '$' + v; } } }, x: { grid: { display: false } } } } });
    morphCharts(cmpY);
  }
  function initCompare() {
    cmpBuild();
    $('ySwitch').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { stopAuto(); cmpSet(+b.dataset.y); } });
    var timer = null, btn = $('autoplay');
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; btn.innerHTML = '<i data-lucide="play"></i>Auto-play'; if (window.lucide) lucide.createIcons(); } }
    btn.addEventListener('click', function () {
      if (timer) { stopAuto(); return; }
      cmpSet(cmpY ? 0 : 1); timer = setInterval(function () { cmpSet(cmpY ? 0 : 1); }, 2600);
      btn.innerHTML = '<i data-lucide="pause"></i>Stop'; if (window.lucide) lucide.createIcons();
    });
    window.GKD.cmpSet = cmpSet;
  }

  // ---------------------------------------------------------------- lazy build on scroll
  function whenVisible(el, fn) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); fn(); } }, { rootMargin: '200px 0px' });
    io.observe(el);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.Chart || !C) return;
    initFilters(); renderAll(); kpiCards(); initCompare();
    whenVisible(document.querySelector('.dash-grid'), function () { built = true; renderAll(); });
    whenVisible(document.querySelector('.cmp-charts'), morphBuild);
  });
})();
