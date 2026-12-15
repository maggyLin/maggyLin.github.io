/* 米蘭 × Club Med 行程網站 — 原生 JS，無任何 API 呼叫
   外部相依：Leaflet（CDN，僅用於地圖圖磚） */
(function () {
  'use strict';

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function linksHTML(links) {
    if (!links || !links.length) return '';
    return '<div class="links">' + links.map(function (l) {
      return '<a class="lnk" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.text) + '</a>';
    }).join('') + '</div>';
  }

  var placeById = {};
  TRIP.places.forEach(function (p) { placeById[p.id] = p; });

  /* ============ 1. 標頭 ============ */
  function renderHeader() {
    $('#trip-title').textContent = TRIP.title;
    $('#trip-sub').textContent = TRIP.subtitle;

    var dep = new Date(TRIP.departISO);
    var ret = new Date(TRIP.returnISO);
    var totalDays = Math.round((ret - dep) / 864e5) + 1;

    var today = new Date(); today.setHours(0, 0, 0, 0);
    var depDay = new Date(dep); depDay.setHours(0, 0, 0, 0);
    var left = Math.round((depDay - today) / 864e5);

    var cd;
    if (left > 0) { cd = ['出發倒數', left + ' 天']; }
    else if (left === 0) { cd = ['今天', '出發！']; }
    else if (today <= new Date(ret.getFullYear(), ret.getMonth(), ret.getDate())) { cd = ['旅程進行中', '第 ' + (1 - left) + ' 天']; }
    else { cd = ['旅程', '已結束']; }

    var chips = [
      [cd[0], cd[1]],
      ['總天數', totalDays + ' 天'],
      ['米蘭市區', '3 天'],
      ['Club Med 滑雪', '7 晚'],
      ['航班', 'EVA Air']
    ];
    var row = $('#meta-row');
    chips.forEach(function (c) {
      row.appendChild(el('div', 'meta-chip', esc(c[0]) + ' <b>' + esc(c[1]) + '</b>'));
    });
  }

  /* ============ 2. 每日行程 ============ */
  function renderDays() {
    var box = $('#timeline');
    TRIP.days.forEach(function (d) {
      var det = el('details', 'day');
      det.open = true;

      var tags = '<span class="tag ' + esc(d.tagClass) + '">' + esc(d.tag) + '</span>';
      if (d.flex) { tags += '<span class="tag tag-flex">彈性安排</span>'; }
      if (d.span) { tags += '<span class="tag tag-flex">連續 6 天</span>'; }

      det.appendChild(el('summary', null,
        '<div class="d-date"><div class="dd">' + esc(d.date) + '</div><div class="wd">' + esc(d.weekday) + '</div></div>' +
        '<div class="d-main"><div class="dt">' + esc(d.title) + '</div><div class="tagline">' + tags + '</div></div>' +
        '<div class="chev">▾</div>'
      ));

      var body = el('div', 'd-body');
      var ul = el('ul', 'steps');
      d.items.forEach(function (it) {
        var li = el('li', 'step' + (it.warn ? ' is-warn' : ''));
        var h = '';
        if (it.time) { h += '<span class="t">' + esc(it.time) + '</span>'; }
        h += '<span class="x">' + esc(it.text) + '</span>';
        if (it.place && placeById[it.place]) {
          h += '<a class="pin" href="#map" data-place="' + esc(it.place) + '">📍 地圖</a>';
        }
        if (it.note) { h += '<span class="n">' + esc(it.note) + '</span>'; }
        if (it.link && it.link.charAt(0) !== '#') {
          h += '<span class="n"><a href="' + esc(it.link) + '" target="_blank" rel="noopener">' + esc(it.linkText || it.link) + ' ↗</a></span>';
        } else if (it.link) {
          h += '<span class="n"><a href="#transport" data-goto="transport">→ 看交通整理</a></span>';
        }
        li.innerHTML = h;
        ul.appendChild(li);
      });
      body.appendChild(ul);

      if (d.figure) {
        var fig = el('figure', null,
          '<img src="' + esc(d.figure.src) + '" alt="' + esc(d.figure.alt || '') + '" loading="lazy">' +
          (d.figure.caption ? '<figcaption>' + esc(d.figure.caption) + '</figcaption>' : '')
        );
        body.appendChild(fig);
      }

      det.appendChild(body);
      box.appendChild(det);
    });

    $('#toggle-all').addEventListener('click', function () {
      var items = $$('.day', box);
      var anyClosed = items.some(function (d) { return !d.open; });
      items.forEach(function (d) { d.open = anyClosed; });
      this.textContent = anyClosed ? '全部收合' : '全部展開';
    });
  }

  /* ============ 3. 交通 ============ */
  function renderTransport() {
    var a = TRIP.airport;
    $('#airport-note').innerHTML = '<b>建議：</b>' + esc(a.note);

    var grid = $('#airport-options');
    a.options.forEach(function (o) {
      var c = el('div', 'card');
      var h = '<div class="opt-head"><h3>' + esc(o.name) + '</h3>' +
              '<span class="badge ' + esc(o.badgeClass) + '">' + esc(o.badge) + '</span></div>';
      h += '<div class="opt-stats">' +
           '<div class="stat"><div class="k">票價</div><div class="v">' + esc(o.price) + '</div></div>' +
           '<div class="stat"><div class="k">車程</div><div class="v">' + esc(o.duration) + '</div></div>' +
           '<div class="stat"><div class="k">班次</div><div class="v sm">' + esc(o.freq) + '</div></div>' +
           '</div>';
      h += '<ul class="pc pros">' + o.pros.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      h += '<ul class="pc cons">' + o.cons.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      if (o.tips) { h += '<div class="info-box">' + esc(o.tips) + '</div>'; }
      h += linksHTML(o.links);
      c.innerHTML = h;
      grid.appendChild(c);
    });

    var t = TRIP.cityTransit;
    $('#atm-intro').innerHTML = '營運商：<b>' + esc(t.operator) + '</b><br>' + esc(t.scope);

    var tb = $('#ticket-table tbody');
    t.tickets.forEach(function (k) {
      var tr = el('tr', k.best ? 'is-best' : '');
      tr.innerHTML = '<td>' + esc(k.name) + (k.best ? ' <span class="badge badge-green">推薦</span>' : '') + '</td>' +
                     '<td><span class="price">' + esc(k.price) + '</span></td>' +
                     '<td>' + esc(k.note) + '</td>';
      tb.appendChild(tr);
    });
    $('#atm-warning').innerHTML = '<b>⚠️ 打票規則：</b>' + esc(t.warning);
    $('#atm-links').innerHTML = linksHTML(t.links);

    var rb = $('#route-table tbody');
    t.routes.forEach(function (r) {
      var tr = el('tr');
      tr.innerHTML = '<td><span class="mline" style="background:' + esc(r.color) + '">' + esc(r.line) + '</span></td>' +
                     '<td>' + esc(r.from) + ' → <b>' + esc(r.to) + '</b></td>' +
                     '<td>' + esc(r.note) + '</td>';
      rb.appendChild(tr);
    });

    var nb = $('#novara-table tbody');
    TRIP.novara.steps.forEach(function (s) {
      var tr = el('tr');
      tr.innerHTML = '<td>' + esc(s.leg) + '</td><td>' + esc(s.mode) + '</td><td>' + esc(s.time) + '</td>';
      nb.appendChild(tr);
    });
    $('#novara-warning').innerHTML = '<b>⚠️ </b>' + esc(TRIP.novara.warning);
  }

  /* ============ 4. 美食 & 景點 ============ */
  function renderFoodAndPlaces() {
    var fg = $('#food-grid');
    TRIP.foods.forEach(function (f) {
      var c = el('div', 'food' + (f.must ? ' must' : ''));
      c.innerHTML =
        (f.must ? '<span class="must-flag">必吃</span>' : '') +
        '<div class="ic">' + f.icon + '</div>' +
        '<h3>' + esc(f.name) + '</h3>' +
        '<p class="en">' + esc(f.en) + '</p>' +
        '<p>' + esc(f.desc) + '</p>' +
        '<div class="where">📍 <span>' + esc(f.where) + '</span></div>';
      fg.appendChild(c);
    });

    var pg = $('#place-grid');
    TRIP.places.filter(function (p) { return p.cat === 'sight' || p.cat === 'ski'; }).forEach(function (p) {
      var c = el('div', 'place');
      var h = '<div class="ph"><div><h3>' + esc(p.name) + '</h3>' +
              '<p class="en">' + esc(p.en) + '</p></div>' +
              (p.day ? '<span class="daytag">' + esc(p.day) + '</span>' : '') + '</div>';
      h += '<p>' + esc(p.desc) + '</p>';
      if (p.tips) { h += '<ul class="tips">' + p.tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
      var ls = (p.links || []).map(function (l) {
        return '<a class="lnk" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.text) + '</a>';
      });
      ls.push('<a class="lnk" href="#map" data-place="' + esc(p.id) + '">📍 在地圖上看</a>');
      h += '<div class="links">' + ls.join('') + '</div>';
      c.innerHTML = h;
      pg.appendChild(c);
    });
  }

  /* ============ 5. 地圖（Leaflet） ============ */
  var map = null, markers = {}, layerOf = {}, activeFilter = 'all';
  var ICON = { sight: '◆', food: '🍴', transit: '🚉', ski: '⛷' };

  function initMap() {
    if (map) { map.invalidateSize(); return; }
    if (typeof L === 'undefined') { $('#offline-note').classList.add('show'); return; }

    map = L.map('map', { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    TRIP.places.forEach(function (p) {
      var icon = L.divIcon({
        className: '',
        html: '<div class="mk mk-' + p.cat + '"><span>' + (ICON[p.cat] || '◆') + '</span></div>',
        iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26]
      });
      var m = L.marker([p.lat, p.lng], { icon: icon, title: p.name });
      m.bindPopup(
        '<h4>' + esc(p.name) + '</h4><p class="en">' + esc(p.en) + '</p>' +
        '<p>' + esc(p.desc) + '</p>' +
        (p.day ? '<p style="margin:0"><b>行程：' + esc(p.day) + '</b></p>' : '')
      );
      m.addTo(map);
      markers[p.id] = m;
      layerOf[p.id] = p.cat;
    });

    map.fitBounds(L.latLngBounds(TRIP.places.map(function (p) { return [p.lat, p.lng]; })).pad(0.12));

    $$('.filt').forEach(function (b) {
      b.addEventListener('click', function () { applyFilter(b.dataset.cat); });
    });
    map.on('click', function () { map.scrollWheelZoom.enable(); });
  }

  function applyFilter(cat) {
    activeFilter = cat;
    $$('.filt').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cat === cat));
    });
    if (!map) { return; }
    var pts = [];
    TRIP.places.forEach(function (p) {
      var m = markers[p.id];
      var inMilan = p.lat > 45.40 && p.lat < 45.52 && p.lng > 9.10 && p.lng < 9.28;
      var on = (cat === 'all') || (cat === 'milan' ? inMilan : layerOf[p.id] === cat);
      if (on) {
        if (!map.hasLayer(m)) { m.addTo(map); }
        pts.push([p.lat, p.lng]);
      } else if (map.hasLayer(m)) {
        map.removeLayer(m);
      }
    });
    if (pts.length) { map.fitBounds(L.latLngBounds(pts).pad(0.12)); }
  }

  function focusPlace(id) {
    showTab('map');
    setTimeout(function () {
      initMap();
      if (!map || !markers[id]) { return; }
      var p = placeById[id];
      if (activeFilter !== 'all' && !map.hasLayer(markers[id])) { applyFilter('all'); }
      map.setView([p.lat, p.lng], 15, { animate: true });
      markers[id].openPopup();
    }, 80);
  }

  /* ============ 6. 分頁切換 ============ */
  var TABS = ['days', 'transport', 'food', 'map'];

  function showTab(name) {
    $$('.tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === name)); });
    $$('.panel').forEach(function (p) { p.classList.toggle('is-active', p.id === 'panel-' + name); });
    if (name === 'map') { setTimeout(initMap, 30); }
    try { history.replaceState(null, '', '#' + name); } catch (e) {}
  }

  function initTabs() {
    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        showTab(b.dataset.tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    document.addEventListener('click', function (e) {
      var pin = e.target.closest('[data-place]');
      if (pin) { e.preventDefault(); focusPlace(pin.getAttribute('data-place')); return; }
      var go = e.target.closest('[data-goto]');
      if (go) {
        e.preventDefault();
        showTab(go.getAttribute('data-goto'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    var h = (location.hash || '').replace('#', '');
    showTab(TABS.indexOf(h) >= 0 ? h : 'days');
  }

  /* ============ 7. 深／淺色 ============ */
  function initTheme() {
    var btn = $('#theme-btn');
    var saved = null;
    try { saved = localStorage.getItem('milan-theme'); } catch (e) {}
    if (saved === 'dark' || saved === 'light') { document.documentElement.setAttribute('data-theme', saved); }

    function isDark() {
      var cur = document.documentElement.getAttribute('data-theme');
      if (cur) { return cur === 'dark'; }
      return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    function label() {
      btn.textContent = isDark() ? '☀' : '☾';
      btn.title = isDark() ? '切換淺色' : '切換深色';
    }
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('milan-theme', next); } catch (e) {}
      label();
      if (map) { setTimeout(function () { map.invalidateSize(); }, 50); }
    });
    label();
  }

  /* ============ 啟動 ============ */
  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderDays();
    renderTransport();
    renderFoodAndPlaces();
    initTabs();
    initTheme();
  });
})();
