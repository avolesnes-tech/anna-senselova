(function () {
  'use strict';
  var KEY = 'mapa_cookie_consent';

  var GA_ID = 'G-9CQBEXP5LQ';
  var EN = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = EN ? {
    label: 'Cookie consent',
    text: 'This website uses cookies to measure visits (Google Analytics). They are stored only with your consent and are not used for advertising.',
    yes: 'Accept', no: 'Decline'
  } : {
    label: 'Súhlas s cookies',
    text: 'Táto stránka používa cookies na meranie návštevnosti (Google Analytics). Uložia sa iba s vaším súhlasom a nevyužívame ich na reklamu.',
    yes: 'Súhlasím', no: 'Odmietnuť'
  };

  // Google Analytics sa načíta až po súhlase a na každej stránke iba raz
  var loaded = false;
  function grant() {
    window['ga-disable-' + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // odvolanie súhlasu: zastaviť meranie a zmazať cookies _ga
  function revoke() {
    window['ga-disable-' + GA_ID] = true;
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      ['', '; domain=' + location.hostname, '; domain=.' + host].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  function setConsent(val) {
    try { localStorage.setItem(KEY, val); } catch(e) {}
    if (val === 'granted') grant(); else revoke();
  }

  function hideBanner() {
    var b = document.getElementById('cookie-banner');
    if (!b) return;
    b.classList.remove('cookie-banner--visible');
    setTimeout(function () { b && b.parentNode && b.parentNode.removeChild(b); }, 420);
  }

  function showBanner() {
    if (document.getElementById('cookie-banner')) return;
    var b = document.createElement('div');
    b.id = 'cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', T.label);
    b.innerHTML =
      '<div class="cookie-inner">' +
        '<p class="cookie-text">' + T.text + '</p>' +
        '<div class="cookie-btns">' +
          '<button class="cookie-btn cookie-btn--accept" id="cookie-accept">' + T.yes + '</button>' +
          '<button class="cookie-btn cookie-btn--decline" id="cookie-decline">' + T.no + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(b);

    document.getElementById('cookie-accept').addEventListener('click', function () {
      setConsent('granted'); hideBanner();
    });
    document.getElementById('cookie-decline').addEventListener('click', function () {
      setConsent('denied'); hideBanner();
    });

    setTimeout(function () { b.classList.add('cookie-banner--visible'); }, 700);
  }

  // odkaz „Nastavenia cookies" v texte o súkromí
  window.mapaCookieSettings = function () {
    var m = document.getElementById('gdpr-modal');
    if (m) m.classList.remove('open');
    showBanner();
  };

  // Restore previously granted consent immediately (before page interaction)
  try {
    if (localStorage.getItem(KEY) === 'granted') grant();
  } catch(e) {}

  // Show banner only if no decision yet
  try {
    if (!localStorage.getItem(KEY)) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showBanner);
      } else {
        showBanner();
      }
    }
  } catch(e) {}
})();
