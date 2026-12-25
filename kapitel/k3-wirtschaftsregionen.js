// 3. Klasse – Kapitel: Wirtschaftsregionen Österreichs (Lehrplan GW 2023: 3.6). Texte selbst formuliert.
// Es gibt keinen Datensatz der Wirtschaftsregionen: Die Stationen zeigen Beispielräume im Satellitenbild; Lage der Ansichten von Hand gewählt.
Geoatlas.kapitel({
  id: 'k3-wirtschaftsregionen',
  klasse: 3,
  nr: 6,
  titel: 'Industrie, Tourismus und Landwirtschaft',
  untertitel: 'Wirtschaftsregionen in Österreich',
  lehrplan: ['3.6'],
  farbe: '#00897b',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Beispiele für Industrie-, Tourismus- und Agrarregionen nennen und zeigen.',
    'Ich kann erklären, warum sich eine Wirtschaftsform in einer Region entwickelt hat.',
    'Ich kann die Wirtschaftskraft der Bundesländer vergleichen.',
  ],

  ausThemen: { oesterreich: ['bundeslaender', 'bl-bip'] },

  stationen: [
    { titel: 'Agrarregion: Marchfeld',
      text: 'Östlich von Wien liegt das **Marchfeld**: flach, fruchtbar und mit warmem, eher trockenem Klima. Hier wird viel **Gemüse** und **Getreide** angebaut, oft mit Bewässerung.',
      frage: 'Welche natürlichen Voraussetzungen erkennt ihr im Satellitenbild?',
      loesung: 'Ebenes Land, große Felder, Flüsse (Donau, March) in der Nähe.',
      ebenen: [], ansicht: { lon: 16.65, lat: 48.25, hoehe: 70000 }, grundkarte: 'satellit' },
    { titel: 'Tourismusregion: die Alpen',
      text: 'In **Tirol, Salzburg** und anderen Alpenregionen ist der **Tourismus** sehr wichtig: im Winter Skifahren, im Sommer Wandern. Viele Menschen arbeiten in Hotels, Gasthäusern und bei Seilbahnen.',
      aufgabe: 'Sucht einen bekannten Skiort, z. B. „Sölden“ oder „Saalbach“. Erkennt ihr Skipisten und Liftanlagen im Satellitenbild?',
      ebenen: [], ansicht: { lon: 11.2, lat: 47.1, hoehe: 160000 }, grundkarte: 'satellit' },
    { titel: 'Industrieregionen',
      text: 'Industrie gibt es vor allem in den **Zentralräumen** um große Städte und entlang von **Verkehrswegen**: z. B. im Raum **Linz–Wels–Steyr**, im **Großraum Graz**, im **Wiener Becken** und im **Rheintal** in Vorarlberg.',
      frage: 'Warum liegen Industrieregionen oft entlang von Flüssen, Bahnlinien und Autobahnen?',
      loesung: 'Weil Rohstoffe und Waren gut an- und abtransportiert werden können und viele Arbeitskräfte in der Nähe wohnen.',
      ebenen: ['bundeslaender'], ansicht: 'oesterreich' },
    { titel: 'Wirtschaftskraft der Bundesländer',
      text: 'Das **BIP pro Kopf** zeigt, wie viel Wirtschaftsleistung pro Einwohnerin und Einwohner in einem Bundesland erbracht wird.',
      frage: 'Welche Bundesländer liegen vorne, welche hinten?',
      ebenen: ['bl-bip'], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Wirtschaftsregionen Österreichs',
    merktext: 'Österreichs Regionen haben unterschiedliche Schwerpunkte. Manche leben vor allem von Feldern und Tieren, andere von Gästen oder von Fabriken.\n\nViele Industriebetriebe liegen an **Flüssen**, Bahnlinien und **Autobahnen**. Dort kann man Rohstoffe und Waren gut transportieren.',
    tabelle: {
      kopf: ['Region', 'Beispiel', 'Warum dort?'],
      zeilen: [
        ['**Agrarregion**', 'Marchfeld, Weinviertel', 'flach, **fruchtbar**, warm'],
        ['**Tourismusregion**', 'Tirol, Salzburger Land', 'Berge, **Schnee**, Seen, Landschaft'],
        ['**Industrieregion**', 'Linz–Wels–Steyr, Graz, Wiener Becken', '**Verkehrswege**, Arbeitskräfte'],
      ],
    },
    begriffe: [['Zentralraum', 'dicht besiedeltes Gebiet um eine große Stadt mit vielen Betrieben']],
    skizze: 'Zeichne einen Umriss von Österreich. Markiere aus jeder Zeile der Tabelle ein Beispiel. Nimm drei Farben.',
  },
});
