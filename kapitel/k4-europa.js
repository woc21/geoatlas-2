// 4. Klasse – Kapitel: Europa gliedern und darstellen (Lehrplan GW 2023: 4.4). Texte selbst formuliert, Daten: Natural Earth und EU-Quellen über die Themen „Orientierung“ und „Die Europäische Union“.
Geoatlas.kapitel({
  id: 'k4-europa',
  klasse: 4,
  nr: 4,
  titel: 'Europa und die EU im Überblick',
  untertitel: 'Wo Europa endet – und wie die EU gewachsen ist',
  lehrplan: ['4.4'],
  farbe: '#1565c0',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die Grenzen Europas beschreiben.',
    'Ich kann Europa in Großregionen gliedern.',
    'Ich kann zeigen, wie die EU gewachsen ist.',
    'Ich kann erklären, warum Europa und die EU nicht dasselbe sind.',
  ],

  ausThemen: { orientierung: ['kontinente'], eu: ['eu-mitglieder', 'eu-wachstum'] },

  einstieg: {
    art: 'Behauptung', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Zuerst das Rätselbild. Die Kinder raten den Kontinent, dann das Land. Die Auflösung überrascht meist. Danach stimmt die Klasse per Handzeichen über die vier Behauptungen ab. Tippt die Mehrheit an, löst aber **noch nicht** auf.\n\n**Am Ende der Stunde:** Bei „Ins Heft“ erscheinen die Vermutungen wieder, dann mit „Auflösen“ prüfen. Die Antworten gelten bis zum Neuladen der Seite.',
    schritte: [
      { titel: 'Hier zahlt man mit Euro. Wo sind wir?', text: 'Regenwald, ein brauner Fluss, ein warmes Meer. Und trotzdem gilt hier das Recht der Europäischen Union.', raetsel: true, grundkarte: 'satellit',
        frage: 'Auf welchem Kontinent liegt dieser Ort?', ansicht: { lon: -52.72, lat: 5.03, hoehe: 48000 } },
      { titel: 'In Südamerika!', text: 'Das ist **Kourou** in **Französisch-Guayana**. Das Gebiet gehört zu Frankreich und damit zur EU. Hier steht auch der Weltraumbahnhof, von dem europäische Raketen starten.',
        frage: 'Wenn ein Teil der EU in Südamerika liegt: Sind Europa und die EU dann dasselbe?', ansicht: { lon: -30, lat: 25, hoehe: 15000000 }, flugdauer: 5,
        quelle: { name: 'Europäische Kommission: The EU and its outermost regions', url: 'https://ec.europa.eu/regional_policy/policy/themes/outermost-regions_en' } },
      { titel: 'Stimmt das?', text: 'Stimmt per Handzeichen ab und tippt an, was die Mehrheit meint.', ansicht: 'europa',
        aussagen: [
          { text: 'Alle Nachbarländer Österreichs sind in der EU.', stimmt: false, erklaerung: 'Die Schweiz und Liechtenstein sind nicht in der EU.' },
          { text: 'Die Türkei liegt auf zwei Kontinenten.', stimmt: true, erklaerung: 'Der Bosporus trennt den europäischen vom asiatischen Teil.' },
          { text: 'Österreich war von Anfang an dabei.', stimmt: false, erklaerung: 'Die Gemeinschaft begann 1958 mit sechs Staaten. Österreich kam 1995 dazu.' },
          { text: 'Ein Land kann die EU wieder verlassen.', stimmt: true, erklaerung: 'Das Vereinigte Königreich ist 2020 ausgetreten („Brexit“).' },
        ] },
    ],
  },

  stationen: [
    { titel: 'Wo endet Europa?',
      text: 'Europa hängt mit Asien zusammen. Als Grenze gelten meist das **Uralgebirge**, der **Uralfluss**, das **Kaspische Meer**, der **Kaukasus** und der **Bosporus**. Russland und die Türkei liegen deshalb **auf zwei Kontinenten**.',
      frage: 'Warum ist die Grenze zwischen Europa und Asien eine Vereinbarung und keine „natürliche“ Grenze?',
      loesung: 'Weil Europa und Asien eine zusammenhängende Landmasse sind. Die Grenze haben Menschen festgelegt – und sie wurde nicht immer gleich gezogen.',
      ebenen: ['kontinente'], ansicht: { lon: 45, lat: 50, hoehe: 9000000 } },
    { titel: 'Großregionen Europas',
      text: 'Man gliedert Europa oft in **Nord-, West-, Mittel-, Süd-, Südost- und Osteuropa**. Österreich liegt in **Mitteleuropa**. Diese Gliederung ist nicht überall gleich – manche Länder werden verschieden zugeordnet.',
      aufgabe: 'Ordnet fünf Länder, die ihr kennt, einer Großregion zu. Vergleicht eure Zuordnungen.',
      ebenen: [], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Europa ist nicht gleich EU',
      text: 'Die **Europäische Union** ist ein Zusammenschluss von **27 Staaten**. Nicht alle Staaten Europas gehören dazu, z. B. die **Schweiz**, **Norwegen** oder das **Vereinigte Königreich**.',
      frage: 'Welche Nachbarländer Österreichs sind nicht in der EU?',
      loesung: 'Die Schweiz und Liechtenstein.',
      ebenen: ['eu-mitglieder'], ansicht: 'europa', markiere: ['CHE', 'NOR', 'GBR'] },
    { titel: 'Wie die EU gewachsen ist',
      text: 'Die Gemeinschaft begann **1958** mit **sechs** Staaten. Österreich trat **1995** bei. Mit dem Regler unten oder ▶ könnt ihr die Erweiterung abspielen.',
      frage: 'Wann kamen besonders viele Staaten auf einmal dazu?',
      loesung: '2004: zehn Staaten, vor allem in Mittel- und Osteuropa.',
      ebenen: ['eu-wachstum'], jahr: 1958, ansicht: 'europa' },
  ],

  heft: {
    ueberschrift: 'Europa und die EU',
    merktext: 'Die Grenze zwischen **Europa und Asien** verläuft meist entlang von Ural, Uralfluss, Kaspischem Meer, Kaukasus und Bosporus. Österreich liegt in **Mitteleuropa**.\n\nDie **Europäische Union** hat heute **27 Mitgliedstaaten**. Sie begann 1958 mit sechs Staaten. **Österreich** ist seit **1995** dabei.\n\nEuropa und EU sind **nicht dasselbe**: Die Schweiz oder Norwegen liegen in Europa, sind aber nicht in der EU.',
    begriffe: [['Europäische Union (EU)', 'Zusammenschluss von 27 europäischen Staaten']],
    skizze: 'Zeichne einen einfachen Umriss Europas und färbe die EU-Staaten ein. Markiere Österreich.',
  },
});
