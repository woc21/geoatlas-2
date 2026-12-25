// Nur für die Online-Fassung (http/https): Home-Bildschirm-App (Manifest) und Offline-Zwischenspeicher.
// Beim Doppelklick (file://) passiert hier nichts – dort gibt es beides nicht, und es soll keine Fehlermeldung geben.
(function () {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;
  var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest';
  document.head.appendChild(l);
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('zwischenspeicher.js').catch(function (e) { console.warn('Offline-Zwischenspeicher nicht verfügbar:', e.message); });
  }
})();
