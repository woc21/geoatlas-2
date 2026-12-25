// Thema: Naturgefahren – Plattengrenzen und Erdbeben (live) (1. Klasse 1.11, 1.12).
// Erdbeben werden beim Einschalten der Ebene live vom U.S. Geological Survey geladen (gemeinfrei).
(function () {
  const P = Geoatlas.daten.platten;
  const farbeNachStaerke = (m) => (m >= 7 ? '#b71c1c' : m >= 6 ? '#f44336' : m >= 5 ? '#ff9800' : '#ffeb3b');

  Geoatlas.thema({
    id: 'naturgefahren',
    titel: 'Naturgefahren: Erdbeben',
    untertitel: 'Warum bebt die Erde – und wen trifft es besonders?',
    lehrplan: ['1.11', '1.12'], farbe: '#e53935',

    ebenen: [
      { id: 'platten', art: 'linien', titel: 'Grenzen der Erdplatten', farbe: '#ff7043', breite: 3,
        legende: [{ farbe: '#ff1744', text: 'Subduktionszone (eine Platte taucht unter die andere)', form: 'linie' }, { farbe: '#ffab91', text: 'andere Plattengrenze', form: 'linie' }],
        linien: P.linien.map((l) => ({ name: 'Plattengrenze ' + l.name, punkte: l.punkte, farbe: l.typ === 'subduction' ? '#ff1744' : '#ffab91', text: l.typ === 'subduction' ? 'Subduktionszone' : 'Plattengrenze' })),
        quelle: P.quelle, stand: P.stand, genauigkeit: P.genauigkeit, inhaltstyp: 'Datenwert',
        hinweis: 'Wissenschaftliches Modell. Plattengrenzen sind in Wirklichkeit oft breite Zonen, keine dünnen Linien.' },
      { id: 'erdbeben', art: 'live', titel: 'Erdbeben der letzten 30 Tage (ab Stärke 4,5, live)', kurz: 'Erdbeben',
        url: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson',
        umwandeln: (j) => j.features.filter((f) => f.geometry && f.properties.mag != null).map((f) => ({
          name: 'Stärke ' + f.properties.mag.toLocaleString('de-AT', { maximumFractionDigits: 1 }),
          lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1],
          text: `${f.properties.place || ''}\nTiefe: ${Math.round(f.geometry.coordinates[2])} km`,
          datum: new Date(f.properties.time).toLocaleString('de-AT'), link: f.properties.url,
          groesse: Math.round(4 + (f.properties.mag - 4) * 4), farbe: farbeNachStaerke(f.properties.mag) })),
        beschriften: false, rand: 1,
        legende: [{ farbe: '#ffeb3b', text: 'Stärke 4,5 bis unter 5', form: 'punkt' }, { farbe: '#ff9800', text: '5 bis unter 6', form: 'punkt' },
          { farbe: '#f44336', text: '6 bis unter 7', form: 'punkt' }, { farbe: '#b71c1c', text: '7 und mehr', form: 'punkt' }],
        quelle: { name: 'U.S. Geological Survey (USGS): Earthquake Hazards Program, Live-Feed', url: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php', lizenz: 'gemeinfrei (Public Domain)' },
        stand: 'live beim Einschalten abgerufen (letzte 30 Tage)', genauigkeit: 'Epizentrum laut USGS; Ortsangabe englisch', inhaltstyp: 'Datenwert',
        zeit: 'die letzten 30 Tage bis zum Abruf', hinweis: 'Jeder Punkt ist ein einzelnes Erdbeben (Epizentrum) – keine Fläche, die betroffen war. Kleinere Beben fehlen.' },
    ],

    stationen: [
      { titel: 'Die Erde ist in Platten zerbrochen',
        text: 'Die äußere Hülle der Erde besteht aus großen **Platten**. Sie bewegen sich langsam – nur einige Zentimeter pro Jahr, etwa so schnell, wie Fingernägel wachsen.\n\nAn den **Plattengrenzen** reiben, stoßen oder schieben sich die Platten aneinander. Rot: Hier taucht eine Platte unter eine andere ab.',
        frage: 'An welchen Kontinenten verlaufen besonders viele rote Linien?',
        loesung: 'Rund um den Pazifik („Pazifischer Feuerring“), z. B. an der Westküste Südamerikas, in Japan und Indonesien.',
        ebenen: ['platten'], ansicht: { lon: 160, lat: 10, hoehe: 22000000 } },
      { titel: 'Erdbeben – live',
        text: 'Jeder Punkt ist ein **Erdbeben der letzten 30 Tage** mit einer Stärke von mindestens 4,5. Die Daten kommen direkt vom geologischen Dienst der USA.\n\nKlickt auf einen Punkt: Ihr seht Datum, Stärke, Tiefe und einen Link zur Meldung.',
        frage: 'Wo liegen die meisten Erdbeben – und was haben sie mit den Plattengrenzen zu tun?',
        loesung: 'Sie liegen meist an oder nahe den Plattengrenzen, weil sich dort Spannungen in der Erdkruste ruckartig lösen.',
        ebenen: ['platten', 'erdbeben'], ansicht: { lon: 150, lat: 10, hoehe: 22000000 } },
      { titel: 'Wen trifft es am stärksten?',
        text: 'Ein gleich starkes Erdbeben kann sehr unterschiedliche Folgen haben. Es kommt darauf an, **wo** es passiert und **wie gut** Menschen vorbereitet sind: Bauweise, Warnsysteme, Rettungsdienste, Geld für den Wiederaufbau.\n\nTipp: Ebenen-Leiste → „Ebenen kombinieren“ → aus „Arm und reich“ die **Einkommensgruppen** dazunehmen.',
        frage: 'Warum richten Erdbeben in armen Ländern oft mehr Schaden an? Wie können Menschen helfen?',
        ebenen: ['erdbeben'], ansicht: 'welt' },
      { titel: 'Naturgefahren in Österreich',
        text: 'Starke Erdbeben sind in Österreich selten. Häufiger sind andere **Naturgefahren**: Hochwasser, Muren, Lawinen, Steinschlag, Stürme, Hitze und Trockenheit.',
        aufgabe: 'Sammelt Naturereignisse aus eurer Region oder aus den Nachrichten und verortet sie mit „Werkzeuge → Nachricht verorten“ (mit Medium und Datum).',
        ebenen: ['erdbeben'], ansicht: 'oesterreich' },
    ],
  });
})();
