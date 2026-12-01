/* ==================================================================
   Satchel — app.js
   Vanilla JavaScript, no dependencies. One small router renders six
   views (home, assignments, grades, timetable, messages, parent) into
   one page. Everything you change is remembered in localStorage.
   ================================================================== */
(function () {
  'use strict';

  var D = window.SATCHEL_DATA;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------
   * Helpers
   * ---------------------------------------------------------------- */
  var ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    tasks: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    grades: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>', chevRight: '<path d="m9 18 6-6-6-6"/>', chevLeft: '<path d="m15 18-6-6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 3v8M16 3v8"/><circle cx="8" cy="20" r="1.5"/><circle cx="16" cy="20" r="1.5"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    sort: '<path d="M3 6h10M3 12h7M3 18h4M17 4v16M14 17l3 3 3-3"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    coffee: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    door: '<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01"/><path d="M13 4.56v16.88a.5.5 0 0 1-.68.47L5 19V5.56a1 1 0 0 1 .68-.95l6.64-2.21A.5.5 0 0 1 13 2.88z"/>'
  };
  function icon(n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[n] || ICONS.info) + '</svg>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toMin(t) { var p = String(t).split(':'); return (+p[0]) * 60 + (+p[1]); }
  function fmtTime(m) { m = Math.round(m); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
  function fileSize(b) { if (b < 1024) return b + ' B'; if (b < 1048576) return Math.round(b / 1024) + ' KB'; return (b / 1048576).toFixed(1) + ' MB'; }
  function money(n) { return '£' + Number(n).toFixed(2); }
  function subj(k) { return D.subjects[k] || { name: k, short: k, c: 'var(--muted)' }; }
  function nowHM() { var d = new Date(); return fmtTime(d.getHours() * 60 + d.getMinutes()); }
  function letterCls(g) { return /^A/.test(g) ? '' : /^B/.test(g) ? 'l-b' : 'l-c'; }

  /* ----------------------------------------------------------------
   * Storage (one key, safe if storage is blocked)
   * ---------------------------------------------------------------- */
  var KEY = 'satchel-state-v1';
  var S = {};
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  S.assign = S.assign || {};     // id -> {status, files, comment, submittedOn}
  S.threads = S.threads || null; // full thread list once changed
  S.readNotes = S.readNotes || [];
  S.paid = S.paid || [];
  S.slips = S.slips || {};       // slipId -> signed text
  S.absences = S.absences || {}; // childId -> [alerts]
  S.lunch = S.lunch || {};       // childId -> balance

  // Merge stored assignment state into data
  D.assignments.forEach(function (a) {
    var s = S.assign[a.id]; if (!s) return;
    a.status = s.status; a.submittedFiles = s.files || a.submittedFiles; a.comment = s.comment; a.submittedOn = s.submittedOn || a.submittedOn;
    if (s.progress != null) a.progress = s.progress;
  });
  var threads = S.threads || JSON.parse(JSON.stringify(D.threads));
  function saveThreads() { S.threads = threads; save(); }
  D.children.forEach(function (c) {
    c.slips.forEach(function (sl) { if (S.slips[sl.id]) sl.signed = S.slips[sl.id]; });
    c.fees.forEach(function (f) { f.paid = S.paid.indexOf(f.id) > -1; });
    if (S.absences[c.id]) c.alerts = S.absences[c.id].concat(c.alerts);
    if (S.lunch[c.id] != null) c.lunch = S.lunch[c.id];
  });

  /* ----------------------------------------------------------------
   * School clock: real time during school hours on weekdays,
   * otherwise DEMO_TIME so a live lesson is always visible.
   * ---------------------------------------------------------------- */
  var DEMO_TIME = '10:25';
  function schoolNow() {
    var d = new Date(), m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
    var live = d.getDay() >= 1 && d.getDay() <= 5 && m >= toMin('08:30') && m <= toMin('16:30');
    return { min: live ? m : toMin(DEMO_TIME), live: live };
  }
  function todayItems() {
    var items = D.timetable[D.demo.todayIndex].map(function (l) { return { type: 'lesson', l: l, start: toMin(l.start), end: toMin(l.end) }; });
    D.breaks.forEach(function (b) { items.push({ type: 'break', b: b, start: toMin(b.start), end: toMin(b.end) }); });
    return items.sort(function (a, b) { return a.start - b.start; });
  }
  function upNext() {
    var m = schoolNow().min;
    return todayItems().filter(function (i) { return i.type === 'lesson' && i.l.s !== 'reg' && i.start > m; })[0];
  }

  /* ----------------------------------------------------------------
   * Theme
   * ---------------------------------------------------------------- */
  function getTheme() { return document.documentElement.getAttribute('data-theme') || 'light'; }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('satchel-theme', t); } catch (e) {}
    var b = $('#themeBtn');
    if (b) { b.innerHTML = icon(t === 'dark' ? 'sun' : 'moon'); b.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme'); }
  }

  /* ----------------------------------------------------------------
   * Toasts, live region
   * ---------------------------------------------------------------- */
  var live = document.createElement('div'); live.className = 'vh'; live.setAttribute('aria-live', 'polite'); document.body.appendChild(live);
  function announce(m) { live.textContent = ''; setTimeout(function () { live.textContent = m; }, 50); }
  function toast(msg, ic) {
    var box = $('#toasts'); if (!box) return;
    var t = document.createElement('div'); t.className = 'toast'; t.innerHTML = icon(ic || 'checkCircle') + '<span>' + esc(msg) + '</span>';
    box.appendChild(t); announce(msg);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }, 3200);
  }

  /* ----------------------------------------------------------------
   * Overlays: modal + drawer (Esc, backdrop, focus return, focus trap)
   * ---------------------------------------------------------------- */
  var overlayStack = [];
  function openOverlay(kind, html, label) {
    var lastFocus = document.activeElement;
    var bd = document.createElement('div'); bd.className = 'backdrop';
    var el = document.createElement('div');
    el.className = kind; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', label || 'Dialog');
    el.innerHTML = kind === 'modal' ? '<div class="modal-box">' + html + '</div>' : html;
    document.body.appendChild(bd); document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { bd.classList.add('show'); el.classList.add('show'); });
    var api = {
      el: el, closed: false,
      close: function () {
        if (api.closed) return; api.closed = true;
        bd.classList.remove('show'); el.classList.remove('show');
        overlayStack.splice(overlayStack.indexOf(api), 1);
        setTimeout(function () { bd.remove(); el.remove(); if (!overlayStack.length) document.body.style.overflow = ''; }, 300);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        if (api.onClose) api.onClose();
      },
      set: function (h) { (kind === 'modal' ? $('.modal-box', el) : el).innerHTML = h; bindClose(); }
    };
    function bindClose() { $$('[data-close]', el).forEach(function (b) { b.addEventListener('click', api.close); }); }
    bindClose();
    bd.addEventListener('click', api.close);
    if (kind === 'modal') el.addEventListener('mousedown', function (e) { if (e.target === el) api.close(); });
    overlayStack.push(api);
    setTimeout(function () { var f = $('[autofocus]', el) || $('input, select, textarea, button:not([data-close])', el) || $('button', el); if (f) f.focus(); }, 60);
    return api;
  }
  document.addEventListener('keydown', function (e) {
    var top = overlayStack[overlayStack.length - 1];
    if (e.key === 'Escape' && top) { top.close(); return; }
    if (e.key === 'Tab' && top) {
      var f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', top.el).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function closeBtn() { return '<button class="icon-btn" data-close aria-label="Close">' + icon('x') + '</button>'; }
  function successHtml(title, body, extra) {
    return '<div class="success-state"><div class="tick">' + icon('check') + '</div><h2>' + esc(title) + '</h2><p class="muted mt-2">' + body + '</p>' +
      (extra || '') + '<div class="modal-ft" style="justify-content:center"><button class="btn btn-primary" data-close>Done</button></div></div>';
  }
  // Browser validation, then mark invalid fields
  function validate(form) {
    var ok = true;
    $$('input, select, textarea', form).forEach(function (f) {
      var bad = !f.checkValidity() || !!(f.dataset.check && !CHECKS[f.dataset.check](f.value));
      f.classList.toggle('invalid', bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    return ok;
  }
  var CHECKS = {
    luhn: function (v) { v = v.replace(/\s/g, ''); if (!/^\d{13,19}$/.test(v)) return false; var s = 0, alt = false; for (var i = v.length - 1; i >= 0; i--) { var n = +v[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; } return s % 10 === 0; },
    expiry: function (v) { var m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v); if (!m) return false; var mo = +m[1], yr = 2000 + +m[2], d = new Date(); return mo >= 1 && mo <= 12 && (yr > d.getFullYear() || (yr === d.getFullYear() && mo >= d.getMonth() + 1)); },
    cvc: function (v) { return /^\d{3,4}$/.test(v); }
  };
  document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('invalid')) e.target.classList.remove('invalid'); });

  /* ----------------------------------------------------------------
   * Shell: top bar, rail, tab bar, dropdowns
   * ---------------------------------------------------------------- */
  var NAV = [['home', 'Home', 'Home', 'home'], ['assignments', 'Assignments', 'Tasks', 'tasks'], ['grades', 'Grades', 'Grades', 'grades'], ['timetable', 'Timetable', 'Timetable', 'calendar'], ['messages', 'Messages', 'Inbox', 'msg'], ['parent', 'Parent', 'Parent', 'users']];
  function unreadCount() { return threads.filter(function (t) { return t.unread; }).length; }

  function renderShell() {
    var navHtml = function (short) {
      return NAV.map(function (n) {
        return '<a class="nav-link" href="#' + n[0] + '" data-nav="' + n[0] + '">' +
          '<span class="pill">' + icon(n[3], 'ic-lg') + '</span>' + (short ? n[2] : n[1]) +
          (n[0] === 'messages' ? '<span class="nav-badge" data-unread></span>' : '') + '</a>';
      }).join('');
    };
    $('#app').innerHTML =
      '<a class="skip" href="#view">Skip to main content</a>' +
      '<header class="topbar">' +
        '<a class="brand" href="#home" aria-label="Satchel home"><span class="brand-mark">' + icon('book', 'ic-lg') + '</span><span class="brand-text"><span class="brand-name"><b>satchel</b>.school</span><span class="brand-sub">' + esc(D.school.name) + '</span></span></a>' +
        '<div class="topbar-mid"><nav class="topnav" aria-label="Main">' + NAV.map(function (n, i) { return '<a class="topnav-link" href="#' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + '<sup>0' + (i + 1) + '</sup>' + (n[0] === 'messages' ? '<span class="nav-badge" data-unread></span>' : '') + '</a>'; }).join('') + '</nav></div>' +
        '<div class="topbar-end">' +
          '<span class="chip-term">' + icon('calendar') + esc(D.school.term) + ' · Week ' + D.school.week + '</span>' +
          '<div class="seg seg-role" role="group" aria-label="View as"><a href="#home" data-role="student">' + icon('user') + 'Student</a><a href="#parent" data-role="parent">' + icon('users') + 'Parent</a></div>' +
          '<button class="icon-btn" id="themeBtn" type="button"></button>' +
          '<div class="dd" id="noteDd"><button class="icon-btn" type="button" aria-haspopup="true" aria-expanded="false" id="bellBtn">' + icon('bell') + '<span class="dot" id="bellDot"></span></button>' +
            '<div class="dd-menu" role="menu"><div class="dd-head">Notifications <button class="btn btn-sm btn-soft" id="markRead" type="button">Mark all read</button></div><div id="noteList"></div></div></div>' +
          '<a class="btn btn-cta" href="#assignments">' + icon('upload') + 'Hand in work</a>' +
          '<div class="dd" id="acctDd"><button class="avatar-btn" type="button" aria-haspopup="true" aria-expanded="false" id="acctBtn"></button>' +
            '<div class="dd-menu" role="menu" style="width:250px" id="acctMenu"></div></div>' +
        '</div>' +
      '</header>' +
      '<nav class="rail" aria-label="Main">' + navHtml(false) + '<div class="rail-help"><b>Need a hand?</b>The school office is open 08:00\u201316:30 on ' + D.school.phone + '.</div></nav>' +
      '<main class="main" id="main"><div class="inner"><div id="view" tabindex="-1"></div>' +
        '<footer class="site-footer"><div class="foot-mark" aria-hidden="true">satchel<em>.</em></div><span>© 2026 Satchel for ' + esc(D.school.name) + '. Demo data only.</span>' +
        '<span>Need help? <a href="mailto:' + D.school.email + '">' + D.school.email + '</a> · <a href="tel:' + D.school.phone.replace(/\D/g, '') + '">' + D.school.phone + '</a></span></footer>' +
      '</div></main>' +
      '<nav class="tabbar" aria-label="Main">' + navHtml(true) + '</nav>' +
      '<div class="toasts" id="toasts" aria-live="off"></div>';

    setTheme(getTheme());
    $('#themeBtn').addEventListener('click', function () { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); });
    initDropdown('#noteDd', '#bellBtn'); initDropdown('#acctDd', '#acctBtn');
    $('#markRead').addEventListener('click', function () { S.readNotes = D.notifications.map(function (n) { return n.id; }); save(); renderNotes(); toast('All notifications marked as read'); });
    renderNotes(); updateBadges();
  }
  function initDropdown(wrap, btn) {
    var w = $(wrap), b = $(btn);
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !w.classList.contains('open');
      $$('.dd.open').forEach(function (d) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); });
      w.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    });
    w.addEventListener('click', function (e) { if (e.target.closest('a, .dd-item')) { w.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) $$('.dd.open').forEach(function (d) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.dd.open').forEach(function (d) { d.classList.remove('open'); }); });

  function renderNotes() {
    var unread = D.notifications.filter(function (n) { return S.readNotes.indexOf(n.id) < 0; });
    $('#bellDot').hidden = !unread.length;
    $('#bellBtn').setAttribute('aria-label', 'Notifications' + (unread.length ? ', ' + unread.length + ' new' : ''));
    $('#noteList').innerHTML = D.notifications.map(function (n) {
      return '<a class="note ' + (S.readNotes.indexOf(n.id) < 0 ? 'unread' : '') + '" href="' + n.href + '" data-note="' + n.id + '"><span class="ni">' + icon(n.icon) + '</span><span class="grow"><span class="nt">' + esc(n.title) + '</span><br><span class="small muted">' + esc(n.body) + ' · ' + n.when + '</span></span></a>';
    }).join('');
    $$('[data-note]').forEach(function (a) { a.addEventListener('click', function () { if (S.readNotes.indexOf(a.dataset.note) < 0) { S.readNotes.push(a.dataset.note); save(); } setTimeout(renderNotes, 50); }); });
  }
  /* ----------------------------------------------------------------
   * Authentication (demo: accounts live in data.js, session in storage)
   * ---------------------------------------------------------------- */
  var SKEY = 'satchel-session';
  function getSession() {
    var raw = null;
    try { raw = sessionStorage.getItem(SKEY) || localStorage.getItem(SKEY); } catch (e) {}
    if (!raw && window.__satchelSession) return window.__satchelSession;
    try { var ss = JSON.parse(raw); return ss && D.accounts[ss.user] ? ss : null; } catch (e) { return null; }
  }
  function setSession(user, remember) {
    var ss = { user: user, at: Date.now() };
    window.__satchelSession = ss;
    try { (remember ? localStorage : sessionStorage).setItem(SKEY, JSON.stringify(ss)); } catch (e) {}
  }
  function clearSession() {
    window.__satchelSession = null;
    try { sessionStorage.removeItem(SKEY); localStorage.removeItem(SKEY); } catch (e) {}
  }
  function me() { var ss = getSession(); return ss ? D.accounts[ss.user] : null; }
  function findAccount(id) {
    id = String(id || '').trim().toLowerCase();
    for (var k in D.accounts) { var a = D.accounts[k]; if (k === id || a.email.toLowerCase() === id) return { key: k, acc: a }; }
    return null;
  }

  // Registered accounts (kept in this browser; passwords stored only as salted SHA-256)
  var UKEY = 'satchel-users';
  function loadUsers() { var u = {}; try { u = JSON.parse(localStorage.getItem(UKEY)) || {}; } catch (e) {} return u; }
  function saveUser(key, acc) { var u = loadUsers(); u[key] = acc; try { localStorage.setItem(UKEY, JSON.stringify(u)); } catch (e) {} D.accounts[key] = acc; }
  (function () { var u = loadUsers(); for (var k in u) if (!D.accounts[k]) { u[k].custom = true; D.accounts[k] = u[k]; } })();
  function hashPw(pw, salt) {
    var txt = salt + ':' + pw;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      });
    }
    var h = 5381; for (var i = 0; i < txt.length; i++) h = ((h << 5) + h + txt.charCodeAt(i)) >>> 0; // fallback
    return Promise.resolve('d' + h.toString(16));
  }
  function checkPassword(acc, pw) {
    if (!acc) return Promise.resolve(false);
    if (!acc.custom) return Promise.resolve(pw === D.demoPassword);
    return hashPw(pw, acc.salt).then(function (h) { return h === acc.hash; });
  }
  function pwScore(pw) {
    var sc = 0; if (pw.length >= 8) sc++; if (pw.length >= 12) sc++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) sc++; if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) sc++;
    if (!(pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw))) sc = Math.min(sc, 1);
    return sc; // 0-4
  }
  function authFrame(box) {
    return '<div class="auth">' +
        '<aside class="auth-art"><div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div><a class="brand" href="#"><span class="brand-mark">' + icon('book', 'ic-lg') + '</span><span class="brand-text"><span class="brand-name"><b>satchel</b>.school</span><span class="brand-sub" style="color:rgba(255,255,255,.7)">' + esc(D.school.name) + '</span></span></a>' +
          '<div class="auth-pitch"><span class="live-pill"><i></i>' + esc(D.school.term) + ' · Week ' + D.school.week + ' is live</span><h1>Everything for school, in <em>one</em> satchel.</h1><p>Lessons, homework, grades and messages for students — fees, slips and reports for parents.</p>' +
          '<ul class="auth-feats"><li>' + icon('calendar') + 'Live timetable that knows what’s next</li><li>' + icon('upload') + 'Hand in work from any device</li><li>' + icon('users') + 'Parent view with payments and permission slips</li></ul></div>' +
          '<p class="auth-foot">Need help? ' + D.school.email + ' · ' + D.school.phone + '</p></aside>' +
        '<main class="auth-main"><div class="auth-box">' +
          '<button class="icon-btn auth-theme" id="themeBtn" type="button"></button>' +
          '<div class="auth-mbrand brand"><span class="brand-mark">' + icon('book', 'ic-lg') + '</span><span class="brand-text"><span class="brand-name"><b>satchel</b>.school</span><span class="brand-sub">' + esc(D.school.name) + '</span></span></div>' +
          box + '</div></main></div><div class="toasts" id="toasts" aria-live="off"></div>';
  }
  function authCommon() {
    timers.forEach(clearInterval); timers = [];
    while (overlayStack.length) overlayStack[0].close();
    setTheme(getTheme());
    $('#themeBtn').addEventListener('click', function () { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); });
    $$('.pw-toggle').forEach(function (t) { t.addEventListener('click', function () {
      var inp = t.previousElementSibling, show = inp.type === 'password'; inp.type = show ? 'text' : 'password';
      t.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); t.classList.toggle('on', show); inp.focus();
    }); });
  }
  function pwField(id, label, ac, ph, err) {
    return '<div class="field"><label for="' + id + '">' + label + '</label><div class="pw"><input class="input" id="' + id + '" type="password" required autocomplete="' + ac + '" placeholder="' + ph + '"><button type="button" class="pw-toggle" aria-label="Show password">' + icon('eye') + '</button></div><span class="err">' + err + '</span>';
  }

  function renderLogin(notice) {
    document.title = 'Sign in — Satchel Student Portal';
    var remembered = ''; try { remembered = localStorage.getItem('satchel-last-user') || ''; } catch (e) {}
    $('#app').innerHTML = authFrame(
          '<h2>Welcome <em>back</em></h2><p class="muted mt-1">Sign in to your Satchel account.</p>' +
          '<div class="auth-alert" id="authAlert" role="alert" ' + (notice ? '' : 'hidden') + '>' + (notice ? icon('checkCircle') + '<span>' + esc(notice) + '</span>' : '') + '</div>' +
          '<form id="loginF" novalidate class="mt-4">' +
            '<div class="field"><label for="lUser">Email or username</label><input class="input" id="lUser" required autocomplete="username" value="' + esc(remembered) + '" placeholder="you@willowmere.example"><span class="err">Enter your email or username.</span></div>' +
            '<div class="field"><div class="flex between"><label for="lPass">Password</label><button type="button" class="link-btn" id="forgot">Forgot password?</button></div>' +
              '<div class="pw"><input class="input" id="lPass" type="password" required autocomplete="current-password" placeholder="Your password"><button type="button" class="pw-toggle" aria-label="Show password">' + icon('eye') + '</button></div><span class="err">Enter your password.</span><span class="caps" id="caps" hidden>' + icon('alert', 'ic-sm') + 'Caps Lock is on</span></div>' +
            '<label class="check mt-1"><input type="checkbox" id="lRemember" ' + (remembered ? 'checked' : '') + '> Keep me signed in on this device</label>' +
            '<button class="btn btn-primary auth-submit" type="submit" id="lBtn">Sign in</button>' +
          '</form>' +
          '<p class="auth-switch">New to Satchel? <button type="button" class="link-btn" id="toRegister">Create an account</button></p>' +
          '<div class="auth-sep"><span>Demo accounts — tap to fill</span></div>' +
          '<div class="demo-accts">' + Object.keys(D.accounts).filter(function (k) { return !D.accounts[k].custom; }).map(function (k) { var a = D.accounts[k]; return '<button type="button" class="demo-acct" data-demo="' + k + '"><span class="av ' + (a.role === 'parent' ? 'c3' : '') + '">' + a.initials + '</span><span class="grow"><b>' + esc(a.name) + '</b><small>' + (a.role === 'parent' ? 'Parent' : 'Student') + ' · ' + k + '</small></span>' + icon('chevRight', 'chev') + '</button>'; }).join('') + '</div>' +
          '<p class="xs muted mt-3" style="text-align:center">Password for both demo accounts: <b>' + D.demoPassword + '</b></p>');
    authCommon();
    var user = $('#lUser'), pass = $('#lPass'), alertBox = $('#authAlert'), btn = $('#lBtn'), fails = 0;
    function showAlert(msg, ok) { alertBox.hidden = false; alertBox.className = 'auth-alert' + (ok ? '' : ' bad'); alertBox.innerHTML = icon(ok ? 'checkCircle' : 'alert') + '<span>' + esc(msg) + '</span>'; }
    pass.addEventListener('keyup', function (e) { if (e.getModifierState) $('#caps').hidden = !e.getModifierState('CapsLock'); });
    $$('[data-demo]').forEach(function (b) { b.addEventListener('click', function () {
      user.value = b.dataset.demo; pass.value = D.demoPassword; user.classList.remove('invalid'); pass.classList.remove('invalid'); btn.focus();
    }); });
    $('#forgot').addEventListener('click', function () { forgotModal(user.value); });
    $('#toRegister').addEventListener('click', function () { renderRegister(); });
    $('#loginF').addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Signing in…';
      var f = findAccount(user.value);
      Promise.all([checkPassword(f && f.acc, pass.value), new Promise(function (r) { setTimeout(r, 700); })]).then(function (res) {
        if (!res[0]) {
          fails++; btn.disabled = false; btn.textContent = 'Sign in';
          user.classList.remove('invalid'); pass.value = ''; pass.classList.add('invalid'); pass.focus();
          showAlert(fails >= 3 ? 'That still doesn’t match. Use a demo account below, reset your password, or create an account.' : 'Incorrect email/username or password. Please try again.');
          $('.auth-box').classList.remove('shake'); void $('.auth-box').offsetWidth; $('.auth-box').classList.add('shake');
          return;
        }
        var remember = $('#lRemember').checked;
        try { if (remember) localStorage.setItem('satchel-last-user', f.key); else localStorage.removeItem('satchel-last-user'); } catch (err) {}
        setSession(f.key, remember);
        startApp(f.acc.role === 'parent' ? 'parent' : 'home');
        toast('Welcome back, ' + f.acc.first + '!', 'user');
      });
    });
    setTimeout(function () { (user.value ? pass : user).focus(); }, 50);
  }

  function renderRegister() {
    document.title = 'Create account — Satchel Student Portal';
    var years = [7, 8, 9, 10, 11, 12, 13];
    $('#app').innerHTML = authFrame(
      '<h2>Create your <em>account</em></h2><p class="muted mt-1">It takes less than a minute.</p>' +
      '<div class="auth-alert bad" id="authAlert" role="alert" hidden></div>' +
      '<form id="regF" novalidate class="mt-4">' +
        '<fieldset class="role-pick"><legend class="lbl">I am a…</legend>' +
          '<label class="role-opt"><input type="radio" name="role" value="student" checked><span>' + icon('user') + '<b>Student</b><small>Lessons, homework, grades</small></span></label>' +
          '<label class="role-opt"><input type="radio" name="role" value="parent"><span>' + icon('users') + '<b>Parent or carer</b><small>Fees, slips, reports</small></span></label></fieldset>' +
        '<div class="field"><label for="rName">Full name</label><input class="input" id="rName" required minlength="2" maxlength="60" autocomplete="name" placeholder="e.g. Aarav Sharma"><span class="err" id="rNameErr">Enter your full name.</span></div>' +
        '<div class="field"><label for="rEmail">Email</label><input class="input" id="rEmail" type="email" required autocomplete="email" placeholder="you@example.com"><span class="err" id="rEmailErr">Enter a valid email address.</span></div>' +
        '<div class="field"><label for="rUser">Username</label><input class="input" id="rUser" required pattern="[a-z0-9._]{3,20}" autocomplete="username" placeholder="aarav.sharma"><span class="hint" id="rUserHint">3–20 characters: lowercase letters, numbers, dots or underscores.</span><span class="err" id="rUserErr">Use 3–20 lowercase letters, numbers, dots or underscores.</span></div>' +
        '<div class="row2" id="studentOnly"><div class="field"><label for="rYear">Year group</label><select class="select" id="rYear">' + years.map(function (y) { return '<option value="' + y + '"' + (y === 10 ? ' selected' : '') + '>Year ' + y + '</option>'; }).join('') + '</select></div>' +
          '<div class="field"><label for="rForm">Form <span class="muted">(optional)</span></label><input class="input" id="rForm" maxlength="5" placeholder="e.g. 10W"></div></div>' +
        '<div class="field" id="parentOnly" hidden><label for="rChild">Child’s name <span class="muted">(optional)</span></label><input class="input" id="rChild" maxlength="60" placeholder="So we can link your accounts"></div>' +
        pwField('rPass', 'Password', 'new-password', 'At least 8 characters', 'Use at least 8 characters with a letter and a number.') +
          '<div class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="hint" id="rPassHint">Use 8+ characters with letters and numbers.</span></div>' +
        pwField('rPass2', 'Confirm password', 'new-password', 'Type it again', 'Passwords don’t match.') + '</div>' +
        '<label class="check"><input type="checkbox" id="rTerms" required> <span>I agree to the <button type="button" class="link-btn" id="termsBtn">terms of use</button> and the school’s acceptable use policy.</span></label><span class="err" id="termsErr" style="display:none">Please accept the terms to continue.</span>' +
        '<button class="btn btn-primary auth-submit" type="submit" id="rBtn">Create account</button>' +
      '</form>' +
      '<p class="auth-switch">Already have an account? <button type="button" class="link-btn" id="toLogin">Sign in</button></p>');
    authCommon();
    var F = function (id) { return $('#' + id); };
    var nameIn = F('rName'), email = F('rEmail'), uname = F('rUser'), p1 = F('rPass'), p2 = F('rPass2'), btn = F('rBtn'), userTouched = false;
    function role() { return $('[name=role]:checked').value; }
    $$('[name=role]').forEach(function (r) { r.addEventListener('change', function () { F('studentOnly').hidden = role() !== 'student'; F('parentOnly').hidden = role() !== 'parent'; }); });
    function setErr(input, errId, msg) { input.classList.add('invalid'); if (msg) F(errId).textContent = msg; }
    function suggest() {
      if (userTouched) return;
      var parts = nameIn.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
      if (!parts.length) { uname.value = ''; return; }
      var base = (parts.length > 1 ? parts[0] + '.' + parts[parts.length - 1] : parts[0]).slice(0, 18), cand = base, n = 1;
      while (D.accounts[cand]) cand = base + (++n);
      uname.value = cand; checkUser();
    }
    function checkUser() {
      var v = uname.value.trim(), hint = F('rUserHint');
      if (!v) { hint.textContent = '3–20 characters: lowercase letters, numbers, dots or underscores.'; hint.className = 'hint'; return; }
      if (!/^[a-z0-9._]{3,20}$/.test(v)) { hint.textContent = 'Only lowercase letters, numbers, dots or underscores (3–20).'; hint.className = 'hint warn'; return; }
      if (D.accounts[v]) { hint.innerHTML = icon('x', 'ic-sm') + '“' + esc(v) + '” is taken'; hint.className = 'hint bad'; return; }
      hint.innerHTML = icon('check', 'ic-sm') + '“' + esc(v) + '” is available'; hint.className = 'hint ok';
    }
    nameIn.addEventListener('input', suggest);
    uname.addEventListener('input', function () { userTouched = true; uname.value = uname.value.toLowerCase().replace(/\s/g, ''); checkUser(); });
    p1.addEventListener('input', function () {
      var sc = pwScore(p1.value), labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
      $$('.meter i').forEach(function (b, i) { b.className = i < Math.max(sc, p1.value ? 1 : 0) ? 's' + sc : ''; });
      F('rPassHint').textContent = p1.value ? labels[sc] + (sc < 2 ? ' — use 8+ characters with letters and numbers.' : sc < 4 ? ' — mix in capitals and a symbol to make it stronger.' : ' password.') : 'Use 8+ characters with letters and numbers.';
    });
    F('termsBtn').addEventListener('click', function (e) {
      e.preventDefault();
      openOverlay('modal', '<div class="modal-hd"><h2>Terms of use</h2>' + closeBtn() + '</div><div class="small" style="display:grid;gap:10px"><p>Satchel is for students, parents and carers at ' + esc(D.school.name) + '.</p><p>Keep your password private and sign out on shared devices. Be kind and respectful in messages — the school can see them.</p><p>Only upload work that is your own. The school may review accounts that break its acceptable use policy.</p><p class="muted">This is a demo: accounts are stored only in this browser.</p></div><div class="modal-ft"><button class="btn btn-primary" data-close>Got it</button></div>', 'Terms of use');
    });
    F('toLogin').addEventListener('click', function () { renderLogin(); });
    F('regF').addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = validate(this);
      var nm = nameIn.value.trim().replace(/\s+/g, ' ');
      if (ok && nm.split(' ').length < 2) { setErr(nameIn, 'rNameErr', 'Enter your first and last name.'); nameIn.focus(); ok = false; }
      if (ok && findAccount(email.value)) { setErr(email, 'rEmailErr', 'An account with this email already exists. Try signing in.'); email.focus(); ok = false; }
      if (ok && D.accounts[uname.value.trim()]) { setErr(uname, 'rUserErr', 'That username is taken. Try another.'); uname.focus(); ok = false; }
      if (ok && !(p1.value.length >= 8 && /[A-Za-z]/.test(p1.value) && /\d/.test(p1.value))) { p1.classList.add('invalid'); p1.focus(); ok = false; }
      if (ok && p1.value !== p2.value) { p2.classList.add('invalid'); p2.focus(); ok = false; }
      F('termsErr').style.display = F('rTerms').checked ? 'none' : 'block';
      if (!ok) return;
      btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Creating your account…';
      var key = uname.value.trim(), salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
      var words = nm.split(' '), first = words[0].charAt(0).toUpperCase() + words[0].slice(1), last = words.slice(1).join(' ');
      var acc = { role: role(), name: nm, first: first, last: last, initials: (words[0][0] + words[words.length - 1][0]).toUpperCase(), email: email.value.trim().toLowerCase(), salt: salt, created: Date.now(), custom: true };
      if (acc.role === 'student') { acc.year = 'Year ' + F('rYear').value; acc.form = F('rForm').value.trim().toUpperCase() || (F('rYear').value + 'W'); }
      else if (F('rChild').value.trim()) acc.child = F('rChild').value.trim();
      Promise.all([hashPw(p1.value, salt), new Promise(function (r) { setTimeout(r, 900); })]).then(function (res) {
        acc.hash = res[0];
        saveUser(key, acc);
        try { localStorage.setItem('satchel-last-user', key); } catch (err) {}
        setSession(key, true);
        startApp(acc.role === 'parent' ? 'parent' : 'home');
        setTimeout(function () {
          openOverlay('modal', successHtml('Welcome to Satchel, ' + esc(first) + '!', 'Your ' + (acc.role === 'parent' ? 'parent' : 'student') + ' account <b>' + esc(key) + '</b> is ready and you’re signed in.<br><span class="small">You’re seeing ' + esc(D.school.name) + '’s sample ' + (acc.role === 'parent' ? 'family' : 'class') + ' data to explore.</span>'), 'Account created');
        }, 450);
      });
    });
    setTimeout(function () { nameIn.focus(); }, 50);
  }
  function forgotModal(prefill) {
    var m = openOverlay('modal', '<div class="modal-hd"><div><h2>Reset your password</h2><p class="small muted">We’ll send a reset link to the email on your account.</p></div>' + closeBtn() + '</div><form id="fgF" novalidate>' +
      '<div class="field"><label for="fgE">Email or username</label><input class="input" id="fgE" required value="' + esc(prefill || '') + '"><span class="err">Enter your email or username.</span></div>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">Send reset link</button></div></form>', 'Reset password');
    $('#fgF', m.el).addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      var f = findAccount($('#fgE', m.el).value), to = f ? f.acc.email : $('#fgE', m.el).value;
      m.set(successHtml('Check your inbox', 'If an account matches, a reset link is on its way to <b>' + esc(to) + '</b>.<br><span class="small">Demo only: no email is sent. The demo password is <b>' + D.demoPassword + '</b>.</span>'));
    });
  }
  var DEF_STUDENT = { first: D.student.first, last: D.student.last, initials: D.student.initials, year: D.student.year, form: D.student.form };
  var DEF_PARENT = { first: D.parent.first, last: D.parent.last, initials: D.parent.initials };
  function applyIdentity() {
    var acc = me(); if (!acc) return;
    for (var k in DEF_STUDENT) D.student[k] = DEF_STUDENT[k];
    for (var j in DEF_PARENT) D.parent[j] = DEF_PARENT[j];
    var tgt = acc.role === 'parent' ? D.parent : D.student;
    tgt.first = acc.first; tgt.last = acc.last || ''; tgt.initials = acc.initials;
    if (acc.role === 'student') { if (acc.year) D.student.year = acc.year; if (acc.form) D.student.form = acc.form; }
  }
  function startApp(view) {
    renderShell();
    if (location.hash === '#' + view) route(); else location.hash = view;
  }

  function renderAccount(viewRole) {
    var acc = me(); if (!acc) return;
    var p = acc.role === 'parent';
    $('#acctBtn').innerHTML = '<span class="av ' + (p ? 'c3' : '') + '">' + acc.initials + '</span><span class="name">' + acc.first + '</span>' + icon('chevDown', 'ic-sm');
    $('#acctBtn').setAttribute('aria-label', 'Account menu for ' + acc.name);
    var ss = getSession(), since = new Date(ss.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    $('#acctMenu').innerHTML =
      '<div class="flex" style="padding:10px"><span class="av av-lg ' + (p ? 'c3' : '') + '">' + acc.initials + '</span><span style="min-width:0"><b>' + esc(acc.name) + '</b><br><span class="small muted trunc" style="display:block">' + esc(acc.email) + '</span></span></div>' +
      '<div class="small muted" style="padding:0 10px 8px">' + (p ? 'Parent of Zara & Kabir' : D.student.year + ' · Form ' + D.student.form) + ' · signed in ' + since + '</div><div class="dd-sep"></div>' +
      (p ? '<a class="dd-item" href="#parent">' + icon('users') + 'Parent overview</a><a class="dd-item" href="#messages">' + icon('msg') + 'Messages</a><a class="dd-item" href="#home">' + icon('user') + 'View Zara’s dashboard</a>'
         : '<a class="dd-item" href="#grades">' + icon('grades') + 'My grades</a><a class="dd-item" href="#timetable">' + icon('calendar') + 'My timetable</a>') +
      '<button class="dd-item" type="button" id="switchAcct">' + icon('users') + 'Switch account</button>' +
      '<div class="dd-sep"></div><button class="dd-item" type="button" id="signOut" style="color:var(--danger)">' + icon('logout') + 'Sign out</button>';
    $('#signOut').addEventListener('click', signOut);
    $('#switchAcct').addEventListener('click', function () { clearSession(); renderLogin('Signed out. Choose another account.'); });
  }
  function signOut() {
    var acc = me();
    var m = openOverlay('modal', '<div class="success-state"><div class="tick" style="background:var(--danger-soft);color:var(--danger)">' + icon('logout') + '</div><h2>Sign out of Satchel?</h2><p class="muted mt-2">You’ll need your password to sign back in' + (acc ? ' as ' + esc(acc.first) : '') + '. Your saved work stays on this device.</p>' +
      '<div class="modal-ft" style="justify-content:center"><button class="btn btn-ghost" data-close>Stay signed in</button><button class="btn btn-primary" id="confirmOut">' + icon('logout') + 'Sign out</button></div></div>', 'Sign out');
    $('#confirmOut', m.el).addEventListener('click', function () {
      clearSession(); history.replaceState(null, '', location.pathname + location.search);
      renderLogin('You’ve been signed out. See you soon' + (acc ? ', ' + acc.first : '') + '!');
    });
  }
  function updateBadges() {
    var n = unreadCount();
    $$('[data-unread]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    $$('.nav-link[data-nav="messages"]').forEach(function (a) { a.setAttribute('aria-label', 'Messages' + (n ? ', ' + n + ' unread' : '')); });
    var chip = $('#unreadChip'); if (chip) { chip.innerHTML = icon('bell') + n + ' unread'; chip.hidden = !n; }
  }

  /* ----------------------------------------------------------------
   * Router
   * ---------------------------------------------------------------- */
  var VIEWS = {}, pending = {}, timers = [];
  function go(view, opts) { pending = opts || {}; if (location.hash === '#' + view) route(); else location.hash = view; }
  function route() {
    if (!getSession()) { if (!$('.auth')) renderLogin(); return; }
    if (!$('#view')) renderShell();
    applyIdentity();
    timers.forEach(clearInterval); timers = [];
    while (overlayStack.length) overlayStack[0].close();
    var name = (location.hash || '#home').slice(1);
    if (!VIEWS[name]) name = 'home';
    $$('[data-nav]').forEach(function (a) { var on = a.dataset.nav === name; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var role = name === 'parent' ? 'parent' : 'student';
    $$('[data-role]').forEach(function (a) { a.classList.toggle('active', a.dataset.role === role); });
    renderAccount(role);
    var v = $('#view'); v.className = 'view'; void v.offsetWidth;
    v.innerHTML = '';
    VIEWS[name](v, pending); pending = {};
    document.title = ({ home: 'Home', assignments: 'Assignments', grades: 'Grades', timetable: 'Timetable', messages: 'Messages', parent: 'Parent view' })[name] + ' — Satchel Student Portal';
    window.scrollTo(0, 0);
    reveal(v);
  }
  function reveal(root) {
    var els = $$('.reveal', root);
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (ents) { ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }
  function ring(pct, size, stroke, label, cls) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return '<div class="ring-wrap ' + (cls || '') + '" style="width:' + size + 'px;height:' + size + 'px"><svg viewBox="0 0 ' + size + ' ' + size + '"><circle class="track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="val" data-ring="' + pct + '" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '"/></svg>' +
      '<div class="ring-center"><span class="big">' + pct + '%</span>' + (label ? '<span class="lab">' + label + '</span>' : '') + '</div></div>';
  }
  function animateRings(root) {
    setTimeout(function () {
      $$('[data-ring]', root).forEach(function (c) { var len = parseFloat(c.getAttribute('stroke-dasharray')); c.style.strokeDashoffset = len * (1 - parseFloat(c.dataset.ring) / 100); });
      $$('.bar > span[data-w]', root).forEach(function (s) { s.style.width = s.dataset.w + '%'; });
    }, 80);
  }
  function bar(pct, color) { return '<div class="bar"' + (color ? ' style="--sc:' + color + '"' : '') + '><span data-w="' + pct + '"></span></div>'; }

  /* ================================================================
   * VIEW: Home
   * ================================================================ */
  VIEWS.home = function (v) {
    var st = D.student, now = schoolNow(), h = new Date().getHours();
    var greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    var nx = upNext();
    var todo = D.assignments.filter(function (a) { return a.status === 'todo' && a.due <= '2026-09-25T23:59'; });
    var dueToday = todo.filter(function (a) { return a.due.slice(0, 10) === '2026-09-24'; }).length;
    var streakLeft = Math.max(0, st.badgeAt - st.streak);
    var att = D.attendance;

    v.innerHTML =
      '<div class="home-grid">' +
        '<section class="hero reveal" aria-labelledby="greet">' +
          '<div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>' +
          '<span class="live-pill"><i></i>Live \u00b7 ' + D.demo.dateLong + ' \u00b7 ' + D.school.term + ', week ' + D.school.week + '</span>' +
          '<h1 id="greet">' + greet + ', <em>' + esc(st.first) + '</em>.</h1>' +
          '<p class="hero-msg">You’ve handed in <b>' + st.streak + ' assignments on time</b> in a row. ' + (streakLeft ? (streakLeft === 1 ? 'One more' : streakLeft === 2 ? 'Two more' : streakLeft + ' more') + ' and you unlock the ' + st.badge + ' badge.' : 'You’ve unlocked the ' + st.badge + ' badge!') + '</p>' +
          '<div class="hero-stats">' +
            '<a class="hero-stat" href="#timetable"><span class="k">' + icon('clock') + 'Up next</span><div class="v">' + (nx ? esc(subj(nx.l.s).name.replace('English Literature', 'English')) : 'Day done') + '</div><div class="s">' + (nx ? nx.l.start + ' · ' + (nx.l.s === 'bio' || nx.l.s === 'chem' || nx.l.s === 'phys' ? 'Lab ' : 'Room ') + nx.l.room : 'See tomorrow’s lessons') + '</div></a>' +
            '<a class="hero-stat" href="#assignments"><span class="k">' + icon('tasks') + 'Due this week</span><div class="v">' + todo.length + ' task' + (todo.length === 1 ? '' : 's') + '</div><div class="s">' + (dueToday ? dueToday + ' due today' : 'Nothing due today') + '</div></a>' +
            '<a class="hero-stat" href="#grades"><span class="k">' + icon('trophy') + 'Merit points</span><div class="v">' + st.merits + '</div>' + bar(Math.round(st.merits / st.meritsNext * 100)) + '<div class="s">' + (st.meritsNext - st.merits) + ' more for ' + st.meritsTier + '</div></a>' +
          '</div>' +
        '</section>' +
        '<section class="card reveal" aria-labelledby="attT"><div class="card-hd"><h2 class="card-title" id="attT">Attendance</h2><span class="badge b-success">' + icon('check') + 'On track</span></div>' +
          '<div class="att">' + ring(att.pct, 168, 16, 'this term') +
          '<div class="legend"><div><i style="background:var(--primary)"></i>Present<b>' + att.present + ' lessons</b></div><div><i style="background:var(--coral)"></i>Late<b>' + att.late + '</b></div><div><i style="background:var(--surface-3)"></i>Missed, authorised<b>' + att.missed + '</b></div></div></div>' +
          '<div class="callout">' + icon('flag') + 'School target: ' + att.target + '%. You’re ' + (att.pct - att.target).toFixed(1) + ' points above it.</div></section>' +
      '</div>' +
      '<div class="home-cols mt-4">' +
        '<section class="card reveal" aria-labelledby="ttT"><div class="card-hd"><div><h2 class="card-title" id="ttT">Today’s timetable</h2><p class="card-sub">' + D.demo.days[D.demo.todayIndex].long + ' · Week ' + D.school.weekLetter + '</p></div><span class="clock-pill" id="clockPill"></span></div>' +
          '<ol class="tl" id="tl"></ol>' +
          (now.live ? '' : '<p class="foot-note">Outside school hours the preview runs at ' + DEMO_TIME + ' so you can see a live lesson. Change DEMO_TIME in js/app.js.</p>') +
          '<a class="btn btn-ghost btn-sm mt-3" href="#timetable">' + icon('calendar') + 'See the full week</a></section>' +
        '<section class="card reveal" aria-labelledby="dueT"><div class="card-hd"><div><h2 class="card-title" id="dueT">Due this week</h2><p class="card-sub">' + todo.length + ' tasks · ' + todo.reduce(function (s, a) { return s + a.points; }, 0) + ' points on offer</p></div><a class="btn btn-soft btn-sm" href="#assignments">All assignments</a></div>' +
          '<div class="tasks">' + (todo.length ? todo.map(taskRow).join('') : '<div class="empty">' + icon('checkCircle') + 'All caught up for this week!</div>') + '</div></section>' +
      '</div>' +
      '<div class="home-cols mt-4" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))">' +
        '<section class="card reveal" aria-labelledby="grT"><div class="card-hd"><div><h2 class="card-title" id="grT">Recent grades</h2><p class="card-sub">Term average 85.5% · up 3.5 on last term</p></div><a class="btn btn-soft btn-sm" href="#grades">Report card</a></div>' +
          D.assignments.filter(function (a) { return a.status === 'graded'; }).map(function (a) {
            return '<div class="grade-row"><span class="letter ' + letterCls(a.grade) + '">' + a.grade + '</span><div class="grow"><div class="fw7 trunc">' + esc(a.title) + '</div><div class="small muted">' + subj(a.s).name + ' · ' + D.teachers[a.s] + ' · ' + a.gradedOn + '</div></div><div><div class="pct">' + a.score + '%</div><div class="delta">' + icon('arrowUp', 'ic-sm') + '<span class="vh">up</span>' + a.delta + '</div></div></div>';
          }).join('') + '</section>' +
        '<section class="card reveal" aria-labelledby="anT"><div class="card-hd"><h2 class="card-title" id="anT">Announcements</h2><span class="badge b-coral">3 this week</span></div>' +
          D.announcements.map(function (a) { return '<article class="ann ' + (a.isNew ? 'new' : '') + '"><span class="small muted fw7">' + esc(a.tag) + ' · ' + a.when + '</span><h3>' + esc(a.title) + '</h3><p>' + esc(a.body) + '</p></article>'; }).join('') + '</section>' +
      '</div>' +
      '<section class="card reveal mt-4" aria-labelledby="evT"><div class="card-hd"><div><h2 class="card-title" id="evT">Coming up</h2></div><a class="btn btn-soft btn-sm" href="#timetable">Calendar</a></div><div class="events">' +
        D.events.map(function (e) { return '<div class="event"><div class="date"><small>' + e.m + '</small><b>' + e.d + '</b></div><div class="grow"><h4>' + esc(e.title) + '</h4><p class="small muted">' + esc(e.when) + ' · ' + esc(e.where) + '</p><span class="badge ' + e.cls + ' mt-2">' + e.tag + '</span></div></div>'; }).join('') +
      '</div></section>';

    $$('[data-task]', v).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go('assignments', { open: a.dataset.task }); }); });
    renderTimeline(); animateRings(v);
    timers.push(setInterval(renderTimeline, 30000));
  };
  function taskRow(a) {
    var s = subj(a.s), today = a.due.slice(0, 10) === '2026-09-24';
    return '<a class="task" href="#assignments" data-task="' + a.id + '" style="--sc:' + s.c + '"><span class="stripe"></span><div class="grow"><div class="subj">' + s.name + '</div><div class="tname">' + esc(a.title) + '</div><div class="tmeta"><span>' + D.teachers[a.s] + '</span><span>' + a.points + ' points</span></div></div>' +
      '<div class="tright"><span class="badge ' + (today ? 'b-danger' : '') + '">' + icon('clock') + a.dueLabel + '</span>' + (a.progress ? bar(a.progress, s.c) : '<span class="xs">Not started</span>') + '</div></a>';
  }
  function renderTimeline() {
    var tl = $('#tl'); if (!tl) return;
    var now = schoolNow(), m = now.min, foundNext = false;
    $('#clockPill').textContent = fmtTime(m);
    $('#clockPill').setAttribute('aria-label', 'School clock ' + fmtTime(m));
    tl.innerHTML = todayItems().map(function (it) {
      if (it.type === 'break') {
        var cls = m >= it.end ? 'done' : (m >= it.start ? 'now' : '');
        return '<li class="gap ' + cls + '"><span class="t">' + it.b.start + '</span><span class="d"></span><div class="box"><div class="box-top"><span class="flex"><span class="fw7">' + icon('coffee', 'ic-sm') + '</span><span class="fw7">' + it.b.label + '</span></span><span class="small fw7">' + (it.end - it.start) + ' min</span></div></div></li>';
      }
      var l = it.l, s = subj(l.s), state = '', badge = '';
      if (m >= it.end) { state = 'done'; badge = '<span class="badge">Done</span>'; }
      else if (m >= it.start) { state = 'now'; badge = '<span class="badge b-primary">Now</span>'; }
      else if (!foundNext && l.s !== 'reg' && !l.club) { foundNext = true; badge = '<span class="badge b-coral">Up next</span>'; }
      if (l.club && state !== 'done' && state !== 'now') badge = '<span class="badge b-teal">Club</span>';
      var extra = '';
      if (state === 'now') {
        var p = Math.round((m - it.start) / (it.end - it.start) * 100), left = Math.ceil(it.end - m);
        extra = (l.topic ? '<p class="topic">' + esc(l.topic) + '</p>' : '') + '<div class="bar"><span style="width:' + p + '%"></span></div><p class="small fw7">' + left + ' minute' + (left === 1 ? '' : 's') + ' left</p>';
      }
      var name = l.title || s.name;
      var meta = l.s === 'reg' ? l.teacher + ' · Room ' + l.room : (l.club ? l.teacher + ' · ' + l.room : l.teacher + ' · ' + (/^[A-Z]{1,2}\d/.test(l.room) ? (l.s === 'bio' || l.s === 'chem' || l.s === 'phys' ? 'Lab ' : 'Room ') : '') + l.room);
      return '<li class="' + state + '"><span class="t">' + l.start + '</span><span class="d"></span><div class="box" style="--sc:' + s.c + '"><div class="box-top"><span class="nm">' + esc(name) + '</span>' + badge + '</div><p class="meta">' + esc(meta) + '</p>' + extra + '</div></li>';
    }).join('');
  }

  /* ================================================================
   * VIEW: Assignments
   * ================================================================ */
  var aState = { tab: 'todo', subj: 'all', sort: 'asc' };
  VIEWS.assignments = function (v, opts) {
    if (opts.tab) aState.tab = opts.tab;
    var subjects = {};
    D.assignments.forEach(function (a) { subjects[subj(a.s).name] = 1; });
    v.innerHTML =
      '<div class="page-hd"><div><span class="eyebrow">' + icon('tasks') + D.student.year + ' · ' + D.school.term + '</span><h1>Your <em>assignments</em></h1><p>Everything your teachers have set, in one place. Open a task to read the brief, check the rubric and hand in your work.</p></div>' +
      '<div class="page-actions"><a class="btn btn-ghost" href="#timetable">' + icon('calendar') + 'This week’s timetable</a></div></div>' +
      '<div class="stats" id="aStats"></div>' +
      '<section class="card" aria-label="Assignment list"><div class="toolbar"><div class="seg" role="tablist" id="aTabs"></div>' +
        '<div class="tools"><label class="vh" for="aSubj">Filter by subject</label><select class="select" id="aSubj"><option value="all">All subjects</option>' +
        Object.keys(subjects).sort().map(function (s) { return '<option>' + esc(s) + '</option>'; }).join('') + '</select>' +
        '<button class="btn btn-ghost btn-sm" style="height:40px" id="aSort" type="button"></button></div></div>' +
        '<div class="alist" id="aList" role="tabpanel"></div></section>';
    $('#aSubj').value = aState.subj;
    $('#aSubj').addEventListener('change', function () { aState.subj = this.value; renderAList(); });
    $('#aSort').addEventListener('click', function () { aState.sort = aState.sort === 'asc' ? 'desc' : 'asc'; renderAList(); });
    renderAList();
    if (opts.open) openAssignment(opts.open);
  };
  function aStats() {
    var todo = D.assignments.filter(function (a) { return a.status === 'todo'; });
    var week = todo.filter(function (a) { return a.due <= '2026-09-25T23:59'; });
    var today = week.filter(function (a) { return a.due.slice(0, 10) === '2026-09-24'; }).length;
    var graded = D.assignments.filter(function (a) { return a.status === 'graded'; });
    var avg = Math.round(graded.reduce(function (s, a) { return s + a.score; }, 0) / graded.length);
    var sub = D.assignments.filter(function (a) { return a.status === 'submitted'; }).length;
    var st = D.student;
    $('#aStats').innerHTML = [
      ['calendar', 'Due this week', week.length, today + ' due today, ' + (week.length - today) + ' on Friday'],
      ['sparkle', 'On-time streak', st.streak, st.streak >= st.badgeAt ? st.badge + ' badge unlocked!' : st.badge + ' badge at ' + st.badgeAt],
      ['send', 'Awaiting feedback', sub, 'Usually back within a week'],
      ['star', 'Average score', avg + '%', 'Across your last ' + graded.length + ' graded']
    ].map(function (s) { return '<div class="card stat"><div class="k">' + icon(s[0]) + s[1] + '</div><div class="v">' + s[2] + '</div><div class="s">' + s[3] + '</div></div>'; }).join('');
  }
  function renderAList() {
    aStats();
    var counts = { todo: 0, submitted: 0, graded: 0 };
    D.assignments.forEach(function (a) { counts[a.status]++; });
    $('#aTabs').innerHTML = [['todo', 'To do'], ['submitted', 'Submitted'], ['graded', 'Graded']].map(function (t) {
      return '<button role="tab" type="button" aria-selected="' + (aState.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + ' <span class="count">' + counts[t[0]] + '</span></button>';
    }).join('');
    $$('#aTabs [data-tab]').forEach(function (b) { b.addEventListener('click', function () { aState.tab = b.dataset.tab; renderAList(); }); });
    $('#aSort').innerHTML = icon('sort') + (aState.sort === 'asc' ? 'Soonest first' : 'Latest first');
    var list = D.assignments.filter(function (a) { return a.status === aState.tab && (aState.subj === 'all' || subj(a.s).name === aState.subj); })
      .sort(function (a, b) { return aState.sort === 'asc' ? (a.due < b.due ? -1 : 1) : (a.due > b.due ? -1 : 1); });
    $('#aList').innerHTML = list.length ? list.map(function (a) {
      var s = subj(a.s), today = a.due.slice(0, 10) === '2026-09-24', right;
      if (a.status === 'todo') right = '<span class="badge ' + (today ? 'b-danger' : '') + '">' + icon('clock') + a.dueLabel + '</span>' + (a.progress ? bar(a.progress, s.c) : '<span class="xs">Not started</span>');
      else if (a.status === 'submitted') right = '<span class="badge b-success">' + icon('check') + 'Handed in</span><span class="xs">Awaiting feedback</span>';
      else right = '<span class="score">' + a.score + '%</span><span class="badge b-primary">' + a.grade + '</span>';
      var nfiles = (a.status === 'todo' ? a.resources : (a.submittedFiles || a.resources)).length;
      return '<button class="arow" type="button" data-open="' + a.id + '" style="--sc:' + s.c + '"><span class="stripe"></span><div class="grow"><div class="subj">' + s.name + '</div><div class="tname">' + esc(a.title) + '</div>' +
        '<div class="tmeta"><span>' + icon('user', 'ic-sm') + D.teachers[a.s] + '</span><span>' + icon('star', 'ic-sm') + a.points + ' points</span><span>' + icon('clip', 'ic-sm') + nfiles + ' file' + (nfiles === 1 ? '' : 's') + '</span></div></div>' +
        '<div class="tright">' + right + '</div>' + icon('chevRight', 'chev') + '</button>';
    }).join('') : '<div class="empty">' + icon('checkCircle') + '<b>Nothing here.</b><br>' + (aState.tab === 'todo' ? 'You’re all caught up.' : 'Try another subject.') + '</div>';
    $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openAssignment(b.dataset.open); }); });
    animateRings($('#aList'));
  }
  function openAssignment(id) {
    var a = D.assignments.filter(function (x) { return x.id === id; })[0]; if (!a) return;
    var s = subj(a.s), pendingFiles = [];
    var dr = openOverlay('drawer', '', a.title);
    function paint() {
      var html = '<div class="drawer-hd"><div class="grow"><span class="badge" style="background:color-mix(in srgb,' + s.c + ' 18%,transparent);color:' + s.c + '">' + s.name + '</span><h2 style="font-size:24px;margin:8px 0">' + esc(a.title) + '</h2>' +
        '<div class="chips"><span class="badge">' + icon('clock') + 'Due ' + a.dueLabel + '</span><span class="badge">' + icon('user') + D.teachers[a.s] + '</span><span class="badge">' + icon('star') + a.points + ' points</span></div></div>' + closeBtn() + '</div><div class="drawer-body">';
      if (a.status === 'graded') {
        html += '<div class="card" style="display:flex;gap:18px;align-items:center;background:var(--surface-2)"><span class="letter ' + letterCls(a.grade) + '" style="width:64px;height:64px;font-size:24px">' + a.grade + '</span><div><div class="score" style="font-size:30px">' + a.score + '%</div><div class="small muted">Returned ' + a.gradedOn + ' · <span class="delta">' + icon('arrowUp', 'ic-sm') + a.delta + ' on your last ' + s.short.toLowerCase() + ' task</span></div></div></div>' +
          '<h3>' + icon('msg') + 'Teacher feedback</h3><div class="feedback">' + esc(a.feedback) + '<div class="small muted mt-2">— ' + D.teachers[a.s] + '</div></div>';
      }
      html += '<h3>' + icon('list') + 'Instructions</h3><p>' + esc(a.brief) + '</p>' + (a.bullets.length ? '<ul class="brief">' + a.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '');
      if (a.resources.length) html += '<h3>' + icon('clip') + 'Resources</h3><ul class="files">' + a.resources.map(function (r, i) { return '<li><button class="file" style="width:100%" type="button" data-res="' + i + '">' + icon('file') + '<span class="grow trunc" style="text-align:left">' + esc(r[0]) + '</span><span class="xs muted">' + r[1] + ' · ' + fileSize(r[2]) + '</span></button></li>'; }).join('') + '</ul>';
      var total = a.rubric.reduce(function (t, r) { return t + r[2]; }, 0);
      html += '<h3>' + icon('grid') + 'Rubric</h3><table class="rubric"><thead><tr><th>Criterion</th><th>What excellent looks like</th><th>Points</th></tr></thead><tbody>' +
        a.rubric.map(function (r) { return '<tr><td class="fw7">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody><tfoot><tr><td colspan="2">Total</td><td>' + total + '</td></tr></tfoot></table>';
      if (a.status === 'todo') {
        html += '<h3>' + icon('upload') + 'Your work</h3><form id="handIn" novalidate>' +
          '<div class="drop" id="drop" tabindex="0" role="button" aria-label="Add files: drop them here or press to browse"><div class="up">' + icon('upload') + '</div><b>Drop files here or <span style="color:var(--primary)">browse</span></b><p class="small muted">PDF, Word, images, audio or code · up to 25 MB each</p><input type="file" id="fileIn" multiple hidden></div>' +
          '<ul class="files" id="fileList"></ul>' +
          '<div class="field mt-3"><label for="hcom">Note for ' + D.teachers[a.s] + ' <span class="muted">(optional)</span></label><textarea class="textarea" id="hcom" placeholder="Anything your teacher should know?">' + esc(a.comment || '') + '</textarea></div>' +
          '<p class="err" id="fileErr" style="display:none">Add at least one file before handing in.</p>' +
          '<div class="flex wrap"><button class="btn btn-primary" type="submit">' + icon('send') + 'Hand in</button><button class="btn btn-ghost" type="button" id="saveDraft">Save progress</button></div></form>';
      } else if (a.status === 'submitted') {
        html += '<h3>' + icon('checkCircle') + 'Handed in</h3><p class="small muted">' + esc(a.submittedOn) + '</p><ul class="files">' + (a.submittedFiles || []).map(function (f) { return '<li class="file">' + icon('file') + '<span class="grow trunc">' + esc(f[0]) + '</span><span class="xs muted">' + fileSize(f[2]) + '</span></li>'; }).join('') + '</ul>' +
          (a.comment ? '<div class="feedback mt-3"><b>Your note:</b> ' + esc(a.comment) + '</div>' : '') +
          '<div class="flex mt-3"><span class="badge b-warning">' + icon('clock') + 'Awaiting feedback</span><button class="btn btn-ghost btn-sm" type="button" id="unsubmit" style="margin-left:auto">Unsubmit</button></div>';
      }
      html += '</div>';
      dr.set(html);
      $$('[data-res]', dr.el).forEach(function (b) { b.addEventListener('click', function () { previewFile(a.resources[+b.dataset.res], a); }); });
      if (a.status === 'todo') bindHandIn();
      var u = $('#unsubmit', dr.el);
      if (u) u.addEventListener('click', function () { a.status = 'todo'; persistA(a); paint(); renderAList(); toast('Unsubmitted. You can hand it in again.', 'info'); });
    }
    function bindHandIn() {
      var drop = $('#drop', dr.el), input = $('#fileIn', dr.el), list = $('#fileList', dr.el);
      function renderFiles() {
        list.innerHTML = pendingFiles.map(function (f, i) { return '<li class="file">' + icon('file') + '<span class="grow trunc">' + esc(f.name) + '</span><span class="xs muted">' + fileSize(f.size) + '</span><button class="icon-btn" style="width:32px;height:32px" type="button" data-rm="' + i + '" aria-label="Remove ' + esc(f.name) + '">' + icon('x', 'ic-sm') + '</button></li>'; }).join('');
        $$('[data-rm]', list).forEach(function (b) { b.addEventListener('click', function () { pendingFiles.splice(+b.dataset.rm, 1); renderFiles(); }); });
        if (pendingFiles.length) $('#fileErr', dr.el).style.display = 'none';
      }
      function add(files) {
        Array.prototype.forEach.call(files, function (f) {
          if (f.size > 25 * 1048576) { toast(f.name + ' is over 25 MB', 'alert'); return; }
          if (!pendingFiles.some(function (p) { return p.name === f.name; })) pendingFiles.push({ name: f.name, size: f.size, type: (f.name.split('.').pop() || '').toUpperCase() });
        });
        renderFiles(); announce(pendingFiles.length + ' file(s) ready to hand in');
      }
      drop.addEventListener('click', function () { input.click(); });
      drop.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
      input.addEventListener('change', function () { add(input.files); input.value = ''; });
      ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
      drop.addEventListener('drop', function (e) { if (e.dataTransfer) add(e.dataTransfer.files); });
      $('#saveDraft', dr.el).addEventListener('click', function () { a.comment = $('#hcom', dr.el).value; a.progress = Math.max(a.progress || 0, pendingFiles.length ? 75 : 30); persistA(a); renderAList(); toast('Progress saved'); });
      $('#handIn', dr.el).addEventListener('submit', function (e) {
        e.preventDefault();
        if (!pendingFiles.length) { $('#fileErr', dr.el).style.display = 'block'; drop.focus(); return; }
        a.status = 'submitted'; a.comment = $('#hcom', dr.el).value.trim();
        a.submittedFiles = pendingFiles.map(function (f) { return [f.name, f.type, f.size]; });
        var d = new Date(); a.submittedOn = 'Handed in today at ' + nowHM();
        D.student.streak++;
        persistA(a); renderAList();
        dr.set('<div class="drawer-hd"><div class="grow"></div>' + closeBtn() + '</div><div class="drawer-body">' + successHtml('Handed in!', '“' + esc(a.title) + '” is with ' + D.teachers[a.s] + '. Your on-time streak is now <b>' + D.student.streak + '</b>.') + '</div>');
        toast('Handed in: ' + a.title);
      });
    }
    paint();
  }
  function persistA(a) { S.assign[a.id] = { status: a.status, files: a.submittedFiles, comment: a.comment, submittedOn: a.submittedOn, progress: a.progress }; save(); }
  function previewFile(r, a) {
    var lines = (a ? [a.brief].concat(a.bullets) : []).map(function (t) { return '<p style="margin-bottom:8px">' + esc(t) + '</p>'; }).join('');
    openOverlay('modal', '<div class="modal-hd"><div><span class="badge b-primary">' + r[1] + ' · ' + fileSize(r[2]) + '</span><h2 class="mt-2" style="word-break:break-all">' + esc(r[0]) + '</h2></div>' + closeBtn() + '</div>' +
      '<div style="border:1px solid var(--line);border-radius:12px;padding:24px;background:var(--surface-2);min-height:220px"><h3 style="font-size:18px;margin-bottom:6px">' + esc(a ? a.title : r[0]) + '</h3><p class="small muted" style="margin-bottom:14px">' + (a ? subj(a.s).name + ' · ' + D.teachers[a.s] : D.school.name) + '</p>' + lines + '</div>' +
      '<p class="demo-note">' + icon('info', 'ic-sm') + 'Preview of a demo file. In a live portal this would open the real document.</p><div class="modal-ft"><button class="btn btn-primary" data-close>Close preview</button></div>', 'File preview');
  }

  /* ================================================================
   * VIEW: Grades
   * ================================================================ */
  var gState = { compare: 'maths', term: 'aut10' };
  VIEWS.grades = function (v) {
    var t0 = D.reportTerms[0];
    v.innerHTML =
      '<div class="page-hd"><div><span class="eyebrow">' + icon('grades') + 'Report card</span><h1>Your <em>grades</em></h1><p>Your results by term, with comments from your teachers. Each percentage is the average of the assessed work set that term.</p></div>' +
      '<div class="page-actions"><button class="btn btn-ghost" type="button" id="printBtn">' + icon('printer') + 'Print report</button><button class="btn btn-soft" type="button" id="gradedWork">' + icon('tasks') + 'Graded work</button></div></div>' +
      '<div class="grades-top"><div style="display:grid;gap:20px;align-content:start">' +
        '<section class="card reveal"><div class="overall">' + ring(t0.avg, 128, 13, 'average') + '<div><h2 class="card-title">Overall this term</h2><div class="big-letter">' + t0.grade + '</div><p class="small"><span class="delta">' + icon('trend', 'ic-sm') + '3.5</span> on last term, and 9.5 higher than the start of Year 9.</p></div></div></section>' +
        '<section class="card reveal"><h2 class="card-title" style="margin-bottom:8px">Highlights</h2>' +
          '<div class="hl"><span class="hi b-primary">' + icon('trophy') + '</span><div><h4>Strongest subject</h4><p>Art & Design at 93%, with an A for your coastal sketchbook.</p></div></div>' +
          '<div class="hl"><span class="hi b-success">' + icon('trend') + '</span><div><h4>Most improved</h4><p>Spanish is up 7 points since summer. Your speaking practice is paying off.</p></div></div>' +
          '<div class="hl"><span class="hi b-coral">' + icon('flag') + '</span><div><h4>Next step</h4><p>Geography at 78%: quoting precise figures from data is the quickest win.</p></div></div></section>' +
      '</div>' +
      '<section class="card reveal"><div class="card-hd" style="flex-wrap:wrap"><div><h2 class="card-title">Grade trend</h2><p class="card-sub">Average at each half-term checkpoint since Year 9</p></div>' +
        '<div class="flex"><label class="small fw7" for="cmp">Compare with</label><select class="select" id="cmp" style="width:auto;min-width:180px;min-height:38px;height:38px;padding-top:0;padding-bottom:0;border-radius:999px"><option value="none">No subject</option>' +
        ['eng', 'maths', 'sci', 'hist', 'geo', 'span', 'art', 'comp'].map(function (k) { return '<option value="' + k + '">' + subj(k).name + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="legend-inline" id="cLegend"></div><div class="chart-wrap" id="chartWrap"></div>' +
        '<details class="data"><summary>Show the data as a table</summary><div class="tbl-scroll mt-2" id="chartTable"></div></details></section></div>' +
      '<section class="card reveal" id="report"><div class="card-hd" style="flex-wrap:wrap"><div><h2 class="card-title">Report by term</h2><p class="card-sub">Grades, percentages and teacher comments</p></div><div class="seg" role="tablist" id="termTabs"></div></div><div id="termBody"></div></section>';
    $('#cmp').value = gState.compare;
    $('#cmp').addEventListener('change', function () { gState.compare = this.value; drawChart(); });
    $('#printBtn').addEventListener('click', doPrint);
    $('#gradedWork').addEventListener('click', function () { go('assignments', { tab: 'graded' }); });
    drawChart(); renderTerm(); animateRings(v);
  };
  function doPrint() { try { window.print(); } catch (e) { toast('Printing isn’t available here. Download the site to print.', 'info'); } }
  function drawChart() {
    var W = 640, H = 300, P = { l: 40, r: 50, t: 14, b: 44 }, min = 60, max = 100;
    var cp = D.checkpoints, A = D.trend.overall, B = gState.compare !== 'none' ? D.trend[gState.compare] : null;
    var x = function (i) { return P.l + i * (W - P.l - P.r) / (cp.length - 1); };
    var y = function (val) { return P.t + (max - val) / (max - min) * (H - P.t - P.b); };
    var path = function (arr) { return arr.map(function (val, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(val).toFixed(1); }).join(' '); };
    var g = '';
    for (var val = min; val <= max; val += 10) g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(val) + '" y2="' + y(val) + '"/><text x="' + (P.l - 10) + '" y="' + (y(val) + 4) + '" text-anchor="end">' + val + '</text>';
    var xl = cp.map(function (c, i) { return '<text x="' + x(i) + '" y="' + (H - P.b + 20) + '" text-anchor="middle">' + c[0] + '</text>' + (c[1] ? '<text x="' + x(i) + '" y="' + (H - P.b + 36) + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + c[1] + '</text>' : ''); }).join('');
    var last = A.length - 1;
    var svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of overall average' + (B ? ' and ' + subj(gState.compare).name : '') + ' from ' + A[0] + '% to ' + A[last] + '%">' +
      '<g class="grid">' + g + '</g>' + xl +
      '<path class="area" d="' + path(A) + ' L' + x(last) + ' ' + y(min) + ' L' + x(0) + ' ' + y(min) + 'Z"/>' +
      (B ? '<path class="ln ln-b ' + (reduceMotion ? '' : 'draw') + '" d="' + path(B) + '"/>' : '') +
      '<path class="ln ln-a ' + (reduceMotion ? '' : 'draw') + '" d="' + path(A) + '"/>' +
      '<circle class="pt" cx="' + x(last) + '" cy="' + y(A[last]) + '" r="6" fill="var(--primary)"/><text x="' + (x(last) + 10) + '" y="' + (y(A[last]) + 4) + '" style="font-weight:800;fill:var(--ink)">' + A[last] + '%</text>' +
      (B ? '<circle class="pt" cx="' + x(last) + '" cy="' + y(B[last]) + '" r="6" fill="var(--coral)"/><text x="' + (x(last) + 10) + '" y="' + (y(B[last]) + (Math.abs(B[last] - A[last]) < 3 ? 16 : 4)) + '" style="font-weight:800;fill:var(--ink)">' + B[last] + '%</text>' : '') +
      '<line class="xh" id="xh" y1="' + P.t + '" y2="' + (H - P.b) + '"/><circle id="hA" r="5" fill="var(--primary)" opacity="0"/><circle id="hB" r="5" fill="var(--coral)" opacity="0"/>' +
      '<rect id="hit" x="' + P.l + '" y="0" width="' + (W - P.l - P.r) + '" height="' + H + '" fill="transparent"/></svg><div class="chart-tip" id="tip"></div>';
    $('#chartWrap').innerHTML = svg;
    $('#cLegend').innerHTML = '<span><i style="background:var(--primary)"></i>Overall average</span>' + (B ? '<span><i style="background:var(--coral)"></i>' + subj(gState.compare).name + '</span>' : '');
    $('#chartTable').innerHTML = '<table class="tbl"><thead><tr><th>Checkpoint</th><th>Overall</th>' + (B ? '<th>' + subj(gState.compare).name + '</th>' : '') + '</tr></thead><tbody>' +
      cp.map(function (c, i) { return '<tr><td>' + c[0] + (i === 0 ? ' (Year 9)' : i === last ? ' (Year 10)' : '') + '</td><td>' + A[i] + '%</td>' + (B ? '<td>' + B[i] + '%</td>' : '') + '</tr>'; }).join('') + '</tbody></table>';
    var svgEl = $('#chartWrap svg'), tip = $('#tip'), xh = $('#xh'), hA = $('#hA'), hB = $('#hB');
    function move(e) {
      var r = svgEl.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
      var i = Math.max(0, Math.min(last, Math.round((px - P.l) / ((W - P.l - P.r) / last))));
      xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); xh.style.opacity = .6;
      hA.setAttribute('cx', x(i)); hA.setAttribute('cy', y(A[i])); hA.setAttribute('opacity', 1);
      if (B) { hB.setAttribute('cx', x(i)); hB.setAttribute('cy', y(B[i])); hB.setAttribute('opacity', 1); }
      tip.innerHTML = '<b>' + cp[i][0] + (i === 0 ? ' · Y9' : i === last ? ' · Y10' : '') + '</b><br>Overall ' + A[i] + '%' + (B ? '<br>' + subj(gState.compare).short + ' ' + B[i] + '%' : '');
      tip.style.left = (x(i) / W * r.width) + 'px'; tip.style.top = (y(Math.max(A[i], B ? B[i] : 0)) / H * r.height - 8) + 'px'; tip.style.opacity = 1;
    }
    function leave() { tip.style.opacity = 0; xh.style.opacity = 0; hA.setAttribute('opacity', 0); hB.setAttribute('opacity', 0); }
    var hit = $('#hit'); hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', leave);
  }
  function renderTerm() {
    $('#termTabs').innerHTML = D.reportTerms.map(function (t) { return '<button role="tab" type="button" aria-selected="' + (gState.term === t.id) + '" data-term="' + t.id + '">' + t.label + '</button>'; }).join('');
    $$('[data-term]').forEach(function (b) { b.addEventListener('click', function () { gState.term = b.dataset.term; renderTerm(); }); });
    var t = D.reportTerms.filter(function (x) { return x.id === gState.term; })[0];
    $('#termBody').innerHTML = '<h3 style="font-size:17px">' + t.title + '</h3><div class="term-sum"><span class="badge b-primary">Average ' + t.avg + '% · ' + t.grade + '</span><span class="badge b-success">' + icon('arrowUp') + 'Up ' + t.change.replace('+', '') + ' on the term before</span><span class="badge">Attendance ' + t.att + '</span><span class="badge b-warning">' + t.merits + ' merits</span><span class="badge">' + t.note + '</span></div>' +
      '<div class="tbl-scroll"><table class="tbl"><thead><tr><th>Subject</th><th>Grade</th><th>Percentage</th><th>Teacher comment</th></tr></thead><tbody>' +
      t.rows.map(function (r) { var s = subj(r[0]); return '<tr><td><b>' + s.name + '</b><br><span class="small muted">' + D.teachers[r[0]] + '</span></td><td><span class="letter ' + letterCls(r[1]) + '" style="width:40px;height:40px;font-size:15px">' + r[1] + '</span></td><td><div class="tpct"><b>' + r[2] + '%</b>' + bar(r[2], s.c) + '</div><span class="delta">' + icon('arrowUp', 'ic-sm') + '<span class="vh">Up</span>' + r[3] + '</span></td><td class="comment">' + esc(r[4]) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
    animateRings($('#termBody'));
  }

  /* ================================================================
   * VIEW: Timetable
   * ================================================================ */
  var tState = { mode: null, day: D.demo.todayIndex };
  var T0 = toMin('08:30'), T1 = toMin('16:45'), HOUR = 76;
  function py(min) { return (min - T0) * HOUR / 60; }
  VIEWS.timetable = function (v) {
    if (tState.mode === null) tState.mode = window.innerWidth < 768 ? 'day' : 'week';
    v.innerHTML =
      '<div class="page-hd"><div><span class="eyebrow">' + icon('calendar') + 'Week ' + D.school.weekLetter + ' · ' + D.demo.weekLabel + '</span><h1>The <em>week</em> ahead</h1><p>Your lessons, rooms and clubs for the week. Today is highlighted, and the blue line shows the time now.</p></div>' +
      '<div class="page-actions"><div class="seg" role="group" aria-label="View"><button type="button" data-mode="day">' + icon('list') + 'Day</button><button type="button" data-mode="week">' + icon('grid') + 'Week</button></div><button class="btn btn-ghost" type="button" id="ttPrint">' + icon('printer') + 'Print</button></div></div>' +
      '<div class="tt-layout"><section class="card tt-card" aria-label="Lessons this week"><div class="day-pick" id="dayPick"></div><div class="tt-scroll"><div id="ttGrid"></div></div></section>' +
      '<aside style="display:grid;gap:20px;align-content:start"><section class="card reveal"><h2 class="card-title" style="margin-bottom:14px">This week</h2>' +
        '<div class="side-item"><span class="si b-warning">' + icon('pin') + '</span><div><h4>Room change</h4><p>Friday period 2 Chemistry is in Lab S1 while S4 is refitted.</p></div></div>' +
        '<div class="side-item"><span class="si b-coral">' + icon('trophy') + '</span><div><h4>Netball vs Thornbury</h4><p>Friday 15:45 on the home courts. Kit check at 15:30.</p></div></div>' +
        '<div class="side-item"><span class="si b-primary">' + icon('cpu') + '</span><div><h4>Clubs</h4><p>Robotics on Tuesday and netball squad on Thursday, both 15:20–16:30.</p></div></div>' +
        '<div class="side-item"><span class="si b-teal">' + icon('book') + '</span><div><h4>Bring your planner</h4><p>Friday tutor time is about planning the fortnight ahead.</p></div></div></section>' +
      '<section class="card reveal" id="perWeek"></section></aside></div>';
    $$('[data-mode]', v).forEach(function (b) { b.addEventListener('click', function () { tState.mode = b.dataset.mode; drawTT(); }); });
    $('#ttPrint').addEventListener('click', doPrint);
    drawTT(); renderPerWeek();
    timers.push(setInterval(placeNow, 30000));
  };
  function drawTT() {
    var day = tState.mode === 'day';
    $$('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === tState.mode)); });
    $('.tt-card').classList.toggle('day-mode', day);
    $('#dayPick').innerHTML = D.demo.days.map(function (d, i) { return '<button type="button" aria-pressed="' + (i === tState.day) + '" data-day="' + i + '">' + d.short + (i === D.demo.todayIndex ? ' · Today' : '') + '<b>' + d.date + '</b></button>'; }).join('');
    $$('[data-day]').forEach(function (b) { b.addEventListener('click', function () { tState.day = +b.dataset.day; drawTT(); }); });
    var idx = day ? [tState.day] : [0, 1, 2, 3, 4];
    var height = py(T1);
    var head = '<div></div>' + idx.map(function (i) { var d = D.demo.days[i], t = i === D.demo.todayIndex; return '<div class="tt-h ' + (t ? 'today' : '') + '">' + d.short + (t ? ' · TODAY' : '') + '<b>' + d.date + '</b></div>'; }).join('');
    var times = '<div class="tt-times" style="height:' + height + 'px">';
    for (var hh = 9; hh <= 16; hh++) times += '<span style="top:' + py(hh * 60) + 'px">' + String(hh).padStart(2, '0') + ':00</span>';
    times += '<span class="now-tag" id="nowTag" style="right:2px"></span></div>';
    var cols = idx.map(function (i) {
      var html = '<div class="tt-col ' + (i === D.demo.todayIndex ? 'today' : '') + '" style="height:' + height + 'px" data-col="' + i + '">';
      D.breaks.forEach(function (b) { html += '<div class="slot-break" style="top:' + py(toMin(b.start)) + 'px;height:' + (py(toMin(b.end)) - py(toMin(b.start))) + 'px">' + b.label + '</div>'; });
      D.timetable[i].forEach(function (l, j) {
        var s = subj(l.s), top = py(toMin(l.start)), h = py(toMin(l.end)) - top - 3;
        var cls = l.s === 'reg' ? 'reg' : (l.club ? 'club' : '');
        html += '<button type="button" class="lesson ' + cls + '" data-l="' + i + '-' + j + '" data-start="' + toMin(l.start) + '" data-end="' + toMin(l.end) + '" style="--sc:' + s.c + ';top:' + top + 'px;height:' + h + 'px">' +
          (l.s === 'reg' ? '<b>Registration · ' + l.room + '</b>' : '<b>' + esc(l.title || s.name) + '</b><span>' + l.start + '–' + l.end + ' · ' + esc(l.room) + '</span><span>' + l.teacher + '</span>') + '</button>';
      });
      return html + (i === D.demo.todayIndex ? '<div class="now-line" id="nowLine"></div>' : '') + '</div>';
    }).join('');
    var grid = $('#ttGrid');
    grid.className = 'tt ' + (day ? 'day' : 'week'); grid.style.setProperty('--cols', idx.length);
    grid.innerHTML = head + times + cols;
    $$('.lesson', grid).forEach(function (b) { b.addEventListener('click', function () { var p = b.dataset.l.split('-'); lessonModal(+p[0], D.timetable[+p[0]][+p[1]]); }); });
    placeNow();
  }
  function placeNow() {
    var m = schoolNow().min, tag = $('#nowTag'), line = $('#nowLine');
    if (!tag) return;
    var on = m >= T0 && m <= T1;
    tag.style.display = on ? '' : 'none'; if (line) line.style.display = on ? '' : 'none';
    tag.textContent = fmtTime(m); tag.style.top = py(m) + 'px'; if (line) line.style.top = py(m) + 'px';
    $$('.lesson').forEach(function (l) { var col = l.closest('[data-col]'); l.classList.toggle('live', +col.dataset.col === D.demo.todayIndex && m >= +l.dataset.start && m < +l.dataset.end); });
  }
  function lessonModal(dayI, l) {
    var s = subj(l.s), d = D.demo.days[dayI];
    var m = openOverlay('modal', '<div class="modal-hd"><div><span class="subj" style="--sc:' + s.c + '">' + s.name + '</span><h2>' + esc(l.title || (l.s === 'reg' ? 'Registration' : s.name)) + '</h2></div>' + closeBtn() + '</div>' +
      '<div style="display:grid;gap:12px"><div class="flex">' + icon('calendar') + '<span>' + d.long + ' ' + d.date + ' September</span></div><div class="flex">' + icon('clock') + '<span>' + l.start + '–' + l.end + ' (' + (toMin(l.end) - toMin(l.start)) + ' minutes)</span></div>' +
      '<div class="flex">' + icon('pin') + '<span>' + esc(l.room) + '</span></div><div class="flex">' + icon('user') + '<span>' + esc(l.teacher) + '</span></div>' +
      (l.topic ? '<div class="feedback"><b>Today’s lesson:</b> ' + esc(l.topic) + '</div>' : '') + '</div>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" id="lmTasks">' + icon('tasks') + 'Assignments</button><button class="btn btn-primary" type="button" id="lmMsg">' + icon('msg') + 'Message teacher</button></div>', 'Lesson details');
    $('#lmTasks', m.el).addEventListener('click', function () { var name = s.name; aState.subj = D.assignments.some(function (a) { return subj(a.s).name === name; }) ? name : 'all'; aState.tab = 'todo'; go('assignments'); });
    $('#lmMsg', m.el).addEventListener('click', function () { m.close(); go('messages', { composeTo: l.teacher }); });
  }
  function renderPerWeek() {
    var c = {}, colors = {};
    D.timetable.forEach(function (day) { day.forEach(function (l) { if (l.s === 'reg' || l.club) return; var s = subj(l.s); c[s.short] = (c[s.short] || 0) + 1; colors[s.short] = s.c; }); });
    var keys = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }), total = keys.reduce(function (t, k) { return t + c[k]; }, 0);
    $('#perWeek').innerHTML = '<h2 class="card-title">Lessons per week</h2><p class="card-sub" style="margin-bottom:14px">' + total + ' periods across ' + keys.length + ' subjects</p><div class="per">' +
      keys.map(function (k) { return '<div><i style="background:' + colors[k] + '"></i>' + k + '<b>' + c[k] + '</b></div>'; }).join('') + '</div>';
  }

  /* ================================================================
   * VIEW: Messages
   * ================================================================ */
  var mState = { id: null, filter: 'all', q: '', attach: null };
  VIEWS.messages = function (v, opts) {
    v.innerHTML =
      '<div class="page-hd"><div><span class="eyebrow">' + icon('msg') + 'Inbox</span><h1>Your <em>inbox</em></h1><p>Talk to your teachers and the school office. Most replies arrive within a school day.</p></div>' +
      '<div class="page-actions"><span class="badge b-coral" id="unreadChip"></span><button class="btn btn-primary" type="button" id="newMsg">' + icon('plus') + 'New message</button></div></div>' +
      '<section class="card inbox" id="inbox"><div class="threads"><div class="threads-top"><div class="search">' + icon('search') + '<label class="vh" for="mq">Search messages</label><input class="input" id="mq" type="search" placeholder="Search messages" value="' + esc(mState.q) + '"></div>' +
        '<div class="fchips" role="group" aria-label="Filter">' + [['all', 'All'], ['unread', 'Unread'], ['teacher', 'Teachers'], ['school', 'School']].map(function (f) { return '<button class="fchip" type="button" data-f="' + f[0] + '" aria-pressed="' + (mState.filter === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="tlist" id="tlist"></div></div><div class="convo" id="convo"></div></section>';
    $('#mq').addEventListener('input', function () { mState.q = this.value; renderThreads(); });
    $$('[data-f]', v).forEach(function (b) { b.addEventListener('click', function () { mState.filter = b.dataset.f; $$('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); renderThreads(); }); });
    $('#newMsg').addEventListener('click', function () { composeModal(); });
    updateBadges();
    if (!mState.id || !threads.some(function (t) { return t.id === mState.id; })) mState.id = threads[0].id;
    renderThreads(); openThread(mState.id, window.innerWidth >= 900);
    if (opts.composeTo) composeModal(opts.composeTo);
  };
  function threadMatches(t) {
    if (mState.filter === 'unread' && !t.unread) return false;
    if ((mState.filter === 'teacher' || mState.filter === 'school') && t.kind !== mState.filter) return false;
    var q = mState.q.trim().toLowerCase(); if (!q) return true;
    return (t.name + ' ' + t.subject + ' ' + t.msgs.map(function (m) { return m.text || ''; }).join(' ')).toLowerCase().indexOf(q) > -1;
  }
  function lastText(t) { for (var i = t.msgs.length - 1; i >= 0; i--) if (t.msgs[i].text) return (t.msgs[i].from === 'me' ? 'You: ' : '') + t.msgs[i].text; return ''; }
  function renderThreads() {
    var list = threads.filter(threadMatches);
    $('#tlist').innerHTML = list.length ? list.map(function (t) {
      return '<button class="th ' + (t.unread ? 'unread' : '') + '" type="button" data-th="' + t.id + '" aria-current="' + (t.id === mState.id) + '"><span class="av ' + t.av + '">' + t.ini + '</span><span class="grow" style="min-width:0"><span class="flex between"><span class="nm trunc">' + esc(t.name) + '</span><span class="tm">' + t.time + '</span></span><span class="sb trunc" style="display:block">' + esc(t.subject) + '</span><span class="pv trunc" style="display:block">' + esc(lastText(t)) + '</span></span></button>';
    }).join('') : '<div class="empty">' + icon('search') + 'No messages match.</div>';
    $$('[data-th]').forEach(function (b) { b.addEventListener('click', function () { openThread(b.dataset.th, true); }); });
  }
  function openThread(id, markRead) {
    var t = threads.filter(function (x) { return x.id === id; })[0]; if (!t) return;
    mState.id = id;
    if (markRead && t.unread) { t.unread = false; saveThreads(); updateBadges(); }
    if (markRead) $('#inbox').classList.add('show-convo');
    renderThreads();
    $('#convo').innerHTML = '<div class="convo-hd"><button class="icon-btn back-btn" type="button" id="backBtn" aria-label="Back to all messages">' + icon('chevLeft') + '</button><span class="av ' + t.av + '">' + t.ini + '</span><div class="grow"><b>' + esc(t.name) + '</b><div class="small muted">' + esc(t.role) + '</div></div>' +
      '<a class="btn btn-soft btn-sm" href="' + t.link + '">' + icon(t.link === '#parent' ? 'users' : t.link === '#timetable' ? 'calendar' : 'tasks') + ({ '#parent': 'Parent view', '#timetable': 'Timetable', '#home': 'Home' }[t.link] || 'Assignments') + '</a></div>' +
      '<div class="convo-subj">' + icon('msg') + esc(t.subject) + '</div><div class="msgs" id="msgs" aria-live="polite"></div>' +
      '<div class="pending" id="pendingAtt" style="padding:0 14px"></div>' +
      '<form class="composer" id="composer"><button class="icon-btn" type="button" id="attBtn" aria-label="Attach a file">' + icon('clip') + '</button><input type="file" id="attIn" hidden>' +
      '<label class="vh" for="reply">Write a reply</label><textarea class="input" id="reply" rows="1" placeholder="Write a reply…"></textarea><button class="send" type="submit" aria-label="Send" id="sendBtn" disabled>' + icon('send') + '</button></form>';
    $('#backBtn').addEventListener('click', function () { $('#inbox').classList.remove('show-convo'); });
    renderMsgs(t);
    var ta = $('#reply'), send = $('#sendBtn');
    function sync() { send.disabled = !ta.value.trim() && !mState.attach; ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; }
    ta.addEventListener('input', sync);
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!send.disabled) $('#composer').requestSubmit ? $('#composer').requestSubmit() : sendMsg(); } });
    $('#attBtn').addEventListener('click', function () { $('#attIn').click(); });
    $('#attIn').addEventListener('change', function () { var f = this.files[0]; if (!f) return; mState.attach = [f.name, (f.name.split('.').pop() || '').toUpperCase(), f.size]; renderPending(); sync(); this.value = ''; });
    function renderPending() {
      $('#pendingAtt').innerHTML = mState.attach ? '<span class="badge b-primary" style="margin-top:10px">' + icon('clip') + esc(mState.attach[0]) + ' <button type="button" id="rmAtt" aria-label="Remove attachment">' + icon('x', 'ic-sm') + '</button></span>' : '';
      var rm = $('#rmAtt'); if (rm) rm.addEventListener('click', function () { mState.attach = null; renderPending(); sync(); });
    }
    function sendMsg() {
      var text = ta.value.trim(); if (!text && !mState.attach) return;
      if (lastDay(t) !== 'Today') t.msgs.push({ day: 'Today' });
      var msg = { from: 'me', text: text, at: nowHM() }; if (mState.attach) msg.file = mState.attach;
      t.msgs.push(msg); t.time = nowHM();
      threads.splice(threads.indexOf(t), 1); threads.unshift(t);
      mState.attach = null; ta.value = ''; renderPending(); sync(); saveThreads(); renderMsgs(t); renderThreads();
      toast('Message sent to ' + t.name.split(' ').slice(0, 2).join(' '), 'send');
      if (t.kind === 'teacher' || t.kind === 'school') fakeReply(t);
    }
    $('#composer').addEventListener('submit', function (e) { e.preventDefault(); sendMsg(); });
    mState.attach = null; renderPending();
  }
  function lastDay(t) { for (var i = t.msgs.length - 1; i >= 0; i--) if (t.msgs[i].day) return t.msgs[i].day; return ''; }
  function renderMsgs(t, typing) {
    var box = $('#msgs'); if (!box) return;
    box.innerHTML = t.msgs.map(function (m) {
      if (m.day) return '<div class="day-sep">' + esc(m.day) + '</div>';
      return '<div class="msg ' + (m.from === 'me' ? 'me' : '') + '">' + (m.text ? '<div class="bub">' + esc(m.text) + '</div>' : '') +
        (m.file ? '<button type="button" class="att-chip" data-file="' + esc(m.file[0]) + '">' + icon('file') + esc(m.file[0]) + '<span class="muted xs">' + fileSize(m.file[2]) + '</span></button>' : '') +
        '<span class="mt">' + m.at + (m.from === 'me' ? ' · You' : '') + '</span></div>';
    }).join('') + (typing ? '<div class="msg typing"><div class="bub"><i></i><i></i><i></i></div><span class="mt">' + esc(t.name.split(' ').slice(0, 2).join(' ')) + ' is typing…</span></div>' : '');
    $$('[data-file]', box).forEach(function (b) { b.addEventListener('click', function () { var f = t.msgs.filter(function (m) { return m.file && m.file[0] === b.dataset.file; })[0].file; previewFile(f, null); }); });
    box.scrollTop = box.scrollHeight;
  }
  var replyIdx = 0;
  function fakeReply(t) {
    setTimeout(function () { if (mState.id === t.id) renderMsgs(t, true); }, 1200);
    setTimeout(function () {
      t.msgs.push({ from: 'them', text: D.autoReplies[replyIdx++ % D.autoReplies.length], at: nowHM() }); t.time = nowHM();
      if (mState.id !== t.id || !$('#msgs')) t.unread = true;
      saveThreads(); updateBadges();
      if ($('#msgs') && mState.id === t.id) { renderMsgs(t); renderThreads(); } else if ($('#tlist')) renderThreads();
      if (!$('#msgs') || mState.id !== t.id) toast('New reply from ' + t.name.split(' ').slice(0, 2).join(' '), 'msg');
    }, 3600);
  }
  function composeModal(to) {
    var people = [];
    threads.forEach(function (t) { if (people.indexOf(t.name) < 0) people.push(t.name); });
    var extra = ['Mr. Sean Gallagher', 'Ms. Inês Duarte', 'Sra. Pilar Vega', 'Ms. Freya Nilsson', 'Mr. Arjun Mehta', 'Mr. Petr Hale', 'Mr. Kofi Mensah'];
    extra.forEach(function (p) { if (people.indexOf(p) < 0) people.push(p); });
    var pre = to ? people.filter(function (p) { var parts = to.split(' '); return p.indexOf(parts[0]) === 0 && p.indexOf(parts[parts.length - 1]) > -1; })[0] : '';
    var m = openOverlay('modal', '<div class="modal-hd"><h2>New message</h2>' + closeBtn() + '</div><form id="cmpF" novalidate>' +
      '<div class="field"><label for="cTo">To</label><select class="select" id="cTo" required><option value="">Choose a teacher or office</option>' + people.map(function (p) { return '<option' + (p === pre ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select><span class="err">Choose who to send this to.</span></div>' +
      '<div class="field"><label for="cSub">Subject</label><input class="input" id="cSub" required maxlength="80" placeholder="What’s it about?"><span class="err">Add a subject.</span></div>' +
      '<div class="field"><label for="cBody">Message</label><textarea class="textarea" id="cBody" required minlength="2" placeholder="Write your message"></textarea><span class="err">Write a message.</span></div>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">' + icon('send') + 'Send</button></div></form>', 'New message');
    $('#cmpF', m.el).addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      var name = $('#cTo', m.el).value, ini = name.replace(/^(Mr|Mrs|Ms|Dr|Sra|Coach)\.?\s/, '').split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
      var existing = threads.filter(function (t) { return t.name === name; })[0];
      var t = { id: 't-' + Date.now(), name: name, ini: ini, role: existing ? existing.role : 'Teacher', kind: name.indexOf('Office') > -1 || name.indexOf('Library') > -1 ? 'school' : 'teacher', subject: $('#cSub', m.el).value.trim(), time: nowHM(), unread: false, av: existing ? existing.av : 'c3', link: '#assignments',
        msgs: [{ day: 'Today' }, { from: 'me', text: $('#cBody', m.el).value.trim(), at: nowHM() }] };
      threads.unshift(t); saveThreads(); m.close();
      mState.id = t.id; mState.filter = 'all'; mState.q = '';
      if ($('#tlist')) { $$('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.f === 'all')); }); $('#mq').value = ''; openThread(t.id, true); }
      toast('Message sent to ' + name, 'send'); fakeReply(t);
    });
  }

  /* ================================================================
   * VIEW: Parent
   * ================================================================ */
  var pState = { child: 'zara' };
  function child() { return D.children.filter(function (c) { return c.id === pState.child; })[0]; }
  VIEWS.parent = function (v) {
    var acc = me();
    if (acc && acc.role !== 'parent') {
      v.innerHTML = '<div class="card locked"><div class="tick">' + icon('lock') + '</div><h1>Parent access <em>only</em></h1><p class="muted mt-2">The parent view shows fees, payments and permission slips, so it needs a parent or carer account. You\u2019re signed in as ' + esc(acc.name) + '.</p>' +
        '<div class="flex mt-4" style="justify-content:center;flex-wrap:wrap"><a class="btn btn-ghost" href="#home">' + icon('home') + 'Back to my dashboard</a><button class="btn btn-primary" type="button" id="asParent">' + icon('users') + 'Sign in as a parent</button></div></div>';
      $('#asParent').addEventListener('click', function () { clearSession(); renderLogin('Sign in with a parent account to open the parent view.'); });
      return;
    }
    v.innerHTML =
      '<div class="page-hd"><div><span class="eyebrow">' + icon('users') + 'Parent view</span><h1>Hello, <em>' + esc(D.parent.first) + '</em>.</h1><p id="pSummary"></p></div>' +
      '<div class="page-actions"><a class="btn btn-ghost" href="#messages">' + icon('msg') + 'Messages</a><button class="btn btn-primary" type="button" id="repAbs">' + icon('plus') + 'Report an absence</button></div></div>' +
      '<div class="kids" role="group" aria-label="Choose a child">' + D.children.map(function (c) { return '<button class="kid" type="button" data-kid="' + c.id + '" aria-pressed="' + (c.id === pState.child) + '"><span class="av ' + (c.id === 'kabir' ? 'c2' : '') + '">' + c.ini + '</span><span><b>' + c.name + '</b><small>' + c.year + ' · ' + c.form + '</small></span><span class="chk">' + icon('check', 'ic-sm') + '</span></button>'; }).join('') + '</div>' +
      '<div id="pBody"></div>';
    $$('[data-kid]', v).forEach(function (b) { b.addEventListener('click', function () { pState.child = b.dataset.kid; $$('[data-kid]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); renderParent(); toast('Showing ' + child().first + '’s overview', 'user'); }); });
    $('#repAbs').addEventListener('click', absenceModal);
    renderParent();
  };
  function renderParent() {
    var c = child();
    var unpaid = c.fees.filter(function (f) { return !f.paid; }), toSign = c.slips.filter(function (s) { return !s.signed; });
    var nums = ['no', 'one', 'two', 'three', 'four', 'five'];
    var allSlips = D.children.reduce(function (n, k) { return n + k.slips.filter(function (s) { return !s.signed; }).length; }, 0);
    var feeCount = D.children.reduce(function (n, k) { return n + k.fees.filter(function (f) { return !f.paid; }).length; }, 0);
    $('#pSummary').textContent = feeCount + allSlips === 0 ? 'You’re all up to date. Nothing needs your attention this week.' :
      'Here’s what needs your attention this week: ' + (nums[feeCount] || feeCount) + ' fee' + (feeCount === 1 ? '' : 's') + ' to pay and ' + (nums[allSlips] || allSlips) + ' slip' + (allSlips === 1 ? '' : 's') + ' to sign across Zara and Kabir.';
    var total = unpaid.reduce(function (t, f) { return t + f.amount; }, 0);
    $('#pBody').innerHTML =
      '<h2 class="vh">' + c.first + '’s overview</h2><div class="stats">' +
        '<div class="card stat" style="display:flex;gap:14px;align-items:center">' + ring(c.att, 74, 8, '', 'mini-ring') + '<div><div class="k">Attendance</div><span class="badge b-success mt-1">' + icon('check') + 'On track</span><div class="s mt-1">' + c.attNote + '</div></div></div>' +
        '<div class="card stat"><div class="k">' + icon('grades') + 'Term average</div><div class="v">' + c.avg + '% <span class="badge b-primary" style="vertical-align:middle">' + c.grade + '</span></div><div class="s">' + c.avgNote + '</div></div>' +
        '<div class="card stat"><div class="k">' + icon('trophy') + 'Merit points</div><div class="v">' + c.merits + '</div><div class="s">' + c.meritNote + '</div></div>' +
        '<div class="card stat"><div class="k">' + icon('tasks') + 'Due this week</div><div class="v">' + c.due + '</div><div class="s">' + c.dueNote + '</div></div></div>' +
      '<div class="p-grid"><section class="card"><div class="card-hd"><div><h2 class="card-title">Fees due</h2><p class="card-sub">' + (unpaid.length ? unpaid.length + ' item' + (unpaid.length === 1 ? '' : 's') + ' for ' + c.first : 'All paid for ' + c.first) + '</p></div><span class="badge">' + icon('calendar') + 'Autumn term</span></div>' +
        c.fees.map(function (f) { return '<div class="fee ' + (f.paid ? 'paid' : '') + '"><span class="fi">' + icon(f.icon) + '</span><div class="grow"><b>' + esc(f.title) + '</b><div class="small muted">' + esc(f.meta) + '</div></div><div style="text-align:right"><div class="amt">' + money(f.amount) + '</div>' + (f.paid ? '<span class="badge b-success">' + icon('check') + 'Paid</span>' : '<span class="badge ' + f.cls + '">' + f.tag + '</span>') + '</div></div>'; }).join('') +
        '<div class="total"><div><div class="small muted fw7">Total due</div><div class="v">' + money(total) + '</div></div><button class="btn btn-coral" type="button" id="payNow" ' + (total ? '' : 'disabled') + '>' + icon('card') + (total ? 'Pay now' : 'All paid') + '</button></div>' +
        '<div class="flex between mt-3 wrap"><p class="small">' + icon('wallet', 'ic-sm') + '</p><p class="small grow">Lunch account: <b>' + money(c.lunch) + '</b> left, about ' + Math.floor(c.lunch / 2.6) + ' days of lunches.</p><button class="btn btn-ghost btn-sm" type="button" id="topUp">Top up</button></div></section>' +
      '<section class="card"><div class="card-hd"><div><h2 class="card-title">Attendance alerts</h2><p class="card-sub">From the attendance office</p></div><button class="btn btn-ghost btn-sm" type="button" id="repAbs2">' + icon('plus') + 'Report absence</button></div>' +
        c.alerts.map(function (a) { return '<div class="alert-i"><span class="ai ' + a.cls + '">' + icon(a.icon) + '</span><div><h4>' + esc(a.title) + '</h4><p>' + esc(a.body) + '</p>' + (a.badge ? '<span class="badge ' + a.badge[1] + '">' + icon('check') + a.badge[0] + '</span>' : '') + '</div></div>'; }).join('') + '</section></div>' +
      '<div class="p-grid mt-4"><section class="card"><div class="card-hd"><div><h2 class="card-title">Permission slips</h2><p class="card-sub">Read, then sign online. No paper needed.</p></div>' + (toSign.length ? '<span class="badge b-coral">' + toSign.length + ' to sign</span>' : '<span class="badge b-success">' + icon('check') + 'All signed</span>') + '</div>' +
        c.slips.map(function (s) { return '<article class="slip"><span class="subj">' + esc(s.dept) + '</span><h4>' + esc(s.title) + '</h4><p>' + esc(s.body) + '</p><div class="facts">' + s.facts.map(function (f) { return '<span class="badge">' + esc(f) + '</span>'; }).join('') + '</div>' +
          '<div class="slip-ft">' + (s.signed ? '<span class="small muted">' + esc(s.signed) + '</span><span class="badge b-success">' + icon('check') + 'Signed</span>' : '<span class="small fw7" style="color:var(--coral-ink)">' + s.by + '</span><button class="btn btn-primary btn-sm" type="button" data-sign="' + s.id + '">' + icon('pen') + 'Review and sign</button>') + '</div></article>'; }).join('') + '</section>' +
      '<section class="card" style="align-self:start"><div class="card-hd"><div><h2 class="card-title">Contact ' + c.first + '’s teachers</h2><p class="card-sub">Teachers reply within one school day</p></div></div><div class="teachers">' +
        c.teachers.map(function (t, i) { return '<button class="teacher" type="button" data-teacher="' + i + '"><span class="av ' + t[3] + '">' + t[1] + '</span><span class="grow"><b>' + esc(t[0]) + '</b><small>' + esc(t[2]) + '</small></span>' + icon('mail') + '</button>'; }).join('') + '</div>' +
        '<p class="small muted mt-3">Prefer to call? The school office is on ' + D.school.phone + ', 08:00–16:30.</p></section></div>';
    $('#payNow').addEventListener('click', function () { payModal('fees'); });
    $('#topUp').addEventListener('click', function () { payModal('lunch'); });
    $('#repAbs2').addEventListener('click', absenceModal);
    $$('[data-sign]').forEach(function (b) { b.addEventListener('click', function () { signModal(b.dataset.sign); }); });
    $$('[data-teacher]').forEach(function (b) { b.addEventListener('click', function () { contactModal(c.teachers[+b.dataset.teacher]); }); });
    animateRings($('#pBody'));
  }
  function payModal(kind) {
    var c = child(), unpaid = c.fees.filter(function (f) { return !f.paid; });
    var itemsHtml = kind === 'fees'
      ? '<div class="pay-summary">' + unpaid.map(function (f) { return '<label class="check" style="padding:4px 0"><input type="checkbox" checked data-fee="' + f.id + '"><span class="grow">' + esc(f.title) + '</span><b>' + money(f.amount) + '</b></label>'; }).join('') + '<div class="tot"><span>Total</span><span id="payTot"></span></div></div>'
      : '<div class="field"><span class="lbl">Top-up amount for ' + c.first + '</span><div class="seg" role="group" style="width:max-content">' + [10, 20, 30, 50].map(function (a, i) { return '<button type="button" data-amt="' + a + '" aria-pressed="' + (i === 1) + '">£' + a + '</button>'; }).join('') + '</div></div><div class="pay-summary"><div class="tot" style="border:0;margin:0;padding:0"><span>Total</span><span id="payTot"></span></div></div>';
    var m = openOverlay('modal', '<div class="modal-hd"><div><h2>' + (kind === 'fees' ? 'Pay fees for ' + c.first : 'Top up lunch account') + '</h2><p class="small muted">Secure payment to ' + D.school.name + '</p></div>' + closeBtn() + '</div><form id="payF" novalidate>' + itemsHtml +
      '<div class="field"><label for="pName">Name on card</label><input class="input" id="pName" required autocomplete="off" value="' + D.parent.first + ' ' + D.parent.last + '"><span class="err">Enter the cardholder’s name.</span></div>' +
      '<div class="field"><label for="pCard">Card number</label><input class="input" id="pCard" required inputmode="numeric" autocomplete="off" data-check="luhn" placeholder="4242 4242 4242 4242" maxlength="23"><span class="err">Enter a valid card number. For this demo use 4242 4242 4242 4242.</span></div>' +
      '<div class="row2"><div class="field"><label for="pExp">Expiry</label><input class="input" id="pExp" required autocomplete="off" data-check="expiry" placeholder="MM/YY" maxlength="5"><span class="err">Use MM/YY, in the future.</span></div>' +
      '<div class="field"><label for="pCvc">Security code</label><input class="input" id="pCvc" required inputmode="numeric" autocomplete="off" data-check="cvc" placeholder="123" maxlength="4"><span class="err">3 or 4 digits.</span></div></div>' +
      '<p class="demo-note">' + icon('lock', 'ic-sm') + 'Demo checkout: no payment is taken and card details are never stored or sent anywhere.</p>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-coral" type="submit" id="payBtn">' + icon('lock') + 'Pay</button></div></form>', 'Payment');
    var amt = 20;
    function total() {
      var t = kind === 'fees' ? unpaid.filter(function (f) { var cb = $('[data-fee="' + f.id + '"]', m.el); return cb && cb.checked; }).reduce(function (s, f) { return s + f.amount; }, 0) : amt;
      $('#payTot', m.el).textContent = money(t); $('#payBtn', m.el).innerHTML = icon('lock') + 'Pay ' + money(t); $('#payBtn', m.el).disabled = !t; return t;
    }
    $$('[data-fee]', m.el).forEach(function (cb) { cb.addEventListener('change', total); });
    $$('[data-amt]', m.el).forEach(function (b) { b.addEventListener('click', function () { amt = +b.dataset.amt; $$('[data-amt]', m.el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); total(); }); });
    total();
    $('#pCard', m.el).addEventListener('input', function () { var p = this.selectionStart, v = this.value.replace(/\D/g, '').slice(0, 19); this.value = v.replace(/(.{4})/g, '$1 ').trim(); });
    $('#pExp', m.el).addEventListener('input', function (e) { var v = this.value.replace(/\D/g, '').slice(0, 4); this.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v; });
    $('#pCvc', m.el).addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 4); });
    $('#payF', m.el).addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      var t = total(), btn = $('#payBtn', m.el), last4 = $('#pCard', m.el).value.replace(/\D/g, '').slice(-4);
      btn.disabled = true; btn.innerHTML = 'Processing…';
      setTimeout(function () {
        var ref = 'WM-' + Math.random().toString(36).slice(2, 8).toUpperCase();
        if (kind === 'fees') {
          unpaid.forEach(function (f) { var cb = $('[data-fee="' + f.id + '"]', m.el); if (cb && cb.checked) { f.paid = true; S.paid.push(f.id); } });
        } else { c.lunch = Math.round((c.lunch + t) * 100) / 100; S.lunch[c.id] = c.lunch; }
        save();
        m.set(successHtml('Payment complete', money(t) + ' paid with the card ending ' + last4 + '.<br>Reference <b>' + ref + '</b>. A receipt would be emailed to you.'));
        renderParent(); toast('Payment of ' + money(t) + ' complete', 'card');
      }, 1100);
    });
  }
  function absenceModal() {
    var m = openOverlay('modal', '<div class="modal-hd"><div><h2>Report an absence</h2><p class="small muted">The attendance office is notified straight away.</p></div>' + closeBtn() + '</div><form id="absF" novalidate>' +
      '<div class="field"><label for="aKid">Child</label><select class="select" id="aKid">' + D.children.map(function (c) { return '<option value="' + c.id + '"' + (c.id === pState.child ? ' selected' : '') + '>' + c.name + ' · ' + c.form + '</option>'; }).join('') + '</select></div>' +
      '<div class="row2"><div class="field"><label for="aDate">Date</label><input class="input" type="date" id="aDate" required value="2026-09-25" min="2026-09-01" max="2026-12-18"><span class="err">Choose a term-time date.</span></div>' +
      '<div class="field"><label for="aPart">Absent for</label><select class="select" id="aPart"><option>The whole day</option><option>Morning only</option><option>Afternoon only</option><option>Arriving late</option></select></div></div>' +
      '<div class="field"><label for="aWhy">Reason</label><select class="select" id="aWhy" required><option value="">Choose a reason</option><option>Illness</option><option>Medical or dental appointment</option><option>Family emergency</option><option>Religious observance</option><option>Other</option></select><span class="err">Choose a reason.</span></div>' +
      '<div class="field"><label for="aNote">Details <span class="muted">(optional)</span></label><textarea class="textarea" id="aNote" placeholder="Anything the school should know"></textarea></div>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">Send report</button></div></form>', 'Report an absence');
    $('#absF', m.el).addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      var kid = D.children.filter(function (c) { return c.id === $('#aKid', m.el).value; })[0];
      var d = new Date($('#aDate', m.el).value + 'T12:00'), label = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      var alert = { icon: 'info', cls: 'b-warning', title: 'Absence reported · ' + label, body: $('#aPart', m.el).value + ': ' + $('#aWhy', m.el).value + ($('#aNote', m.el).value.trim() ? ' — ' + $('#aNote', m.el).value.trim() : '') + '.', badge: ['Awaiting review', 'b-warning'] };
      kid.alerts.unshift(alert); S.absences[kid.id] = (S.absences[kid.id] || []); S.absences[kid.id].unshift(alert); save();
      m.set(successHtml('Absence reported', 'Thanks, ' + D.parent.first + '. The attendance office has ' + kid.first + '’s absence for ' + label + '.'));
      if ($('#pBody')) { pState.child = kid.id; $$('[data-kid]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.kid === kid.id)); }); renderParent(); }
      toast('Absence reported for ' + kid.first, 'checkCircle');
    });
  }
  function signModal(id) {
    var c = child(), s = c.slips.filter(function (x) { return x.id === id; })[0];
    var full = D.parent.first + ' ' + D.parent.last;
    var m = openOverlay('modal', '<div class="modal-hd"><div><span class="subj">' + esc(s.dept) + '</span><h2>' + esc(s.title) + '</h2></div>' + closeBtn() + '</div>' +
      '<p>' + esc(s.body) + '</p><div class="chips mt-3">' + s.facts.map(function (f) { return '<span class="badge">' + esc(f) + '</span>'; }).join('') + '</div>' +
      '<form id="signF" novalidate class="mt-4"><fieldset style="border:0;padding:0;margin:0 0 14px"><legend class="lbl" style="margin-bottom:8px">Your decision</legend>' +
      '<label class="check" style="margin-bottom:6px"><input type="radio" name="dec" value="yes" checked> I give permission for ' + c.first + ' to take part.</label><label class="check"><input type="radio" name="dec" value="no"> I do not give permission.</label></fieldset>' +
      '<div class="field"><label for="sMed">Medical or dietary notes <span class="muted">(optional)</span></label><input class="input" id="sMed" placeholder="e.g. carries an inhaler"></div>' +
      '<div class="field"><label for="sName">Type your full name to sign</label><input class="input" id="sName" required placeholder="' + full + '"><span class="err">Type your full name to sign.</span><div class="sig" id="sigPrev" aria-hidden="true"></div></div>' +
      '<label class="check"><input type="checkbox" id="sOk" required> I am ' + c.first + '’s parent or carer and have read this slip.</label><span class="err" style="display:none" id="okErr">Please confirm.</span>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">' + icon('pen') + 'Sign slip</button></div></form>', 'Sign permission slip');
    var nm = $('#sName', m.el);
    nm.addEventListener('input', function () { $('#sigPrev', m.el).textContent = nm.value; });
    $('#signF', m.el).addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = validate(this); $('#okErr', m.el).style.display = $('#sOk', m.el).checked ? 'none' : 'block';
      if (!ok) return;
      var yes = $('[name=dec]:checked', m.el).value === 'yes';
      s.signed = (yes ? 'Signed' : 'Declined') + ' by ' + nm.value.trim() + ' on Thu 24 Sep';
      S.slips[s.id] = s.signed; save();
      m.set(successHtml(yes ? 'Slip signed' : 'Response sent', (yes ? 'Thanks! ' + c.first + ' is all set for “' : 'The school knows ' + c.first + ' won’t take part in “') + esc(s.title) + '”.'));
      renderParent(); toast(yes ? 'Permission slip signed' : 'Response sent', 'pen');
    });
  }
  function contactModal(t) {
    var c = child();
    var m = openOverlay('modal', '<div class="modal-hd"><div class="flex"><span class="av av-lg ' + t[3] + '">' + t[1] + '</span><div><h2 style="font-size:20px">' + esc(t[0]) + '</h2><p class="small muted">' + esc(t[2]) + '</p></div></div>' + closeBtn() + '</div><form id="ctF" novalidate>' +
      '<div class="field"><label for="ctSub">Subject</label><input class="input" id="ctSub" required value="About ' + c.first + '"><span class="err">Add a subject.</span></div>' +
      '<div class="field"><label for="ctBody">Message</label><textarea class="textarea" id="ctBody" required minlength="5" placeholder="Write your message to ' + esc(t[0].split(' ')[0] + ' ' + t[0].split(' ').slice(-1)[0]) + '"></textarea><span class="err">Write at least a few words.</span></div>' +
      '<label class="check"><input type="checkbox" id="ctCall"> Please call me back instead</label>' +
      '<div class="modal-ft"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-primary" type="submit">' + icon('send') + 'Send message</button></div></form>', 'Contact teacher');
    $('#ctF', m.el).addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(this)) return;
      m.set(successHtml('Message sent', esc(t[0]) + ' will reply within one school day' + ($('#ctCall', m.el).checked ? ', by phone' : '') + '.'));
      toast('Message sent to ' + t[0], 'send');
    });
  }

  /* ----------------------------------------------------------------
   * Boot
   * ---------------------------------------------------------------- */
  window.addEventListener('hashchange', route);
  if (getSession()) { renderShell(); route(); } else renderLogin();
})();
