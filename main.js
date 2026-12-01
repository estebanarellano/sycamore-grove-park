/* Sycamore Grove Park & Ramona Hall Master Plan: page behavior.
   No libraries. The page reads fine without this file; it adds the menu, language switching,
   the hover notes, the Save the Date switch, the map views, the photo window, the phase diagram
   and the email list. */

/* ---------- Settings ----------
   MAILCHIMP_URL: the address of the team's Mailchimp signup form. In Mailchimp, open
   Audience > Signup forms > Embedded form, copy the address in the form's action="..." (it looks like
   https://xxxx.us21.list-manage.com/subscribe/post?u=...&id=...) and paste it between the quotes.
   While empty, the form shows a message and sends nothing. */
var MAILCHIMP_URL = '';

(function () {
  'use strict';

  var LANG = 'EN';
  var T = window.TRANSLATIONS || { EN: {} };
  function t(key) { return (T[LANG] && T[LANG][key]) || (T.EN && T.EN[key]) || ''; }
  /* the second language on the Save the Date stamp: Spanish, unless Cantonese or Mandarin is chosen */
  function altLang() { return LANG === 'YUE' || LANG === 'ZH' ? LANG : 'ES'; }
  function htmlLang(code) { return (window.LANGS && LANGS[code] && LANGS[code].html) || 'en'; }

  /* ---------- Review-notes button shows once the opening has scrolled past (draft only) ---------- */
  var intro = document.getElementById('intro');
  if (intro && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('past-hero', !entries[0].isIntersecting);
    }, { threshold: 0.2 }).observe(intro);
  } else {
    document.body.classList.add('no-io');
  }

  /* ---------- Dialogs: menu, review notes ---------- */
  function openDialog(d) { if (!d) return; if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', ''); }
  function closeDialog(d) { if (!d) return; if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d && !d.classList.contains('menu')) closeDialog(d);
      if (e.target.closest('[data-close]')) closeDialog(d);
    });
  });
  var menu = document.getElementById('menu');
  var menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', function () { openDialog(menu); });
  if (menu) menu.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function () { closeDialog(menu); }); });
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () { openDialog(document.getElementById(btn.getAttribute('data-open'))); });
  });

  /* ---------- Language ---------- */
  var langBtn = document.querySelector('.lang__btn');
  var langList = document.getElementById('lang-list');
  function setLangMenu(open) {
    if (!langBtn || !langList) return;
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    langList.hidden = !open;
    if (open) { var cur = langList.querySelector('[aria-current="true"]') || langList.querySelector('button'); if (cur) cur.focus(); }
  }
  if (langBtn) langBtn.addEventListener('click', function () { setLangMenu(langList.hidden); });
  document.addEventListener('click', function (e) { if (langList && !langList.hidden && !e.target.closest('.lang')) setLangMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && langList && !langList.hidden) { setLangMenu(false); langBtn.focus(); } });

  /* English lives in the HTML; remember it the first time so switching back restores it */
  function original(el, kind) {
    var k = 'en' + kind;
    if (el.dataset[k] === undefined) {
      el.dataset[k] = kind === 'Html' ? el.innerHTML
        : kind === 'Ph' ? (el.getAttribute('placeholder') || '')
        : kind === 'Aria' ? (el.getAttribute('aria-label') || '')
        : kind === 'Alt' ? (el.getAttribute('alt') || '')
        : el.textContent;
    }
    return el.dataset[k];
  }
  /* data-i18n-lang="en" keeps the English; data-i18n-lang="alt" shows the second language */
  function dictFor(el) {
    var fixed = el.getAttribute('data-i18n-lang');
    if (fixed === 'en') return {};
    if (fixed === 'alt') return T[altLang()] || {};
    return T[LANG] || {};
  }

  function applyLang(code) {
    LANG = T[code] ? code : 'EN';
    var meta = (window.LANGS && LANGS[LANG]) || { html: 'en', code: 'EN' };
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var en = original(el, 'Text'); el.textContent = dictFor(el)[el.getAttribute('data-i18n')] || en; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var en = original(el, 'Html'); el.innerHTML = dictFor(el)[el.getAttribute('data-i18n-html')] || en; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { var en = original(el, 'Ph'); el.setAttribute('placeholder', dictFor(el)[el.getAttribute('data-i18n-placeholder')] || en); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var en = original(el, 'Aria'); el.setAttribute('aria-label', dictFor(el)[el.getAttribute('data-i18n-aria')] || en); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { var en = original(el, 'Alt'); el.setAttribute('alt', dictFor(el)[el.getAttribute('data-i18n-alt')] || en); });
    document.querySelectorAll('.stamp__face[data-face="alt"]').forEach(function (el) { el.lang = htmlLang(altLang()); });

    document.documentElement.lang = meta.html;
    var albumTitle = document.querySelector('.album__title');
    document.title = (albumTitle ? albumTitle.textContent + ' · ' : '') + ((T[LANG] && T[LANG].site_name) || 'Sycamore Grove Park & Ramona Hall Master Plan');
    var codeEl = document.querySelector('.lang__code');
    if (codeEl) codeEl.textContent = meta.code;
    if (langList) langList.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-lang') === LANG ? 'true' : 'false'); });
    try { localStorage.setItem('sgv-lang', LANG); } catch (e) { /* storage unavailable */ }

    drawSeasons();
    if (visionNotes) visionNotes.reset();
    if (planNotes) planNotes.reset();
    renderPhoto();
  }
  if (langList) langList.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); setLangMenu(false); langBtn.focus(); });
  });

  /* ---------- Hover notes ----------
     A word or item with a note shows it on hover or keyboard focus; a click or tap keeps it open
     (click again or press Escape to close). render(btn) draws the note, render(null) clears it. */
  function noteGroup(root, selector, render) {
    if (!root) return null;
    var pinned = null;
    function settle() { render(pinned); }
    function mark() { root.querySelectorAll(selector).forEach(function (b) { b.setAttribute('aria-expanded', b === pinned ? 'true' : 'false'); }); }
    root.addEventListener('mouseover', function (e) { var b = e.target.closest(selector); if (b) render(b); });
    root.addEventListener('mouseout', function (e) { var b = e.target.closest(selector); if (b && !b.contains(e.relatedTarget)) settle(); });
    root.addEventListener('focusin', function (e) { var b = e.target.closest(selector); if (b) render(b); });
    root.addEventListener('focusout', function (e) { var b = e.target.closest(selector); if (b) settle(); });
    root.addEventListener('click', function (e) {
      var b = e.target.closest(selector); if (!b) return;
      pinned = pinned === b ? null : b; mark(); settle();
    });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pinned) { pinned = null; mark(); settle(); } });
    return { reset: function () { pinned = null; mark(); render(null); } };
  }

  /* Ovals: when the stylesheet marks a note as an oval (--oval: 1), set its top and bottom padding
     from the height of its text so the oval encloses every line. */
  function fitOval(el) {
    if (!el) return;
    el.style.paddingTop = el.style.paddingBottom = '';
    if (!el.classList.contains('is-on') || getComputedStyle(el).getPropertyValue('--oval').trim() !== '1') return;
    el.style.paddingTop = el.style.paddingBottom = '0px';
    var h = el.clientHeight;
    var pad = Math.ceil(h * 0.22) + 8;
    el.style.paddingTop = el.style.paddingBottom = pad + 'px';
  }
  window.addEventListener('resize', function () { document.querySelectorAll('.vision__tip.is-on, .note.is-on').forEach(fitOval); });

  /* opening: the note appears beside the sentence */
  var copy = document.querySelector('.landing__copy');
  var visionTip = document.getElementById('vision-tip');
  var visionNotes = copy && visionTip && noteGroup(copy, '.term', function (btn) {
    [].slice.call(visionTip.classList).forEach(function (c) { if (c === 'is-on' || /^tip--/.test(c)) visionTip.classList.remove(c); });
    visionTip.textContent = '';
    fitOval(visionTip);
    if (!btn) return;
    visionTip.textContent = t('tip_' + btn.getAttribute('data-tip'));
    visionTip.classList.add('is-on', 'tip--' + btn.getAttribute('data-tip'));
    fitOval(visionTip);
  });
  if (copy && visionTip) {
    new MutationObserver(function () {
      copy.querySelectorAll('.term:not([aria-controls])').forEach(function (b) { b.setAttribute('aria-controls', 'vision-tip'); });
    }).observe(copy, { childList: true, subtree: true });
  }

  /* ---------- Save the date: switches language every 5 seconds; pauses while pointed at or focused ---------- */
  var stamp = document.querySelector('.stamp');
  if (stamp) {
    var faces = stamp.querySelectorAll('.stamp__face'), face = 0, hold = false;
    setInterval(function () {
      if (hold || document.hidden) return;
      face = (face + 1) % faces.length;
      faces.forEach(function (f, i) { f.classList.toggle('is-on', i === face); });
    }, 5000);
    ['mouseenter', 'focusin'].forEach(function (ev) { stamp.addEventListener(ev, function () { hold = true; }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { stamp.addEventListener(ev, function () { hold = false; }); });
  }

  /* ---------- Map: Current / Recent Past / Time Immemorial ---------- */
  var mapEl = document.querySelector('.map');
  if (mapEl) {
    mapEl.querySelectorAll('.seg [data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-view');
        btn.parentNode.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        mapEl.querySelectorAll('[data-view-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-view-panel') !== view; });
      });
    });
    /* pointing at a name in the list lights up its number on the map */
    mapEl.querySelectorAll('.map__key li[data-pin]').forEach(function (li) {
      function hot(on) {
        var pin = mapEl.querySelector('.map__view:not([hidden]) .map__pins [data-pin="' + li.getAttribute('data-pin') + '"]');
        if (pin) pin.classList.toggle('is-hot', on);
      }
      li.addEventListener('mouseenter', function () { hot(true); });
      li.addEventListener('mouseleave', function () { hot(false); });
    });
  }

  /* ---------- Photo window ----------
     Opens over the page instead of a new tab. Drag it by its top bar; it stays open while you scroll.
     To add a photo: add the file to Images/album, a caption to translations.js, and raise count here. */
  var ALBUMS = {
    park: { count: 20, path: 'Images/album/park-', caption: 'a_park_', title: 'album_park', sizes: true },
    past: { count: 8, path: 'Images/album/past-', caption: 'a_past_', title: 'album_past' },
    immemorial: { count: 1, path: 'Images/album/imm-', caption: 'a_imm_', title: 'map_immemorial' }
  };
  var win = document.getElementById('photo-win');
  var photo = { album: null, i: 0, trigger: null, moved: false };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function renderPhoto() {
    if (!win || win.hidden || !photo.album) return;
    var a = ALBUMS[photo.album], n = pad(photo.i + 1);
    var img = win.querySelector('.photo-win__stage img');
    if (a.sizes) {
      img.srcset = a.path + n + '-600.jpg 600w, ' + a.path + n + '.jpg 1200w';
      img.sizes = '(max-width: 600px) 94vw, 560px';
      img.src = a.path + n + '-600.jpg';
    } else {
      img.removeAttribute('srcset'); img.removeAttribute('sizes');
      img.src = a.path + n + '.jpg';
    }
    win.classList.toggle('is-single', a.count < 2);
    win.querySelector('.photo-win__name').textContent = t(a.title);
    win.querySelector('.photo-win__count').textContent = a.count > 1 ? (photo.i + 1) + ' / ' + a.count : '';
    win.querySelector('.photo-win__cap').textContent = t(a.caption + n);
    if (a.count > 1) { var next = new Image(); next.src = a.path + pad((photo.i + 1) % a.count + 1) + (a.sizes ? '-600.jpg' : '.jpg'); }
  }
  function stepPhoto(d) { var c = ALBUMS[photo.album].count; photo.i = (photo.i + d + c) % c; renderPhoto(); }
  function placeWin(x, y) {
    var w = win.offsetWidth, h = win.offsetHeight;
    var maxX = Math.max(8, window.innerWidth - w - 8), maxY = Math.max(8, window.innerHeight - h - 8);
    win.style.left = Math.min(Math.max(8, x), maxX) + 'px';
    win.style.top = Math.min(Math.max(8, y), maxY) + 'px';
  }
  function openPhotos(album, trigger) {
    if (!win || !ALBUMS[album]) return false;
    var reopen = !win.hidden && photo.album === album;
    photo.album = album; photo.trigger = trigger;
    if (!reopen) photo.i = 0;
    win.hidden = false;
    renderPhoto();
    if (!photo.moved) placeWin((window.innerWidth - win.offsetWidth) / 2, Math.max(80, (window.innerHeight - win.offsetHeight) / 2));
    win.querySelector(ALBUMS[album].count > 1 ? '[data-photo="next"]' : '[data-photo="close"]').focus({ preventScroll: true });
    return true;
  }
  function closePhotos() {
    if (!win || win.hidden) return;
    win.hidden = true;
    if (photo.trigger) photo.trigger.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-album]').forEach(function (a) {
    a.addEventListener('click', function (e) { if (openPhotos(a.getAttribute('data-album'), a)) e.preventDefault(); });
  });
  if (win) {
    win.addEventListener('click', function (e) {
      var b = e.target.closest('[data-photo]'); if (!b) return;
      var act = b.getAttribute('data-photo');
      if (act === 'prev') stepPhoto(-1); else if (act === 'next') stepPhoto(1); else closePhotos();
    });
    win.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { stepPhoto(-1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { stepPhoto(1); e.preventDefault(); }
      else if (e.key === 'Escape') { closePhotos(); e.preventDefault(); }
    });
    /* drag by the top bar */
    var bar = win.querySelector('.photo-win__bar'), drag = null;
    bar.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button') || e.button > 0) return;
      var r = win.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      bar.setPointerCapture(e.pointerId); win.classList.add('is-dragging'); e.preventDefault();
    });
    bar.addEventListener('pointermove', function (e) { if (drag) { placeWin(e.clientX - drag.dx, e.clientY - drag.dy); photo.moved = true; } });
    function endDrag() { drag = null; win.classList.remove('is-dragging'); }
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
    /* swipe on touch screens */
    var stage = win.querySelector('.photo-win__stage'), sx = null;
    stage.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') sx = e.clientX; });
    stage.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 40 && ALBUMS[photo.album].count > 1) stepPhoto(e.clientX < sx ? 1 : -1); sx = null; });
    window.addEventListener('resize', function () { if (!win.hidden) placeWin(win.offsetLeft, win.offsetTop); });
  }

  /* ---------- Dates ----------
     Any element with class "season" and data-at="YYYY-MM-DD" shows that date as a season ("Fall 2026")
     in the current language. */
  function parseDate(s) { var p = (s || '').split('-'); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function seasonOf(d) {
    var m = d.getMonth(), y = d.getFullYear();
    var s = m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 10 ? 'fall' : 'winter';
    return (t('season_fmt') || '{season} {year}').replace('{season}', t('season_' + s)).replace('{year}', y);
  }
  function drawSeasons() {
    document.querySelectorAll('.season[data-at]').forEach(function (el) { el.textContent = seasonOf(parseDate(el.getAttribute('data-at'))); });
  }

  /* ---------- The Plan: four phases ----------
     Tabs: click, or use the arrow keys. The phase happening today opens first. */
  var tabs = [].slice.call(document.querySelectorAll('.cycle [role="tab"]'));
  function selectPhase(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(x.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (planNotes) planNotes.reset();
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectPhase(tab); });
    tab.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      selectPhase(tabs[(j + tabs.length) % tabs.length], true);
    });
  });
  var cycle = document.querySelector('.cycle');
  var planNotes = cycle && noteGroup(cycle, '.it__btn', function (btn) {
    cycle.querySelectorAll('.note').forEach(function (n) { n.className = 'note'; n.textContent = ''; fitOval(n); });
    if (!btn) return;
    var note = btn.closest('.phase-panel').querySelector('.note');
    var kind = (btn.closest('.it').className.match(/it--(\w+)/) || [])[1] || '';
    note.textContent = t(btn.getAttribute('data-note'));
    note.className = 'note is-on note--' + kind;
    fitOval(note);
  });
  if (tabs.length) {
    var now = new Date(), pick = tabs[0];
    for (var k = 0; k < tabs.length; k++) {
      if (now >= parseDate(tabs[k].getAttribute('data-from')) && now <= parseDate(tabs[k].getAttribute('data-to'))) { pick = tabs[k]; break; }
    }
    selectPhase(pick);
  }

  /* ---------- Email list (Mailchimp) ---------- */
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function mailchimp(email) {
    return new Promise(function (resolve, reject) {
      var cb = 'sgvMailchimp' + Date.now();
      var s = document.createElement('script');
      var timer = setTimeout(function () { cleanup(); reject(new Error('timeout')); }, 10000);
      function cleanup() { clearTimeout(timer); try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
      window[cb] = function (r) { cleanup(); resolve(r || {}); };
      s.onerror = function () { cleanup(); reject(new Error('network')); };
      s.src = MAILCHIMP_URL.replace(/&amp;/g, '&').replace('/post?', '/post-json?') + '&EMAIL=' + encodeURIComponent(email) + '&c=' + cb;
      document.body.appendChild(s);
    });
  }
  var signup = document.getElementById('signup-form');
  if (signup) signup.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = signup.querySelector('.form-status');
    var input = signup.querySelector('input[type="email"]');
    var email = input.value.trim();
    if (!validEmail(email)) { status.textContent = t('msg_email_invalid'); input.focus(); return; }
    if (!MAILCHIMP_URL) { status.textContent = t('msg_not_connected'); return; }
    status.textContent = '…';
    mailchimp(email).then(function (r) {
      if (r.result === 'success') { status.textContent = t('msg_thanks_signup'); signup.reset(); }
      else if (/already subscribed/i.test(r.msg || '')) { status.textContent = t('msg_already'); }
      else { status.textContent = t('msg_error'); }
    }).catch(function () { status.textContent = t('msg_error'); });
  });

  /* ---------- Start ---------- */
  var saved = null;
  try { saved = localStorage.getItem('sgv-lang'); } catch (e) { /* storage unavailable */ }
  applyLang(saved && T[saved] ? saved : 'EN');
})();
