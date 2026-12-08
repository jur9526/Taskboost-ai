/* ═══════════════════════════════════════════════════════════════
   TASKBOOST.AI: COOKIE CONSENT (GDPR + German TDDDG §25)
   - Nothing that tracks is loaded before the visitor chooses.
   - "Reject" is as easy as "Accept" (same size, same level).
   - Choice is kept 12 months in localStorage; "Cookie settings"
     links (data-cookie-settings) reopen the banner at any time.
   - Google Analytics (G-CV8MZZE5X8) loads only after "Accept".
═══════════════════════════════════════════════════════════════ */
(function () {
  var GA_ID = 'G-CV8MZZE5X8';
  var KEY = 'tb_consent';
  var VERSION = 1;
  var MAX_AGE = 365 * 24 * 3600 * 1000;

  var TEXT = {
    en: {
      title: 'Cookies & privacy',
      body: 'We use Google Analytics to understand how our website is used, only if you agree. Necessary storage (like your language choice) is always on. You can change your mind anytime under "Cookie settings".',
      accept: 'Accept analytics', reject: 'Only necessary', more: 'Privacy Policy'
    },
    es: {
      title: 'Cookies y privacidad',
      body: 'Usamos Google Analytics para entender cómo se usa el sitio, solo si aceptás. El almacenamiento necesario (como el idioma elegido) siempre está activo. Podés cambiar tu decisión cuando quieras en "Cookie settings".',
      accept: 'Aceptar analítica', reject: 'Solo necesarias', more: 'Política de privacidad'
    },
    de: {
      title: 'Cookies & Datenschutz',
      body: 'Wir nutzen Google Analytics, um zu verstehen, wie unsere Website genutzt wird – nur mit Ihrer Einwilligung. Notwendige Speicherung (z. B. Ihre Sprachwahl) ist immer aktiv. Sie können Ihre Wahl jederzeit unter „Cookie settings“ ändern.',
      accept: 'Analyse akzeptieren', reject: 'Nur notwendige', more: 'Datenschutzerklärung'
    }
  };

  function lang() {
    var l = '';
    try { l = localStorage.getItem('tb_lang') || ''; } catch (e) {}
    l = l || (navigator.language || 'en').slice(0, 2);
    return TEXT[l] ? l : 'en';
  }

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && c.v === VERSION && Date.now() - c.ts < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }

  function save(analytics) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ts: Date.now(), analytics: !!analytics })); } catch (e) {}
  }

  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearGACookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^_ga/.test(name) || name === '_gid' || name === '_gat') {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function css() {
    if (document.getElementById('tb-consent-css')) return;
    var st = document.createElement('style');
    st.id = 'tb-consent-css';
    st.textContent =
      '#tb-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:560px;margin:0 auto;' +
      'background:#15122a;color:#fff;border:1px solid rgba(167,139,250,.35);border-radius:16px;padding:20px 22px;' +
      'box-shadow:0 20px 60px rgba(0,0,0,.45);font-family:Inter,system-ui,-apple-system,sans-serif}' +
      '#tb-consent h2{font-size:1rem;font-weight:700;margin:0 0 6px}' +
      '#tb-consent p{text-align:left;hyphens:none;font-size:.85rem;line-height:1.55;color:rgba(255,255,255,.72);margin:0 0 14px}' +
      '#tb-consent p a{color:#c4b5fd}' +
      '#tb-consent .tb-row{display:flex;gap:10px;flex-wrap:wrap}' +
      '#tb-consent button{flex:1 1 180px;font:600 .9rem Inter,system-ui,sans-serif;padding:11px 16px;border-radius:10px;cursor:pointer;' +
      'border:1px solid rgba(167,139,250,.55);background:rgba(124,58,237,.18);color:#fff}' +
      '#tb-consent button:hover{background:rgba(124,58,237,.4)}' +
      '#tb-consent button:focus-visible{outline:2px solid #c4b5fd;outline-offset:2px}';
    document.head.appendChild(st);
  }

  function show() {
    var old = document.getElementById('tb-consent');
    if (old) old.remove();
    css();
    var t = TEXT[lang()];
    var box = document.createElement('div');
    box.id = 'tb-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', t.title);
    box.innerHTML =
      '<h2>' + t.title + '</h2>' +
      '<p>' + t.body + ' <a href="/privacy">' + t.more + '</a></p>' +
      '<div class="tb-row">' +
      '<button type="button" data-choice="reject">' + t.reject + '</button>' +
      '<button type="button" data-choice="accept">' + t.accept + '</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-choice]');
      if (!b) return;
      var yes = b.getAttribute('data-choice') === 'accept';
      save(yes);
      box.remove();
      if (yes) { loadGA(); }
      else {
        clearGACookies();
        if (gaLoaded) location.reload();   // stop a running tracker right away
      }
    });
    document.body.appendChild(box);
  }

  function init() {
    var c = read();
    if (c && c.analytics) loadGA();
    if (!c) show();
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-cookie-settings]');
      if (a) { e.preventDefault(); show(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.tbCookieSettings = show;
})();
