// Geoatlas – Offline-Zwischenspeicher (Service Worker) für die Online-Fassung.
// - Eigene Dateien (Atlas, Daten, Themen): immer zuerst aus dem Netz, damit Änderungen sofort ankommen.
//   Nur ohne Verbindung kommt die zuletzt geladene Fassung aus dem Speicher.
// - CesiumJS und QR-Bibliothek (feste Versionen auf cdn.jsdelivr.net): einmal laden, dann aus dem Speicher.
//   Das spart im Schul-WLAN viel, wenn 25 Geräte gleichzeitig öffnen.
// - Kartenkacheln, Suche und Live-Daten: unverändert aus dem Netz (nichts wird gespeichert).
'use strict';
// Eigener Vorsatz: Version 1 liegt unter derselben Domain und räumt Speicher auf, die mit „geoatlas-“ beginnen.
const PRAEFIX = 'atlas2-';
const EIGEN = PRAEFIX + 'eigen-v1';
const BIBLIOTHEK = PRAEFIX + 'bibliothek-v1';
const FESTE_VERSION = /^https:\/\/cdn\.jsdelivr\.net\/npm\/(cesium|qrcode-generator)@\d+\.\d+\.\d+\//;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((namen) => Promise.all(namen.filter((n) => n.startsWith(PRAEFIX) && n !== EIGEN && n !== BIBLIOTHEK).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin === self.location.origin) e.respondWith(netzZuerst(r));
  else if (FESTE_VERSION.test(r.url)) e.respondWith(speicherZuerst(r));
});

async function netzZuerst(r) {
  try {
    // no-cache: beim Server nachfragen, ob es eine neuere Fassung gibt (sonst liefert der Browser bis zu 10 Minuten die alte).
    // Nur die Adresse weitergeben – Seitenaufrufe („navigate“) lassen sich nicht mit geänderten Einstellungen neu anfragen.
    const antwort = await fetch(r.url, { cache: 'no-cache' });
    if (antwort.ok) { const kopie = antwort.clone(); caches.open(EIGEN).then((c) => c.put(r, kopie)).catch(() => {}); }
    return antwort;
  } catch (fehler) {
    const alt = await (await caches.open(EIGEN)).match(r, { ignoreSearch: true });
    if (alt) return alt;
    throw fehler;
  }
}

async function speicherZuerst(r) {
  const alt = await (await caches.open(BIBLIOTHEK)).match(r);
  if (alt) return alt;
  const antwort = await fetch(r);
  // Nur vollständige Antworten speichern (keine undurchsichtigen „opaque“-Antworten, die viel Speicher belegen)
  if (antwort.ok && antwort.type !== 'opaque') { const kopie = antwort.clone(); caches.open(BIBLIOTHEK).then((c) => c.put(r, kopie)).catch(() => {}); }
  return antwort;
}
