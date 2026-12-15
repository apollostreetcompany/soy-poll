(function () {
  'use strict';

  var GA4_ID = 'G-BGCF07WEDN';

  function permitted() {
    var location = window.location;
    if (
      location.protocol !== 'https:' ||
      !['soypoll.com', 'www.soypoll.com'].includes(location.hostname) ||
      !['/', '/index.html'].includes(location.pathname)
    ) {
      return false;
    }
    var dnt = [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack].some(function (value) {
      var normalized = typeof value === 'string' ? value.trim().toLowerCase() : '';
      return normalized === '1' || normalized === 'yes';
    });
    if (navigator.globalPrivacyControl === true || navigator.webdriver === true || dnt) {
      return false;
    }
    try {
      return window.localStorage.getItem('asc-analytics-off') !== '1';
    } catch (error) {
      return false;
    }
  }

  window.addEventListener('storage', function () {
    if (!permitted()) window['ga-disable-' + GA4_ID] = true;
  });

  if (!permitted()) {
    window['ga-disable-' + GA4_ID] = true;
    return;
  }

  if (window.__soyGa4Initialized) return;
  window.__soyGa4Initialized = true;
  window['ga-disable-' + GA4_ID] = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, {
    page_location: window.location.origin + window.location.pathname,
  });

  var script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  script.async = true;
  document.head.appendChild(script);
}());
