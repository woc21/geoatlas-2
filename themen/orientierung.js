// Thema: Orientierung auf der Erde – Kontinente, Ozeane, Gradnetz, Maßstabsebenen (1. Klasse, auch als Wiederholung).
(function () {
  const K = Geoatlas.kern;
  const L = Geoatlas.daten.laender;
  const KONT = [
    ['Europe', 'Europa', '#4e8fe0'], ['Asia', 'Asien', '#f2b134'], ['Africa', 'Afrika', '#d9574a'],
    ['North America', 'Nordamerika', '#4cb782'], ['South America', 'Südamerika', '#9b6fd6'], ['Oceania', 'Australien und Ozeanien', '#3bb6c4'], ['Antarctica', 'Antarktis', '#e0e6ec'],
  ];
  const NE = { quelle: L.quelle, stand: L.stand, genauigkeit: L.genauigkeit };
  // Wendekreise ±23,44°, Polarkreise ±66,56° (Werte für die Gegenwart; sie verschieben sich sehr langsam)
  const gradnetzLinien = [
    { name: 'Äquator (0°)', punkte: K.breitenkreis(0), farbe: '#ff5252', breite: 4, text: 'Teilt die Erde in Nord- und Südhalbkugel.' },
    { name: 'Nördlicher Wendekreis (23,4° N)', punkte: K.breitenkreis(23.44), farbe: '#ffb74d', gestrichelt: true, text: 'Am 21. Juni steht die Sonne hier mittags senkrecht.' },
    { name: 'Südlicher Wendekreis (23,4° S)', punkte: K.breitenkreis(-23.44), farbe: '#ffb74d', gestrichelt: true, text: 'Am 21. Dezember steht die Sonne hier mittags senkrecht.' },
    { name: 'Nördlicher Polarkreis (66,6° N)', punkte: K.breitenkreis(66.56), farbe: '#81d4fa', gestrichelt: true, text: 'Nördlich davon gibt es Polartag und Polarnacht.' },
    { name: 'Südlicher Polarkreis (66,6° S)', punkte: K.breitenkreis(-66.56), farbe: '#81d4fa', gestrichelt: true, text: 'Südlich davon gibt es Polartag und Polarnacht.' },
  ];
  const netz = [];
  for (let b = -60; b <= 60; b += 30) if (b !== 0) netz.push({ name: `${Math.abs(b)}° ${b > 0 ? 'N' : 'S'}`, punkte: K.breitenkreis(b), farbe: 'rgba(255,255,255,0.55)', breite: 1.5 });
  for (let l = -150; l <= 180; l += 30) if (l !== 0) netz.push({ name: `${Math.abs(l)}° ${l > 0 ? 'O' : 'W'}`, punkte: K.meridian(l), farbe: 'rgba(255,255,255,0.55)', breite: 1.5 });

  Geoatlas.thema({
    id: 'orientierung',
    titel: 'Orientierung auf der Erde',
    untertitel: 'Kontinente, Ozeane, Gradnetz – und wo wir leben',
    lehrplan: ['1.3', '1.4', '4.4'], farbe: '#26a69a',

    ebenen: [
      { id: 'kontinente', art: 'gruppen', titel: 'Kontinente', kurz: 'Kontinent',
        gruppen: KONT.map(([en, de, f]) => ({ text: de, farbe: f, laender: L.laender.filter((l) => l.kontinent === en).map((l) => l.iso) })),
        ...NE, inhaltstyp: 'Datenwert', deckkraft: 0.7,
        hinweis: 'Natural Earth ordnet jeden Staat als Ganzes einem Kontinent zu. Russland und die Türkei liegen aber in Europa und Asien – die Grenze verläuft entlang von Ural und Bosporus.' },
      { id: 'ozeane', art: 'punkte', titel: 'Ozeane und Meere', farbe: '#81d4fa', groesse: 9, namenReichweite: 30000000, legendeText: 'Name des Ozeans (Lage der Beschriftung von Hand gewählt)',
        punkte: [
          { name: 'Pazifischer Ozean', lon: -140, lat: 5, text: 'Größter und tiefster Ozean der Erde.' },
          { name: 'Pazifischer Ozean', lon: 165, lat: 15, text: 'Größter und tiefster Ozean der Erde.' },
          { name: 'Atlantischer Ozean', lon: -35, lat: 20, text: 'Trennt Europa und Afrika von Amerika.' },
          { name: 'Indischer Ozean', lon: 78, lat: -18, text: 'Liegt zwischen Afrika, Asien und Australien.' },
          { name: 'Arktischer Ozean (Nordpolarmeer)', lon: 0, lat: 84, text: 'Kleinster Ozean, großteils mit Meereis bedeckt.' },
          { name: 'Südlicher Ozean', lon: 20, lat: -62, text: 'Umgibt die Antarktis.' },
          { name: 'Mittelmeer', lon: 18, lat: 34.5, text: 'Nebenmeer des Atlantiks zwischen Europa, Afrika und Asien.' },
        ],
        quelle: { name: 'eigene Beschriftung' }, stand: '2026', genauigkeit: 'nur Beschriftungspunkt, keine Meeresgrenzen', inhaltstyp: 'Unterrichtsmaterial' },
      { id: 'gradnetz-besondere', art: 'linien', titel: 'Äquator, Wendekreise, Polarkreise', rhumb: true, beschriften: true, legende: [
          { farbe: '#ff5252', text: 'Äquator', form: 'linie' }, { farbe: '#ffb74d', text: 'Wendekreise', form: 'linie' }, { farbe: '#81d4fa', text: 'Polarkreise', form: 'linie' }],
        linien: gradnetzLinien,
        quelle: { name: 'Gradnetz der Erde (geometrische Definition)' }, stand: 'Wende- und Polarkreise für die Gegenwart (verschieben sich sehr langsam)', genauigkeit: 'exakte Breitenlage', inhaltstyp: 'Unterrichtsmaterial' },
      { id: 'gradnetz', art: 'linien', titel: 'Gradnetz (alle 30°) und Nullmeridian', rhumb: true, beschriften: true,
        legende: [{ farbe: '#ffd54f', text: 'Nullmeridian (Greenwich)', form: 'linie' }, { farbe: 'rgba(255,255,255,0.7)', text: 'Breiten- und Längenkreise', form: 'linie' }],
        linien: netz.concat([{ name: 'Nullmeridian (0°)', punkte: K.meridian(0), farbe: '#ffd54f', breite: 3, text: 'Läuft durch Greenwich in London und teilt die Erde in West- und Osthalbkugel.' }]),
        quelle: { name: 'Gradnetz der Erde (geometrische Definition)' }, stand: '–', genauigkeit: 'exakte Lage', inhaltstyp: 'Unterrichtsmaterial' },
      { id: 'hauptstaedte-at', art: 'punkte', titel: 'Wien – unsere Bundeshauptstadt', farbe: '#ffd54f', namenReichweite: 25000000,
        punkte: [{ name: 'Wien', lon: 16.37, lat: 48.21, text: 'Lage: etwa 48° nördliche Breite und 16° östliche Länge.' }],
        quelle: { name: 'eigene Beschriftung' }, stand: '2026', genauigkeit: 'Punkt von Hand gesetzt (Stadtmitte, gerundet)', inhaltstyp: 'Unterrichtsmaterial' },
    ],

    stationen: [
      { titel: 'Die Erde – ein Globus',
        text: 'Ein **Globus** ist ein verkleinertes Modell der Erde. Er zeigt Länder und Meere ohne Verzerrung.\n\nDreht den Globus mit der Maus, zoomt mit dem Mausrad. Mit gedrückter rechter Maustaste (oder Strg) könnt ihr ihn neigen.',
        frage: 'Was ist auf der Erde mehr: Land oder Wasser?',
        loesung: 'Wasser: Etwa zwei Drittel der Erdoberfläche sind von Meeren bedeckt.',
        ebenen: ['ozeane'], ansicht: 'welt', grundkarte: 'satellit' },
      { titel: 'Sieben Kontinente',
        text: 'Die großen Landmassen heißen **Kontinente**: Europa, Asien, Afrika, Nordamerika, Südamerika, Australien und Ozeanien sowie die Antarktis.\n\nKlickt auf ein Land – im Infofeld steht, zu welchem Kontinent es gezählt wird.',
        aufgabe: 'Zählt die Kontinente, die ihr seht, wenn ihr den Globus einmal ganz herumdreht.',
        frage: 'Europa und Asien hängen zusammen. Wo könnte die Grenze sein?',
        loesung: 'Man zieht sie meist entlang des Uralgebirges, des Uralflusses, des Kaukasus und des Bosporus.',
        ebenen: ['kontinente'], ansicht: 'welt' },
      { titel: 'Fünf Ozeane',
        text: 'Zwischen den Kontinenten liegen die **Ozeane**: Pazifik, Atlantik, Indischer Ozean, Arktischer Ozean und Südlicher Ozean. Kleinere Meere wie das **Mittelmeer** gehören zu ihnen.',
        frage: 'Welchen Ozean würdet ihr überqueren, wenn ihr von Österreich nach New York fliegt?',
        loesung: 'Den Atlantischen Ozean.',
        ebenen: ['kontinente', 'ozeane'], ansicht: { lon: -20, lat: 15, hoehe: 21000000 } },
      { titel: 'Das Gradnetz',
        text: 'Damit man jeden Ort genau angeben kann, ist die Erde in ein **Gradnetz** eingeteilt:\n- **Breitenkreise** laufen parallel zum Äquator (von 0° bis 90° Nord oder Süd).\n- **Längenkreise (Meridiane)** laufen von Pol zu Pol (von 0° bis 180° Ost oder West).\n\nDer **Äquator** teilt die Erde in Nord- und Südhalbkugel, der **Nullmeridian** durch Greenwich in West- und Osthalbkugel.',
        frage: 'Liegt Österreich auf der Nord- oder Südhalbkugel? Auf der West- oder Osthalbkugel?',
        loesung: 'Nordhalbkugel und Osthalbkugel.',
        ebenen: ['gradnetz', 'gradnetz-besondere'], ansicht: { lon: 0, lat: 20, hoehe: 22000000 } },
      { titel: 'Wendekreise und Polarkreise',
        text: 'Zwischen den **Wendekreisen** steht die Sonne einmal oder zweimal im Jahr mittags genau senkrecht – dort ist es das ganze Jahr warm (Tropen).\n\nJenseits der **Polarkreise** gibt es im Sommer Tage, an denen die Sonne nicht untergeht (Polartag), und im Winter Tage ohne Sonnenaufgang (Polarnacht).',
        frage: 'Welche Länder Europas liegen teilweise nördlich des Polarkreises?',
        loesung: 'Norwegen, Schweden, Finnland und Russland (Island berührt ihn mit einer kleinen Insel).',
        ebenen: ['gradnetz-besondere', 'kontinente'], ansicht: { lon: 15, lat: 30, hoehe: 16000000 } },
      { titel: 'Wo liegt Österreich?',
        text: 'Wien liegt ungefähr bei **48° nördlicher Breite** und **16° östlicher Länge**.\n\nMit dem Werkzeug „Entfernung messen“ könnt ihr ausprobieren: Wie weit ist es von Wien zum Äquator? Und zum Nordpol?',
        aufgabe: 'Messt die Entfernung von Wien zum Äquator (geradeaus nach Süden).',
        loesung: 'Etwa 5.350 km (48 Breitengrade × rund 111 km).',
        ebenen: ['gradnetz', 'gradnetz-besondere', 'hauptstaedte-at'], ansicht: { lon: 16, lat: 30, hoehe: 12000000 } },
      { titel: 'Von der Welt bis zur Schule: Maßstabsebenen',
        text: 'Wir können denselben Ort auf verschiedenen **Maßstabsebenen** betrachten: **Welt → Europa → Österreich → Bundesland → Gemeinde → Schule**.\n\nGebt oben im Suchfeld euren Schulort ein und zoomt Schritt für Schritt hinein. Wechselt dabei zwischen **Satellit** und **Landkarte** (Ebenen-Leiste).',
        aufgabe: 'Setzt mit „Werkzeuge → Marker setzen“ einen Marker auf eure Schule und auf euer Zuhause. Wie weit ist euer Schulweg (Luftlinie)?',
        frage: 'Was sieht man auf dem Satellitenbild, was auf der Landkarte nicht – und umgekehrt?',
        ebenen: [], ansicht: 'oesterreich' },
    ],
  });
})();
