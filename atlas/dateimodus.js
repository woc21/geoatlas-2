// Doppelklick-Modus (file://): Chrome, Edge und Firefox blockieren dort Web-Worker aus blob:-Adressen,
// weil eine lokale Datei keinen eigenen „Ursprung“ hat. CesiumJS startet seine Hintergrund-Worker aber genau so
// (blob mit `import "https://cdn…/Workers/…js"`). Ohne Worker bleibt die Erdoberfläche schwarz.
// Abhilfe: Skript-Blobs, die als Text erzeugt werden, bekommen statt einer blob:- eine data:-Adresse.
// Muss VOR Cesium.js geladen werden. Wirkt nur bei file:// und nicht in Safari (dort nicht nötig/ungetestet).
(function () {
  'use strict';
  var ua = navigator.userAgent;
  var safari = /safari/i.test(ua) && !/chrome|chromium|crios|edg|fxios|firefox/i.test(ua);
  if (location.protocol !== 'file:' || safari) return;
  var OriginalBlob = window.Blob;
  function Blob(teile, optionen) {
    var b = new OriginalBlob(teile || [], optionen);
    if (optionen && /javascript/i.test(optionen.type || '') && Array.isArray(teile) && teile.every(function (t) { return typeof t === 'string'; })) {
      Object.defineProperty(b, '__geoatlasText', { value: teile.join('') });
    }
    return b;
  }
  Blob.prototype = OriginalBlob.prototype;
  window.Blob = Blob;
  var original = URL.createObjectURL;
  URL.createObjectURL = function (o) {
    if (o && typeof o.__geoatlasText === 'string') return 'data:text/javascript;charset=utf-8,' + encodeURIComponent(o.__geoatlasText);
    return original.call(URL, o);
  };
  var revoke = URL.revokeObjectURL;
  URL.revokeObjectURL = function (u) { if (typeof u === 'string' && u.indexOf('data:') === 0) return; return revoke.call(URL, u); };
})();
