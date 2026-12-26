// Geoatlas – Globus, Ebenen, Stationen, Werkzeuge und Oberfläche.
// Aufbau: 1 Start · 2 Grundkarten · 3 Länderkacheln · 4 Beschriftung · 5 Ebenen · 6 Themen & Stationen
//         7 Zeitleiste · 8 Auswahl & Info · 9 Suche · 10 Werkzeuge · 11 Quiz · 12 Eigene Inhalte & Import · 13 Oberfläche
(function () {
  'use strict';
  const G = (window.Geoatlas = window.Geoatlas || {});
  const K = G.kern, D = G.daten || {};
  const $ = (s) => document.querySelector(s);
  const esc = K.esc;
  const SPEICHER = 'atlas2-eigene-v1', EINST = 'atlas2-einstellungen-v1', EINSTIEG = 'atlas2-einstieg-v1';

  // Themen können sich registrieren, bevor der Globus bereit ist.
  const THEMEN = [];
  const THEMEN_PROBLEME = [];
  G.thema = function (def) {
    try {
      const p = K.pruefeThema(def);
      if (p.fehler.length) { THEMEN_PROBLEME.push({ titel: def && def.titel, fehler: p.fehler }); console.warn('Thema nicht geladen:', def && def.titel, p.fehler); return; }
      def.warnungen = p.warnungen;
      const alt = THEMEN.findIndex((t) => t.id === def.id);
      if (alt >= 0) THEMEN.splice(alt, 1, def); else THEMEN.push(def);
      if (G._bereit) { zeichneStart(); melde(`Thema „${def.titel}“ geladen.`); }
    } catch (e) { console.error(e); }
  };

  // Kapitel (Menü „Unterricht“). Geliehene Ebenen werden erst beim Öffnen aufgelöst – Themen laden parallel.
  const KAPITEL = [];
  G.kapitel = function (def) {
    try {
      const p = K.pruefeKapitel(def);
      if (p.fehler.length) { THEMEN_PROBLEME.push({ titel: def && def.titel, fehler: p.fehler }); console.warn('Kapitel nicht geladen:', def && def.titel, p.fehler); return; }
      const alt = KAPITEL.findIndex((k) => k.id === def.id);
      if (alt >= 0) KAPITEL.splice(alt, 1, def); else KAPITEL.push(def);
      if (G._bereit) zeichneStart();
    } catch (e) { console.error(e); }
  };
  /** Kapitel als öffnungsbereites Thema (mit geliehenen Ebenen und Abschluss-Station „Ins Heft“). */
  function kapitelThema(id) {
    const k = KAPITEL.find((x) => x.id === id); if (!k) return null;
    const t = K.kapitelAlsThema(k, THEMEN);
    t.warnungen = K.pruefeKapitel(k, THEMEN).warnungen;
    return t;
  }
  const findeThema = (id) => {
    const t = THEMEN.find((x) => x.id === id);
    if (!t) return kapitelThema(id);
    // einstiegVon: Das Thema benutzt den Einstieg eines Kapitels mit (kein doppelt gepflegter Text)
    const von = !t.einstieg && t.einstiegVon && KAPITEL.find((k) => k.id === t.einstiegVon);
    return K.themaMitHeft(von && von.einstieg ? Object.assign({}, t, { einstieg: von.einstieg }) : t, (G.themenHefte || {})[id]);
  };

  // ---------- 1 Start ----------
  if (!window.Cesium) {
    document.body.insertAdjacentHTML('beforeend', `<div class="fehlerseite"><h1>Der Globus konnte nicht geladen werden</h1>
      <p>Der Geoatlas lädt die Globus-Bibliothek (CesiumJS) beim Öffnen aus dem Internet. Bitte die Internetverbindung prüfen und die Seite neu laden (⌘R bzw. F5).</p>
      <p class="klein">Technisch: https://cdn.jsdelivr.net nicht erreichbar.</p></div>`);
    return;
  }
  const C = window.Cesium;
  const LAENDER = (D.laender && D.laender.laender) || [];
  const NACH_ISO = new Map(LAENDER.map((l) => [l.iso, l]));
  // Flächen, die eine Ebene einfärben kann: Staaten (Standard) oder Österreichs Bundesländer (gebiete: 'bundeslaender')
  const GEBIETE = { laender: LAENDER, bundeslaender: (D.oesterreich && D.oesterreich.bundeslaender) || [], bezirke: (D.oesterreich && D.oesterreich.bezirke) || [] };
  const GEBIET_NAMEN = { laender: 'Staat', bundeslaender: 'Bundesland', bezirke: 'Politischer Bezirk' };
  // Bezirkscodes sind dreistellig (z. B. 601), Bundesländer AT11 …, Staaten ISO-3 – keine Überschneidungen
  const NACH_CODE = new Map([...GEBIETE.laender, ...GEBIETE.bundeslaender, ...GEBIETE.bezirke].map((l) => [l.iso, l]));
  const gebietsArt = (g) => (GEBIETE.bezirke.includes(g) ? 'bezirke' : GEBIETE.bundeslaender.includes(g) ? 'bundeslaender' : 'laender');
  const gebieteVon = (def) => GEBIETE[def.gebiete || 'laender'] || LAENDER;
  const istRegional = (def) => !!def.gebiete && def.gebiete !== 'laender';
  const WB = D.weltbank && D.weltbank.indikatoren;
  const einst = Object.assign({ basis: 'satellit', grenzen: true, namen: true, staedte: true }, lese(EINST, {}));
  // Version 0.5.0: Wer den Atlas schon kennt, sieht das neue Menü „Unterricht“ einmal als Startreiter (danach gilt die eigene Wahl).
  if (!einst.kapitelMenue) { einst.startReiter = 'unterricht'; einst.kapitelMenue = 1; }
  // Link-Modus: „schueler“ blendet Lehrer-Werkzeuge aus, „loesung=aus“ die Lösungen. Bleibt beim Themenwechsel erhalten.
  const modus = K.leseAdresse(location.hash);
  document.body.classList.toggle('schueler', modus.schueler);
  // Touch oder Maus? Auf iPad/Smartboard gibt es kein Überfahren mit der Maus → kein Tooltip, „Tippe“ statt „Klicke“.
  let beruehrung = window.matchMedia && matchMedia('(hover: none)').matches;
  window.addEventListener('pointerdown', (e) => { beruehrung = e.pointerType !== 'mouse'; if (beruehrung) { const t = $('#tooltip'); if (t) t.hidden = true; } }, true);
  const tippe = (text) => (beruehrung ? text.replace(/Klicke/g, 'Tippe').replace(/klicke/g, 'tippe').replace(/Doppelklick oder /g, '') : text);

  const viewer = new C.Viewer('globus', {
    baseLayer: false, baseLayerPicker: false, geocoder: false, homeButton: false, sceneModePicker: false, navigationHelpButton: false,
    animation: false, timeline: false, fullscreenButton: false, infoBox: false, selectionIndicator: false,
    requestRenderMode: true, maximumRenderTimeChange: Infinity,
  });
  const scene = viewer.scene;
  scene.globe.baseColor = C.Color.fromCssColorString('#0d2236');
  scene.globe.showGroundAtmosphere = true;
  scene.fog.enabled = true;
  scene.screenSpaceCameraController.minimumZoomDistance = 300;
  viewer.screenSpaceEventHandler.removeInputAction(C.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);
  viewer.camera.setView({ destination: C.Cartesian3.fromDegrees(14, 35, 21000000) });
  // Sparsames Zeichnen: nur nach Änderungen. Beschriftungen und Entities brauchen ein paar Folgebilder.
  let nachzeichnen = [];
  const neu = () => {
    scene.requestRender();
    nachzeichnen.forEach(clearTimeout);
    nachzeichnen = [60, 250, 700].map((ms) => setTimeout(() => scene.requestRender(), ms));
  };
  // Herzschlag: solange Kacheln nachladen, weiterzeichnen; sonst nur selten (spart Akku, bleibt aber nie hängen)
  let schlag = 0;
  setInterval(() => { schlag++; if (!scene.globe.tilesLoaded || schlag % 8 === 0) scene.requestRender(); }, 250);
  G.viewer = viewer;

  // ---------- 2 Grundkarten ----------
  const GRUNDKARTEN = {
    satellit: { titel: 'Satellit', quelle: 'Sentinel-2 cloudless 2024 von EOX (CC BY-NC-SA 4.0), enthält veränderte Copernicus-Sentinel-Daten 2024',
      neu: () => new C.UrlTemplateImageryProvider({ url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg', maximumLevel: 15,
        credit: new C.Credit('<a href="https://s2maps.eu" target="_blank">Sentinel-2 cloudless – s2maps.eu</a> von EOX IT Services GmbH (enthält veränderte Copernicus-Sentinel-Daten 2024)') }) },
    karte: { titel: 'Landkarte', quelle: '© OpenStreetMap-Mitwirkende (ODbL), Kachelserver tile.openstreetmap.org – für geringe Nutzung',
      neu: () => new C.OpenStreetMapImageryProvider({ url: 'https://tile.openstreetmap.org/', maximumLevel: 19,
        credit: new C.Credit('© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>-Mitwirkende') }) },
    relief: { titel: 'Relief', quelle: 'OpenTopoMap (CC-BY-SA), Kartendaten © OpenStreetMap-Mitwirkende, SRTM',
      neu: () => new C.UrlTemplateImageryProvider({ url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', subdomains: ['a', 'b', 'c'], maximumLevel: 17,
        credit: new C.Credit('Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Darstellung: © <a href="https://opentopomap.org" target="_blank">OpenTopoMap</a> (CC-BY-SA)') }) },
    einfach: { titel: 'Schlicht', quelle: 'Natural Earth II (Public Domain), mit CesiumJS ausgeliefert; nur Welt- und Regionsmaßstab',
      neu: () => C.TileMapServiceImageryProvider.fromUrl(C.buildModuleUrl('Assets/Textures/NaturalEarthII')) },
  };
  let basisEbene = null;
  function setzeGrundkarte(id) {
    const g = GRUNDKARTEN[id] || GRUNDKARTEN.satellit;
    try {
      const layer = C.ImageryLayer.fromProviderAsync(Promise.resolve(g.neu()));
      layer.errorEvent.addEventListener(() => melde('Grundkarte „' + g.titel + '“ lädt nicht (Internet?). Bitte eine andere wählen.', 'warn', 'grundkarte'));
      viewer.imageryLayers.add(layer, 0);
      if (basisEbene) viewer.imageryLayers.remove(basisEbene, true);
      basisEbene = layer;
      einst.basis = id; speichereEinst(); neu();
      document.querySelectorAll('[data-basis]').forEach((b) => b.classList.toggle('aktiv', b.dataset.basis === id));
    } catch (e) { melde('Grundkarte konnte nicht geladen werden: ' + e.message, 'warn'); }
  }
  // ---------- 3 Länderkacheln: Flächenfärbung und Grenzen werden je Kachel auf ein Canvas gezeichnet ----------
  /** farbe(land) → CSS-Farbe oder null; rand → Linienfarbe oder null. Funktioniert scharf in jedem Zoom. */
  class LaenderKacheln {
    constructor(farbe, rand, liste, dicke) {
      this.tilingScheme = new C.GeographicTilingScheme();
      this.rectangle = this.tilingScheme.rectangle;
      this.tileWidth = 256; this.tileHeight = 256;
      this.minimumLevel = 0; this.maximumLevel = 16;
      this.tileDiscardPolicy = undefined; this.errorEvent = new C.Event();
      this.credit = undefined; this.proxy = undefined; this.hasAlphaChannel = true;
      this.farbe = farbe; this.rand = rand; this.liste = liste || LAENDER; this.dicke = dicke || 1;
    }
    getTileCredits() { return undefined; }
    pickFeatures() { return undefined; }
    requestImage(x, y, level) {
      const r = this.tilingScheme.tileXYToRectangle(x, y, level);
      const d = C.Math.toDegrees, w = d(r.west), e = d(r.east), s = d(r.south), n = d(r.north);
      const cv = document.createElement('canvas'); cv.width = cv.height = 256;
      const ctx = cv.getContext('2d');
      const sx = 256 / (e - w), sy = 256 / (n - s);
      ctx.lineJoin = 'round';
      ctx.lineWidth = (level < 3 ? 0.7 : level < 6 ? 1.1 : 1.6) * this.dicke;
      for (const l of this.liste) {
        const b = l.bbox;
        if (b[2] < w || b[0] > e || b[3] < s || b[1] > n) continue;
        const f = this.farbe ? this.farbe(l) : null;
        if (!f && !this.rand) continue;
        ctx.beginPath();
        for (const poly of l.geo) for (const ring of poly) {
          for (let i = 0; i < ring.length; i++) {
            const px = (ring[i][0] - w) * sx, py = (n - ring[i][1]) * sy;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
        }
        if (f) { ctx.fillStyle = f; ctx.fill('evenodd'); }
        if (this.rand) { ctx.strokeStyle = this.rand; ctx.stroke(); }
      }
      return Promise.resolve(cv);
    }
  }
  let grenzEbene = null;
  function setzeGrenzen(an) {
    if (grenzEbene) { viewer.imageryLayers.remove(grenzEbene, true); grenzEbene = null; }
    if (an) { grenzEbene = new C.ImageryLayer(new LaenderKacheln(null, 'rgba(255,240,200,0.85)')); viewer.imageryLayers.add(grenzEbene); }
    einst.grenzen = an; speichereEinst(); ordneEbenen(); neu();
  }
  /** Grenzen bleiben immer über den Themenflächen. */
  function ordneEbenen() { if (grenzEbene) viewer.imageryLayers.raiseToTop(grenzEbene); }

  // Umrisslinien für Hover, Auswahl, Markierung und Quiz
  const umrisse = { hover: neueLinien(), auswahl: neueLinien(), markiert: neueLinien(), quiz: neueLinien() };
  function neueLinien() { return scene.primitives.add(new C.PolylineCollection()); }
  const positionsCache = new Map();
  function ringe(land) {
    if (!positionsCache.has(land.iso)) positionsCache.set(land.iso, land.geo.flatMap((poly) => poly.slice(0, 1)).map((r) => C.Cartesian3.fromDegreesArray(r.flat())));
    return positionsCache.get(land.iso);
  }
  function zeichneUmriss(sammlung, isos, farbe, breite) {
    sammlung.removeAll();
    const mat = C.Material.fromType('Color', { color: C.Color.fromCssColorString(farbe) });
    for (const iso of isos) { const l = NACH_CODE.get(iso); if (l) for (const p of ringe(l)) sammlung.add({ positions: p, width: breite, material: mat }); }
    neu();
  }

  // ---------- 4 Beschriftung ----------
  const landNamen = scene.primitives.add(new C.LabelCollection());
  let raetsel = false; // Rätselbild im Einstieg: Namen, Tooltip und Steckbrief sind gesperrt
  const stadtPunkte = scene.primitives.add(new C.PointPrimitiveCollection());
  const stadtNamen = scene.primitives.add(new C.LabelCollection());
  const schrift = (px, fett) => `${fett ? 700 : 500} ${px}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  for (const l of LAENDER) {
    if (l.typ === 'Indeterminate' && l.flaeche < 1) continue;
    const reichweite = Math.max(500000, Math.min(26000000, 1500000 * Math.sqrt(l.flaeche)));
    landNamen.add({ position: C.Cartesian3.fromDegrees(l.label[0], l.label[1]), text: l.name, font: schrift(15, true),
      fillColor: C.Color.WHITE, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 4, style: C.LabelStyle.FILL_AND_OUTLINE,
      horizontalOrigin: C.HorizontalOrigin.CENTER, verticalOrigin: C.VerticalOrigin.CENTER,
      distanceDisplayCondition: new C.DistanceDisplayCondition(0, reichweite), id: { typ: 'land', iso: l.iso } });
  }
  const ORTE = (D.orte && D.orte.orte) || [];
  for (const o of ORTE) {
    const reichweite = o.hs ? 4000000 : o.bev > 3000000 ? 2500000 : o.bev > 1000000 ? 1400000 : 700000;
    const pos = C.Cartesian3.fromDegrees(o.lon, o.lat);
    const ddc = new C.DistanceDisplayCondition(0, reichweite);
    stadtPunkte.add({ position: pos, pixelSize: o.hs ? 8 : 5, color: o.hs ? C.Color.fromCssColorString('#ffd54f') : C.Color.WHITE, outlineColor: C.Color.BLACK, outlineWidth: 1.5, distanceDisplayCondition: ddc, id: { typ: 'stadt', ort: o } });
    stadtNamen.add({ position: pos, text: o.n, font: schrift(o.hs ? 14 : 12.5, o.hs), fillColor: o.hs ? C.Color.fromCssColorString('#ffe9a8') : C.Color.WHITE,
      outlineColor: C.Color.BLACK, outlineWidth: 3, style: C.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new C.Cartesian2(0, -13),
      verticalOrigin: C.VerticalOrigin.BOTTOM, distanceDisplayCondition: ddc, id: { typ: 'stadt', ort: o } });
  }
  function setzeNamen(an) { landNamen.show = an && !quiz && !raetsel; einst.namen = an; speichereEinst(); neu(); }
  function setzeStaedte(an) { einst.staedte = an; speichereEinst(); aktualisiereStaedte(); }
  /** Allgemeine Städte ausblenden, solange eine Ebene eigene Städte zeigt (ersetztStaedte) oder ein Quiz läuft. */
  function aktualisiereStaedte() {
    const ersetzt = typeof EBENEN !== 'undefined' && [...EBENEN.values()].some((z) => z.an && z.def.ersetztStaedte);
    stadtPunkte.show = stadtNamen.show = einst.staedte && !quiz && !raetsel && !ersetzt; neu();
  }

  // ---------- 5 Ebenen ----------
  /** Laufende Ebenen: id → { def, an, deckkraft, imagery|quelle, jahr } */
  const EBENEN = new Map();
  const infoFuer = new Map(); // Entity-ID → () => Info
  let thema = null, stationNr = -1;

  function farbeFuer(def, jahr) {
    if (def.art === 'gruppen') {
      const m = new Map();
      for (const g of def.gruppen) for (const iso of g.laender) if (!m.has(iso)) m.set(iso, g.farbe);
      return (l) => m.get(l.iso) || null;
    }
    if (def.art === 'werte') {
      const keine = def.keineDaten === false ? null : 'rgba(140,150,160,0.35)';
      return (l) => {
        const v = K.wertVon(def.werte[l.iso]);
        if (!v || v.wert == null) return l.typ === 'Indeterminate' ? null : keine;
        return def.farben[K.klasse(v.wert, def.stufen)];
      };
    }
    if (def.art === 'jahre') {
      return (l) => {
        const e = def.laender[l.iso];
        if (!K.giltImJahr(e, jahr)) return null;
        return e.von === jahr && def.farbeNeu ? def.farbeNeu : def.farbe;
      };
    }
    return () => null;
  }
  function legendeVon(def, jahr) {
    if (def.art === 'gruppen') return def.gruppen.map((g) => ({ farbe: g.farbe, text: g.text }));
    if (def.art === 'werte') return K.legendeWerte(def).concat(def.keineDaten === false ? [] : [{ farbe: 'rgba(140,150,160,0.6)', text: 'keine Daten' }]);
    if (def.art === 'jahre') return [{ farbe: def.farbe, text: (def.legendeText || 'dabei im Jahr') + ' ' + jahr }].concat(def.farbeNeu ? [{ farbe: def.farbeNeu, text: 'in diesem Jahr neu dazugekommen' }] : []);
    if (def.legende) return def.legende;
    if (def.art === 'punkte' || def.art === 'live') return [{ farbe: def.farbe || '#ffb74d', text: def.legendeText || 'Ort', form: 'punkt' }];
    if (def.art === 'linien') return [{ farbe: def.farbe || '#ff8a65', text: def.legendeText || (def.linien.some((l) => l.schematisch) ? 'schematische Verbindung (kein realer Verlauf)' : 'Linie'), form: 'linie' }];
    return [];
  }

  function baueEbene(def) {
    const z = { def, an: false, deckkraft: 1, jahr: def.art === 'jahre' ? (def.start || def.bereich[1]) : null };
    EBENEN.set(def.id, z);
    return z;
  }
  function flaechenAlpha(z) { return Math.min(1, z.deckkraft * (z.def.deckkraft != null ? z.def.deckkraft : 0.62)); }
  function zeichneEbene(z) {
    const def = z.def;
    entferneDarstellung(z);
    aktualisiereStaedte();
    if (!z.an) return;
    try {
      if (['gruppen', 'werte', 'jahre'].includes(def.art)) {
        const regional = istRegional(def);
        z.imagery = new C.ImageryLayer(new LaenderKacheln(farbeFuer(def, z.jahr), regional ? 'rgba(255,255,255,0.9)' : null, gebieteVon(def), def.gebiete === 'bezirke' ? 0.8 : 1), { alpha: flaechenAlpha(z) });
        viewer.imageryLayers.add(z.imagery);
        if (def.gebiete === 'bezirke' && GEBIETE.bundeslaender.length) { // Bundeslandgrenzen kräftiger darüber, zur Orientierung
          z.rahmen = new C.ImageryLayer(new LaenderKacheln(null, 'rgba(15,25,35,0.95)', GEBIETE.bundeslaender, 2.4));
          viewer.imageryLayers.add(z.rahmen);
        }
        ordneEbenen();
        if (regional && def.beschriften !== false) {
          z.namen = scene.primitives.add(new C.LabelCollection());
          for (const g of gebieteVon(def)) z.namen.add({ position: C.Cartesian3.fromDegrees(g.label[0], g.label[1]), text: g.name, font: schrift(14, true),
            fillColor: C.Color.WHITE, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 4, style: C.LabelStyle.FILL_AND_OUTLINE,
            horizontalOrigin: C.HorizontalOrigin.CENTER, verticalOrigin: C.VerticalOrigin.CENTER,
            distanceDisplayCondition: new C.DistanceDisplayCondition(0, def.namenReichweite || (def.gebiete === 'bezirke' ? 420000 : 2500000)) });
        }
      } else if (def.art === 'punkte') {
        zeichnePunkte(z, def.punkte);
      } else if (def.art === 'live') {
        z.ladeZeit = null; z.ladeFehler = null;
        const abruf = (z.abruf = (z.abruf || 0) + 1); // nur die Antwort des jüngsten Abrufs zählt
        melde(`„${def.titel}“: aktuelle Daten werden geladen …`, '', 'live-' + def.id);
        const test = G.testDaten && G.testDaten[def.id]; // nur für test/ablauf.html: feste Testdaten statt Abruf im Netz
        (test ? Promise.resolve().then(test) : fetch(def.url).then((r) => { if (!r.ok) throw new Error('Server antwortet mit ' + r.status); return r.json(); }).then(def.umwandeln))
          .then((punkte) => {
            if (!z.an || abruf !== z.abruf) return;
            z.livePunkte = punkte;
            z.ladeZeit = new Date();
            zeichnePunkte(z, z.livePunkte);
            zeichneSeite();
          })
          .catch((err) => {
            if (abruf !== z.abruf) return;
            z.ladeFehler = err.message || 'Fehler';
            if (z.an) melde(`„${def.titel}“: Live-Daten nicht erreichbar (${err.message}). Der Rest des Atlas funktioniert weiter.`, 'warn');
            einstiegAusfall(def.id);
          });
      } else if (def.art === 'linien') {
        const ds = new C.CustomDataSource(def.id);
        const farbe = C.Color.fromCssColorString(def.farbe || '#ff8a65');
        for (const li of def.linien) {
          const f = li.farbe ? C.Color.fromCssColorString(li.farbe) : farbe;
          const e = ds.entities.add({ polyline: { positions: C.Cartesian3.fromDegreesArray(li.punkte.flat()), width: li.breite || def.breite || 4,
            arcType: def.rhumb ? C.ArcType.RHUMB : C.ArcType.GEODESIC,
            material: li.schematisch || li.gestrichelt ? new C.PolylineDashMaterialProperty({ color: f, dashLength: 18 }) : f } });
          if (li.name && def.beschriften) {
            const m = li.punkte[Math.floor(li.punkte.length / 2)];
            ds.entities.add({ position: C.Cartesian3.fromDegrees(m[0], m[1]), label: { text: li.name, font: schrift(13, true), fillColor: f, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 4,
              style: C.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new C.Cartesian2(0, -10), verticalOrigin: C.VerticalOrigin.BOTTOM } });
          }
          infoFuer.set(e.id, () => linienInfo(def, li));
        }
        viewer.dataSources.add(ds); z.quelle = ds; setzeEntityAlpha(z);
      } else if (def.art === 'geojson') {
        C.GeoJsonDataSource.load(def.daten, { stroke: C.Color.fromCssColorString(def.farbe || '#4fc3f7'), fill: C.Color.fromCssColorString(def.farbe || '#4fc3f7').withAlpha(0.3), strokeWidth: 3, markerColor: C.Color.fromCssColorString(def.farbe || '#4fc3f7') })
          .then((ds) => {
            if (!z.an) return;
            for (const e of ds.entities.values) infoFuer.set(e.id, () => geojsonInfo(def, e));
            viewer.dataSources.add(ds); z.quelle = ds; neu();
          }).catch((err) => melde(`Ebene „${def.titel}“: GeoJSON fehlerhaft (${err.message})`, 'warn'));
      }
    } catch (err) {
      console.error(err);
      melde(`Ebene „${def.titel}“ konnte nicht gezeichnet werden: ${err.message}`, 'warn'); // Regel 8: Globus läuft weiter
    }
    neu();
  }
  function zeichnePunkte(z, punkte) {
    const def = z.def;
    const ds = new C.CustomDataSource(def.id);
    for (const p of punkte) {
      const e = ds.entities.add({ position: C.Cartesian3.fromDegrees(p.lon, p.lat),
        point: { pixelSize: p.groesse || def.groesse || 13, color: C.Color.fromCssColorString(p.farbe || def.farbe || '#ffb74d'), outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: def.rand != null ? def.rand : 2.5,
          distanceDisplayCondition: def.reichweite ? new C.DistanceDisplayCondition(0, def.reichweite) : undefined },
        label: def.beschriften === false ? undefined : { text: p.name, font: schrift(14, true), fillColor: C.Color.WHITE, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 4,
          style: C.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new C.Cartesian2(0, -16), verticalOrigin: C.VerticalOrigin.BOTTOM,
          distanceDisplayCondition: new C.DistanceDisplayCondition(0, def.namenReichweite || 6000000) } });
      if (z.versteckt) e.show = false; // Einstieg: Punkte erscheinen erst beim Auflösen, einer nach dem anderen
      infoFuer.set(e.id, () => punktInfo(def, p, z));
    }
    viewer.dataSources.add(ds); z.quelle = ds; setzeEntityAlpha(z);
  }
  function entferneDarstellung(z) {
    if (z.namen) { scene.primitives.remove(z.namen); z.namen = null; }
    if (z.imagery) { viewer.imageryLayers.remove(z.imagery, true); z.imagery = null; }
    if (z.rahmen) { viewer.imageryLayers.remove(z.rahmen, true); z.rahmen = null; }
    if (z.quelle) { for (const e of z.quelle.entities.values) infoFuer.delete(e.id); viewer.dataSources.remove(z.quelle, true); z.quelle = null; }
  }
  /** Alle Punkte einer Ebene zeigen, die der Einstieg vorübergehend versteckt hat. */
  function zeigeVersteckte(z) {
    if (!z.versteckt) return;
    z.versteckt = false;
    if (z.quelle) z.quelle.entities.values.forEach((e) => (e.show = true));
    neu();
  }
  function setzeEntityAlpha(z) {
    if (!z.quelle) return;
    for (const e of z.quelle.entities.values) {
      if (e.point) e.point.color = e.point.color.getValue().withAlpha(z.deckkraft);
      if (e.label) e.label.fillColor = C.Color.WHITE.withAlpha(z.deckkraft);
    }
    neu();
  }
  function schalteEbene(id, an) {
    const z = EBENEN.get(id); if (!z || z.an === an) return;
    z.an = an; zeichneEbene(z); zeichneSeite(); zeichneZeitleiste();
  }
  function setzeDeckkraft(id, wert) {
    const z = EBENEN.get(id); if (!z) return;
    z.deckkraft = wert;
    if (z.imagery) z.imagery.alpha = flaechenAlpha(z); else setzeEntityAlpha(z);
    neu();
  }
  function setzeJahr(id, jahr) {
    const z = EBENEN.get(id); if (!z) return;
    z.jahr = jahr; if (z.an) zeichneEbene(z);
    zeichneSeite(); zeichneZeitleisteWerte(); if (auswahlIso) zeigeLandInfo(auswahlIso);
  }

  // ---------- 6 Themen & Stationen ----------
  /** Titel in der Kopfleiste. Beim Rätselbild nur Klasse und Kapitelnummer – der Titel würde einen Teil verraten. */
  function zeichneTitel() {
    const t = thema, marke = t && t.kapitel ? `<span class="kap-marke">${esc(t.klasse)}. Kl. · Kap. ${esc(t.nr)}</span>` : '';
    $('#thema-titel').innerHTML = t ? `<span class="punkt" style="background:${esc(t.farbe || '#2c7be5')}"></span>${marke}${raetsel ? (marke ? '' : 'Rätsel') : esc(t.titel)}` : 'Frei erkunden';
  }
  const einstiegeAn = () => einst.einstiege !== false && !modus.einstiegAus;
  function oeffneThema(id, nr) {
    const t = id ? findeThema(id) : null;
    if (quiz) beendeQuiz(); // zuerst: Das Quiz stellt die Grundkarte der Station wieder her, raeumeEinstieg danach die eigene Wahl
    schliesseStart(); schliesseHeft(); raeumeEinstieg(); G._geoeffnet = true; stoppeAbspielen();
    for (const z of EBENEN.values()) if (!z.def.eigen) { entferneDarstellung(z); EBENEN.delete(z.def.id); }
    thema = t || null; stationNr = -1;
    umrisse.markiert.removeAll();
    if (t) for (const def of t.ebenen || []) baueEbene(def);
    zeichneTitel();
    document.body.classList.toggle('mit-thema', !!t);
    const mitEinstieg = !!(t && t.einstieg && nr == null && einstiegeAn());
    if (mitEinstieg) zeigeEinstieg(0);
    else if (t && t.stationen && t.stationen.length) zeigeStation(nr != null ? nr : 0);
    else {
      $('#station').hidden = true; $('#station-zeigen').hidden = true;
      if (t) for (const id2 of t.start || (t.ebenen || []).slice(0, 1).map((e) => e.id)) schalteEbene(id2, true);
      fliegeZu(t && t.ansicht || 'welt');
    }
    zeichneSeite(); zeichneZeitleiste(); merkeAdresse();
    if (mitEinstieg) { $('#seite').classList.remove('offen'); $('#btn-ebenen').classList.remove('aktiv'); }
    else if (!einst.seiteZu && window.innerWidth > 900) zeigeSeite(true);
  }
  /** Nach dem Einstieg: Ebenen-Leiste mit Legende wie beim Start eines Themas öffnen – außer sie wurde von Hand geschlossen. */
  function einstiegFertig() {
    zeigeStation(0);
    if (!einst.seiteZu && window.innerWidth > 900 && !document.body.classList.contains('praesentation')) zeigeSeite(true);
  }

  // ---------- 6a Einstieg: kurze Schrittfolge vor Station 1 (eigene Zählung, Stationsnummern in Links bleiben gleich) ----------
  let einstiegNr = -1, einstiegLauf = 0, einstiegUhr = null, uhrLaeuft = false;
  let basisVorEinstieg = null; // eigene Grundkarte, solange ein Einstiegsschritt oder eine Station eine andere vorgibt
  // Abstimmung und Tipps bleiben 14 Tage auf diesem Gerät: { thema-id: { datum, v: [true|false|null], auf: true|false, tipps: { schritt: [{ zahl, wer }] } } }
  const GEMERKT = K.einstiegAufraeumen(lese(EINSTIEG, {}), Date.now());
  const speichereEinstieg = () => { try { localStorage.setItem(EINSTIEG, JSON.stringify(GEMERKT)); } catch (e) { /* egal */ } };
  speichereEinstieg();
  function merkeEinstieg(teil) { GEMERKT[thema.id] = Object.assign({}, GEMERKT[thema.id], teil, { datum: new Date().toISOString() }); speichereEinstieg(); }
  const aussagenVon = (t) => { const s = t && t.einstieg && t.einstieg.schritte.find((x) => x.aussagen); return s ? s.aussagen : null; };
  /** Gemerkte Vermutungen zum offenen Thema; null, wenn keine da sind oder die Zahl der Aussagen nicht mehr passt. */
  function vermutungen() { const a = aussagenVon(thema), v = a && (GEMERKT[thema.id] || {}).v; return Array.isArray(v) && v.length === a.length && v.some((x) => x != null) ? v : null; }
  const aufgeloest = () => !!(GEMERKT[thema.id] || {}).auf;
  const SPAETER = 'Die Auflösung kommt von deiner Lehrerin oder deinem Lehrer.';

  const LOESCHEN = '<button class="knopf klein es-loeschen nur-lehrer" hidden>Abstimmung löschen</button>';
  function stelleBasisZurueck() { if (basisVorEinstieg) { const b = basisVorEinstieg; basisVorEinstieg = null; if (b !== einst.basis) setzeGrundkarte(b); } }
  /** basisBleibt: Der nächste Schritt braucht selbst eine bestimmte Grundkarte, deshalb noch nicht zurückstellen. */
  function raeumeEinstieg(basisBleibt) {
    einstiegLauf++; clearInterval(einstiegUhr); einstiegUhr = null; uhrLaeuft = false; einstiegNr = -1;
    document.body.classList.remove('einstieg-offen', 'dunkel'); $('#station').classList.remove('einstieg', 'mit-aussagen');
    for (const z of EBENEN.values()) zeigeVersteckte(z);
    if (raetsel) { raetsel = false; setzeNamen(einst.namen); aktualisiereStaedte(); zeichneTitel(); }
    if (basisBleibt !== true) stelleBasisZurueck();
  }
  /** Entfällt ein Schritt? nurMit: Live-Daten fehlen · aufloesung: verrät das Rätsel davor, obwohl Lösungen ausgeblendet sind. */
  function schrittEntfaellt(s) {
    const z = s.nurMit && EBENEN.get(s.nurMit);
    return !!((s.nurMit && (!z || z.ladeFehler)) || (s.aufloesung && modus.loesungAus));
  }
  function zeigeEinstieg(nr) {
    const e = thema && thema.einstieg; if (!e) return;
    const schrittweite = einstiegNr >= 0 && nr < einstiegNr ? -1 : 1;
    while (e.schritte[nr] && schrittEntfaellt(e.schritte[nr])) nr += schrittweite;
    if (nr >= e.schritte.length) { einstiegFertig(); return; }
    nr = Math.max(0, nr);
    const s = e.schritte[nr], n = e.schritte.length, el = $('#station');
    raeumeEinstieg(!!(s.raetsel || s.grundkarte));
    einstiegNr = nr; stationNr = -1;
    document.body.classList.add('einstieg-offen'); document.body.classList.toggle('dunkel', !!s.dunkel); el.classList.add('einstieg'); el.classList.toggle('mit-aussagen', !!s.aussagen);
    raetsel = !!s.raetsel; setzeNamen(einst.namen); aktualisiereStaedte(); zeichneTitel();
    setzeStationsEbenen(s.ebenen || []);
    if (s.markiere) zeichneUmriss(umrisse.markiert, s.markiere, '#4dd0ff', 3.5); else umrisse.markiert.removeAll();
    // Grundkarte nur für den Einstieg umstellen: beschriftete Karten verraten Namen; nachher gilt wieder die eigene Wahl
    const basis = s.raetsel && ['karte', 'relief'].includes(s.grundkarte || einst.basis) ? 'satellit' : s.grundkarte;
    if (basis && basis !== einst.basis) { basisVorEinstieg = basisVorEinstieg || einst.basis; setzeGrundkarte(basis); }
    schliesseInfo(); schliesseHeft();
    const letzter = !e.schritte.slice(nr + 1).some((x) => !schrittEntfaellt(x)), quellen = K.quellenListe(s.quelle);
    const auswahl = s.schaetzen && s.schaetzen.auswahl;
    const eingabe = '<input type="text" inputmode="numeric" name="zahl" placeholder="Schätzung" aria-label="Schätzung"><input type="text" name="wer" placeholder="Gruppe (freiwillig)" aria-label="Gruppe"><button class="knopf">Dazu</button>';
    el.innerHTML = `
      <div class="st-kopf"><span class="st-nr">Einstieg · ${esc(s.art || e.art)}${e.dauer ? ' · ' + esc(e.dauer) : ''}</span>${schriftKnoepfe()}<button class="knopf klein es-ueber">Überspringen</button><button class="st-zu" title="Einstieg ausblenden (S)" aria-label="ausblenden">–</button></div>
      <h2>${esc(s.titel)}</h2>
      ${s.bild ? `<figure class="es-bild ${s.bild.ausschnitt ? 'nah' : ''}" style="${s.bild.ausschnitt ? `--x:${+s.bild.ausschnitt.x}%;--y:${+s.bild.ausschnitt.y}%;--z:${+s.bild.ausschnitt.zoom}` : ''}"><div><img src="${esc(s.bild.datei)}" alt="${esc(s.bild.ausschnitt ? 'Rätselbild' : s.bild.alt)}"></div>
        <figcaption>Foto: ${esc(s.bild.urheber)}, ${esc(s.bild.lizenz)} – <a href="${esc(s.bild.quelle)}" target="_blank" rel="noopener">Quelle</a></figcaption></figure>${s.bild.ausschnitt && !modus.loesungAus ? '<button class="knopf es-ganz">Ganzes Bild zeigen</button>' : ''}` : ''}
      ${s.text ? `<div class="st-text">${K.textZuHtml(s.text)}</div>` : ''}
      ${s.frage ? `<div class="st-frage"><span>Frage an die Klasse</span>${K.textZuHtml(s.frage)}</div>` : ''}
      <p class="es-ausfall hinweis" hidden>Die Live-Daten sind gerade nicht erreichbar. Mit „${letzter ? 'Zum Kapitel' : 'Weiter'}“ geht es ohne sie weiter.</p>
      ${s.uhr ? `<div class="es-uhr"><b>${+s.uhr}</b><button class="knopf haupt es-start">${+s.uhr} Sekunden starten</button></div>` : ''}
      ${s.schaetzen ? `<form class="es-schaetzen">${auswahl ? `<div class="es-auswahl">${auswahl.map((z) => `<button type="button" class="knopf" data-z="${+z}" aria-pressed="false">${esc(K.formatZahl(z))}</button>`).join('')}</div><details class="es-frei"><summary>Andere Zahl eingeben</summary><div>${eingabe}</div></details>` : eingabe}
        ${modus.loesungAus ? `<p class="es-spaeter klein">${SPAETER}</p>` : '<button type="button" class="knopf haupt es-loesen">Auflösen</button>'}<div class="es-tipps"></div><div class="es-ergebnis" aria-live="polite"></div></form>` : ''}
      ${s.aussagen ? `<div class="es-aussagen">${s.aussagen.map((a, i) => `<div class="es-aussage" data-i="${i}"><p>${K.textZuHtml(a.text).replace(/^<p>|<\/p>$/g, '')}</p><button class="knopf" data-w="1" aria-pressed="false">Stimmt</button><button class="knopf" data-w="0" aria-pressed="false">Stimmt nicht</button></div>`).join('')}<div class="es-fuss"><p class="klein">${modus.loesungAus ? SPAETER : 'Die Auflösung kommt am Ende des Kapitels bei „Ins Heft“.'}</p>${LOESCHEN}</div></div>` : ''}
      ${s.loesung ? (modus.loesungAus ? `<p class="es-spaeter klein">${SPAETER}</p>` : `<details class="st-loesung"><summary>Auflösung zeigen</summary>${K.textZuHtml(s.loesung)}</details>`) : ''}
      ${quellen.length ? `<p class="klein">${quellen.length > 1 ? 'Quellen' : 'Quelle'}: ${quellen.map((q) => `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.name)}</a>`).join(' · ')}</p>` : ''}
      ${s.schaetzen && !s.aussagen ? LOESCHEN : ''}
      ${e.lehrer && nr === 0 ? `<details class="es-lehrer nur-lehrer"><summary>Hinweis für die Lehrperson</summary>${K.textZuHtml(e.lehrer)}</details>` : ''}
      <div class="st-nav"><button class="knopf st-zurueck" ${nr === 0 ? 'disabled' : ''}>‹ Zurück</button><div class="st-punkte">${e.schritte.map((x, i) => `<span class="sp ${i === nr ? 'aktiv' : ''}"></span>`).join('')}</div><button class="knopf haupt st-weiter">${letzter ? 'Zum Kapitel ›' : 'Weiter ›'}</button></div>`;
    el.hidden = false; el.scrollTop = 0; $('#station-zeigen').hidden = true;
    if (s.ansicht) fliegeZu(s.ansicht, s.flugdauer);
    bindeSchrift(el); bindeAusblenden(el);
    el.querySelector('.es-ueber').onclick = einstiegFertig;
    el.querySelector('.st-weiter').onclick = weiter; el.querySelector('.st-zurueck').onclick = zurueck;
    const ganz = el.querySelector('.es-ganz'); if (ganz) ganz.onclick = () => { el.querySelector('.es-bild').classList.remove('nah'); el.querySelector('img').alt = s.bild.alt; ganz.remove(); };
    if (s.uhr) el.querySelector('.es-start').onclick = (ev) => { ev.currentTarget.blur(); starteUhr(el.querySelector('.es-uhr'), +s.uhr); }; // blur: sonst startet die Leertaste die Uhr neu
    if (s.schaetzen) bindeSchaetzen(el.querySelector('.es-schaetzen'), s.schaetzen, nr);
    if (s.aussagen) {
      const v = vermutungen() ? vermutungen().slice() : s.aussagen.map(() => null);
      const male = () => el.querySelectorAll('.es-aussage button').forEach((b) => { const an = v[+b.closest('.es-aussage').dataset.i] === (b.dataset.w === '1'); b.classList.toggle('haupt', an); b.setAttribute('aria-pressed', an); });
      el.querySelectorAll('.es-aussage button').forEach((b) => (b.onclick = () => { v[+b.closest('.es-aussage').dataset.i] = b.dataset.w === '1'; merkeEinstieg({ v, auf: false }); male(); zeigeLoeschen(); }));
      male();
    }
    const loeschen = el.querySelector('.es-loeschen');
    if (loeschen) loeschen.onclick = () => { delete GEMERKT[thema.id]; speichereEinstieg(); zeigeEinstieg(einstiegNr); melde('Abstimmung und Tipps gelöscht – bereit für die nächste Klasse.'); };
    zeigeLoeschen();
    zeichneSeite(); zeichneZeitleiste(); merkeAdresse();
  }
  function zeigeLoeschen() { const b = $('#station .es-loeschen'); if (b) b.hidden = !GEMERKT[thema.id]; }
  /** Live-Daten fehlen, während ein Schritt offen ist, der sie braucht: Hinweis statt leerer Karte. */
  function einstiegAusfall(id) {
    const s = einstiegNr >= 0 && thema && thema.einstieg.schritte[einstiegNr];
    const p = s && s.nurMit === id && $('#station .es-ausfall'); if (p) p.hidden = false;
  }
  function starteUhr(box, sek) {
    clearInterval(einstiegUhr); uhrLaeuft = true;
    const ende = Date.now() + sek * 1000, zahl = box.querySelector('b'), knopf = box.querySelector('button');
    knopf.textContent = 'Neu starten'; box.classList.remove('um');
    einstiegUhr = setInterval(() => { const r = Math.max(0, Math.ceil((ende - Date.now()) / 1000)); zahl.textContent = r; if (!r) { clearInterval(einstiegUhr); uhrLaeuft = false; box.classList.add('um'); zahl.textContent = 'Zeit!'; } }, 200);
  }
  /** Schätzfrage: Tipps sammeln, auflösen. live = Ebenen-id (Punkte erscheinen nacheinander), ausEbene = Wert aus einer Werte-Ebene, sonst wert mit Quelle. */
  function bindeSchaetzen(form, def, schritt) {
    const lauf = einstiegLauf, erg = form.querySelector('.es-ergebnis'), feld = form.elements.zahl;
    const tipps = (((GEMERKT[thema.id] || {}).tipps || {})[schritt] || []).filter((t) => Number.isFinite(t.zahl));
    const merke = () => { merkeEinstieg({ tipps: Object.assign({}, (GEMERKT[thema.id] || {}).tipps, { [schritt]: tipps }) }); zeigeLoeschen(); };
    const knoepfe = [...form.querySelectorAll('[data-z]')];
    const ausAuswahl = (t) => !t.wer && knoepfe.some((b) => +b.dataset.z === t.zahl);
    const male = () => {
      knoepfe.forEach((b) => { const an = tipps.some((t) => ausAuswahl(t) && t.zahl === +b.dataset.z); b.classList.toggle('haupt', an); b.setAttribute('aria-pressed', an); });
      form.querySelector('.es-tipps').innerHTML = tipps.filter((t) => !ausAuswahl(t)).map((t) => `<span>${t.wer ? esc(t.wer) + ': ' : ''}<b>${esc(K.formatZahl(t.zahl))}</b></span>`).join('');
    };
    knoepfe.forEach((b) => (b.onclick = () => { // antippen = Tipp dazu, noch einmal = wieder weg
      const z = +b.dataset.z, i = tipps.findIndex((t) => ausAuswahl(t) && t.zahl === z);
      if (i >= 0) tipps.splice(i, 1); else tipps.push({ zahl: z, wer: '' });
      merke(); male();
    }));
    const dazu = () => {
      const z = K.schaetzZahl(feld.value);
      feld.classList.toggle('falsch', z == null && !!feld.value.trim());
      if (z == null) { if (feld.value.trim()) { melde('Bitte eine Zahl eingeben.', 'warn', 'schaetzen'); feld.focus(); feld.select(); } return; }
      tipps.push({ zahl: z, wer: form.elements.wer.value.trim() }); feld.value = ''; form.elements.wer.value = ''; merke(); male(); feld.focus();
    };
    form.onsubmit = (e) => { e.preventDefault(); dazu(); };
    male();
    const fertig = (w) => {
      const beste = K.besteTipps(tipps, w.wert);
      erg.innerHTML = `<strong>${esc(K.formatZahl(w.wert, w.dezimalen))}${w.einheit ? ' ' + esc(w.einheit) : ''}</strong> ${esc(w.text)}${beste.length ? `<p>Am nächsten dran: <b>${beste.map((t) => esc((t.wer ? t.wer + ' mit ' : '') + K.formatZahl(t.zahl))).join(' und ')}</b></p>` : ''}
        ${w.quelle ? `<p class="klein">Quelle: ${esc(w.quelle)}</p>` : ''}`;
    };
    const knopf = form.querySelector('.es-loesen'); if (!knopf) return; // Lösungen ausgeblendet
    knopf.onclick = () => {
      dazu(); knopf.disabled = true;
      if (!def.live) {
        const w = K.schaetzWert(def, thema.ebenen);
        if (w) fertig(w); else erg.innerHTML = '<p>Zu dieser Frage fehlen die Daten.</p>';
        return;
      }
      const z = EBENEN.get(def.live), beginn = Date.now();
      const absage = () => {
        erg.innerHTML = '<p>Die Live-Daten sind gerade nicht erreichbar. Mit „Überspringen“ geht es direkt zum Kapitel.</p>'; knopf.disabled = false;
        if (!thema.einstieg.schritte.slice(einstiegNr + 1).some((x) => !schrittEntfaellt(x))) $('#station .st-weiter').textContent = 'Zum Kapitel ›';
      };
      if (!z) { absage(); return; }
      erg.innerHTML = '<p>Daten werden geladen …</p>';
      z.versteckt = true; z.an = true; zeichneEbene(z);
      einstiegUhr = setInterval(() => {
        if (lauf !== einstiegLauf) return;
        if (!z.ladeFehler && (!z.ladeZeit || !z.quelle)) { if (Date.now() - beginn < 15000) return; z.ladeFehler = 'keine Antwort'; }
        clearInterval(einstiegUhr);
        if (z.ladeFehler) { const f = z.ladeFehler; z.an = false; z.abruf++; zeichneEbene(z); z.ladeFehler = f; z.versteckt = false; absage(); return; }
        const punkte = [...z.quelle.entities.values].reverse(); let i = 0; // Quelle liefert die neuesten zuerst → älteste zuerst zeigen
        const proBild = Math.max(1, Math.ceil(punkte.length / 70));
        einstiegUhr = setInterval(() => {
          for (let j = 0; j < proBild && i < punkte.length; j++) punkte[i++].show = true;
          erg.innerHTML = `<strong>${i}</strong>`; neu();
          if (i >= punkte.length) { clearInterval(einstiegUhr); zeigeVersteckte(z); fertig({ wert: punkte.length, einheit: def.einheit, text: def.text || '', quelle: def.quelle }); }
        }, 100);
      }, 100);
    };
  }
  /** Rückblick auf die Behauptungen vom Einstieg – steht bei „Ins Heft“. Die Erklärung ist neutral, nur das Zeichen für die Vermutung ist farbig. */
  function rueckblickHtml() {
    const aussagen = aussagenVon(thema), v = vermutungen();
    if (!aussagen || (!v && modus.loesungAus)) return '';
    const auf = aufgeloest() && !modus.loesungAus, z = K.rueckblickZaehlung(aussagen, v);
    const zeichen = (a, i) => (v && v[i] != null ? (v[i] === a.stimmt ? '<span class="es-zeichen gut">✓ richtig vermutet</span>' : '<span class="es-zeichen schlecht">✗ anders vermutet</span>') : '');
    return `<div class="es-rueck"><span class="es-rueck-kopf">${v ? 'Stimmt das? Eure Vermutung vom Anfang' : 'Stimmt das?'}</span>
      ${aussagen.map((a, i) => `<div class="es-rueck-satz"><p>${K.textZuHtml(a.text).replace(/^<p>|<\/p>$/g, '')}${v && v[i] != null ? ` <em>Eure Antwort: ${v[i] ? 'stimmt' : 'stimmt nicht'}.</em>` : ''}</p>${auf ? `<p class="es-erklaerung">${zeichen(a, i)}<b>${a.stimmt ? 'Stimmt.' : 'Stimmt nicht.'}</b> ${esc(a.erklaerung)}</p>` : ''}</div>`).join('')}
      ${auf ? (z.abgegeben ? `<p class="es-treffer">${z.richtig} von ${z.abgegeben} ${z.abgegeben === 1 ? 'Vermutung' : 'Vermutungen'} richtig${z.ohne ? ` (${z.ohne} ${z.ohne === 1 ? 'Aussage' : 'Aussagen'} ohne Vermutung)` : ''}.</p>` : '')
        : modus.loesungAus ? `<p class="es-spaeter">${SPAETER}</p>` : '<button class="knopf haupt es-auf">Auflösen</button>'}</div>`;
  }
  const weiter = () => (einstiegNr >= 0 ? zeigeEinstieg(einstiegNr + 1) : zeigeStation(stationNr + 1));
  const zurueck = () => {
    if (einstiegNr >= 0) { if (einstiegNr > 0) zeigeEinstieg(einstiegNr - 1); }
    else if (stationNr === 0 && thema.einstieg && einstiegeAn()) { einstiegNr = thema.einstieg.schritte.length; zeigeEinstieg(einstiegNr - 1); } // rückwärts: fehlende Schritte nach vorne überspringen
    else zeigeStation(stationNr - 1);
  };
  // Schriftgröße der Stationskarte (Beamer): wird gemerkt
  const schriftKnoepfe = () => '<span class="st-schrift"><button data-f="-1" title="Schrift kleiner" aria-label="Schrift kleiner">A−</button><button data-f="1" title="Schrift größer" aria-label="Schrift größer">A+</button></span>';
  // Am Beamer (Präsentationsmodus) beginnt die Schrift größer, solange nichts eingestellt ist.
  const stSchrift = () => einst.stSchrift || (document.body.classList.contains('praesentation') ? 1.3 : 1);
  const setzeSchrift = () => $('#station').style.setProperty('--st-groesse', stSchrift());
  function bindeAusblenden(el) { el.querySelector('.st-zu').onclick = () => karteSichtbar(false); }
  function karteSichtbar(an) { const z = $('#station-zeigen'); $('#station').hidden = !an; z.textContent = einstiegNr >= 0 ? 'Einstieg zeigen' : 'Station zeigen'; z.hidden = an; }
  function bindeSchrift(el) {
    setzeSchrift();
    el.querySelectorAll('.st-schrift button').forEach((b) => (b.onclick = () => { einst.stSchrift = Math.max(0.8, Math.min(1.8, Math.round((stSchrift() + 0.1 * +b.dataset.f) * 10) / 10)); speichereEinst(); setzeSchrift(); }));
  }
  function setzeStationsEbenen(ids) {
    for (const [id, z] of EBENEN) if (!z.def.eigen && !z.def.zusatz) { const soll = ids.includes(id); if (z.an !== soll) { z.an = soll; zeichneEbene(z); } }
  }

  function zeigeStation(nr) {
    if (!thema || !thema.stationen) return;
    const n = thema.stationen.length, ziel = Math.max(0, Math.min(n - 1, nr)), s = thema.stationen[ziel];
    raeumeEinstieg(!!s.grundkarte);
    stationNr = ziel;
    einst.zuletzt = { id: thema.id, nr: stationNr }; speichereEinst();
    if (s.ebenen) setzeStationsEbenen(s.ebenen);
    if (s.jahr != null) for (const z of EBENEN.values()) if (z.def.art === 'jahre' && z.an) setzeJahr(z.def.id, s.jahr);
    if (s.markiere) zeichneUmriss(umrisse.markiert, s.markiere, '#4dd0ff', 3.5); else umrisse.markiert.removeAll();
    // Grundkarte nur für diese Station umstellen; danach gilt wieder die eigene Wahl
    if (s.grundkarte && s.grundkarte !== einst.basis) { basisVorEinstieg = basisVorEinstieg || einst.basis; setzeGrundkarte(s.grundkarte); }
    schliesseInfo();
    const el = $('#station');
    const punkte = thema.stationen.map((x, i) => `<button class="sp ${i === stationNr ? 'aktiv' : ''}" data-nr="${i}" title="${esc(x.titel)}" aria-label="Station ${i + 1}"></button>`).join('');
    el.innerHTML = `
      <div class="st-kopf"><span class="st-nr">Station ${stationNr + 1} von ${n}</span>${schriftKnoepfe()}${thema.heft && !s.heft ? '<button class="knopf klein st-heftseite" title="Heftseite zeigen (H)">Heftseite</button>' : ''}<button class="st-zu" title="Station ausblenden (S)" aria-label="ausblenden">–</button></div>
      <h2>${esc(s.titel)}</h2>
      <div class="st-text">${K.textZuHtml(s.text)}</div>
      ${s.frage ? `<div class="st-frage"><span>Frage an die Klasse</span>${K.textZuHtml(s.frage)}</div>` : ''}
      ${s.aufgabe ? `<div class="st-aufgabe"><span>Aufgabe</span>${K.textZuHtml(s.aufgabe)}</div>` : ''}
      ${s.loesung && !modus.loesungAus ? `<details class="st-loesung"><summary>Lösung zeigen</summary>${K.textZuHtml(s.loesung)}</details>` : ''}
      ${s.quiz ? `<button class="knopf haupt st-quiz">Quiz starten: ${esc(s.quiz.titel)}</button>` : ''}
      ${s.heft ? rueckblickHtml() : ''}
      ${thema.kapitel && thema.ziele && s.heft ? `<div class="st-ziele"><span>Das kann ich jetzt</span><ul>${thema.ziele.map((z) => `<li>${esc(z)}</li>`).join('')}</ul></div>` : ''}
      <div class="st-nav"><button class="knopf st-zurueck" ${stationNr === 0 && !(thema.einstieg && einstiegeAn()) ? 'disabled' : ''}>‹ Zurück</button><div class="st-punkte">${punkte}</div>${s.heft ? '<button class="knopf haupt st-heft" title="Heftseite groß zeigen (H)">Heftseite zeigen</button>' : `<button class="knopf haupt st-weiter" ${stationNr === n - 1 ? 'disabled' : ''}>Weiter ›</button>`}</div>`;
    el.hidden = false; $('#station-zeigen').hidden = true;
    if (s.ansicht) fliegeZu(s.ansicht, s.flugdauer);
    el.querySelector('.st-zurueck').onclick = zurueck;
    const vor = el.querySelector('.st-weiter'); if (vor) vor.onclick = weiter;
    bindeSchrift(el); bindeAusblenden(el);
    const hs = el.querySelector('.st-heftseite'); if (hs) hs.onclick = () => zeigeHeft(thema);
    const auf = el.querySelector('.es-auf'); if (auf) auf.onclick = () => { merkeEinstieg({ auf: true }); el.querySelector('.es-rueck').outerHTML = rueckblickHtml(); };
    el.querySelectorAll('.sp').forEach((b) => (b.onclick = () => zeigeStation(+b.dataset.nr)));
    const q = el.querySelector('.st-quiz'); if (q) q.onclick = () => starteQuiz(s.quiz);
    const hb = el.querySelector('.st-heft'); if (hb) hb.onclick = () => zeigeHeft(thema);
    // Hat die Klasse am Anfang abgestimmt, kommt zuerst die Auflösung; sonst geht die Heftseite gleich auf.
    if (s.heft && !(vermutungen() && !aufgeloest())) zeigeHeft(thema); else schliesseHeft();
    zeichneSeite(); zeichneZeitleiste(); merkeAdresse();
  }

  // Heftseite: Abschluss eines Kapitels zum Abschreiben (groß, hell, druckbar)
  function zeigeHeft(t, art) {
    if (!t || !t.heft) return;
    let el = $('#heft');
    // Fehlt das Element (z. B. kurz nach einem Update noch altes Geoatlas.html im Zwischenspeicher), wird es angelegt.
    if (!el) { el = document.createElement('div'); el.id = 'heft'; el.className = 'heft'; el.hidden = true; document.body.appendChild(el); }
    const groesse = einst.heftGroesse || 1;
    const blatt = blattVon(t);
    if ((art === 'blatt' || art === 'blattloesung') && !blatt) art = 'text';
    if (art === 'blattloesung' && (modus.schueler || modus.loesungAus)) art = 'blatt';
    const istBlatt = art === 'blatt' || art === 'blattloesung';
    el.style.setProperty('--heft-groesse', groesse);
    el.innerHTML = `<div class="heft-leiste">
        <span>Ins Heft</span>
        <div class="heft-art">${[['text', 'Heftseite'], ['luecken', 'Lückentext']].concat(blatt ? [['blatt', 'Arbeitsblatt']] : [], modus.schueler || modus.loesungAus ? [] : [['loesung', 'Lösung']]).map(([w, n]) => `<button data-art="${w}" class="${w === (art || 'text') || (w === 'loesung' && art === 'blattloesung') || (w === 'blatt' && art === 'blattloesung') ? 'aktiv' : ''}">${n}</button>`).join('')}</div>
        <button class="knopf klein heft-kleiner" title="Schrift kleiner" aria-label="Schrift kleiner">A−</button>
        <button class="knopf klein heft-groesser" title="Schrift größer" aria-label="Schrift größer">A+</button>
        <button class="knopf klein heft-drucken nur-lehrer" title="Drucken oder als PDF speichern">Drucken</button>
        <button class="knopf klein heft-zu" title="Schließen (Esc)" aria-label="Schließen">✕</button></div>
      <article class="heft-blatt${istBlatt ? ' ist-arbeitsblatt' : ''}">${istBlatt ? K.arbeitsblattHtml(Object.assign({}, t, { arbeitsblatt: blatt }), art === 'blattloesung') : K.heftHtml(t, art)}</article>`;
    el.hidden = false; document.body.classList.add('heft-offen');
    const stelle = (f) => { einst.heftGroesse = Math.max(0.7, Math.min(1.8, Math.round((einst.heftGroesse || 1) * f * 100) / 100)); speichereEinst(); el.style.setProperty('--heft-groesse', einst.heftGroesse); };
    el.querySelector('.heft-kleiner').onclick = () => stelle(1 / 1.12);
    el.querySelector('.heft-groesser').onclick = () => stelle(1.12);
    el.querySelector('.heft-drucken').onclick = () => window.print();
    // „Lösung“ zeigt die Lösung dessen, was gerade offen ist: Lückentext oder Arbeitsblatt
    el.querySelectorAll('[data-art]').forEach((b) => (b.onclick = () => zeigeHeft(t, b.dataset.art === 'loesung' && istBlatt ? 'blattloesung' : b.dataset.art)));
    el.querySelector('.heft-zu').onclick = schliesseHeft;
    el.scrollTop = 0;
  }
  /** Arbeitsblatt eines Kapitels (Feld „arbeitsblatt“) oder eines Themas (themen/arbeitsblaetter.js). */
  function blattVon(t) { const b = t && (t.arbeitsblatt || (G.themenBlaetter || {})[t.id]); return b && Array.isArray(b.aufgaben) && b.aufgaben.length ? b : null; }
  const heftOffen = () => { const el = $('#heft'); return !!el && !el.hidden; };
  function schliesseHeft() { const el = $('#heft'); if (el && !el.hidden) { el.hidden = true; el.innerHTML = ''; document.body.classList.remove('heft-offen'); } }
  /** ansicht: 'europa' | {lon,lat,hoehe,kurs,neigung} | {land:'AUT'} | {laender:[…]} */
  function fliegeZu(a, dauer) {
    if (typeof a === 'string') a = K.ANSICHTEN[a] || K.ANSICHTEN.welt;
    if (!a) return;
    const zeit = dauer != null ? dauer : 2.2;
    if (a.land || a.laender) {
      const boxen = (a.laender || [a.land]).map((i) => NACH_CODE.get(i)).filter(Boolean).map(K.hauptBox);
      if (!boxen.length) return;
      const b = [Math.min(...boxen.map((x) => x[0])), Math.min(...boxen.map((x) => x[1])), Math.max(...boxen.map((x) => x[2])), Math.max(...boxen.map((x) => x[3]))];
      const pad = Math.max(0.3, (b[2] - b[0]) * 0.25, (b[3] - b[1]) * 0.25);
      // unten mehr Rand, damit die Stationskarte das Land nicht verdeckt
      const unten = $('#station').hidden ? pad : pad + (b[3] - b[1]) * 0.9;
      viewer.camera.flyTo({ destination: C.Rectangle.fromDegrees(Math.max(-180, b[0] - pad), Math.max(-89, b[1] - unten), Math.min(180, b[2] + pad), Math.min(89, b[3] + pad)), duration: zeit });
      return;
    }
    viewer.camera.flyTo({ destination: C.Cartesian3.fromDegrees(a.lon, a.lat, a.hoehe || 1000000),
      orientation: { heading: C.Math.toRadians(a.kurs || 0), pitch: C.Math.toRadians(a.neigung != null ? a.neigung : -90), roll: 0 }, duration: zeit });
  }
  function merkeAdresse() {
    const h = K.adressTeil({ thema: thema && thema.id, station: stationNr + 1, frei: !thema, schueler: modus.schueler, loesungAus: modus.loesungAus, einstiegAus: modus.einstiegAus });
    try { history.replaceState(null, '', h || location.pathname); } catch (e) { /* file:// in manchen Browsern */ }
  }

  // ---------- 7 Zeitleiste ----------
  let abspielen = null;
  function zeitEbene() { return [...EBENEN.values()].find((z) => z.def.art === 'jahre' && z.an); }
  function zeichneZeitleiste() {
    const z = zeitEbene(), el = $('#zeitleiste');
    if (!z) { el.hidden = true; stoppeAbspielen(); return; }
    const [von, bis] = z.def.bereich;
    el.innerHTML = `<button class="knopf rund zl-play" title="Abspielen">▶</button>
      <div class="zl-mitte"><div class="zl-titel">${esc(z.def.titel)}</div>
      <input type="range" min="${von}" max="${bis}" step="1" value="${z.jahr}" aria-label="Jahr">
      <div class="zl-skala"><span>${von}</span><span>${bis}</span></div></div>
      <div class="zl-jahr"><b></b><small></small></div>`;
    el.hidden = false;
    const r = el.querySelector('input');
    let t = null;
    r.oninput = () => { el.querySelector('.zl-jahr b').textContent = r.value; clearTimeout(t); t = setTimeout(() => setzeJahr(z.def.id, +r.value), 60); };
    el.querySelector('.zl-play').onclick = () => (abspielen ? stoppeAbspielen() : starteAbspielen(z));
    zeichneZeitleisteWerte();
  }
  function zeichneZeitleisteWerte() {
    const z = zeitEbene(), el = $('#zeitleiste'); if (!z || el.hidden) return;
    const r = el.querySelector('input'); if (r) r.value = z.jahr;
    el.querySelector('.zl-jahr b').textContent = z.jahr;
    const meldung = K.zeitMeldung(z.def.bereich, z.jahr);
    const anzahl = Object.values(z.def.laender).filter((e) => !e.teil && K.giltImJahr(e, z.jahr)).length;
    el.querySelector('.zl-jahr small').textContent = meldung || `${anzahl} ${z.def.zaehlText || 'Länder'}`;
  }
  function starteAbspielen(z) {
    const [von, bis] = z.def.bereich;
    if (z.jahr >= bis) setzeJahr(z.def.id, von);
    $('#zeitleiste .zl-play').textContent = '❚❚';
    const schritt = () => {
      if (!abspielen) return;
      const naechst = z.jahr + 1;
      if (naechst > bis || !z.an) return stoppeAbspielen();
      setzeJahr(z.def.id, naechst);
      const wechsel = Object.values(z.def.laender).some((e) => e.von === naechst || e.bis === naechst);
      abspielen = setTimeout(schritt, wechsel ? 1600 : 220);
    };
    abspielen = setTimeout(schritt, 400);
  }
  function stoppeAbspielen() { clearTimeout(abspielen); abspielen = null; const b = $('#zeitleiste .zl-play'); if (b) b.textContent = '▶'; }

  // ---------- 8 Auswahl & Info ----------
  let auswahlIso = null;
  const KONTINENTE = { Europe: 'Europa', Asia: 'Asien', Africa: 'Afrika', 'North America': 'Nordamerika', 'South America': 'Südamerika', Oceania: 'Ozeanien', Antarctica: 'Antarktis', 'Seven seas (open ocean)': 'Ozean' };
  function ortAus(pos) {
    const ray = viewer.camera.getPickRay(pos);
    const p = (ray && scene.globe.pick(ray, scene)) || viewer.camera.pickEllipsoid(pos, scene.globe.ellipsoid);
    if (!p) return null;
    const c = C.Cartographic.fromCartesian(p);
    return [C.Math.toDegrees(c.longitude), C.Math.toDegrees(c.latitude)];
  }
  function ebenenWerteFuer(iso) {
    const zeilen = [];
    for (const z of EBENEN.values()) {
      if (!z.an) continue;
      const d = z.def;
      let text = null;
      if (d.info) { try { text = d.info(iso, z.jahr); } catch (e) { text = null; } }
      else if (d.art === 'gruppen') { const g = d.gruppen.find((x) => x.laender.includes(iso)); text = g ? g.text : null; }
      else if (d.art === 'werte') { const v = K.wertVon(d.werte[iso]); text = v && v.wert != null ? `${K.formatZahl(v.wert, d.dezimalen)} ${d.einheit || ''}${v.jahr ? ` (${v.jahr})` : ''}` : 'keine Daten'; }
      else if (d.art === 'jahre') { const e = d.laender[iso]; text = e ? (e.bis ? `${e.von} bis ${e.bis}` : `seit ${e.von}`) : null; }
      if (text) zeilen.push({ titel: d.kurz || d.titel, text, def: d });
    }
    return zeilen;
  }
  function sektorBalken(iso) {
    if (!WB) return '';
    const a = K.wertVon(WB['SL.AGR.EMPL.ZS'].werte[iso]), i = K.wertVon(WB['SL.IND.EMPL.ZS'].werte[iso]), s = K.wertVon(WB['SL.SRV.EMPL.ZS'].werte[iso]);
    if (!a || !i || !s) return '';
    const teil = (v, cls, name) => `<div class="sb ${cls}" style="flex:${v.wert}" title="${name}: ${K.formatZahl(v.wert)} %">${v.wert >= 9 ? K.formatZahl(v.wert, 0) + ' %' : ''}</div>`;
    return `<div class="sektoren"><div class="ik-titel">Beschäftigte nach Wirtschaftssektoren (${a.jahr})</div>
      <div class="sbalken">${teil(a, 's1', 'Landwirtschaft')}${teil(i, 's2', 'Industrie')}${teil(s, 's3', 'Dienstleistungen')}</div>
      <div class="slegende"><span><i class="s1"></i>Landwirtschaft ${K.formatZahl(a.wert)} %</span><span><i class="s2"></i>Industrie ${K.formatZahl(i.wert)} %</span><span><i class="s3"></i>Dienstleistungen ${K.formatZahl(s.wert)} %</span></div>
      <div class="quelle-klein">Weltbank/ILO, modellierte Schätzung</div></div>`;
  }
  function zeigeLandInfo(iso) {
    const l = NACH_ISO.get(iso); if (!l) return;
    auswahlIso = iso;
    zeichneUmriss(umrisse.auswahl, [iso], '#ffd54f', 3);
    const bev = WB && K.wertVon(WB['SP.POP.TOTL'].werte[iso]);
    const bip = WB && K.wertVon(WB['NY.GDP.PCAP.PP.CD'].werte[iso]);
    const werte = ebenenWerteFuer(iso);
    const quellen = new Map([[D.laender.quelle.name, D.laender]]);
    werte.forEach((w) => w.def.quelle && quellen.set(w.def.quelle.name, w.def));
    if (WB) quellen.set(D.weltbank.quelle.name, D.weltbank);
    let fakten = []; try { fakten = K.landFakten(iso, D); } catch (e) { fakten = []; }
    if (fakten.length && D.laenderfakten) quellen.set(D.laenderfakten.quelle.name, D.laenderfakten);
    const alt = $('#info'), rollen = alt && !alt.hidden && alt.dataset.iso === iso ? alt.scrollTop : 0;
    const typHinweis = l.typ && !/Sovereign/.test(l.typ) ? `<p class="hinweis">Laut Natural Earth: ${esc(l.typ === 'Dependency' ? 'abhängiges Gebiet' : l.typ === 'Disputed' ? 'umstrittenes Gebiet' : l.typ === 'Indeterminate' ? 'Status unbestimmt' : 'Land')}${l.souveraen && l.souveraen !== l.name_en ? ', zugeordnet zu ' + esc(l.souveraen) : ''}.</p>` : '';
    zeigeInfo(`
      <div class="ik-kopf"><h2>${esc(l.name)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      ${werte.length ? `<div class="ik-thema">${werte.map((w) => `<div class="ik-zeile hervor"><span>${esc(w.titel)}</span><b>${esc(w.text)}</b></div>`).join('')}</div>` : ''}
      <div class="ik-zeile"><span>Hauptstadt</span><b>${esc(l.hauptstadt || '–')}</b></div>
      <div class="ik-zeile"><span>Kontinent</span><b>${esc(KONTINENTE[l.kontinent] || l.kontinent || '–')}</b></div>
      ${bev ? `<div class="ik-zeile"><span>Einwohner (${bev.jahr})</span><b>${K.formatZahl(bev.wert / 1e6, bev.wert < 1e6 ? 2 : 1)} Mio.</b></div>` : ''}
      ${bip ? `<div class="ik-zeile"><span>BIP pro Kopf, KKP (${bip.jahr})</span><b>${K.formatZahl(bip.wert, 0)} int. $</b></div>` : ''}
      ${typHinweis}
      ${sektorBalken(iso)}
      ${faktenHtml(fakten, iso)}
      <details class="ik-quellen"><summary>Quellen</summary>${[...quellen.values()].map((q) => `<p>${quelleHtml(q)}</p>`).join('')}
        <p class="klein">Länderwerte gelten für das ganze Land, nicht für einzelne Regionen.</p></details>
      <div class="ik-knoepfe"><button class="knopf klein ik-flieg">Hinfliegen</button>${EBENEN.has('fakt') ? '<button class="knopf klein ik-welt">Ganze Welt zeigen</button><button class="knopf klein ik-karteweg">Karte ausblenden</button>' : ''}</div>`);
    const el = $('#info'); el.dataset.iso = iso; el.scrollTop = rollen;
    el.querySelector('.ik-flieg').onclick = () => fliegeZu({ land: iso });
    const welt = el.querySelector('.ik-welt'); if (welt) welt.onclick = () => fliegeZu('welt');
    const weg = el.querySelector('.ik-karteweg'); if (weg) weg.onclick = () => zeigeFakt(EBENEN.get('fakt').def.fakt);
    el.querySelectorAll('.ik-gruppe').forEach((d) => (d.ontoggle = () => { einst.faktenOffen = Object.assign({}, einst.faktenOffen, { [d.dataset.g]: d.open }); speichereEinst(); }));
    el.querySelectorAll('[data-fakt]').forEach((b) => (b.onclick = () => zeigeFakt(b.dataset.fakt)));
    el.querySelectorAll('[data-land]').forEach((b) => (b.onclick = () => { zeigeLandInfo(b.dataset.land); fliegeZu({ land: b.dataset.land }); }));
  }
  /** Vier Aufklappbereiche im Länder-Steckbrief. Jeder Wert mit „Karte“ lässt sich sofort auf dem Globus zeigen. */
  function faktenHtml(gruppen, iso) {
    if (!gruppen.length) return '';
    const an = EBENEN.has('fakt') ? EBENEN.get('fakt').def.fakt : null, offen = einst.faktenOffen || {};
    const at = iso !== 'AUT' && NACH_ISO.has('AUT');
    const karte = (schl, text) => (schl ? `<button class="fk-karte${an === schl ? ' aktiv' : ''}" data-fakt="${esc(schl)}" aria-pressed="${an === schl}" title="Auf dem Globus zeigen">${text || 'Karte'}</button>` : '');
    const zeile = (z) => {
      if (z.art === 'zahl') {
        let marke = '';
        if (at) { const q = z.schluessel.split(':'), w = q[0] === 'wb' ? WB && WB[q[1]] && WB[q[1]].werte : D.laenderfakten.felder[q[1]].werte, r = w && K.faktRang(w, 'AUT'); if (r) marke = `<i class="at" style="left:${Math.round(r.lage * 100)}%"></i>`; }
        return `<div class="fk-zeile"><div class="fk-kopf"><span>${esc(z.titel)}${z.jahr ? ` <small>(${z.jahr})</small>` : ''}</span><b>${esc(z.text)}</b></div>
          <div class="fk-fuss"><div class="fk-lage" title="Lage zwischen dem kleinsten und dem größten Wert aller Länder">${marke}<i style="left:${Math.round(z.lage * 100)}%"></i></div><small>Rang ${z.rang} von ${z.von}</small>${karte(z.schluessel)}</div></div>`;
      }
      if (z.art === 'text') return `<div class="fk-zeile"><div class="fk-kopf"><span>${esc(z.titel)}</span><b>${esc(z.text)}</b></div>${z.schluessel ? `<div class="fk-fuss"><span></span>${karte(z.schluessel)}</div>` : ''}</div>`;
      if (z.art === 'chips') return `<div class="fk-zeile"><div class="fk-kopf"><span>${esc(z.titel)} <small>(Stichworte laut Quelle)</small></span></div><div class="fk-chips">${z.chips.map((c) => karte(c.schluessel, esc(c.text))).join('')}</div></div>`;
      if (z.art === 'laender') return `<div class="fk-zeile"><div class="fk-kopf"><span>${esc(z.titel)}</span>${karte(z.schluessel)}</div><div class="fk-chips">${z.laender.map((l) => `<button class="fk-land" data-land="${esc(l.iso)}" title="Steckbrief öffnen">${esc(l.name)} <small>${esc(l.zusatz)}</small></button>`).join('')}</div></div>`;
      if (z.art === 'balken') {
        const summe = z.teile.reduce((a, t) => a + t.wert, 0) || 1;
        return `<div class="fk-zeile"><div class="ik-titel">${esc(z.titel)}${z.jahr ? ` (${z.jahr})` : ''}</div>
          <div class="sbalken">${z.teile.map((t) => `<div class="sb" style="flex:${t.wert / summe};background:${esc(t.farbe)}" title="${esc(t.titel)}: ${K.formatZahl(t.wert)} %">${t.wert / summe >= 0.12 ? K.formatZahl(t.wert, 0) + ' %' : ''}</div>`).join('')}</div>
          <div class="fk-chips">${z.teile.map((t) => `<button class="fk-karte fk-teil${an === t.schluessel ? ' aktiv' : ''}" data-fakt="${esc(t.schluessel)}" aria-pressed="${an === t.schluessel}" title="Auf dem Globus zeigen"><i style="background:${esc(t.farbe)}"></i>${esc(t.titel)} ${K.formatZahl(t.wert)} %</button>`).join('')}</div>
          ${z.hinweis ? `<div class="quelle-klein">${esc(z.hinweis)}</div>` : ''}</div>`;
      }
      return '';
    };
    return `<div class="ik-fakten"><div class="ik-titel">Mehr über dieses Land – aufklappen und mit „Karte“ auf dem Globus zeigen</div>
      ${gruppen.map((g) => `<details class="ik-gruppe" data-g="${esc(g.id)}" ${offen[g.id] ? 'open' : ''}><summary><b>${esc(g.titel)}</b><small>${esc(g.fach)}</small></summary>
        <p class="fk-frage">${esc(g.frage)}</p>${at && g.zeilen.some((z) => z.art === 'zahl') ? '<p class="fk-erklaerung"><i class="hier"></i>dieses Land <i class="at"></i>Österreich</p>' : ''}${g.zeilen.map(zeile).join('')}</details>`).join('')}</div>`;
  }
  /** Fakt aus dem Steckbrief als Karte: ein- und wieder ausschalten. Es gibt immer nur eine solche Karte. */
  function zeigeFakt(schl) {
    const alt = EBENEN.get('fakt'), war = alt && alt.def.fakt;
    if (alt) { entferneDarstellung(alt); EBENEN.delete('fakt'); }
    if (war !== schl) {
      let def = null; try { def = K.faktEbene(schl, D); } catch (e) { def = null; }
      if (!def) melde('Dazu gibt es keine Karte.');
      else { const z = baueEbene(Object.assign({}, def, { zusatz: true })); z.an = true; zeichneEbene(z); melde(`Karte: ${def.titel}. Tippe weitere Länder an, um zu vergleichen.`, '', 'fakt'); }
    }
    zeichneSeite(); zeichneZeitleiste();
    if (auswahlIso) zeigeLandInfo(auswahlIso); else neu();
  }
  function quelleHtml(q) {
    const s = q.quelle || q;
    const name = s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name || 'Quelle unbekannt');
    return `${name}${s.lizenz ? ` (${esc(s.lizenz)})` : ''}${q.stand ? ` · Stand: ${esc(q.stand)}` : ''}${q.genauigkeit ? ` · ${esc(q.genauigkeit)}` : ''}`;
  }
  function punktInfo(def, p, z) {
    return `<div class="ik-kopf"><h2>${esc(p.name)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      ${p.ort ? `<div class="ik-unter">${esc(p.ort)}</div>` : ''}
      ${p.text ? `<div class="ik-text">${K.textZuHtml(p.text)}</div>` : ''}
      ${p.datum ? `<div class="ik-zeile"><span>Datum</span><b>${esc(p.datum)}</b></div>` : ''}
      ${p.link ? `<p><a href="${esc(p.link)}" target="_blank" rel="noopener">Quelle öffnen ↗</a></p>` : ''}
      <div class="ik-zeile"><span>Inhaltstyp</span><b>${esc(p.inhaltstyp || def.inhaltstyp || 'nicht angegeben')}</b></div>
      <details class="ik-quellen" open><summary>Quelle der Ebene</summary><p>${quelleHtml(def)}</p>${z && z.ladeZeit ? `<p>Live abgerufen: ${z.ladeZeit.toLocaleString('de-AT')}</p>` : ''}${def.hinweis ? `<p class="klein">${esc(def.hinweis)}</p>` : ''}</details>
      <div class="ik-knoepfe"><button class="knopf klein" onclick="Geoatlas.fliegeZu({lon:${+p.lon},lat:${+p.lat},hoehe:40000})">Näher heran</button></div>`;
  }
  function linienInfo(def, li) {
    return `<div class="ik-kopf"><h2>${esc(li.name)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      ${li.text ? `<div class="ik-text">${K.textZuHtml(li.text)}</div>` : ''}
      ${li.schematisch ? '<p class="hinweis">Schematische Linie: zeigt eine Verbindung, nicht den echten Verlauf, keine Mengen.</p>' : ''}
      <details class="ik-quellen" open><summary>Quelle der Ebene</summary><p>${quelleHtml(def)}</p>${def.hinweis ? `<p class="klein">${esc(def.hinweis)}</p>` : ''}</details>`;
  }
  function geojsonInfo(def, e) {
    const props = e.properties ? e.properties.getValue(C.JulianDate.now()) : {};
    const zeilen = Object.entries(props || {}).slice(0, 14).map(([k, v]) => `<div class="ik-zeile"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
    return `<div class="ik-kopf"><h2>${esc(props.name || props.titel || props.NAME || def.titel)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>${zeilen}
      <details class="ik-quellen" open><summary>Quelle der Ebene</summary><p>${quelleHtml(def)}</p></details>`;
  }
  function zeigeInfo(html) {
    schliesseWerkzeugMenue();
    const el = $('#info'); el.innerHTML = html; el.hidden = false;
    el.querySelector('.ik-zu').onclick = schliesseInfo;
  }
  function schliesseInfo() { $('#info').hidden = true; auswahlIso = null; umrisse.auswahl.removeAll(); neu(); }

  // Klick und Hover auf dem Globus
  const handler = new C.ScreenSpaceEventHandler(scene.canvas);
  handler.setInputAction((ev) => klick(ev.position), C.ScreenSpaceEventType.LEFT_CLICK);
  handler.setInputAction(() => { if (werkzeug && werkzeug.art === 'linie') beendeLinie(); }, C.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);
  let hoverPlan = null, letzteMaus = null;
  handler.setInputAction((ev) => { letzteMaus = ev.endPosition; if (!hoverPlan) hoverPlan = requestAnimationFrame(hover); }, C.ScreenSpaceEventType.MOUSE_MOVE);
  scene.canvas.addEventListener('mouseleave', () => { $('#tooltip').hidden = true; umrisse.hover.removeAll(); hoverIso = null; neu(); });

  let hoverIso = null;
  function hover() {
    hoverPlan = null;
    const tip = $('#tooltip');
    if (!letzteMaus || quiz || raetsel || beruehrung) { tip.hidden = true; return; }
    const ort = ortAus(letzteMaus);
    const l = ort && (regionAn(ort) || K.landAn(ort[0], ort[1], LAENDER));
    if (werkzeug) { tip.hidden = true; return; }
    if (!l) { tip.hidden = true; if (hoverIso) { umrisse.hover.removeAll(); hoverIso = null; neu(); } return; }
    if (l.iso !== hoverIso) { hoverIso = l.iso; zeichneUmriss(umrisse.hover, [l.iso], 'rgba(255,255,255,0.9)', 2); }
    const w = ebenenWerteFuer(l.iso)[0];
    tip.innerHTML = `<b>${esc(l.name)}</b>${w ? `<span>${esc(w.text)}</span>` : ''}`;
    tip.style.left = letzteMaus.x + 16 + 'px'; tip.style.top = letzteMaus.y + 14 + 'px';
    tip.hidden = false;
  }

  function klick(pos) {
    const ort = ortAus(pos);
    if (quiz) { if (ort) quizKlick(ort); return; }
    if (werkzeug) { if (ort) werkzeugKlick(ort); return; }
    if (raetsel) { melde('Erst raten – die Auflösung kommt gleich.', '', 'raetsel'); return; }
    const p = scene.pick(pos);
    if (p && p.id) {
      if (p.id instanceof C.Entity && infoFuer.has(p.id.id)) { schliesseInfo(); zeigeInfo(infoFuer.get(p.id.id)()); return; }
      if (p.id.typ === 'stadt') { zeigeStadt(p.id.ort); return; }
      if (p.id.typ === 'land') { zeigeLandInfo(p.id.iso); return; }
    }
    const r = ort && regionAn(ort);
    if (r) { zeigeRegionInfo(r); return; }
    const l = ort && K.landAn(ort[0], ort[1], LAENDER);
    if (l) zeigeLandInfo(l.iso); else schliesseInfo();
  }
  /** Bundesland o. Ä. unter dem Mauszeiger, falls gerade eine regionale Ebene sichtbar ist. */
  function regionAn(ort) {
    for (const z of EBENEN.values()) {
      if (!z.an || !istRegional(z.def)) continue;
      const g = K.landAn(ort[0], ort[1], gebieteVon(z.def));
      if (g) return g;
    }
    return null;
  }
  /** Eckdaten eines Bundeslands oder Bezirks aus daten/oesterreich.js – immer sichtbar, unabhängig von der Ebene. */
  function eckdaten(g) {
    const oe = D.oesterreich; if (!oe) return '';
    const art = gebietsArt(g);
    const quelle = art === 'bezirke' ? oe.bezirkWerte : art === 'bundeslaender' ? oe.werte : null;
    if (!quelle) return '';
    const zeilen = (art === 'bezirke' ? ['einwohner', 'flaeche', 'dichte', 'veraenderung', 'gemeinden'] : ['bevoelkerung', 'flaeche', 'dichte', 'bip_kks', 'arbeitslos'])
      .filter((k) => quelle[k] && quelle[k].werte[g.iso]).map((k) => {
        const m = quelle[k], v = m.werte[g.iso][0];
        const t = k === 'veraenderung' ? (v > 0 ? '+' : '') + K.formatZahl(v, 1) + ' %' : K.formatZahl(v, k === 'dichte' || k === 'arbeitslos' ? 1 : 0) + ' ' + (m.einheit === 'Personen' ? '' : m.einheit);
        return `<div class="ik-zeile"><span>${esc(m.titel.replace(/ \(.*\)$/, ''))}${m.von ? '' : ` (${m.jahr})`}</span><b>${esc(t.trim())}</b></div>`;
      });
    if (art === 'bezirke') zeilen.unshift(`<div class="ik-zeile"><span>Art</span><b>${g.statutarstadt ? 'Stadt mit eigenem Statut' : 'Landbezirk'}</b></div>`);
    return zeilen.join('');
  }
  function zeigeRegionInfo(g) {
    auswahlIso = null;
    zeichneUmriss(umrisse.auswahl, [g.iso], '#ffd54f', 3);
    const werte = ebenenWerteFuer(g.iso);
    const quellen = new Map();
    werte.forEach((w) => w.def.quelle && quellen.set(w.def.quelle.name, w.def));
    if (D.oesterreich && gebietsArt(g) !== 'laender') {
      quellen.set(D.oesterreich.quelle.name, D.oesterreich);
      quellen.set('werte', { quelle: gebietsArt(g) === 'bezirke' ? D.oesterreich.quelleBezirke : D.oesterreich.quelleWerte });
    }
    zeigeInfo(`<div class="ik-kopf"><h2>${esc(g.name)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      <div class="ik-unter">${GEBIET_NAMEN[gebietsArt(g)]}${g.bundesland ? ' in ' + esc(g.bundesland) : ''}</div>
      ${g.hauptstadt ? `<div class="ik-zeile"><span>Landeshauptstadt</span><b>${esc(g.hauptstadt)}</b></div>` : ''}
      ${werte.length ? `<div class="ik-thema">${werte.map((w) => `<div class="ik-zeile hervor"><span>${esc(w.titel)}</span><b>${esc(w.text)}</b></div>`).join('')}</div>` : ''}
      ${eckdaten(g)}
      <details class="ik-quellen"><summary>Quellen</summary>${[...quellen.values()].map((q) => `<p>${quelleHtml(q)}</p>`).join('')}</details>
      <div class="ik-knoepfe"><button class="knopf klein ik-flieg">Hinfliegen</button></div>`);
    $('#info .ik-flieg').onclick = () => { const b = g.bbox, r = Math.max(0.05, (b[2] - b[0]) * 0.3); viewer.camera.flyTo({ destination: C.Rectangle.fromDegrees(b[0] - r, b[1] - 2 * r, b[2] + r, b[3] + r), duration: 1.8 }); };
  }
  function zeigeStadt(o) {
    const land = o.land && NACH_ISO.get(o.land);
    schliesseInfo();
    zeigeInfo(`<div class="ik-kopf"><h2>${esc(o.n)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      <div class="ik-zeile"><span>Land</span><b>${esc(land ? land.name : '–')}</b></div>
      ${o.hs ? '<div class="ik-zeile"><span>Hauptstadt</span><b>ja</b></div>' : ''}
      ${o.bev ? `<div class="ik-zeile"><span>Einwohner Ballungsraum (Schätzung)</span><b>${K.formatZahl(o.bev / 1e6, 2)} Mio.</b></div>` : ''}
      <details class="ik-quellen"><summary>Quelle</summary><p>${quelleHtml(D.orte)}</p><p class="klein">${esc(D.orte.hinweis)}</p></details>
      <div class="ik-knoepfe"><button class="knopf klein ik-flieg">Hinfliegen</button>${land ? '<button class="knopf klein ik-land">Land anzeigen</button>' : ''}</div>`);
    $('#info .ik-flieg').onclick = () => fliegeZu({ lon: o.lon, lat: o.lat, hoehe: 25000 });
    const b = $('#info .ik-land'); if (b) b.onclick = () => zeigeLandInfo(o.land);
  }

  // ---------- 9 Suche ----------
  const suchFeld = $('#suche'), trefferEl = $('#suchtreffer');
  let treffer = [], trefferNr = 0;
  suchFeld.addEventListener('input', () => sucheLokal(suchFeld.value));
  suchFeld.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { trefferNr = Math.min(treffer.length - 1, trefferNr + 1); zeigeTreffer(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { trefferNr = Math.max(0, trefferNr - 1); zeigeTreffer(); e.preventDefault(); }
    else if (e.key === 'Enter') { if (treffer[trefferNr]) waehleTreffer(treffer[trefferNr]); }
    else if (e.key === 'Escape') { trefferEl.hidden = true; suchFeld.blur(); }
  });
  suchFeld.addEventListener('blur', () => setTimeout(() => (trefferEl.hidden = true), 200));
  function sucheLokal(q) {
    const n = K.normName(q);
    if (n.length < 2) { trefferEl.hidden = true; return; }
    const lnd = LAENDER.filter((l) => K.normName(l.name).includes(n) || K.normName(l.name_en).includes(n))
      .sort((a, b) => (K.normName(b.name).startsWith(n) - K.normName(a.name).startsWith(n)) || b.flaeche - a.flaeche).slice(0, 5)
      .map((l) => ({ art: 'land', text: l.name, unter: 'Land', l }));
    const st = ORTE.filter((o) => K.normName(o.n).includes(n)).sort((a, b) => (K.normName(b.n).startsWith(n) - K.normName(a.n).startsWith(n)) || (b.bev || 0) - (a.bev || 0)).slice(0, 5)
      .map((o) => ({ art: 'ort', text: o.n, unter: (NACH_ISO.get(o.land) || {}).name || 'Stadt', o }));
    treffer = [...lnd, ...st, { art: 'online', text: `„${q}“ online suchen`, unter: 'Straßen, Orte, Sehenswürdigkeiten (Photon/OpenStreetMap)', q }];
    trefferNr = 0; zeigeTreffer();
  }
  function zeigeTreffer() {
    trefferEl.innerHTML = treffer.map((t, i) => `<button class="treffer ${i === trefferNr ? 'aktiv' : ''}" data-i="${i}"><b>${esc(t.text)}</b><small>${esc(t.unter)}</small></button>`).join('');
    trefferEl.hidden = false;
    trefferEl.querySelectorAll('.treffer').forEach((b) => (b.onmousedown = (e) => { e.preventDefault(); waehleTreffer(treffer[+b.dataset.i]); }));
  }
  async function waehleTreffer(t) {
    if (t.art === 'land') { fliegeZu({ land: t.l.iso }); zeigeLandInfo(t.l.iso); }
    else if (t.art === 'ort') { fliegeZu({ lon: t.o.lon, lat: t.o.lat, hoehe: 60000 }); zeigeStadt(t.o); }
    else if (t.art === 'geo') fliegeZu({ lon: t.lon, lat: t.lat, hoehe: t.hoehe });
    else if (t.art === 'online') {
      trefferEl.innerHTML = '<div class="treffer"><small>Suche läuft …</small></div>';
      try {
        const r = await fetch('https://photon.komoot.io/api/?limit=6&lang=de&q=' + encodeURIComponent(t.q));
        const j = await r.json();
        treffer = (j.features || []).map((f) => {
          const p = f.properties, [lon, lat] = f.geometry.coordinates;
          const typ = p.type || p.osm_value || '';
          return { art: 'geo', text: p.name || t.q, unter: [p.city, p.state, p.country].filter(Boolean).join(', ') + (typ ? ` · ${typ}` : ''), lon, lat, hoehe: /country/.test(typ) ? 2500000 : /state/.test(typ) ? 600000 : /city/.test(typ) ? 30000 : 3000 };
        });
        if (!treffer.length) { trefferEl.innerHTML = '<div class="treffer"><small>Nichts gefunden.</small></div>'; return; }
        trefferNr = 0; zeigeTreffer(); suchFeld.focus();
      } catch (e) { trefferEl.innerHTML = '<div class="treffer"><small>Online-Suche nicht erreichbar (Internet?).</small></div>'; }
      return;
    }
    trefferEl.hidden = true; suchFeld.blur();
  }

  // ---------- 10 Werkzeuge: Marker, Nachricht, Linie, Messen ----------
  let werkzeug = null;
  const hilfsQuelle = new C.CustomDataSource('hilfslinien'); viewer.dataSources.add(hilfsQuelle);
  function starteWerkzeug(art) {
    beendeWerkzeug(); schliesseWerkzeugMenue(); if (quiz) beendeQuiz();
    werkzeug = { art, punkte: [] };
    const texte = { punkt: 'Klicke auf den Globus, um einen Marker zu setzen.', nachricht: 'Klicke auf den Ort, um den es in der Nachricht geht.', linie: 'Klicke Punkte für die Linie. Doppelklick oder „Fertig“ beendet.', messen: 'Klicke zwei Punkte: Die Luftlinie wird angezeigt.' };
    const el = $('#werkzeugleiste');
    el.innerHTML = `<span class="wl-text">${tippe(texte[art])}</span><span class="wl-wert"></span>${art === 'linie' ? '<button class="knopf haupt wl-fertig">Fertig</button>' : ''}<button class="knopf wl-ende">Beenden (Esc)</button>`;
    el.hidden = false;
    el.querySelector('.wl-ende').onclick = beendeWerkzeug;
    const f = el.querySelector('.wl-fertig'); if (f) f.onclick = beendeLinie;
    scene.canvas.style.cursor = 'crosshair';
  }
  function beendeWerkzeug() { werkzeug = null; hilfsQuelle.entities.removeAll(); $('#werkzeugleiste').hidden = true; scene.canvas.style.cursor = ''; neu(); }
  function hilfsPunkt(o) { hilfsQuelle.entities.add({ position: C.Cartesian3.fromDegrees(o[0], o[1]), point: { pixelSize: 9, color: C.Color.fromCssColorString('#ff5252'), outlineColor: C.Color.WHITE, outlineWidth: 2 } }); }
  function hilfsLinie(pkte) { hilfsQuelle.entities.add({ polyline: { positions: C.Cartesian3.fromDegreesArray(pkte.flat()), width: 3, arcType: C.ArcType.GEODESIC, material: C.Color.fromCssColorString('#ff5252') } }); }
  async function werkzeugKlick(o) {
    const w = werkzeug;
    o = [+o[0].toFixed(4), +o[1].toFixed(4)];
    if (w.art === 'punkt' || w.art === 'nachricht') {
      hilfsPunkt(o); neu();
      const land = K.landAn(o[0], o[1], LAENDER);
      const werte = await (w.art === 'nachricht' ? dialogNachricht(land) : dialogMarker(land));
      beendeWerkzeug();
      if (werte) { neuerEintrag({ art: 'punkt', punkte: [o], ...werte }); melde('Gespeichert. Zu finden unter Ebenen → Eigene Einträge.'); }
      return;
    }
    if (w.art === 'messen') {
      if (w.punkte.length >= 2) { w.punkte = []; hilfsQuelle.entities.removeAll(); }
      w.punkte.push(o); hilfsPunkt(o);
      if (w.punkte.length === 2) {
        hilfsLinie(w.punkte);
        $('#werkzeugleiste .wl-wert').textContent = `Luftlinie: ca. ${K.formatZahl(K.distanzKm(w.punkte[0], w.punkte[1]), 0)} km`;
      }
      neu(); return;
    }
    if (w.art === 'linie') {
      w.punkte.push(o); hilfsPunkt(o);
      if (w.punkte.length > 1) { hilfsQuelle.entities.removeAll(); w.punkte.forEach(hilfsPunkt); hilfsLinie(w.punkte); }
      let km = 0; for (let i = 1; i < w.punkte.length; i++) km += K.distanzKm(w.punkte[i - 1], w.punkte[i]);
      $('#werkzeugleiste .wl-wert').textContent = w.punkte.length > 1 ? `${w.punkte.length} Punkte · ca. ${K.formatZahl(km, 0)} km` : '';
      neu();
    }
  }
  async function beendeLinie() {
    const w = werkzeug; if (!w || w.art !== 'linie') return;
    // Doppelklick erzeugt zusätzlich zwei Einzelklicks auf derselben Stelle → doppelte Punkte entfernen
    const p = w.punkte.filter((x, i, a) => i === 0 || x[0] !== a[i - 1][0] || x[1] !== a[i - 1][1]);
    if (p.length < 2) { melde('Für eine Linie mindestens zwei Punkte setzen.', 'warn'); return; }
    const werte = await dialog({ titel: 'Linie speichern', felder: [
      { name: 'titel', label: 'Titel', wert: 'Meine Linie', pflicht: true },
      { name: 'text', label: 'Beschreibung', typ: 'textarea' },
      { name: 'inhaltstyp', label: 'Inhaltstyp', typ: 'auswahl', optionen: K.INHALTSTYPEN, wert: 'eigene Notiz' },
      { name: 'quelle', label: 'Quelle (falls vorhanden)' }] });
    beendeWerkzeug();
    if (werte) { neuerEintrag({ art: 'linie', punkte: p, ...werte }); melde('Linie gespeichert.'); }
  }
  function ortText(land) { return land ? `Liegt in: ${land.name}` : 'Kein Land an dieser Stelle (Meer?)'; }
  function dialogMarker(land) {
    return dialog({ titel: 'Marker setzen', untertitel: ortText(land), felder: [
      { name: 'titel', label: 'Titel', pflicht: true },
      { name: 'text', label: 'Notiz / Erklärung', typ: 'textarea' },
      { name: 'inhaltstyp', label: 'Inhaltstyp', typ: 'auswahl', optionen: K.INHALTSTYPEN, wert: 'eigene Notiz' },
      { name: 'quelle', label: 'Quelle (Buch, Website, …)' },
      { name: 'link', label: 'Link', typ: 'url' },
      { name: 'datum', label: 'Datum oder Zeitraum (leer = unbekannt)' }] });
  }
  function dialogNachricht(land) {
    return dialog({ titel: 'Nachricht verorten', untertitel: ortText(land), felder: [
      { name: 'titel', label: 'Schlagzeile', pflicht: true },
      { name: 'quelle', label: 'Medium (z. B. ORF, Der Standard, Kinderzeitung)', pflicht: true },
      { name: 'link', label: 'Link zum Artikel', typ: 'url' },
      { name: 'datum', label: 'Erscheinungsdatum', typ: 'date', wert: new Date().toISOString().slice(0, 10) },
      { name: 'ortsbezug', label: 'Was zeigt der Marker?', typ: 'auswahl', optionen: ['Ort des Ereignisses', 'erwähnter Ort', 'Ort des Herausgebers'], wert: 'Ort des Ereignisses' },
      { name: 'text', label: 'Worum geht es? (in eigenen Worten)', typ: 'textarea' }] })
      .then((w) => (w ? { ...w, inhaltstyp: 'Quellenbehauptung', nachricht: true } : null));
  }

  // ---------- 11 Quiz: „Finde das Land“ ----------
  let quiz = null;
  const QUIZ_SAMMLUNGEN = () => [
    { titel: 'Nachbarländer Österreichs', laender: ['DEU', 'CZE', 'SVK', 'HUN', 'SVN', 'ITA', 'CHE', 'LIE'], ansicht: 'mitteleuropa' },
    GEBIETE.bundeslaender.length && { titel: 'Bundesländer Österreichs', laender: GEBIETE.bundeslaender.map((b) => b.iso), gebiete: 'bundeslaender', ansicht: 'oesterreich', runden: 9 },
    ...GEBIETE.bundeslaender.filter((bl) => bl.iso !== 'AT13').map((bl) => ({ titel: 'Bezirke: ' + bl.name, gruppe: 'bezirke', gebiete: 'bezirke', runden: 10,
      laender: GEBIETE.bezirke.filter((b) => b.bundesland === bl.name).map((b) => b.iso), ansicht: { laender: [bl.iso] } })),
    D.eu && { titel: 'EU-Mitgliedstaaten', laender: Object.entries(D.eu.mitglieder.laender).filter(([, e]) => !e.teil && K.giltImJahr(e, new Date().getFullYear())).map(([i]) => i), ansicht: 'europa' },
    { titel: 'Länder Europas', laender: LAENDER.filter((l) => l.kontinent === 'Europe' && /Sovereign|Country/.test(l.typ) && l.flaeche > 0.3 && l.iso !== 'RUS' && l.label[0] > -25).map((l) => l.iso), ansicht: 'europa' },
    { titel: 'Große Länder der Welt', laender: LAENDER.filter((l) => /Sovereign/.test(l.typ) && l.flaeche > 120).map((l) => l.iso), ansicht: 'welt' },
  ].filter(Boolean);
  function starteQuiz(def) {
    beendeWerkzeug(); schliesseWerkzeugMenue(); schliesseInfo();
    const liste = def.laender.filter((i) => NACH_CODE.has(i)).sort(() => Math.random() - 0.5).slice(0, def.runden || 10);
    if (quiz) entferneQuizHilfen();
    const stationWarOffen = quiz ? quiz.stationWarOffen : !$('#station').hidden;
    const stationAusgeblendet = quiz ? quiz.stationAusgeblendet : !$('#station-zeigen').hidden; // mit „–“ oder S ausgeblendet
    const basisVorher = quiz ? quiz.basisVorher : null;
    quiz = { def, liste, nr: 0, richtig: 0, fehlversuche: 0, warte: false, stationWarOffen, stationAusgeblendet, basisVorher };
    if (def.gebiete && GEBIETE[def.gebiete]) { // nur die gefragten Gebiete umranden, bei Bezirken dazu die Bundeslandgrenzen
      quiz.hilfen = [new C.ImageryLayer(new LaenderKacheln(() => 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0.95)', GEBIETE[def.gebiete].filter((g) => def.laender.includes(g.iso))))];
      if (def.gebiete === 'bezirke') quiz.hilfen.push(new C.ImageryLayer(new LaenderKacheln(null, 'rgba(15,25,35,0.95)', GEBIETE.bundeslaender, 2.4)));
      quiz.hilfen.forEach((h) => viewer.imageryLayers.add(h));
    }
    landNamen.show = false; stadtPunkte.show = stadtNamen.show = false;
    themenBeschriftung(false); zeigeSeite(false); schliesseInfo(); // nichts verraten: keine Namen, keine Legende
    if (!quiz.basisVorher && ['karte', 'relief'].includes(einst.basis)) { quiz.basisVorher = einst.basis; setzeGrundkarte('satellit'); } // beschriftete Karten verraten Namen
    $('#station').hidden = true; $('#station-zeigen').hidden = true; // Karte frei für das Quiz
    if (def.ansicht) fliegeZu(def.ansicht, 1.5);
    zeigeQuizFrage();
  }
  function zeigeQuizFrage(meldung, art) {
    const q = quiz, el = $('#quizleiste');
    if (q.nr >= q.liste.length) {
      el.innerHTML = `<div class="qz-gross">Geschafft! <b>${q.richtig} von ${q.liste.length}</b> beim ersten Versuch richtig.</div><button class="knopf haupt qz-neu">Nochmal</button><button class="knopf qz-ende">Beenden</button>`;
      el.querySelector('.qz-neu').onclick = () => starteQuiz(q.def);
      el.querySelector('.qz-ende').onclick = beendeQuiz;
      el.hidden = false; return;
    }
    const l = NACH_CODE.get(q.liste[q.nr]);
    el.innerHTML = `<div class="qz-info">${esc(q.def.titel)} · Frage ${q.nr + 1} von ${q.liste.length} · ${q.richtig} richtig</div>
      <div class="qz-gross">Finde: <b>${esc(l.name)}</b></div>
      ${meldung ? `<div class="qz-meldung ${art || ''}">${esc(meldung)}</div>` : ''}
      <div class="qz-knoepfe"><button class="knopf qz-weiter">Auflösen</button><button class="knopf qz-ende">Quiz beenden</button></div>`;
    el.hidden = false;
    el.querySelector('.qz-weiter').onclick = () => quizAufloesen();
    el.querySelector('.qz-ende').onclick = beendeQuiz;
  }
  function quizKlick(ort) {
    const q = quiz; if (q.warte || q.nr >= q.liste.length) return;
    const ziel = q.liste[q.nr];
    const l = K.landAn(ort[0], ort[1], q.def.gebiete ? GEBIETE[q.def.gebiete] : LAENDER);
    if (l && l.iso === ziel) {
      if (q.fehlversuche === 0) q.richtig++;
      zeichneUmriss(umrisse.quiz, [ziel], '#69f0ae', 4);
      q.warte = true; zeigeQuizFrage(`Richtig: ${l.name}!`, 'gut');
      setTimeout(() => naechsteQuizFrage(q), 1300);
    } else {
      q.fehlversuche++;
      if (l) zeichneUmriss(umrisse.quiz, [l.iso], '#ff5252', 3);
      if (q.fehlversuche >= 3) quizAufloesen(l ? `Angeklickt: ${l.name}.` : '');
      else zeigeQuizFrage(l ? `Leider falsch – angeklickt: ${l.name}. Nochmal!` : 'Dort ist kein Land. Nochmal!', 'schlecht');
    }
  }
  function quizAufloesen(vorher) {
    const q = quiz; if (!q || q.warte) return; // zweites Tippen darf keine Frage überspringen
    const ziel = NACH_CODE.get(q.liste[q.nr]);
    q.fehlversuche = Math.max(1, q.fehlversuche);
    zeichneUmriss(umrisse.quiz, [ziel.iso], '#ffd54f', 4);
    q.warte = true; zeigeQuizFrage(`${vorher ? vorher + ' ' : ''}Gesucht war ${ziel.name} – jetzt gelb umrandet.`, 'info');
    setTimeout(() => naechsteQuizFrage(q), 2600);
  }
  function entferneQuizHilfen() { (quiz.hilfen || []).forEach((h) => viewer.imageryLayers.remove(h, true)); quiz.hilfen = []; }
  /** Beschriftungen aller Themenebenen ein-/ausblenden (für das Quiz). */
  function themenBeschriftung(an) {
    for (const z of EBENEN.values()) {
      if (z.namen) z.namen.show = an;
      if (z.quelle) for (const e of z.quelle.entities.values) if (e.label) e.label.show = an;
    }
    eigeneQuelle.show = an && eigeneAn;
    neu();
  }
  /** q: das Quiz, zu dem die Wartezeit gehört. Wurde es inzwischen beendet oder neu gestartet, passiert nichts. */
  function naechsteQuizFrage(q) { if (!quiz || quiz !== q) return; quiz.nr++; quiz.fehlversuche = 0; quiz.warte = false; umrisse.quiz.removeAll(); zeigeQuizFrage(); neu(); }
  function beendeQuiz() {
    const warOffen = quiz && quiz.stationWarOffen, warAusgeblendet = quiz && quiz.stationAusgeblendet;
    if (quiz && quiz.basisVorher) setzeGrundkarte(quiz.basisVorher);
    if (quiz) entferneQuizHilfen();
    quiz = null; $('#quizleiste').hidden = true; umrisse.quiz.removeAll(); setzeNamen(einst.namen); setzeStaedte(einst.staedte); themenBeschriftung(true);
    if (warOffen) karteSichtbar(true);
    else if (warAusgeblendet && $('#station').hidden) karteSichtbar(false); // Knopf „Station zeigen“ wiederherstellen
  }

  // ---------- 12 Eigene Inhalte & Import ----------
  const eigene = Object.assign({ version: 1, eintraege: [], importe: [] }, lese(SPEICHER, {}));
  const eigeneQuelle = new C.CustomDataSource('eigene'); viewer.dataSources.add(eigeneQuelle);
  let eigeneAn = true;
  function speichereEigene() {
    try { localStorage.setItem(SPEICHER, JSON.stringify(eigene)); }
    catch (e) { melde('Speichern im Browser nicht möglich (zu groß oder gesperrt). Bitte „Sicherung speichern“ verwenden.', 'warn'); }
  }
  function neuerEintrag(e) {
    eigene.eintraege.push({ id: 'e' + Date.now().toString(36), erstellt: new Date().toISOString(), ...e });
    speichereEigene(); zeichneEigene(); zeichneSeite();
  }
  const FARBE_TYP = { 'Quellenbehauptung': '#ff6e6e', 'eigene Notiz': '#ffb74d', 'Hypothese': '#ce93d8', 'Datenwert': '#4fc3f7', 'modelliertes Szenario': '#a5d6a7', 'Unterrichtsmaterial': '#fff176' };
  function zeichneEigene() {
    for (const e of eigeneQuelle.entities.values) infoFuer.delete(e.id);
    eigeneQuelle.entities.removeAll();
    eigeneQuelle.show = eigeneAn;
    for (const e of eigene.eintraege) {
      const f = C.Color.fromCssColorString(FARBE_TYP[e.inhaltstyp] || '#ffb74d');
      let ent;
      if (e.art === 'punkt') ent = eigeneQuelle.entities.add({ position: C.Cartesian3.fromDegrees(e.punkte[0][0], e.punkte[0][1]),
        point: { pixelSize: 14, color: f, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 2.5 },
        label: { text: (e.nachricht ? '📰 ' : '') + e.titel, font: schrift(14, true), fillColor: C.Color.WHITE, outlineColor: C.Color.fromCssColorString('#0b1622'), outlineWidth: 4,
          style: C.LabelStyle.FILL_AND_OUTLINE, pixelOffset: new C.Cartesian2(0, -16), verticalOrigin: C.VerticalOrigin.BOTTOM, distanceDisplayCondition: new C.DistanceDisplayCondition(0, 8000000) } });
      else ent = eigeneQuelle.entities.add({ polyline: { positions: C.Cartesian3.fromDegreesArray(e.punkte.flat()), width: 4, arcType: C.ArcType.GEODESIC, material: f } });
      infoFuer.set(ent.id, () => eigenerEintragInfo(e));
    }
    neu();
  }
  function eigenerEintragInfo(e) {
    setTimeout(() => {
      const b = $('#info .ik-loeschen');
      if (b) b.onclick = () => { if (confirm(`„${e.titel}“ wirklich löschen?`)) { eigene.eintraege = eigene.eintraege.filter((x) => x.id !== e.id); speichereEigene(); zeichneEigene(); zeichneSeite(); schliesseInfo(); } };
    });
    return `<div class="ik-kopf"><h2>${esc(e.titel)}</h2><button class="ik-zu" aria-label="schließen">×</button></div>
      ${e.nachricht ? `<div class="ik-unter">Nachricht · ${esc(e.ortsbezug || '')}</div>` : ''}
      ${e.text ? `<div class="ik-text">${K.textZuHtml(e.text)}</div>` : ''}
      <div class="ik-zeile"><span>Inhaltstyp</span><b>${esc(e.inhaltstyp || '–')}</b></div>
      ${e.quelle ? `<div class="ik-zeile"><span>Quelle</span><b>${esc(e.quelle)}</b></div>` : ''}
      <div class="ik-zeile"><span>Datum</span><b>${esc(e.datum || 'unbekannt')}</b></div>
      ${e.link ? `<p><a href="${esc(e.link)}" target="_blank" rel="noopener">Link öffnen ↗</a></p>` : ''}
      <p class="klein">Eigener Eintrag, erstellt ${new Date(e.erstellt).toLocaleDateString('de-AT')}. Ort von Hand gesetzt.</p>
      <div class="ik-knoepfe"><button class="knopf klein ik-loeschen">Löschen</button></div>`;
  }
  // Importierte Ebenen sind „eigene“ Ebenen: bleiben beim Themenwechsel erhalten
  function ladeImporte() {
    for (const def of eigene.importe) { def.eigen = true; const z = baueEbene(def); z.an = def.an !== false; zeichneEbene(z); }
  }
  function speichereImportStatus() {
    for (const def of eigene.importe) { const z = EBENEN.get(def.id); if (z) def.an = z.an; }
    speichereEigene();
  }
  $('#datei').addEventListener('change', async (ev) => {
    const f = ev.target.files[0]; ev.target.value = '';
    if (!f) return;
    try { await importiere(f); } catch (e) { console.error(e); melde('Import fehlgeschlagen: ' + e.message, 'warn'); }
  });
  async function importiere(f) {
    const text = await f.text();
    const name = f.name.replace(/\.[^.]+$/, '');
    if (/\.js$/i.test(f.name)) {
      // Themendatei: wird wie aus dem Ordner „themen“ geladen (nur eigene Dateien öffnen!)
      const url = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
      const s = document.createElement('script'); s.src = url; s.onerror = () => melde('Themendatei fehlerhaft.', 'warn');
      s.onload = () => { const t = THEMEN[THEMEN.length - 1]; if (t) { oeffneThema(t.id); melde(`Thema „${t.titel}“ geöffnet. Für dauerhaft: Datei nach „themen“ kopieren und in themen/liste.js eintragen.`); } };
      document.head.appendChild(s); return;
    }
    if (/\.(json|geojson)$/i.test(f.name)) {
      const j = JSON.parse(text);
      if (j.geoatlasSicherung) {
        if (!confirm(`Sicherung vom ${j.gespeichert || '?'} laden? ${j.eintraege.length} Einträge und ${j.importe.length} Ebenen werden zu den vorhandenen hinzugefügt.`)) return;
        const ids = new Set(eigene.eintraege.map((e) => e.id));
        eigene.eintraege.push(...j.eintraege.filter((e) => !ids.has(e.id)));
        const ids2 = new Set(eigene.importe.map((e) => e.id));
        for (const d of j.importe.filter((e) => !ids2.has(e.id))) { eigene.importe.push(d); d.eigen = true; const z = baueEbene(d); z.an = true; zeichneEbene(z); }
        speichereEigene(); zeichneEigene(); zeichneSeite(); melde('Sicherung geladen.'); return;
      }
      if (j.type !== 'FeatureCollection' && j.type !== 'Feature') throw new Error('Keine GeoJSON-Datei und keine Geoatlas-Sicherung.');
      const meta = await dialogImportMeta(name, `${(j.features || [j]).length} Objekte gefunden.`);
      if (!meta) return;
      fuegeImportHinzu({ ...meta, art: 'geojson', daten: j }); return;
    }
    const csv = K.leseCSV(text);
    const probe = K.csvZuEbene(csv, LAENDER, { id: 'probe' });
    if (!probe.ebene) throw new Error(probe.fehler[0]);
    const art = { punkte: 'Punkte mit Koordinaten', werte: 'Zahlenwerte je Land', gruppen: 'Gruppen je Land' }[probe.ebene.art];
    const meta = await dialogImportMeta(name, `Erkannt: ${art}, ${probe.anzahl} gültige Zeilen${probe.fehler.length ? `, ${probe.fehler.length} Zeilen übersprungen` : ''}.`, probe.ebene.art === 'werte');
    if (!meta) return;
    const erg = K.csvZuEbene(csv, LAENDER, meta);
    fuegeImportHinzu(erg.ebene);
    if (erg.fehler.length) zeigeFehlerbericht(erg.fehler);
  }
  function dialogImportMeta(name, info, mitEinheit) {
    return dialog({ titel: 'Daten importieren', untertitel: info + ' Bitte Herkunft angeben – sie erscheint in Legende und Info.', felder: [
      { name: 'titel', label: 'Titel der Ebene', wert: name, pflicht: true },
      { name: 'quelle', label: 'Quelle (woher stammen die Daten?)', pflicht: true },
      { name: 'url', label: 'Link zur Quelle', typ: 'url' },
      { name: 'stand', label: 'Datenstand (z. B. 2025 oder abgerufen am …)', pflicht: true },
      { name: 'genauigkeit', label: 'Genauigkeit', wert: 'laut Quelle' },
      ...(mitEinheit ? [{ name: 'einheit', label: 'Einheit (z. B. %, Mio. Einwohner)' }] : []),
      { name: 'inhaltstyp', label: 'Inhaltstyp', typ: 'auswahl', optionen: K.INHALTSTYPEN, wert: 'Datenwert' }] })
      .then((m) => m && { id: 'import-' + Date.now().toString(36), titel: m.titel, quelle: { name: m.quelle, url: m.url || undefined }, stand: m.stand, genauigkeit: m.genauigkeit, einheit: m.einheit, inhaltstyp: m.inhaltstyp });
  }
  function fuegeImportHinzu(def) {
    def.eigen = true; def.importiert = true;
    eigene.importe.push(def);
    const z = baueEbene(def); z.an = true; zeichneEbene(z);
    speichereEigene(); zeichneSeite(); zeigeSeite(true);
    melde(`Ebene „${def.titel}“ importiert.`);
  }
  function zeigeFehlerbericht(fehler) {
    dialog({ titel: 'Importbericht', untertitel: `${fehler.length} Zeilen wurden übersprungen (nichts wurde ergänzt oder geschätzt):`, html: `<ul class="fehlerliste">${fehler.slice(0, 200).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`, nurOk: true });
  }
  function herunterladen(name, inhalt, typ) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([inhalt], { type: typ }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }
  function sicherungSpeichern() {
    speichereImportStatus();
    herunterladen(`geoatlas-sicherung-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ geoatlasSicherung: 1, gespeichert: new Date().toISOString(), ...eigene }, null, 1), 'application/json');
  }
  async function alsThemaSpeichern() {
    if (!eigene.eintraege.length) { melde('Noch keine eigenen Marker oder Linien vorhanden.', 'warn'); return; }
    const m = await dialog({ titel: 'Als Themendatei speichern', untertitel: `${eigene.eintraege.length} eigene Einträge werden zu einem Thema mit Stationen.`, felder: [
      { name: 'titel', label: 'Titel des Themas', pflicht: true },
      { name: 'untertitel', label: 'Untertitel (z. B. Klasse, Fach)' },
      { name: 'beschreibung', label: 'Einleitung (erste Station)', typ: 'textarea' }] });
    if (!m) return;
    const js = K.themaAusEigenen(eigene.eintraege, { ...m, stand: new Date().toLocaleDateString('de-AT'), ansicht: aktuelleAnsicht() });
    herunterladen((K.normName(m.titel) || 'thema') + '.js', js, 'text/javascript');
    melde('Themendatei gespeichert. In den Ordner „themen“ legen und in themen/liste.js eintragen.');
  }
  function aktuelleAnsicht() {
    const c = viewer.camera, p = c.positionCartographic;
    return { lon: +C.Math.toDegrees(p.longitude).toFixed(3), lat: +C.Math.toDegrees(p.latitude).toFixed(3), hoehe: Math.round(p.height),
      kurs: Math.round(C.Math.toDegrees(c.heading)) % 360, neigung: Math.round(C.Math.toDegrees(c.pitch)) };
  }
  function ansichtKopieren() {
    const a = aktuelleAnsicht();
    const text = `ansicht: { lon: ${a.lon}, lat: ${a.lat}, hoehe: ${a.hoehe}${a.kurs ? `, kurs: ${a.kurs}` : ''}${a.neigung !== -90 ? `, neigung: ${a.neigung}` : ''} },`;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => melde('Ansicht kopiert: ' + text), () => prompt('Ansicht für eine Themendatei:', text));
  }

  // ---------- 13 Oberfläche ----------
  function lese(k, ersatz) { try { return JSON.parse(localStorage.getItem(k)) || ersatz; } catch (e) { return ersatz; } }
  /** Gespeichert wird immer die selbst gewählte Grundkarte, nie die vorübergehende eines Einstiegs, einer Station oder des Quiz. */
  function speichereEinst() { try { localStorage.setItem(EINST, JSON.stringify(Object.assign({}, einst, { basis: basisVorEinstieg || (quiz && quiz.basisVorher) || einst.basis }))); } catch (e) { /* egal */ } }
  function melde(text, art, schluessel) {
    const box = $('#meldungen');
    if (schluessel && box.querySelector(`[data-k="${schluessel}"]`)) return;
    const el = document.createElement('div');
    el.className = 'meldung ' + (art || ''); el.textContent = text; if (schluessel) el.dataset.k = schluessel;
    box.appendChild(el);
    setTimeout(() => el.classList.add('weg'), art === 'warn' ? 7000 : 3800);
    setTimeout(() => el.remove(), art === 'warn' ? 7600 : 4400);
  }
  G.melde = melde;

  /** Einfacher Dialog. felder: [{name,label,typ:'text'|'textarea'|'auswahl'|'url'|'date',wert,optionen,pflicht}] → Promise<Werte|null> */
  function dialog(o) {
    return new Promise((fertig) => {
      const hg = $('#dialog');
      hg.innerHTML = `<form class="dialog panel">
        <h2>${esc(o.titel)}</h2>${o.untertitel ? `<p class="unter">${esc(o.untertitel)}</p>` : ''}${o.html || ''}
        ${(o.felder || []).map((f) => `<label><span>${esc(f.label)}${f.pflicht ? ' *' : ''}</span>${
          f.typ === 'textarea' ? `<textarea name="${f.name}" rows="3">${esc(f.wert || '')}</textarea>`
          : f.typ === 'auswahl' ? `<select name="${f.name}">${f.optionen.map((x) => `<option ${x === f.wert ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`
          : `<input name="${f.name}" type="${f.typ === 'url' ? 'url' : f.typ === 'date' ? 'date' : 'text'}" value="${esc(f.wert || '')}" ${f.pflicht ? 'required' : ''}>`}</label>`).join('')}
        <div class="dialog-knoepfe">${o.nurOk ? '' : '<button type="button" class="knopf d-ab">Abbrechen</button>'}<button type="submit" class="knopf haupt">${esc(o.ok || 'OK')}</button></div></form>`;
      hg.hidden = false;
      const form = hg.querySelector('form');
      const zu = (w) => { hg.hidden = true; hg.innerHTML = ''; fertig(w); };
      const erstes = form.querySelector('input,textarea'); if (erstes) setTimeout(() => erstes.focus(), 30);
      form.onsubmit = (e) => { e.preventDefault(); zu(Object.fromEntries(new FormData(form).entries())); };
      const ab = form.querySelector('.d-ab'); if (ab) ab.onclick = () => zu(null);
      hg.onmousedown = (e) => { if (e.target === hg && !o.nurOk) zu(null); };
      form.onkeydown = (e) => { if (e.key === 'Escape') { e.stopPropagation(); zu(o.nurOk ? {} : null); } };
    });
  }

  // Seitenleiste „Ebenen“
  function zeigeSeite(an) { const s = $('#seite'); s.classList.toggle('offen', an); $('#btn-ebenen').classList.toggle('aktiv', an); einst.seiteZu = !an; speichereEinst(); }
  $('#btn-ebenen').onclick = () => zeigeSeite(!$('#seite').classList.contains('offen'));
  function ebeneHtml(z) {
    const d = z.def;
    const legende = z.an ? legendeVon(d, z.jahr).map((l) => `<div class="lg"><i class="${l.form || 'flaeche'}" style="--f:${esc(l.farbe)}"></i>${esc(l.text)}</div>`).join('') : '';
    return `<div class="ebene ${z.an ? 'an' : ''}" data-id="${esc(d.id)}">
      <label class="eb-kopf"><input type="checkbox" ${z.an ? 'checked' : ''}><span class="eb-titel">${esc(d.titel)}</span>
        <button class="eb-i" title="Quelle und Details" aria-label="Details">i</button>${d.eigen || d.zusatz ? '<button class="eb-x" title="Ebene entfernen" aria-label="entfernen">×</button>' : ''}</label>
      ${z.an ? `<div class="eb-legende">${legende}</div><input class="eb-deck" type="range" min="0.1" max="1" step="0.05" value="${z.deckkraft}" title="Deckkraft" aria-label="Deckkraft">` : ''}
      <div class="eb-details" hidden><p>${quelleHtml(d)}</p>${d.zeit ? `<p>Zeit: ${esc(d.zeit)}</p>` : ''}${d.inhaltstyp ? `<p>Inhaltstyp: ${esc(d.inhaltstyp)}</p>` : ''}${d.hinweis ? `<p class="hinweis">${esc(d.hinweis)}</p>` : ''}</div></div>`;
  }
  function zeichneSeite() {
    const s = $('#seite');
    const themaEbenen = [...EBENEN.values()].filter((z) => !z.def.eigen && !z.def.zusatz);
    const zusatzEbenen = [...EBENEN.values()].filter((z) => z.def.zusatz);
    const importEbenen = [...EBENEN.values()].filter((z) => z.def.eigen);
    const bibliothek = THEMEN.filter((t) => !thema || t.id !== thema.id).map((t) => `<details class="bib"><summary>${esc(t.titel)}</summary>${(t.ebenen || []).map((e) => {
      const id = t.id + ':' + e.id, da = EBENEN.has(id);
      return `<button class="bib-e" data-bib="${esc(id)}" ${da ? 'disabled' : ''}><span>${da ? '✓' : '+'}</span>${esc(e.titel)}</button>`;
    }).join('')}</details>`).join('');
    const warn = thema && thema.warnungen && thema.warnungen.length ? `<details class="warnungen"><summary>⚠ ${thema.warnungen.length} Hinweis(e) zur Themendatei</summary><ul>${thema.warnungen.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></details>` : '';
    s.innerHTML = `
      ${thema ? `<section><h3>${esc(thema.titel)}</h3>${warn}${themaEbenen.map(ebeneHtml).join('') || '<p class="leer">Keine Ebenen.</p>'}</section>` : ''}
      ${zusatzEbenen.length ? `<section><h3>Hinzugefügt</h3>${zusatzEbenen.map(ebeneHtml).join('')}</section>` : ''}
      <section><h3>Ebenen kombinieren</h3><p class="klein">Ebenen aus anderen Themen dazunehmen:</p>${bibliothek}</section>
      <section><h3>Grundlagen</h3>
        <label class="schalter"><input type="checkbox" data-g="grenzen" ${einst.grenzen ? 'checked' : ''}> Ländergrenzen</label>
        <label class="schalter"><input type="checkbox" data-g="namen" ${einst.namen ? 'checked' : ''}> Ländernamen</label>
        <label class="schalter"><input type="checkbox" data-g="staedte" ${einst.staedte ? 'checked' : ''}> Städte (Hauptstädte gelb)</label>
      </section>
      <section><h3>Grundkarte</h3><div class="segment">${Object.entries(GRUNDKARTEN).map(([id, g]) => `<button data-basis="${id}" class="${einst.basis === id ? 'aktiv' : ''}" title="${esc(g.quelle)}">${esc(g.titel)}</button>`).join('')}</div>
        <div class="segment klein"><button data-modus="3D" class="${scene.mode === C.SceneMode.SCENE3D ? 'aktiv' : ''}">Globus</button><button data-modus="2D" class="${scene.mode === C.SceneMode.SCENE2D ? 'aktiv' : ''}">Flache Karte</button></div>
        <p class="klein quelle-basis">${esc((GRUNDKARTEN[einst.basis] || GRUNDKARTEN.satellit).quelle)}</p></section>
      <section><h3>Eigene Einträge <small>(${eigene.eintraege.length})</small></h3>
        ${eigene.eintraege.length ? `<label class="schalter"><input type="checkbox" data-g="eigene" ${eigeneAn ? 'checked' : ''}> Marker und Linien anzeigen</label>
          <ul class="eigene-liste">${eigene.eintraege.slice(-12).reverse().map((e) => `<li><button data-eid="${esc(e.id)}"><i style="background:${FARBE_TYP[e.inhaltstyp] || '#ffb74d'}"></i>${esc(e.titel)}</button></li>`).join('')}</ul>` : '<p class="leer">Noch keine. Werkzeuge → Marker setzen.</p>'}
        ${importEbenen.map(ebeneHtml).join('')}
      </section>`;
    s.querySelectorAll('.ebene').forEach((el) => {
      const id = el.dataset.id;
      el.querySelector('input[type=checkbox]').onchange = (e) => { schalteEbene(id, e.target.checked); if (EBENEN.get(id).def.eigen) speichereImportStatus(); };
      const deck = el.querySelector('.eb-deck'); if (deck) deck.oninput = () => setzeDeckkraft(id, +deck.value);
      el.querySelector('.eb-i').onclick = (e) => { e.preventDefault(); const d = el.querySelector('.eb-details'); d.hidden = !d.hidden; };
      const x = el.querySelector('.eb-x');
      if (x) x.onclick = (e) => { e.preventDefault(); const zz = EBENEN.get(id); if (zz.def.zusatz) { entferneDarstellung(zz); EBENEN.delete(id); zeichneSeite(); zeichneZeitleiste(); return; } if (!confirm('Ebene „' + zz.def.titel + '“ entfernen?')) return; entferneDarstellung(EBENEN.get(id)); EBENEN.delete(id); eigene.importe = eigene.importe.filter((d) => d.id !== id); speichereEigene(); zeichneSeite(); zeichneZeitleiste(); };
    });
    s.querySelectorAll('[data-bib]').forEach((b) => (b.onclick = () => fuegeZusatzHinzu(b.dataset.bib)));
    s.querySelectorAll('[data-g]').forEach((el) => (el.onchange = () => {
      const an = el.checked, g = el.dataset.g;
      if (g === 'grenzen') setzeGrenzen(an); else if (g === 'namen') setzeNamen(an); else if (g === 'staedte') setzeStaedte(an);
      else if (g === 'eigene') { eigeneAn = an; eigeneQuelle.show = an; neu(); }
    }));
    s.querySelectorAll('[data-basis]').forEach((b) => (b.onclick = () => { basisVorEinstieg = null; setzeGrundkarte(b.dataset.basis); zeichneSeite(); }));
    s.querySelectorAll('[data-modus]').forEach((b) => (b.onclick = () => { b.dataset.modus === '2D' ? scene.morphTo2D(1) : scene.morphTo3D(1); setTimeout(zeichneSeite, 1100); }));
    s.querySelectorAll('[data-eid]').forEach((b) => (b.onclick = () => {
      const e = eigene.eintraege.find((x) => x.id === b.dataset.eid); if (!e) return;
      fliegeZu(e.art === 'punkt' ? { lon: e.punkte[0][0], lat: e.punkte[0][1], hoehe: 250000 } : { lon: e.punkte[0][0], lat: e.punkte[0][1], hoehe: 1500000 });
      schliesseInfo(); zeigeInfo(eigenerEintragInfo(e));
    }));
  }

  /** Ebene aus einem anderen Thema in die aktuelle Ansicht übernehmen (bleibt bis zum Themenwechsel). */
  function fuegeZusatzHinzu(schluessel) {
    const [tid, eid] = schluessel.split(':');
    const t = THEMEN.find((x) => x.id === tid), e = t && (t.ebenen || []).find((x) => x.id === eid);
    if (!e || EBENEN.has(schluessel)) return;
    const z = baueEbene({ ...e, id: schluessel, zusatz: true, titel: e.titel, hinweis: [e.hinweis, `Aus dem Thema „${t.titel}“.`].filter(Boolean).join(' ') });
    z.an = true; zeichneEbene(z); zeichneSeite(); zeichneZeitleiste();
    melde(`„${e.titel}“ hinzugefügt.`);
  }

  // Werkzeug-Menü
  function zeichneWerkzeugMenue() {
    const el = $('#werkzeuge');
    el.innerHTML = `
      <section><h3>Auf dem Globus</h3>
        <button class="wz" data-w="punkt"><b>Marker setzen</b><small>Notiz, Ort, Beispiel – mit Quelle</small></button>
        <button class="wz" data-w="nachricht"><b>Nachricht verorten</b><small>Schlagzeile, Medium, Link, Datum</small></button>
        <button class="wz" data-w="linie"><b>Linie / Route zeichnen</b><small>z. B. Reiseweg, Transportweg</small></button>
        <button class="wz" data-w="messen"><b>Entfernung messen</b><small>Luftlinie zwischen zwei Punkten</small></button></section>
      <section><h3>Quiz: Finde das Land</h3>${QUIZ_SAMMLUNGEN().map((q, i) => (q.gruppe ? '' : `<button class="wz" data-q="${i}"><b>${esc(q.titel)}</b><small>${Math.min(q.runden || 10, q.laender.length)} Fragen</small></button>`)).join('')}
        <details class="bib"><summary>Bezirke eines Bundeslands</summary>${QUIZ_SAMMLUNGEN().map((q, i) => (q.gruppe === 'bezirke' ? `<button class="bib-e" data-q="${i}"><span>?</span>${esc(q.titel.replace('Bezirke: ', ''))} (${q.laender.length} Bezirke)</button>` : '')).join('')}</details></section>
      <section class="nur-lehrer"><h3>Mit der Klasse teilen</h3>
        <button class="wz" data-a="teilen"><b>Link oder QR-Code …</b><small>Schüler öffnen dieses Thema am iPad oder Computer</small></button></section>
      <section><h3>Daten</h3>
        <button class="wz" data-a="import"><b>Datei öffnen …</b><small>CSV, GeoJSON, Themendatei (.js) oder Sicherung (.json)</small></button>
        <button class="wz" data-a="sicherung"><b>Sicherung speichern</b><small>alle eigenen Einträge und Importe als Datei</small></button>
        <button class="wz nur-lehrer" data-a="thema"><b>Als Themendatei speichern</b><small>eigene Marker werden zu Stationen</small></button>
        <button class="wz nur-lehrer" data-a="ansicht"><b>Aktuelle Ansicht kopieren</b><small>für Stationen in einer Themendatei</small></button>
        <button class="wz nur-lehrer" data-a="einst"><b>Einstellungen</b><small>Einstiege ein/aus, 3D-Gelände</small></button>
        <button class="wz" data-a="ueber"><b>Über den Geoatlas & Datenschutz</b><small>Quellen, verbundene Dienste, was gespeichert wird</small></button></section>`;
    el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => starteWerkzeug(b.dataset.w)));
    el.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => starteQuiz(QUIZ_SAMMLUNGEN()[+b.dataset.q])));
    el.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => {
      schliesseWerkzeugMenue();
      ({ import: () => $('#datei').click(), sicherung: sicherungSpeichern, thema: alsThemaSpeichern, ansicht: ansichtKopieren, einst: einstellungen, teilen, ueber })[b.dataset.a]();
    }));
  }
  function schliesseWerkzeugMenue() { $('#werkzeuge').hidden = true; $('#btn-werkzeuge').classList.remove('aktiv'); }
  $('#btn-werkzeuge').onclick = () => { const el = $('#werkzeuge'); if (el.hidden) { schliesseInfo(); zeichneWerkzeugMenue(); el.hidden = false; $('#btn-werkzeuge').classList.add('aktiv'); } else schliesseWerkzeugMenue(); };

  async function einstellungen() {
    const alt = localStorage.getItem('atlas2-ion-token') || '';
    const w = await dialog({ titel: 'Einstellungen', untertitel: 'Optional: Mit einem kostenlosen Schlüssel von ion.cesium.com gibt es echtes 3D-Gelände (Berge). Der Schlüssel bleibt nur in diesem Browser gespeichert.', felder: [
      { name: 'token', label: 'Cesium-ion-Zugangsschlüssel', wert: alt },
      { name: 'gelaende', label: '3D-Gelände', typ: 'auswahl', optionen: ['aus', 'an'], wert: einst.gelaende ? 'an' : 'aus' },
      { name: 'einstiege', label: 'Einstiege vor Station 1 zeigen', typ: 'auswahl', optionen: ['an', 'aus'], wert: einst.einstiege === false ? 'aus' : 'an' }] });
    if (!w) return;
    try { w.token ? localStorage.setItem('atlas2-ion-token', w.token.trim()) : localStorage.removeItem('atlas2-ion-token'); } catch (e) { /* egal */ }
    einst.einstiege = w.einstiege !== 'aus'; einst.gelaende = w.gelaende === 'an'; speichereEinst(); setzeGelaende();
  }
  async function setzeGelaende() {
    const token = (() => { try { return localStorage.getItem('atlas2-ion-token'); } catch (e) { return null; } })();
    if (!einst.gelaende) { viewer.terrainProvider = new C.EllipsoidTerrainProvider(); return; }
    if (!token) { melde('Für 3D-Gelände bitte zuerst einen Cesium-ion-Schlüssel eintragen.', 'warn'); return; }
    try { C.Ion.defaultAccessToken = token; viewer.terrainProvider = await C.createWorldTerrainAsync(); melde('3D-Gelände aktiv. Tipp: Mit Strg/Rechtsklick ziehen neigt die Ansicht.'); }
    catch (e) { melde('3D-Gelände nicht verfügbar: ' + e.message, 'warn'); }
  }

  // ---------- Teilen: Link und QR-Code für die Klasse ----------
  // QR-Bibliothek (MIT, Kazuhiko Arase) wird erst beim Teilen geladen. Ohne sie gibt es den Link trotzdem.
  const QR_BIBLIOTHEK = 'https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js';
  let qrLaden = null;
  function ladeQr() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    return qrLaden || (qrLaden = new Promise((ok, fehler) => {
      const sk = document.createElement('script'); sk.src = QR_BIBLIOTHEK; sk.crossOrigin = 'anonymous';
      sk.onload = () => (window.qrcode ? ok(window.qrcode) : fehler(new Error('QR-Bibliothek leer')));
      sk.onerror = () => { qrLaden = null; sk.remove(); fehler(new Error('QR-Bibliothek nicht erreichbar')); };
      document.head.appendChild(sk);
    }));
  }
  function qrSvg(qr, text) {
    const q = qr(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
    return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="QR-Code zum Link"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }
  // Online = über http(s) und nicht nur auf diesem Computer (localhost). Sonst braucht es die eingetragene Online-Adresse.
  const istOnline = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  function teilen() {
    schliesseWerkzeugMenue();
    const hg = $('#dialog');
    const st = thema && thema.stationen && stationNr >= 0 ? thema.stationen[stationNr] : null;
    const ziele = [];
    if (st) ziele.push(['station', `Station ${stationNr + 1}: ${st.titel}`]);
    if (thema) ziele.push(['thema', `Thema „${thema.titel}“ von Anfang an`]);
    ziele.push(['start', 'Startseite mit allen Themen'], ['frei', 'Freies Erkunden']);
    hg.innerHTML = `<form class="dialog panel teilen">
      <h2>Mit der Klasse teilen</h2>
      <p class="unter">Schülerinnen und Schüler öffnen den Link am iPad, Handy oder Computer – ohne Anmeldung und ohne App.</p>
      ${istOnline ? '' : `<p class="hinweis">Der Atlas läuft gerade nur auf diesem Computer. Für Schülergeräte muss er einmal online gestellt werden (Anleitung: <code>docs/VEROEFFENTLICHEN.md</code>). Dann hier die Adresse eintragen – sie wird in diesem Browser gemerkt.</p>
        <label><span>Adresse der Online-Fassung</span><input name="adresse" type="url" inputmode="url" placeholder="https://name.github.io/geoatlas-2/" value="${esc(einst.onlineAdresse || '')}"></label>`}
      <div class="teilen-optionen">
        <label><select name="ziel" aria-label="Öffnen bei">${ziele.map(([w, t]) => `<option value="${w}">${esc(t)}</option>`).join('')}</select></label>
        <label><input type="checkbox" name="schueler" checked><span>Schüleransicht (ohne Lehrer-Werkzeuge)</span></label>
        <label><input type="checkbox" name="loesung" checked><span>Lösungen ausblenden</span></label>
        <label class="t-einstieg"><input type="checkbox" name="einstieg"><span>Einstieg auf Schülergeräten zeigen</span></label>
      </div>
      <div class="teilen-link"><input name="link" readonly aria-label="Link"><button type="button" class="knopf k-kopieren">Kopieren</button></div>
      <div class="teilen-qr"></div>
      <div class="dialog-knoepfe"><button type="button" class="knopf k-teilen" hidden>Teilen …</button><button type="button" class="knopf k-gross" disabled>QR-Code groß zeigen</button><button type="submit" class="knopf haupt">Fertig</button></div></form>`;
    hg.hidden = false;
    const form = hg.querySelector('form'), feld = form.elements, qrBox = form.querySelector('.teilen-qr');
    let link = null, svg = '';
    const zu = () => { hg.hidden = true; hg.innerHTML = ''; };
    function aktualisiere() {
      const ziel = feld.ziel.value;
      const o = { thema: ziel === 'station' || ziel === 'thema' ? thema.id : null, station: ziel === 'station' ? stationNr + 1 : null, frei: ziel === 'frei',
        schueler: feld.schueler.checked, loesungAus: feld.loesung.checked };
      // Der Einstieg ist für die gemeinsame Arbeit am Beamer gedacht: Schüler-Links beginnen ohne Häkchen bei Station 1.
      const waehlbar = o.schueler && (ziel === 'start' || !!(o.thema && thema.einstieg));
      form.querySelector('.t-einstieg').hidden = !waehlbar;
      if (waehlbar && !feld.einstieg.checked) o.einstiegAus = true;
      const basis = istOnline ? location.href : (feld.adresse.value.trim() || null);
      if (!istOnline) { einst.onlineAdresse = basis && K.grundAdresse(basis) ? basis : ''; speichereEinst(); }
      link = K.teilLink(basis || (/^https?:$/.test(location.protocol) ? location.href : null), o);
      feld.link.value = link || '';
      feld.link.placeholder = 'Zuerst oben die Online-Adresse eintragen';
      form.querySelector('.k-kopieren').disabled = !link;
      const tb = form.querySelector('.k-teilen'); tb.hidden = !(link && navigator.share);
      svg = ''; form.querySelector('.k-gross').disabled = true;
      if (!link) { qrBox.innerHTML = ''; return; }
      const fuer = link;
      qrBox.innerHTML = '<p class="klein">QR-Code wird erstellt …</p>';
      ladeQr().then((qr) => { if (fuer !== link) return; svg = qrSvg(qr, link); qrBox.innerHTML = svg + '<p class="klein">Mit der Kamera des iPads scannen.</p>'; form.querySelector('.k-gross').disabled = false; })
        .catch(() => { if (fuer === link) qrBox.innerHTML = '<p class="klein">QR-Code nicht verfügbar (keine Verbindung zu cdn.jsdelivr.net). Der Link funktioniert trotzdem.</p>'; });
    }
    form.oninput = (e) => { if (e.target.name !== 'link') aktualisiere(); };
    form.onchange = form.oninput;
    feld.link.onfocus = () => feld.link.select();
    form.querySelector('.k-kopieren').onclick = () => {
      const fertig = () => melde('Link kopiert – z. B. in Teams, Moodle, E-Mail oder WebUntis einfügen.');
      const ersatz = () => { feld.link.select(); try { document.execCommand('copy'); fertig(); } catch (e) { melde('Bitte den markierten Link selbst kopieren.', 'warn'); } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(fertig, ersatz); else ersatz();
    };
    form.querySelector('.k-teilen').onclick = () => navigator.share({ title: 'Geoatlas', text: thema ? thema.titel : 'Geoatlas', url: link }).catch(() => {});
    form.querySelector('.k-gross').onclick = () => {
      const g = document.createElement('div'); g.className = 'qr-gross'; g.title = 'Schließen';
      g.innerHTML = `${svg}<p>${esc(link)}</p><small>Antippen oder Esc schließt</small>`;
      g.onclick = () => g.remove(); document.body.appendChild(g);
    };
    form.onsubmit = (e) => { e.preventDefault(); zu(); };
    form.onkeydown = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      const gross = document.querySelector('.qr-gross');
      if (gross) gross.remove(); else zu();
    };
    hg.onmousedown = (e) => { if (e.target === hg) zu(); };
    aktualisiere();
  }

  // ---------- Über den Geoatlas & Datenschutz ----------
  function ueber() {
    schliesseWerkzeugMenue();
    dialog({ titel: 'Über den Geoatlas', nurOk: true, ok: 'Schließen', html: `<div class="ueber">
      <p>Ein interaktiver Globus für den Unterricht in Geographie und wirtschaftlicher Bildung (Lehrplan GW 2023, Sekundarstufe I).
        Die Quelle jeder Karte steht bei der Ebene (Knopf <b>i</b>) und in der Infokarte.</p>
      <h3>Datenschutz</h3>
      <ul><li>Keine Anmeldung, keine Werbung, keine Cookies, keine Analyse- oder Tracking-Dienste.</li>
        <li>Eigene Marker, Linien und Einstellungen bleiben <b>nur in diesem Browser auf diesem Gerät</b>. Sie werden nirgends hochgeladen.</li>
        <li>Für Globus und Karten lädt der Browser Inhalte von diesen Diensten. Dabei sehen sie – wie bei jeder Website – die IP-Adresse des Geräts:
          <ul><li>jsDelivr (Globus-Programm CesiumJS, QR-Code)</li><li>EOX (Satellitenbild), OpenStreetMap und OpenTopoMap (Karten)</li>
          <li>nur bei der Ortssuche im Internet: Photon von Komoot</li><li>nur bei der Ebene „Erdbeben live“: USGS</li>
          <li>nur mit eigenem Schlüssel für 3D-Gelände: Cesium ion</li>${istOnline ? `<li>der Anbieter, auf dem diese Seite liegt (${esc(location.hostname)})</li>` : ''}</ul></li></ul>
      <p class="klein">Hinweis: Ländergrenzen und -namen folgen Natural Earth bzw. offiziellen Statistiken und sind keine Stellungnahme zu Gebietsansprüchen.</p></div>` });
  }

  // Startbildschirm
  // Startbildschirm: Reiter „Alle Themen“ und je Klasse die Kompetenzbereiche des Lehrplans mit passenden Themen
  const LP = G.lehrplan;
  const klassenVon = (t) => [...new Set((t.lehrplan || []).map((c) => +String(c).split('.')[0]))].sort();
  const themenZu = (codes) => THEMEN.filter((t) => (t.lehrplan || []).some((c) => codes.includes(String(c))));
  function themenKarte(t, klein) {
    const kl = klassenVon(t), voll = findeThema(t.id), e = einstiegeAn() && voll.einstieg;
    const kopf = `<span class="tk-fach">${kl.length ? kl.map((k) => k + '. Kl.').join(' · ') : esc(t.fach || 'GW')}${t.lehrplan ? ' · ' + esc(t.lehrplan.join(', ')) : ''}</span><b>${esc(t.titel)}</b>`;
    const fuss = `<span class="tk-fuss">${umfang(voll)} · ${(t.ebenen || []).length} Ebenen</span>`;
    if (klein) return `<button class="tk klein" data-t="${esc(t.id)}" style="--f:${esc(t.farbe || '#2c7be5')}">${kopf}${fuss}</button>`;
    return `<article class="tk karte" style="--f:${esc(t.farbe || '#2c7be5')}">${kopf}<span class="tk-unter">${esc(t.untertitel || '')}</span>${fuss}${kartenKnoepfe(voll, e)}</article>`;
  }
  /** „6 Stationen mit Heftseite · Einstieg: Rätselbild, ca. 5 Minuten“ – dieselbe Zahl wie „Station 1 von 6“. */
  function umfang(t) {
    const n = (t.stationen || []).length, e = einstiegeAn() && t.einstieg;
    return `${n} ${n === 1 ? 'Station' : 'Stationen'}${t.heft ? ' mit Heftseite' : ''}${e ? ` · <span class="kk-einstieg">Einstieg: ${esc(e.art)}${e.dauer ? ', ' + esc(e.dauer) : ''}</span>` : ''}`;
  }
  function kartenKnoepfe(t, e) {
    return `<div class="kk-knoepfe"><button class="knopf haupt" data-t="${esc(t.id)}">Starten</button>${e ? `<button class="knopf" data-t="${esc(t.id)}" data-st="0">Ohne Einstieg</button>` : ''}${t.heft ? `<button class="knopf" data-heft="${esc(t.id)}">Heftseite</button>` : ''}${t.heft && blattVon(t) ? `<button class="knopf" data-blatt="${esc(t.id)}">Arbeitsblatt</button>` : ''}</div>`;
  }
  function zeichneStart() {
    const el = $('#start');
    const reiter = einst.startReiter || 'unterricht';
    const probleme = THEMEN_PROBLEME.length ? `<div class="start-warn">⚠ ${THEMEN_PROBLEME.map((p) => `Thema „${esc(p.titel || '?')}“ nicht geladen: ${esc(p.fehler.join('; '))}`).join('<br>')}</div>` : '';
    const frei = `<button class="tk frei" data-t="" style="--f:#8c9aa8"><span class="tk-fach">Freies Erkunden</span><b>Die Erde entdecken</b><span class="tk-unter">Länder anklicken, suchen, messen, Marker setzen, Quiz, Ebenen frei kombinieren</span><span class="tk-fuss">alle Grundlagen</span></button>`;
    let inhalt;
    const kl = LP && LP.klassen.find((k) => 'k' + k.nr === reiter);
    if (reiter === 'unterricht') inhalt = unterrichtHtml();
    else if (kl) {
      inhalt = `<h2 class="kl-titel">${kl.nr}. Klasse: ${esc(kl.titel)}</h2>` + kl.bereiche.map((b) => {
        const codes = b.kompetenzen.map((k) => k.code);
        const themen = themenZu(codes);
        return `<section class="bereich"><h3>${esc(b.titel)}</h3>
          ${themen.length ? `<div class="themenkarten kompakt">${themen.map((t) => themenKarte(t, true)).join('')}</div>` : ''}
          <ul class="kompetenzen">${b.kompetenzen.map((k) => {
            const ts = themenZu([k.code]);
            const rechts = ts.length ? ts.map((t) => `<button class="chip" data-t="${esc(t.id)}" style="--f:${esc(t.farbe || '#2c7be5')}">${esc(t.titel)}</button>`).join('')
              : k.idee ? `<span class="idee">Idee: ${esc(k.idee)}</span>` : k.raeumlich === false ? '<span class="leer">kaum kartografisch – im Atlas nur über Fallbeispiele</span>' : '<span class="leer">noch kein Thema</span>';
            return `<li><span class="kc">${esc(k.code)}</span><span class="kt">${esc(k.kurz)}</span><span class="kr">${rechts}</span></li>`;
          }).join('')}</ul></section>`;
      }).join('') + `<p class="klein lp-quelle">Gliederung nach <a href="${esc(LP.quelle.url)}" target="_blank" rel="noopener">${esc(LP.quelle.name)}</a>. Kurzfassungen der Kompetenzen, nicht der Wortlaut.</p>`;
    } else {
      const sortiert = [...THEMEN].sort((a, b) => (klassenVon(a)[0] || 9) - (klassenVon(b)[0] || 9));
      inhalt = `<div class="themenkarten">${sortiert.map((t) => themenKarte(t)).join('')}${frei}</div>`;
    }
    const reiterHtml = [['unterricht', 'Unterricht: Kapitel'], ['alle', 'Alle Themen']].concat(LP ? LP.klassen.map((k) => ['k' + k.nr, 'Lehrplan ' + k.nr + '. Kl.']) : [])
      .map(([id, txt]) => `<button class="reiter ${id === reiter ? 'aktiv' : ''}" data-reiter="${id}">${txt}</button>`).join('');
    el.innerHTML = `<div class="start-inhalt">
      <h1>Geoatlas <small class="start-zusatz">Version 3.1.0</small></h1><p class="start-unter">Wähle Klasse und Kapitel – mit Karten am Globus und einer Heftseite zum Abschluss. Oder wähle ein Thema oder erkunde die Erde frei.</p>
      <div class="reiterleiste">${reiterHtml}<button class="reiter frei-knopf" data-t="">Frei erkunden</button></div>
      ${inhalt}${probleme}
      <p class="start-tipps">${beruehrung
        ? '<b>Bedienung:</b> Mit einem Finger drehen, mit zwei Fingern zoomen und neigen. Antippen zeigt Infos zum Land.'
        : '<b>Tasten:</b> → / Leertaste nächste Station · ← zurück · P Präsentation · F Vollbild · E Ebenen · Esc schließen'}<br>
      Ebenen aus verschiedenen Themen lassen sich kombinieren: Ebenen → „Ebenen kombinieren“.<span class="nur-lehrer"> Neues Thema: <code>themen/_vorlage.js</code>. Mit der Klasse teilen: Knopf „Teilen“.</span><br>
      <button class="knopf klein start-ueber">Über den Geoatlas & Datenschutz</button></p></div>`;
    bindeKarten(el);
    const ks = el.querySelector('#kap-suche');
    if (ks) ks.oninput = () => {
      const w = K.normName(ks.value), box = el.querySelector('#kap-treffer'), rest = el.querySelector('#kap-liste');
      rest.hidden = w.length > 1; box.hidden = !rest.hidden;
      if (box.hidden) return;
      const teile = ks.value.split(/\s+/).map(K.normName).filter(Boolean);
      const passt = (t) => { const x = [t.titel, t.untertitel, ...(t.ziele || []), ...(t.stationen || []).map((s) => s.titel)].join(' ').split(/[\s–/-]+/).map(K.normName); return teile.every((s) => x.some((y) => y.includes(s))); };
      const kap = KAPITEL.filter(passt).sort((a, b) => a.klasse - b.klasse || a.nr - b.nr), th = THEMEN.filter(passt);
      box.innerHTML = (kap.length ? `<div class="kapitelliste">${kap.map(kapitelKarte).join('')}</div>` : '') + (th.length ? `<h3>Themen</h3><div class="themenkarten kompakt">${th.map((t) => themenKarte(t, true)).join('')}</div>` : '')
        || '<p class="leer-hinweis">Nichts gefunden. Orte und Länder findest du über das Suchfeld am Globus.</p>';
      bindeKarten(box);
    };
    el.querySelectorAll('[data-klasse]').forEach((b) => (b.onclick = () => { einst.unterrichtKlasse = +b.dataset.klasse; speichereEinst(); zeichneStart(); }));
    el.querySelector('.start-ueber').onclick = ueber;
    el.querySelectorAll('[data-reiter]').forEach((b) => (b.onclick = () => { einst.startReiter = b.dataset.reiter; speichereEinst(); zeichneStart(); el.scrollTop = 0; }));
  }
  function bindeKarten(el) {
    el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => oeffneThema(b.dataset.t || null, b.dataset.st != null ? +b.dataset.st : null)));
    el.querySelectorAll('[data-heft]').forEach((b) => (b.onclick = () => { const t = findeThema(b.dataset.heft); if (t) { oeffneThema(t.id, t.stationen.length - 1); zeigeHeft(thema); } }));
    el.querySelectorAll('[data-blatt]').forEach((b) => (b.onclick = () => { const t = findeThema(b.dataset.blatt); if (t) { oeffneThema(t.id, t.stationen.length - 1); zeigeHeft(thema, 'blatt'); } }));
  }
  function kapitelKarte(k) {
    const buch = K.buchText(k.buch), t = findeThema(k.id), e = einstiegeAn() && k.einstieg;
    return `<article class="kk" style="--f:${esc(k.farbe || '#2c7be5')}">
      <div class="kk-nr">${esc(k.klasse)}. Klasse · Kapitel ${esc(k.nr)}${k.lehrplan ? `<span>Lehrplan ${esc(k.lehrplan.join(', '))}</span>` : ''}</div>
      <h3>${esc(k.titel)}</h3>${k.untertitel ? `<p class="kk-unter">${esc(k.untertitel)}</p>` : ''}
      <p class="kk-umfang">${umfang(t)}</p>
      ${k.ziele && k.ziele.length ? `<details class="kk-mehr"><summary>Lernziele${buch ? ' und Buchseiten' : ''}</summary><ul class="kk-ziele">${k.ziele.map((z) => `<li>${esc(z)}</li>`).join('')}</ul>${buch ? `<div class="kk-buch nur-lehrer">${esc(buch)}</div>` : ''}</details>` : ''}
      ${kartenKnoepfe(t, e)}
    </article>`;
  }
  // Menü „Unterricht“: Klasse wählen → Kapitel in Buchreihenfolge (nr) → Starten oder gleich die Heftseite
  function unterrichtHtml() {
    const nr = einst.unterrichtKlasse || 1;
    const lpK = LP && LP.klassen.find((k) => k.nr === nr);
    const wahl = [1, 2, 3, 4].map((n) => `<button class="kl-wahl ${n === nr ? 'aktiv' : ''}" data-klasse="${n}">${n}. Klasse<small>${KAPITEL.filter((k) => k.klasse === n).length} Kapitel</small></button>`).join('');
    const liste = KAPITEL.filter((k) => k.klasse === nr).sort((a, b) => a.nr - b.nr);
    const karten = liste.map(kapitelKarte).join('');
    const z = einst.zuletzt, zt = z && findeThema(z.id), zs = zt && zt.stationen && zt.stationen[z.nr];
    return `${zs ? `<button class="weiter-bei" data-t="${esc(z.id)}" data-st="${z.nr}"><span>Weiter, wo du warst</span><b>${esc(zt.titel)}</b> Station ${z.nr + 1}: ${esc(zs.titel)}</button>` : ''}
      <input id="kap-suche" type="search" placeholder="Kapitel suchen, z. B. Vulkan, Preis, Stadt …" autocomplete="off" aria-label="Kapitel suchen">
      <div id="kap-treffer" hidden></div><div id="kap-liste"><div class="klassenwahl">${wahl}</div>
      ${lpK ? `<h2 class="kl-titel">${nr}. Klasse: ${esc(lpK.titel)}</h2>` : ''}
      ${karten ? `<div class="kapitelliste">${karten}</div>` : `<p class="leer-hinweis">Für die ${nr}. Klasse sind noch keine Kapitel angelegt. Bis dahin: Reiter „Lehrplan ${nr}. Kl.“ zeigt die passenden Themen.</p>`}
      <p class="klein lp-quelle">Inhalte nach dem Lehrplan GW 2023, selbst formuliert. Die Seitenangaben verweisen auf das Schulbuch der Klasse; Buchinhalte sind hier nicht enthalten.</p></div>`;
  }
  function zeigeStart() { zeichneStart(); $('#start').hidden = false; }
  function schliesseStart() { $('#start').hidden = true; }
  $('#btn-start').onclick = () => ($('#start').hidden ? zeigeStart() : schliesseStart());
  $('#station-zeigen').onclick = () => karteSichtbar(true);

  // Präsentation und Vollbild
  function praesentation(an) { document.body.classList.toggle('praesentation', an); setzeSchrift(); $('#btn-praesentation').classList.toggle('aktiv', an); if (an) zeigeSeite(false); }
  $('#btn-praesentation').onclick = () => praesentation(!document.body.classList.contains('praesentation'));
  // Vollbild: Standard und ältere Safari-Variante; auf dem iPhone gibt es keins → Knopf ausblenden (dort: „Zum Home-Bildschirm“)
  const de = document.documentElement;
  const vollbildGeht = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  function vollbild() {
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (de.requestFullscreen) de.requestFullscreen().catch(() => {});
    else if (de.webkitRequestFullscreen) de.webkitRequestFullscreen();
  }
  $('#btn-vollbild').onclick = vollbild;
  if (!vollbildGeht) $('#btn-vollbild').hidden = true;
  $('#btn-teilen').onclick = () => teilen();

  let uhrTaste = 0; // Zeitpunkt des ersten Tastendrucks bei laufender Uhr
  document.addEventListener('keydown', (e) => {
    const gross = document.querySelector('.qr-gross'); if (gross) { if (e.key === 'Escape') gross.remove(); return; }
    if (e.target.closest('input,textarea,select') || !$('#dialog').hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    const vorTaste = k === 'ArrowRight' || k === 'PageDown' || k === ' ', blaettern = vorTaste || k === 'ArrowLeft' || k === 'PageUp';
    if (blaettern && quiz) return; // im Quiz blättert keine Taste zur nächsten Station
    if (blaettern && uhrLaeuft && Date.now() - uhrTaste > 2000) { uhrTaste = Date.now(); melde('Uhr läuft – noch einmal drücken zum Weitergehen', '', 'uhr'); e.preventDefault(); return; }
    if ((k === 'ArrowRight' || k === 'PageDown' || k === ' ') && thema && thema.stationen) { weiter(); e.preventDefault(); }
    else if ((k === 'ArrowLeft' || k === 'PageUp') && thema && thema.stationen) { zurueck(); e.preventDefault(); }
    else if (k === 'p' || k === 'P') praesentation(!document.body.classList.contains('praesentation'));
    else if (k === 'f' || k === 'F') vollbild();
    else if (k === 'e' || k === 'E') zeigeSeite(!$('#seite').classList.contains('offen'));
    else if (k === 's' || k === 'S') { if (thema && thema.stationen) karteSichtbar($('#station').hidden); }
    else if ((k === 'h' || k === 'H') && thema && thema.heft) { if (heftOffen()) schliesseHeft(); else zeigeHeft(thema); }
    else if (k === 'Escape' && heftOffen()) schliesseHeft();
    else if (k === 'Escape') { if (quiz) beendeQuiz(); else if (werkzeug) beendeWerkzeug(); else if (!$('#werkzeuge').hidden) schliesseWerkzeugMenue(); else if (!$('#start').hidden && (thema || G._geoeffnet)) schliesseStart(); else schliesseInfo(); }
    else if (k === '/') { suchFeld.focus(); e.preventDefault(); }
  });

  // Öffentliche Helfer (für Themendateien und die Konsole)
  Object.assign(G, { fliegeZu, oeffneThema, zeigeStation, zeigeEinstieg, starteQuiz, ansichtKopieren, zeigeHeft, zeigeLandInfo, zeigeFakt, themen: THEMEN, kapitelListe: KAPITEL, ebenen: EBENEN });

  // Start: Grundkarte, Grenzen, Namen, eigene Inhalte, dann Themendateien laden
  setzeGrundkarte(einst.basis);
  setzeGrenzen(einst.grenzen);
  setzeNamen(einst.namen); setzeStaedte(einst.staedte);
  if (einst.gelaende) setzeGelaende();
  zeichneEigene(); ladeImporte();
  zeichneSeite();

  const dateien = (G.themenDateien || []).map((f) => 'themen/' + f).concat((G.kapitelDateien || []).map((f) => 'kapitel/' + f));
  let offen = dateien.length;
  const fertig = () => {
    if (--offen > 0) return;
    G._bereit = true;
    oeffneAdresse();
  };
  /** Öffnet, was im Link steht (#thema=…&station=…). Auch, wenn jemand bei offener Seite einen neuen Link einfügt. */
  function oeffneAdresse() {
    const a = K.leseAdresse(location.hash);
    modus.schueler = a.schueler; modus.loesungAus = a.loesungAus; modus.einstiegAus = !!a.einstiegAus;
    document.body.classList.toggle('schueler', a.schueler);
    if (a.thema && (THEMEN.some((t) => t.id === a.thema) || KAPITEL.some((t) => t.id === a.thema))) { G._geoeffnet = true; oeffneThema(a.thema, a.station ? a.station - 1 : null); }
    else if (a.frei) { G._geoeffnet = true; oeffneThema(null); }
    else zeigeStart();
  }
  window.addEventListener('hashchange', () => { if (G._bereit) oeffneAdresse(); });
  if (!offen) { offen = 1; fertig(); }
  for (const f of dateien) {
    const s = document.createElement('script');
    s.src = f;
    s.onload = fertig;
    s.onerror = () => { THEMEN_PROBLEME.push({ titel: f, fehler: ['Datei nicht gefunden – Name in ' + f.split('/')[0] + '/liste.js prüfen'] }); fertig(); };
    document.body.appendChild(s);
  }
  window.addEventListener('error', (e) => { if (e.filename && /(themen|kapitel)\//.test(e.filename)) THEMEN_PROBLEME.push({ titel: e.filename.split('/').pop(), fehler: [e.message + ' (Zeile ' + e.lineno + ')'] }); });
})();
