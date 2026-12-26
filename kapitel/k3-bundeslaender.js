// 3. Klasse – Kapitel: Österreich und seine Bundesländer (Lehrplan GW 2023: 3.1, 3.15). Texte selbst formuliert, Daten: Statistik Austria/Eurostat über das Thema „Leben und Wirtschaften in Österreich“.
Geoatlas.kapitel({
  id: 'k3-bundeslaender',
  klasse: 3,
  nr: 1,
  titel: 'Österreich und seine Bundesländer',
  untertitel: 'Neun Bundesländer, neun Hauptstädte – ein Überblick',
  lehrplan: ['3.1', '3.15'],
  farbe: '#e53935',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die neun Bundesländer und ihre Hauptstädte nennen und zeigen.',
    'Ich kann die Nachbarländer Österreichs nennen.',
    'Ich kann sagen, welche Bundesländer viele und welche wenige Einwohner haben.',
  ],

  ausThemen: { oesterreich: ['bundeslaender', 'landeshauptstaedte', 'bl-einwohner'] },

  stationen: [
    { titel: 'Österreich in Europa',
      text: 'Österreich liegt in **Mitteleuropa** und hat **acht Nachbarländer**: Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz und Liechtenstein. Österreich hat keinen Zugang zum Meer – es ist ein **Binnenland**.',
      aufgabe: 'Zählt die Nachbarländer reihum im Uhrzeigersinn, beginnend im Norden.',
      ebenen: [], ansicht: 'mitteleuropa', markiere: ['AUT'] },
    { titel: 'Neun Bundesländer',
      text: 'Österreich ist ein **Bundesstaat** aus **neun Bundesländern**. Tippt auf ein Bundesland, um seine Eckdaten zu sehen.',
      ebenen: ['bundeslaender', 'landeshauptstaedte'], ansicht: 'oesterreich',
      quiz: { titel: 'Bundesländer Österreichs', laender: ['AT11', 'AT12', 'AT13', 'AT21', 'AT22', 'AT31', 'AT32', 'AT33', 'AT34'], gebiete: 'bundeslaender', ansicht: 'oesterreich', runden: 9 } },
    { titel: 'Hauptstädte',
      text: '**Wien** ist die Bundeshauptstadt und zugleich ein eigenes Bundesland. Jedes Bundesland hat eine **Landeshauptstadt**.',
      frage: 'Welche Landeshauptstadt liegt am weitesten im Westen, welche am weitesten im Osten?',
      loesung: 'Im Westen Bregenz (Vorarlberg), im Osten Eisenstadt (Burgenland). Wien liegt knapp westlich davon.',
      ebenen: ['landeshauptstaedte', 'bundeslaender'], ansicht: 'oesterreich' },
    { titel: 'Wo leben die meisten Menschen?',
      text: 'Die Karte zeigt die **Einwohnerzahl** der Bundesländer.',
      frage: 'Welches Bundesland hat die meisten Einwohnerinnen und Einwohner, welches die wenigsten?',
      loesung: 'Die meisten: Wien. Die wenigsten: Burgenland.',
      ebenen: ['bl-einwohner'], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Österreich und seine Bundesländer',
    merktext: 'Österreich liegt in **Mitteleuropa**. Es hat **acht** Nachbarländer und keinen Zugang zum Meer. Es ist ein **Bundesstaat** mit **neun** Bundesländern.\n\nWien ist die Bundeshauptstadt und zugleich ein eigenes Bundesland. Dort leben auch die meisten Menschen.',
    tabelle: {
      kopf: ['Bundesland', 'Landeshauptstadt'],
      zeilen: [
        ['Wien', 'Wien'], ['Niederösterreich', 'St. Pölten'], ['Burgenland', '**Eisenstadt**'],
        ['Oberösterreich', '**Linz**'], ['Salzburg', 'Salzburg'], ['Steiermark', '**Graz**'],
        ['Kärnten', 'Klagenfurt am Wörthersee'], ['Tirol', 'Innsbruck'], ['Vorarlberg', '**Bregenz**'],
      ],
    },
    begriffe: [
      ['Bundesstaat', 'ein Staat, der aus mehreren Ländern mit eigener Regierung besteht'],
      ['Binnenland', 'ein Land ohne Zugang zum Meer'],
    ],
    skizze: 'Zeichne Österreich mit den Grenzen der Bundesländer. Trage die Landeshauptstädte als Punkte ein.',
  },
});
