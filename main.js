/* Sycamore Grove Park & Ramona Hall Master Plan: page behavior.
   No libraries. The page reads fine without this file; it adds the menu, language switching,
   the value notes, the opening's alternating line, the stickers and the Save the Date window (with
   Add to calendar), the map views, the photo window, the phases, copying the email address, new tabs for
   links to other sites, the email list, the entrance motion (and its switch), fitting the larger sections
   to one screen, and help for very sensitive scroll wheels. */

/* ---------- Settings ----------
   MAILCHIMP_URL: the address of the team's Mailchimp signup form. In Mailchimp, open
   Audience > Signup forms > Embedded form, copy the address in the form's action="..." (it looks like
   https://xxxx.us21.list-manage.com/subscribe/post?u=...&id=...) and paste it between the quotes.
   While empty, the form shows a message and sends nothing. Set December 11, 2026 from the team's
   embedded form (the "email signup code" tab in the Website Outline doc). */
var MAILCHIMP_URL = 'https://splashthat.us20.list-manage.com/subscribe/post?u=1b1ba0f4db8dea18a1fa2e73f&id=bac0ea4cea&f_id=007e76eef0';
/* Mailchimp tag for this website's sign-ups (the hidden "tags" field in the team's embedded form code,
   December 14, 2026). Leave empty for no tag. */
var MAILCHIMP_TAG = '4217564';

(function () {
  'use strict';

  var LANG = 'EN';
  var T = window.TRANSLATIONS || { EN: {} };
  function t(key) { return (T[LANG] && T[LANG][key]) || (T.EN && T.EN[key]) || ''; }
  /* the opening's second language: Spanish on the English page, English on every other page */
  function secondLang() { return LANG === 'EN' ? 'ES' : 'EN'; }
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
  /* data-i18n-lang="en" keeps the English; "second" shows the opening's second language */
  function dictFor(el) {
    var fixed = el.getAttribute('data-i18n-lang');
    if (fixed === 'en') return {};
    if (fixed === 'second') return T[secondLang()] || {};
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
    document.querySelectorAll('[data-i18n-lang="second"]').forEach(function (el) { el.lang = htmlLang(secondLang()); });

    document.documentElement.lang = meta.html;
    var albumTitle = document.querySelector('.album__title');
    document.title = (albumTitle ? albumTitle.textContent + ' · ' : '') + ((T[LANG] && T[LANG].site_name) || 'Sycamore Grove Park & Ramona Hall Master Plan');
    var codeEl = document.querySelector('.lang__code');
    if (codeEl) codeEl.textContent = meta.code;
    if (langList) langList.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-lang') === LANG ? 'true' : 'false'); });
    try { localStorage.setItem('sgv-lang', LANG); } catch (e) { /* storage unavailable */ }

    drawSeasons();
    var selTab = document.querySelector('.cycle [role="tab"][aria-selected="true"]');
    if (selTab) placeSlider(selTab);
    if (deckNotes) deckNotes.reset();
    renderPhoto();
    prepareMotion();
    if (typeof sayReset === 'function') sayReset();
    wireEmails();
    wireExternal();
    fitPlan();
    fitPark();
    fitStickers();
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

  /* values: the note opens in the value's own shape, beside the word (below the sentence on phones).
     The shape widens until the text fits inside it. A screen reader hears the note through #deck-tip. */
  var deck = document.querySelector('.deck__wrap');
  var deckLive = document.getElementById('deck-tip');
  var deckPop = document.querySelector('.deck__pop');
  var deckNow = null;
  function fitShape() {
    var shape = deckPop.querySelector('.deck__shape'), note = shape.firstElementChild;
    deckPop.style.width = '';
    var w = deckPop.offsetWidth, max = Math.min(480, deck.clientWidth);
    function room() { var cs = getComputedStyle(shape); return shape.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); }
    for (var k = 0; k < 24 && note.offsetHeight > room() && w < max; k++) { w += 16; deckPop.style.width = w + 'px'; }
  }
  /* Where the note opens, in order of preference: just below the sentence; beside it, on its word's side
     (short screens have room there); above it. It never covers its own word, and covers the other values
     only when none of those fit. It is always lined up with its word. */
  function placePop(btn) {
    if (getComputedStyle(deckPop).position !== 'absolute') { deckPop.style.left = deckPop.style.top = ''; return; }
    var wr = deck.getBoundingClientRect(), tr = deck.querySelector('.deck__text').getBoundingClientRect();
    var r = btn.getClientRects()[0] || btn.getBoundingClientRect();
    var w = deckPop.offsetWidth, h = deckPop.offsetHeight, gap = 12;
    var header = document.getElementById('site-header');
    var minY = (header ? header.getBoundingClientRect().bottom : 0) + 8, maxY = window.innerHeight - 8;
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var x, y, ox, oy;
    function centeredX() { return Math.max(wr.left, Math.min(cx - w / 2, wr.right - w)); }
    if (maxY - tr.bottom - gap >= h) {                       /* below */
      x = centeredX(); y = tr.bottom + gap; ox = (cx - x) + 'px'; oy = '0%';
    } else {
      var leftX = tr.left - gap - w, rightX = tr.right + gap;
      var sideY = Math.max(minY, Math.min(cy - h / 2, maxY - h));
      var sides = cx < tr.left + tr.width / 2 ? ['left', 'right'] : ['right', 'left'];
      for (var k = 0; k < 2 && x === undefined; k++) {
        if (sides[k] === 'left' && leftX >= 8) { x = leftX; ox = '100%'; }
        if (sides[k] === 'right' && rightX + w <= document.documentElement.clientWidth - 8) { x = rightX; ox = '0%'; }
      }
      if (x !== undefined) { y = sideY; oy = (cy - sideY) + 'px'; }   /* beside */
      else if (tr.top - gap - minY >= h) {                     /* above */
        x = centeredX(); y = tr.top - gap - h; ox = (cx - x) + 'px'; oy = '100%';
      } else {                                                 /* no clean spot: keep the word itself clear */
        x = centeredX();
        var upper = minY + h <= r.top;
        y = upper ? Math.max(minY, tr.top - gap - h) : Math.min(maxY - h, tr.bottom + gap);
        ox = (cx - x) + 'px'; oy = upper ? '100%' : '0%';
      }
    }
    deckPop.style.left = Math.round(x - wr.left) + 'px';
    deckPop.style.top = Math.round(y - wr.top) + 'px';
    deckPop.style.setProperty('--ox', ox);
    deckPop.style.setProperty('--oy', oy);
  }
  var deckNotes = deck && deckPop && noteGroup(deck, '.val', function (btn) {
    if (btn && btn === deckNow && deckPop.classList.contains('is-on')) return;   /* already showing */
    deckNow = btn;
    deck.classList.toggle('has-pop', !!btn);
    deck.querySelectorAll('.val').forEach(function (v) { v.classList.toggle('is-lit', v === btn); });
    deckPop.className = 'deck__pop';
    if (deckLive) deckLive.textContent = btn ? t('tip_' + btn.getAttribute('data-tip')) : '';
    if (!btn) return;
    deckPop.querySelector('.deck__note').textContent = t('tip_' + btn.getAttribute('data-tip'));
    void deckPop.offsetWidth;   /* restart the pop each time */
    deckPop.className = 'deck__pop is-on pop--' + btn.getAttribute('data-tip');
    fitShape();
    placePop(btn);
  });
  if (deckNotes) {
    /* a tap anywhere else closes a note that was kept open */
    document.addEventListener('click', function (e) { if (deckNow && !e.target.closest('.val')) deckNotes.reset(); });
    window.addEventListener('resize', function () { if (deckNow) { fitShape(); placePop(deckNow); } });
  }

  /* ---------- Opening: the large line takes turns between the two languages every 5 seconds ----------
     Pauses while pointed at, and stops when motion is off (then both lines show, one under the other). */
  var says = [].slice.call(document.querySelectorAll('.hero__say')), sayAt = 0, sayHold = false;
  function sayShow(i) { sayAt = i; says.forEach(function (el, k) { el.classList.toggle('is-on', k === i); }); }
  function sayReset() { sayShow(0); }
  if (says.length > 1) {
    setInterval(function () {
      if (sayHold || document.hidden || !motionOn()) return;
      sayShow((sayAt + 1) % says.length);
    }, 5000);
    var swap = document.querySelector('.hero__swap');
    swap.addEventListener('mouseenter', function () { sayHold = true; });
    swap.addEventListener('mouseleave', function () { sayHold = false; });
  }

  /* ---------- Section arrows: show them when they're wanted ----------
     On large screens the up and down arrows are hidden until the pointer nears the top or bottom of the
     screen, or the page scrolls (they stay a moment after it stops). Keyboard focus shows them too (CSS). */
  (function () {
    var big = window.matchMedia ? window.matchMedia('(min-width: 900px) and (min-height: 600px)') : null;
    var root = document.documentElement, header = document.getElementById('site-header'), scrollTimer = null;
    if (!big) return;
    document.addEventListener('mousemove', function (e) {
      if (!big.matches) return;
      var top = (header ? header.offsetHeight : 72) + 40;
      root.classList.toggle('nav-prev', e.clientY < top);
      root.classList.toggle('nav-next', e.clientY > window.innerHeight - 120);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { root.classList.remove('nav-prev', 'nav-next'); });
    window.addEventListener('scroll', function () {
      if (!big.matches) return;
      root.classList.add('nav-all');
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () { root.classList.remove('nav-all'); }, 1400);
    }, { passive: true });
  })();

  /* ---------- Stickers: the text always fits inside its circle ----------
     Each line of text has to fit the circle's width at that height; if one doesn't (a long word, another
     language), the sticker's type gets a little smaller until every line fits. */
  function stickerFits(st) {
    var c = st.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2, r = c.width / 2;
    var range = document.createRange(); range.selectNodeContents(st);
    var lines = range.getClientRects();
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i]; if (!ln.width) continue;
      var dy = Math.max(Math.abs(ln.top - cy), Math.abs(ln.bottom - cy));
      var half = Math.sqrt(Math.max(0, r * r - dy * dy)) - 3;
      if (ln.left < cx - half || ln.right > cx + half) return false;
    }
    return true;
  }
  function fitStickers() {
    document.querySelectorAll('.sticker').forEach(function (st) {
      st.style.fontSize = '';
      if (!st.offsetWidth) return;
      var size = parseFloat(getComputedStyle(st).fontSize);
      for (var k = 0; k < 12 && !stickerFits(st); k++) { size -= 0.5; st.style.fontSize = size + 'px'; }
    });
  }

  /* ---------- Event window (Save the Date) ----------
     Opens from any button with data-event (the sticker on the opening, the one in The Plan). The calendar links
     are made from the window's data-start, data-end and data-where, in the chosen language. */
  var eventWin = document.getElementById('event-win');
  function calStamp(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function fillCalendar() {
    if (!eventWin) return;
    var start = new Date(eventWin.getAttribute('data-start')), end = new Date(eventWin.getAttribute('data-end'));
    var where = eventWin.getAttribute('data-where');
    var title = t('gathering_1') + ' · ' + t('site_name_short');
    var details = t('note_pg1') + '\n\nsycamore@staynerarchitects.com';
    var g = eventWin.querySelector('[data-cal="google"]'), o = eventWin.querySelector('[data-cal="outlook"]');
    if (g) g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
      '&dates=' + calStamp(start) + '/' + calStamp(end) + '&details=' + encodeURIComponent(details) +
      '&location=' + encodeURIComponent(where) + '&ctz=America/Los_Angeles';
    if (o) o.href = 'https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent' +
      '&subject=' + encodeURIComponent(title) + '&startdt=' + encodeURIComponent(start.toISOString()) +
      '&enddt=' + encodeURIComponent(end.toISOString()) + '&body=' + encodeURIComponent(details) + '&location=' + encodeURIComponent(where);
  }
  document.querySelectorAll('[data-event]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-event'));
      if (!d) return;
      fillCalendar();
      openDialog(d);
    });
  });

  /* ---------- The team's email address: a click copies it ----------
     Every mailto link becomes a button that copies the address and shows "Copied" (screen readers hear it too).
     Where the browser can't copy, it opens the email app instead. */
  var copyLive = document.createElement('p');
  copyLive.className = 'sr-only'; copyLive.setAttribute('aria-live', 'polite');
  document.body.appendChild(copyLive);
  var COPY_ICON = '<svg class="email-copy__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3.5 10.5h-1v-8h8v1" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  function wireEmails() {
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      var addr = a.getAttribute('href').slice(7);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = ('email-copy ' + a.className).trim();
      b.setAttribute('data-copy', addr);
      b.innerHTML = '<span class="sr-only">' + t('email_copy') + ' </span>' + a.innerHTML + COPY_ICON +
        '<span class="email-copy__ok" aria-hidden="true">' + t('email_copied') + '</span>';
      a.parentNode.replaceChild(b, a);
    });
  }
  /* the older way of copying, for pages shown inside a frame that doesn't allow the clipboard */
  function copyOld(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* not allowed */ }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    return new Promise(function (resolve, reject) {
      function old() { if (copyOld(text)) resolve(); else reject(new Error('copy')); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(resolve, old);
      else old();
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var addr = b.getAttribute('data-copy');
    copyText(addr).then(function () {
      b.classList.add('is-copied');
      copyLive.textContent = t('email_copied_sr');
      clearTimeout(b.copyTimer);
      b.copyTimer = setTimeout(function () { b.classList.remove('is-copied'); copyLive.textContent = ''; }, 2200);
    }, function () { window.location.href = 'mailto:' + addr; });
  });

  /* ---------- Links to other sites open in a new tab ----------
     They get a small arrow, and screen readers hear "opens in a new tab". */
  function wireExternal() {
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.hostname === window.location.hostname) return;
      a.target = '_blank';
      a.rel = 'noopener';
      var note = a.querySelector('.ext-sr');
      if (!note) {
        a.insertAdjacentHTML('beforeend', '<span class="ext" aria-hidden="true">&#8599;</span><span class="sr-only ext-sr"></span>');
        note = a.querySelector('.ext-sr');
      }
      note.textContent = ' (' + t('new_tab') + ')';
    });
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
    past: { count: 12, path: 'Images/album/past-', caption: 'a_past_', title: 'album_past' }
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
     Tabs: click a circle, or use the arrow keys. The phase happening today opens first. */
  var tabs = [].slice.call(document.querySelectorAll('.cycle [role="tab"]'));
  /* the slider on the timeline bar marks the selected phase; its dates show under it */
  var bar = document.querySelector('.cycle__line');
  function placeSlider(tab) {
    if (!bar) return;
    var ends = document.querySelectorAll('.cycle__span > .season');
    var t0 = parseDate(ends[0].getAttribute('data-at')).getTime(), t1 = parseDate(ends[ends.length - 1].getAttribute('data-at')).getTime();
    var a = parseDate(tab.getAttribute('data-start')).getTime(), b = parseDate(tab.getAttribute('data-end')).getTime();
    var from = (a - t0) / (t1 - t0) * 100, len = (b - a) / (t1 - t0) * 100;
    bar.style.setProperty('--from', from + '%');
    bar.style.setProperty('--len', len + '%');
    var range = bar.querySelector('.cycle__range');
    range.querySelectorAll('.season')[0].setAttribute('data-at', tab.getAttribute('data-start'));
    range.querySelectorAll('.season')[1].setAttribute('data-at', tab.getAttribute('data-end'));
    drawSeasons();
    /* keep the dates under the slider but inside the bar */
    var half = range.offsetWidth / 2 / bar.offsetWidth * 100 || 0;
    bar.style.setProperty('--mid', Math.max(half, Math.min(100 - half, from + len / 2)) + '%');
  }
  function selectPhase(tab, focus) {
    tabs.forEach(function (x) {
      var on = x === tab;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(x.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    placeSlider(tab);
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
  /* On large screens the section is one screen tall. The box's type starts a little larger and gets smaller,
     step by step, until the tallest phase (which sets the box's height) fits, in the chosen language. */
  var planSec = document.getElementById('plan');
  var snapSize = window.matchMedia ? window.matchMedia('(min-width: 900px) and (min-height: 600px)') : null;
  function fitPlan() {
    if (!planSec) return;
    var pf = 1;
    planSec.style.setProperty('--pf', pf);
    if (!snapSize || !snapSize.matches) return;
    pf = 1.12;   /* start a little larger; big screens have the room */
    planSec.style.setProperty('--pf', pf);
    while (planSec.getBoundingClientRect().height > window.innerHeight + 0.5 && pf > 0.85) {
      pf = Math.max(0.85, Math.round((pf - 0.03) * 100) / 100);
      planSec.style.setProperty('--pf', pf);
    }
  }
  /* The Park, the same way: its text gets a little smaller first, then the map. */
  var parkSec = document.getElementById('park');
  function fitPark() {
    if (!parkSec) return;
    var tf = 1, mf = 1;
    parkSec.style.setProperty('--tf', tf);
    parkSec.style.setProperty('--mf', mf);
    if (!snapSize || !snapSize.matches) return;
    var text = parkSec.querySelector('.park__text'), map = parkSec.querySelector('.map');
    function tall() { return parkSec.getBoundingClientRect().height > window.innerHeight + 0.5; }
    function textLonger() { return text.offsetHeight >= map.offsetHeight; }
    while (tall() && textLonger() && tf > 0.86) { tf = Math.round((tf - 0.02) * 100) / 100; parkSec.style.setProperty('--tf', tf); }
    while (tall() && !textLonger() && mf > 0.8) { mf = Math.round((mf - 0.02) * 100) / 100; parkSec.style.setProperty('--mf', mf); }
  }
  var fitTimer = null;
  window.addEventListener('resize', function () { clearTimeout(fitTimer); fitTimer = setTimeout(function () { fitPlan(); fitPark(); fitStickers(); }, 120); });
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
      s.src = MAILCHIMP_URL.replace(/&amp;/g, '&').replace('/post?', '/post-json?') + '&EMAIL=' + encodeURIComponent(email) +
        (MAILCHIMP_TAG ? '&tags=' + encodeURIComponent(MAILCHIMP_TAG) : '') + '&c=' + cb;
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
      /* if the list asks new people to confirm by email first, Mailchimp's reply says so */
      if (r.result === 'success') { status.textContent = t(/confirm/i.test(r.msg || '') ? 'msg_confirm' : 'msg_thanks_signup'); signup.reset(); }
      else if (/already subscribed/i.test(r.msg || '')) { status.textContent = t('msg_already'); }
      else { status.textContent = t('msg_error'); }
    }).catch(function () { status.textContent = t('msg_error'); });
  });

  /* ---------- Motion ----------
     Sections ease in as they arrive: titles word by word, then their text and pictures, each a little after
     the one before. This follows the device's "reduce motion" setting; the "Reduce motion" switch in the menu
     and footer overrides it (and is remembered), and also stops Save the Date from switching languages.
     To change what moves, edit REVEAL: [what, how, first delay in ms, extra delay for each next one].
     How: '' rises in, 'zoom' grows in, 'wipe' opens upward (the photo), 'pop' pops (Save the Date). */
  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function motionOn() { return root.classList.contains('motion'); }
  var REVEAL = [
    ['.hero__photo', 'wipe', 250, 0], ['.sticker', 'pop', 1250, 220], ['.hero__down', '', 1900, 0],
    ['.deck__label', '', 0, 0], ['.deck__text', '', 100, 0], ['.deck__hint', '', 1000, 0],
    ['.park__text > p', '', 260, 90], ['.seg--tabs', '', 200, 0], ['.map__circle', 'zoom', 260, 0], ['.map__side', '', 420, 0],
    ['.plan__head .statement', '', 220, 0], ['.cycle__span', '', 380, 0],
    ['.cycle__row > *', 'zoom', 420, 70], ['.phase-panels', '', 700, 0], ['.plan__foot', '', 820, 0],
    ['.ways > li', '', 240, 90], ['.signup', '', 560, 0],
    ['.team__lead', '', 220, 0], ['.team__contact', '', 320, 0], ['.firms > li', '', 260, 45], ['.others', '', 600, 0],
    ['.faq__list > details', '', 220, 60], ['.table-wrap', '', 240, 0]
  ];
  var TITLES = [['.hero__title', 0], ['.hero__say', 900], ['.sec-title', 0]];
  REVEAL.forEach(function (r) {
    document.querySelectorAll(r[0]).forEach(function (el, i) {
      el.setAttribute('data-rv', r[1]);
      el.style.setProperty('--d', (r[2] + i * r[3]) + 'ms');
    });
  });
  /* Titles are split into words for the animation. Screen readers get one hidden copy of the whole title
     and skip the word pieces, so the title is read normally. Done again after each language change. */
  function splitWords(el, d0) {
    if (el.querySelector('.w')) return;
    var plain = el.textContent.replace(/\s+/g, ' ').trim(), i = 0, nodes = [];
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'), inner = document.createElement('span');
        w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        inner.textContent = part; inner.style.setProperty('--i', i++);
        w.appendChild(inner); frag.appendChild(w);
      });
      node.parentNode.replaceChild(frag, node);
    });
    var sr = document.createElement('span');
    sr.className = 'sr-only'; sr.textContent = plain;
    el.insertBefore(sr, el.firstChild);
    el.style.setProperty('--d0', d0 + 'ms');
  }
  function prepareMotion() {
    TITLES.forEach(function (x) { document.querySelectorAll(x[0]).forEach(function (el) { splitWords(el, x[1]); }); });
    document.querySelectorAll('.val__img').forEach(function (c, i) { c.style.setProperty('--i', i); });
  }
  var screens = [].slice.call(document.querySelectorAll('main > .screen'));
  function arrive(sec) { sec.classList.add('is-in'); }
  function watchSections() {
    if (!('IntersectionObserver' in window)) { screens.forEach(arrive); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { arrive(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.18 });
    screens.forEach(function (sec) { io.observe(sec); });
  }
  var switches = [].slice.call(document.querySelectorAll('.motion-switch'));
  function setMotion(on, remember) {
    /* turning motion on mid-visit: whatever is already on screen or above stays put */
    if (on) screens.forEach(function (sec) { if (sec.getBoundingClientRect().top < window.innerHeight) arrive(sec); });
    root.classList.toggle('motion', on);
    switches.forEach(function (b) { b.setAttribute('aria-checked', on ? 'false' : 'true'); });
    if (remember) { try { localStorage.setItem('sgv-motion', on ? 'full' : 'reduce'); } catch (e) { /* storage unavailable */ } }
  }
  switches.forEach(function (b) { b.addEventListener('click', function () { setMotion(!motionOn(), true); }); });
  if (reduceQuery && reduceQuery.addEventListener) {
    reduceQuery.addEventListener('change', function () {
      var pref = null; try { pref = localStorage.getItem('sgv-motion'); } catch (e) { /* storage unavailable */ }
      if (!pref) setMotion(!reduceQuery.matches, false);
    });
  }

  /* ---------- Scrolling between sections ----------
     On large screens the page snaps from one section to the next. Some very sensitive mice and trackpads send
     scrolls so small that the browser snaps right back to where it was, so the page seems stuck. When a scroll
     gesture ends where it started, move one section in that direction. Normal wheels are left alone. */
  (function () {
    var big = window.matchMedia && window.matchMedia('(min-width: 900px) and (min-height: 600px)');
    if (!big) return;
    var stops = screens.concat([].slice.call(document.querySelectorAll('.site-footer')));
    var g = null, rest = window.scrollY, restTimer = null;
    /* where the page last came to rest (the wheel event can arrive after the browser has already started moving) */
    window.addEventListener('scroll', function () {
      clearTimeout(restTimer);
      restTimer = setTimeout(function () { if (!g) rest = window.scrollY; }, 120);
    }, { passive: true });
    function scrollsItself(el) {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        var oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) return true;
      }
      return false;
    }
    function settle() {
      var y = window.scrollY;
      setTimeout(function () {
        if (!g) return;
        if (Math.abs(window.scrollY - y) > 1) { settle(); return; }   /* still moving: wait */
        if (Math.abs(window.scrollY - g.y) < 2 && Math.abs(g.sum) >= 40) {
          var here = 0;
          stops.forEach(function (st, i) { if (Math.abs(st.getBoundingClientRect().top) < Math.abs(stops[here].getBoundingClientRect().top)) here = i; });
          var next = stops[here + (g.sum > 0 ? 1 : -1)];
          if (next) next.scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto', block: 'start' });
        }
        g = null;
        rest = window.scrollY;
      }, 90);
    }
    window.addEventListener('wheel', function (e) {
      if (!big.matches || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (document.querySelector('dialog[open]') || scrollsItself(e.target)) return;
      if (!g) g = { y: rest, sum: 0 };
      g.sum += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      clearTimeout(g.t);
      g.t = setTimeout(settle, 140);
    }, { passive: true });
  })();

  /* ---------- Start ---------- */
  var saved = null;
  try { saved = localStorage.getItem('sgv-lang'); } catch (e) { /* storage unavailable */ }
  applyLang(saved && T[saved] ? saved : 'EN');
  setMotion(motionOn(), false);
  window.SGV_READY = true;
  /* start once the fonts are in (or after half a second), so titles animate in their real typeface */
  var fontsIn = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsIn, new Promise(function (r) { setTimeout(r, 500); })]).then(watchSections);
  /* once the real typeface is in, measure again */
  fontsIn.then(function () { fitPlan(); fitPark(); fitStickers(); });
})();
