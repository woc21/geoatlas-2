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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 4 Minuten',
    lehrer: '**Ablauf:** Alle Namen und Grenzen sind ausgeblendet. Zwei oder drei Kinder kommen nacheinander zum Bild und fahren mit dem Finger die vermutete Grenze Österreichs nach. Die Klasse ruft „wärmer“ oder „kälter“. In Schritt 2 zeigt jedes Kind die geschätzte Zahl mit den Fingern.\n\n**Mögliche Antworten:** Orientierung an den Alpen, am Bodensee, am Neusiedler See, an der Donau. Geschätzt werden meist 5 bis 7 Nachbarländer.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann eine stumme Karte oder einen Umriss an der Tafel verwenden.\n\n**Danach:** Station 1 zeigt die Grenzen und beantwortet die Frage aus Schritt 2.',
    schritte: [
      { titel: 'Wo ist Österreich?', text: 'Hier fehlen alle Namen und Grenzen. Irgendwo in diesem Bild liegt Österreich.', raetsel: true, grundkarte: 'satellit',
        frage: 'Wo verläuft die Grenze? Fahrt sie mit dem Finger nach. Woran erkennt ihr das Land?', ansicht: 'mitteleuropa' },
      { titel: 'Rundherum', text: 'Österreich hat kein Meer. Rundherum liegen nur andere Länder.', raetsel: true, grundkarte: 'satellit', ansicht: 'mitteleuropa',
        frage: 'Wie viele Länder grenzen an Österreich? Zeigt eure Zahl mit den Fingern.' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'raetsel', titel: 'Hauptstädte im Buchstabensalat', text: 'Welche Landeshauptstädte sind das? Der Hinweis nennt das Bundesland.',
        woerter: [['Bregenz', 'Vorarlberg'], ['Innsbruck', 'Tirol'], ['Eisenstadt', 'Burgenland'], ['Linz', 'Oberösterreich'], ['Graz', 'Steiermark']] },
      { art: 'atlas', titel: 'Nachbarn mit Maßband', text: 'Öffne „Frei erkunden“, tippe Österreich an und klappe „Naturraum“ auf. Bei „Nachbarländer“ steht, wie lang die gemeinsame Grenze ist. Mit welchem Land hat Österreich die längste Grenze, mit welchem die kürzeste? Tippe dann auf „Karte“.', linien: 3,
        loesung: 'Die längste gemeinsame Grenze hat Österreich mit Deutschland, die kürzeste mit Liechtenstein (Werte laut Steckbrief).' },
      { art: 'auswahl', titel: 'Wer bin ich?', text: 'Welches Bundesland ist gemeint? Kreuze an.',
        fragen: [['Ich bin zugleich Bundesland und Bundeshauptstadt.', ['Salzburg', 'Wien', 'Graz'], 1], ['Ich liege ganz im Westen am Bodensee.', ['Vorarlberg', 'Tirol', 'Kärnten'], 0], ['Ich liege ganz im Osten und habe die wenigsten Einwohnerinnen und Einwohner.', ['Niederösterreich', 'Steiermark', 'Burgenland'], 2], ['Meine Hauptstadt liegt am Wörthersee.', ['Kärnten', 'Oberösterreich', 'Salzburg'], 0]] },
      { art: 'tabelle', titel: 'Reise von West nach Ost', text: 'Du fährst von Bregenz nach Eisenstadt und bleibst dabei immer in Österreich. Durch welche Bundesländer kannst du kommen? Trage eine mögliche Route ein.',
        kopf: ['Station', 'Bundesland'], zeilen: [['Start', 'Vorarlberg'], ['2', '?Tirol'], ['3', '?Salzburg'], ['4', '?Oberösterreich oder Steiermark'], ['5', '?Niederösterreich'], ['Ziel', 'Burgenland']] },
      { art: 'offen', titel: 'Mein Bundesland als Steckbrief', stern: true, text: 'Schreibe einen Steckbrief deines Bundeslands mit fünf Angaben: Landeshauptstadt, zwei Nachbar-Bundesländer oder Nachbarländer, ein Fluss oder See, ein Berg oder eine Landschaft, etwas, wofür es bekannt ist.', linien: 5,
        loesung: 'Eigene Lösung. Die Angaben lassen sich im Geoatlas prüfen (Bundesland antippen, Satellitenbild, Suche).' },
    ],
  },
});
