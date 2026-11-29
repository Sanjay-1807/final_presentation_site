/* Page interactions: navigation, scroll animations, stakeholder map, research cards, data flow,
   enterprise architecture diagram, RACI, charter, app walkthrough and presentation mode. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduce = true; // static, professional look: no motion effects
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function icons() { if (window.lucide) lucide.createIcons({ attrs: { 'stroke-width': 1.9 } }); }

  // ---------------------------------------------------------------- navigation
  var sections = $$('main > section[id]');
  function initNav() {
    var list = $('menuList'), rail = $('rail');
    sections.forEach(function (s, i) {
      list.insertAdjacentHTML('beforeend', '<li><a href="#' + s.id + '"><span>' + String(i + 1).padStart(2, '0') + '</span>' + esc(s.dataset.title) + '</a></li>');
      rail.insertAdjacentHTML('beforeend', '<a href="#' + s.id + '" data-t="' + esc(s.dataset.title) + '" aria-label="' + esc(s.dataset.title) + '"></a>');
    });
    var btn = $('menuBtn'), panel = $('menuPanel');
    function close() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    var bar = $('readBar'), ticking = false;
    function onScroll() {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
      var mid = innerHeight * .35, cur = sections[0];
      sections.forEach(function (s) { if (s.getBoundingClientRect().top <= mid) cur = s; });
      $$('#rail a').forEach(function (a) { a.classList.toggle('on', a.hash === '#' + cur.id); });
      $$('#menuList a').forEach(function (a) { a.classList.toggle('cur', a.hash === '#' + cur.id); });
      ticking = false;
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  // ---------------------------------------------------------------- counters
  function fmtNum(v, el) {
    var d = +(el.dataset.dec || 0), s = Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (el.dataset.prefix || '') + s + (el.dataset.suffix || '');
  }
  function initCounters() {
    $$('[data-count]').forEach(function (el) {
      var from = +el.dataset.count, to = el.dataset.to != null ? +el.dataset.to : null;
      if (to != null) {
        el.innerHTML = '<small style="font-size:.55em;opacity:.65">' + fmtNum(from, el) + ' → </small><span>' + fmtNum(to, el) + '</span>';
      } else el.textContent = fmtNum(from, el);
      if (reduce || !hasGsap) return;
      var target = to != null ? el.querySelector('span') : el, a = to != null ? from : 0, b = to != null ? to : from;
      var o = { v: a };
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: function () {
        gsap.fromTo(o, { v: a }, { v: b, duration: 1.6, ease: 'power3.out', onUpdate: function () { target.textContent = fmtNum(o.v, el); } });
      } });
    });
  }

  // ---------------------------------------------------------------- 3D tilt
  function initTilt() {
    if (reduce || !finePointer) return;
    document.addEventListener('pointermove', function (e) {
      var t = e.target.closest && e.target.closest('.tilt'); if (!t) return;
      var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      t.style.transform = 'perspective(900px) rotateX(' + (-y * 7).toFixed(2) + 'deg) rotateY(' + (x * 9).toFixed(2) + 'deg) translateZ(6px)';
    });
    document.addEventListener('pointerout', function (e) { var t = e.target.closest && e.target.closest('.tilt'); if (t && !t.contains(e.relatedTarget)) t.style.transform = ''; });
  }

  // ---------------------------------------------------------------- scroll animations
  function initAnims() {
    if (reduce || !hasGsap) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-title .w', { yPercent: 110, rotateX: -60, opacity: 0, duration: 1, stagger: .08, ease: 'power4.out', delay: .1 });
    gsap.from(['.hero .eyebrow', '.hero-sub', '.hero-cta', '.team li', '.hero-legend'], { y: 24, opacity: 0, duration: .8, stagger: .06, ease: 'power3.out', delay: .45 });
    var targets = $$('.sec .sec-head > *, .sec .glass:not(.filters):not(.menu-panel):not(.pbar-in), .menu-strip figure');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } });
    }, { threshold: 0.06 });
    targets.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) return;
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.transitionDelay = (Math.min(sib, 6) * 70) + 'ms';
      el.classList.add('rv'); io.observe(el);
    });
    gsap.from('#roadFill', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '#road', start: 'top 80%', end: 'bottom 60%', scrub: .6 } });
  }

  // ---------------------------------------------------------------- stakeholders
  function initStake() {
    var map = $('stakeMap'), svg = $('stakeLines'); if (!map) return;
    var list = GK.stakeholders, n = list.length;
    list.forEach(function (s, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = 50 + Math.cos(a) * 39, y = 50 + Math.sin(a) * 39;
      map.insertAdjacentHTML('beforeend', '<button class="snode" style="left:' + x + '%;top:' + y + '%" data-i="' + i + '" aria-label="' + esc(s.name) + '"><span class="ic"><i data-lucide="' + s.icon + '"></i></span><b>' + esc(s.name) + '</b></button>');
    });
    function lines() {
      var r = map.getBoundingClientRect(); svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      svg.innerHTML = list.map(function (s, i) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = r.width / 2 + Math.cos(a) * r.width * .39, y = r.height / 2 + Math.sin(a) * r.height * .39;
        return '<path id="sl' + i + '" d="M' + r.width / 2 + ' ' + r.height / 2 + ' L' + x + ' ' + y + '" stroke="#c9d1e2" stroke-width="2" stroke-dasharray="4 6" fill="none"/>' +
          (reduce ? '' : '<circle r="4" fill="#e8a33d"><animateMotion dur="' + (2.2 + i * .25) + 's" repeatCount="indefinite"><mpath href="#sl' + i + '"/></animateMotion></circle>');
      }).join('');
    }
    function pick(i) {
      var s = list[i];
      $$('.snode', map).forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); b.setAttribute('aria-pressed', +b.dataset.i === i); });
      $('stakeName').textContent = s.name; $('stakePain').textContent = s.pain; $('stakeGets').textContent = s.gets;
      if (hasGsap && !reduce) gsap.fromTo('#stakeDetail > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .05, ease: 'power2.out' });
    }
    map.addEventListener('click', function (e) { var b = e.target.closest('.snode'); if (b) pick(+b.dataset.i); });
    map.addEventListener('pointerover', function (e) { var b = e.target.closest('.snode'); if (b && finePointer) pick(+b.dataset.i); });
    pick(0); lines(); addEventListener('resize', lines);
  }

  // ---------------------------------------------------------------- research
  function initResearch() {
    var box = $('insights'); if (!box) return;
    box.innerHTML = GK.insights.map(function (x) {
      return '<article class="ins glass tilt" data-k="' + x.kind + '"><div class="ins-top"><span class="kind ' + x.kind + '">' + x.kind + '</span><i data-lucide="' + x.icon + '"></i></div><b class="big">' + esc(x.big) + '</b><p>' + esc(x.text) + '</p><cite>' + esc(x.src) + '</cite></article>';
    }).join('');
    $('insightFilter').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#insightFilter button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var k = b.dataset.k, shown = [];
      $$('.ins', box).forEach(function (c) { var on = k === 'all' || c.dataset.k === k; c.hidden = !on; if (on) shown.push(c); });
      if (hasGsap && !reduce) gsap.fromTo(shown, { y: 24, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .5, stagger: .05, ease: 'power3.out' });
    });
    $('sourcesTable').querySelector('tbody').innerHTML = GK.sources.map(function (s, i) {
      return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(s[0]) + '</b><br><small class="muted">' + esc(s[1]) + '</small></td><td>' + esc(s[2]) + '</td><td>' + esc(s[3]) + '</td></tr>';
    }).join('');
    $('rulesD1').querySelector('tbody').innerHTML = GK.rulesD1.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('');
    $('rulesD2').querySelector('tbody').innerHTML = GK.rulesD2.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td><code>' + esc(r[1]) + '</code></td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join('');
    $('dictTable').querySelector('tbody').innerHTML = GK.dict.map(function (r) { return '<tr><td><code>' + r[0] + '</code></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join('');
    $('refs').innerHTML = GK.refs.map(function (r) { return '<li>' + esc(r[0]) + ' <a href="' + r[1] + '" target="_blank" rel="noopener">' + esc(r[1]) + '</a></li>'; }).join('');
  }

  // ---------------------------------------------------------------- data flow diagram
  function initFlow() {
    var svg = $('flowSvg'); if (!svg) return;
    var nodes = {
      a1: [20, 30, 'Delivery App 1', 'CSV import + mapping', 'Orders arrive as a CSV export. The app maps the app\'s own column names to our ten fields and flags rows with unknown menu items.'],
      a2: [20, 110, 'Delivery App 2', 'Quick entry form', 'App 2 has no export, so the shift lead copies each order into a short form with drop-downs.'],
      ph: [20, 190, 'Phone and text', 'Order form', 'Replaces the paper notebook: the same form, saved straight into the order store.'],
      web: [20, 270, 'Brand websites', 'Customer storefronts', 'Customers order and pay on the brand\'s own page; the order arrives with a payment reference and a 3% fee.'],
      std: [250, 145, 'Standardize', '10 fields + error checks', 'Every order becomes brand, platform, item, quantity, time, price, commission, prep time, status and customer. Bad rows are shown, not silently dropped.'],
      store: [470, 145, 'Order store', 'Local storage · CSV backup', 'In the prototype the data lives in browser local storage with a weekly CSV backup. A pilot would use a cloud database.'],
      pk: [680, 40, 'Packing Check', 'Accuracy + mistake log', 'Each order is checked line by line. Wrong marks and their reasons feed the accuracy and refund KPIs.'],
      sf: [680, 145, 'Staffing Alert', 'Staff + queue data', 'Orders waiting ÷ staff on shift, checked against the limit of 2 during the rush.'],
      pf: [680, 250, 'Profit Tracker', 'Commission, food cost, refunds', 'Profit after commission, 28–35% food cost and refunds, by brand, platform and item.'],
      kpi: [900, 95, 'KPI engine', '6 KPIs, same formulas', 'One set of formulas used by the app, the dashboard and the simulation workbook, so the numbers always match.'],
      dash: [900, 200, 'Dashboards', 'Owner view · before vs after', 'The KPI view in the app and the before vs after dashboard (Dataset 1 vs Dataset 2).']
    };
    var W = 180, H = 62;
    var edges = [['a1', 'std'], ['a2', 'std'], ['ph', 'std'], ['web', 'std'], ['std', 'store'], ['store', 'pk'], ['store', 'sf'], ['store', 'pf'], ['pk', 'kpi'], ['sf', 'kpi'], ['pf', 'kpi'], ['kpi', 'dash']];
    var out = '<text class="lane" x="20" y="18">SOURCES</text><text class="lane" x="250" y="132">PROCESSING</text><text class="lane" x="470" y="132">DATABASE</text><text class="lane" x="680" y="28">APPLICATION MODULES</text><text class="lane" x="900" y="83">ANALYTICS</text>';
    edges.forEach(function (e, i) {
      var a = nodes[e[0]], b = nodes[e[1]], x1 = a[0] + W, y1 = a[1] + H / 2, x2 = b[0], y2 = b[1] + H / 2;
      if (e[0] === 'kpi') { x1 = a[0] + W / 2; y1 = a[1] + H; x2 = b[0] + W / 2; y2 = b[1]; }
      var mx = (x1 + x2) / 2, d = e[0] === 'kpi' ? 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 : 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2;
      out += '<path class="edge" id="fe' + i + '" d="' + d + '"/>';
      if (!reduce) out += '<circle r="4.5" fill="' + (i < 4 ? '#2a78d6' : '#e8a33d') + '"><animateMotion dur="' + (2.4 + (i % 4) * .35) + 's" begin="' + (i * .23).toFixed(2) + 's" repeatCount="indefinite"><mpath href="#fe' + i + '"/></animateMotion></circle>';
    });
    Object.keys(nodes).forEach(function (k) {
      var n = nodes[k];
      out += '<g class="fn" data-k="' + k + '" tabindex="0" role="button" aria-label="' + esc(n[2]) + '"><rect x="' + n[0] + '" y="' + n[1] + '" width="' + W + '" height="' + H + '" rx="12"/><text x="' + (n[0] + 14) + '" y="' + (n[1] + 26) + '" font-weight="600">' + esc(n[2]) + '</text><text class="t2" x="' + (n[0] + 14) + '" y="' + (n[1] + 45) + '">' + esc(n[3]) + '</text></g>';
    });
    svg.innerHTML = out;
    function pick(k) {
      $$('.fn', svg).forEach(function (g) { g.classList.toggle('on', g.dataset.k === k); });
      $('flowNote').innerHTML = '<span class="mini-label">Step</span><b>' + esc(nodes[k][2]) + '</b><span>' + esc(nodes[k][4]) + '</span>';
    }
    svg.addEventListener('click', function (e) { var g = e.target.closest('.fn'); if (g) pick(g.dataset.k); });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest('.fn'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g.dataset.k); } });
    pick('std');
  }

  // ---------------------------------------------------------------- enterprise architecture
  var EXISTING = ['Lunch and dinner peaks', 'Menu and platform choices', 'Track 6 KPIs', 'Menu, cost and commission data', 'Internet and web browser', 'Mobile, tablet or computer', 'Python, Colab, CSV/Excel', 'HTTPS via GitHub Pages'];
  function initEA() {
    var ea = $('ea'); if (!ea) return;
    var E = GK.ea;
    function node(t, kind, layer) { var cls = kind === 'cap' ? 'cap' : (EXISTING.indexOf(t) >= 0 ? 'old' : 'new'); return '<button class="ea-node ' + cls + '" data-layer="' + layer + '">' + esc(t) + '</button>'; }
    var biz = '<div class="ea-layer biz"><h3>Business architecture</h3><div class="ea-sub"><p>Capability</p><p>Process</p>' +
      E.rows.map(function (r) { return node(r.cap, 'cap', 'Business · Capability') + node(r.proc, '', 'Business · Process'); }).join('') + '</div></div>';
    var is = '<div class="ea-layer is"><h3>Information systems architecture</h3><div class="ea-sub"><p>Data</p><p>Applications and tools</p>' +
      E.rows.map(function (r) { return node(r.data, '', 'Information systems · Data') + node(r.app, '', 'Information systems · Application'); }).join('') + '</div></div>';
    var tech = '<div class="ea-layer tech"><h3>Technology architecture</h3><div class="ea-sub"><p>Infrastructure</p><p>Security</p>' +
      E.tech.map(function (t, i) { return node(t, '', 'Technology · Infrastructure') + node(E.sec[i], '', 'Technology · Security'); }).join('') + '</div></div>';
    ea.innerHTML = biz + is + tech + '<p class="ea-foot">Unified inside for decisions &nbsp;|&nbsp; Separate brand storefronts for customers</p><svg class="ea-svg" id="eaSvg" aria-hidden="true"></svg>';
    var svg = $('eaSvg');
    function draw() {
      var R = ea.getBoundingClientRect(); svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height);
      var bn = $$('.ea-layer.biz .ea-node', ea), dn = $$('.ea-layer.is .ea-node', ea), tn = $$('.ea-layer.tech .ea-node', ea);
      var box = function (el) { var r = el.getBoundingClientRect(); return { l: r.left - R.left, r: r.right - R.left, m: r.top - R.top + r.height / 2, t: r.top - R.top, b: r.bottom - R.top }; };
      var out = '';
      E.rows.forEach(function (row, i) {
        var p = box(bn[i * 2 + 1]), d = box(dn[i * 2]), a = box(dn[i * 2 + 1]);
        var path = 'M' + p.r + ' ' + p.m + ' L' + d.l + ' ' + d.m + ' M' + d.r + ' ' + d.m + ' L' + a.l + ' ' + a.m;
        out += '<path id="ep' + i + '" d="M' + p.r + ' ' + p.m + ' L' + d.l + ' ' + d.m + ' L' + d.r + ' ' + d.m + ' L' + a.l + ' ' + a.m + '" style="stroke-dasharray:4 4"/>';
        if (!reduce) out += '<circle r="3.6"><animateMotion dur="' + (2.6 + i * .2) + 's" begin="' + (i * .4) + 's" repeatCount="indefinite"><mpath href="#ep' + i + '"/></animateMotion></circle>';
      });
      var apps = dn.filter(function (x, i) { return i % 2 === 1; }), top = box(apps[0]), bot = box(apps[apps.length - 1]), web = box(tn[2]);
      var bx = top.r + 12;
      out += '<path class="runs" id="eprun" d="M' + (top.r + 2) + ' ' + top.t + ' L' + bx + ' ' + top.t + ' L' + bx + ' ' + bot.b + ' L' + (top.r + 2) + ' ' + bot.b + ' M' + bx + ' ' + web.m + ' L' + (web.l - 2) + ' ' + web.m + '"/>';
      out += '<text x="' + (bx + 4) + '" y="' + (web.m - 6) + '" font-size="11" font-style="italic" fill="#8a5a0b">runs on</text>';
      if (!reduce) out += '<circle r="4"><animateMotion dur="1.8s" repeatCount="indefinite" path="M' + bx + ' ' + web.m + ' L' + (web.l - 4) + ' ' + web.m + '"/></circle>';
      svg.innerHTML = out;
    }
    ea.addEventListener('click', function (e) {
      var b = e.target.closest('.ea-node'); if (!b) return;
      $$('.ea-node', ea).forEach(function (x) { x.classList.toggle('on', x === b); });
      var t = b.textContent;
      $('eaLayer').textContent = b.dataset.layer + (b.classList.contains('old') ? ' · existing' : b.classList.contains('new') ? ' · new' : '');
      $('eaTitle').textContent = t; $('eaDesc').textContent = E.desc[t] || '';
      if (hasGsap && !reduce) gsap.fromTo('#eaPanel > *', { x: 14, opacity: 0 }, { x: 0, opacity: 1, duration: .4, stagger: .05 });
    });
    $('eaView').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#eaView button').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('eaLive').hidden = b.dataset.v !== 'live'; $('eaImg').hidden = b.dataset.v !== 'img';
      if (b.dataset.v === 'live') draw();
    });
    var appNode = $$('.ea-layer.is .ea-node', ea)[1]; if (appNode) appNode.classList.add('on');
    requestAnimationFrame(draw); addEventListener('resize', draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    if ('ResizeObserver' in window) new ResizeObserver(draw).observe(ea);
  }

  // ---------------------------------------------------------------- charter tabs
  function initCharter() {
    var tabs = $('chTabs'); if (!tabs) return;
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#chTabs button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      $$('.ch-pane').forEach(function (p) { p.hidden = p.dataset.t !== b.dataset.t; });
      var pane = document.querySelector('.ch-pane[data-t="' + b.dataset.t + '"]');
      if (hasGsap && !reduce) gsap.fromTo(pane.children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .05 });
    });
  }

  // ---------------------------------------------------------------- RACI
  function initRaci() {
    var t = $('raciTable'); if (!t) return;
    var team = GK.team, h = '<thead><tr><th>Deliverable</th>' + team.map(function (m) { return '<th class="m">' + esc(m.name) + '<br><small class="muted" style="text-transform:none;letter-spacing:0;font-weight:500">' + esc(m.role) + '</small></th>'; }).join('') + '<th>Status</th></tr></thead><tbody>';
    var counts = team.map(function () { return { R: 0, A: 0 }; });
    GK.raci.forEach(function (ph) {
      h += '<tr class="phase-row"><td colspan="6">' + esc(ph.phase) + '</td></tr>';
      ph.rows.forEach(function (r) {
        h += '<tr><td>' + esc(r[0]) + '</td>' + r[1].split('').map(function (l, i) { if (counts[i][l] != null) counts[i][l]++; return '<td class="c"><span class="rl ' + l + '" data-m="' + i + '" title="' + { R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' }[l] + '">' + l + '</span></td>'; }).join('') +
          '<td><span class="st ' + (r[2] === 'Done' ? 'done' : 'prog') + '">' + r[2] + '</span></td></tr>';
      });
    });
    t.innerHTML = h + '</tbody>';
    var total = GK.raci.reduce(function (a, p) { return a + p.rows.length; }, 0), done = GK.raci.reduce(function (a, p) { return a + p.rows.filter(function (r) { return r[2] === 'Done'; }).length; }, 0);
    $('raciSum').innerHTML = team.map(function (m, i) {
      return '<button class="rs glass" data-i="' + i + '"><b>' + esc(m.name) + '</b><small>' + esc(m.role) + '</small><span class="cnt"><span style="color:var(--blue)">R ' + counts[i].R + '</span><span style="color:var(--violet)">A ' + counts[i].A + '</span></span></button>';
    }).join('');
    $('raciWho').insertAdjacentHTML('beforeend', team.map(function (m, i) { return '<button data-i="' + i + '">' + esc(m.name.split(' ')[0]) + '</button>'; }).join('') + '<span style="align-self:center;padding:0 10px;font-size:.82rem;color:var(--muted)">' + done + ' of ' + total + ' done</span>');
    function focus(i) {
      $$('#raciWho button').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
      $$('#raciSum .rs').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
      t.classList.toggle('focus', i >= 0);
      $$('.rl', t).forEach(function (s) { s.classList.toggle('hit', +s.dataset.m === i && (s.classList.contains('R') || s.classList.contains('A'))); });
    }
    $('raciWho').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) focus(+b.dataset.i); });
    $('raciSum').addEventListener('click', function (e) { var b = e.target.closest('.rs'); if (b) focus(+b.dataset.i); });
  }

  // ---------------------------------------------------------------- app walkthrough
  function initApp() {
    var steps = $('appSteps'); if (!steps) return;
    var img = $('appShot'), cap = $('appCap'), embed = $('embedBox');
    function go(li) {
      $$('li', steps).forEach(function (x) { x.classList.toggle('on', x === li); });
      embed.hidden = true; img.hidden = false;
      var swap = function () { img.src = li.dataset.img; img.alt = li.dataset.cap; cap.textContent = li.dataset.cap; };
      if (hasGsap && !reduce) gsap.to(img, { opacity: 0, y: 10, duration: .18, onComplete: function () { swap(); gsap.to(img, { opacity: 1, y: 0, duration: .35 }); } });
      else swap();
    }
    steps.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) go(li); });
    $$('li', steps).forEach(function (li) { li.tabIndex = 0; li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(li); } }); });
    $('embedBtn').addEventListener('click', function () {
      if (!embed.firstChild) embed.innerHTML = '<iframe src="' + GK.links.app + '" title="Ghost Kitchen app prototype" loading="lazy"></iframe>';
      img.hidden = true; embed.hidden = false; cap.innerHTML = 'Live prototype. If it stays blank here, <a href="' + GK.links.app + '" target="_blank" rel="noopener">open it in a new tab</a>.';
      $$('li', steps).forEach(function (x) { x.classList.remove('on'); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav(); initResearch(); initStake(); initFlow(); initEA(); initCharter(); initRaci(); initApp();
    icons();
    initCounters(); initTilt(); initAnims();
    if (hasGsap) addEventListener('load', function () { ScrollTrigger.refresh(); });
  });
})();
