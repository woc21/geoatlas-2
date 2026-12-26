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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (Erzberg) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild zeigen, 30 Sekunden still schauen lassen. Dann schreibt jedes Kind einen Tipp auf und hält ihn hoch. Nach „Lösung zeigen“ in Schritt 2 Antworten zurufen lassen.\n\n**Mögliche Antworten:** „Eine Pyramide“, „Reisterrassen“, „ein Steinbruch“, „ein Bergwerk“. Schritt 2: „von den Feldern“, „von Gemüse und Getreide“, „von Bauernhöfen“.\n\n**Zum Bild:** Der Erzberg bei Eisenerz in der Steiermark. Das Erz wird in Stufen abgebaut, deshalb sieht der Berg wie eine Treppe aus.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann mit der Frage aus Schritt 2 beginnen.\n\n**Danach:** Station 1 fliegt in eine flache, fruchtbare Gegend und beantwortet die Frage.',
    schritte: [
      { titel: 'Ein Berg mit Stufen', text: 'Dieser Berg liegt in Österreich. Menschen haben ihn so geformt.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was ist hier passiert? Wovon leben die Menschen in diesem Ort?', loesung: 'Das ist der **Erzberg** in der Steiermark. Hier wird **Eisenerz** abgebaut. Daraus wird Eisen und Stahl gemacht.',
        ansicht: { lon: 14.912, lat: 47.525, hoehe: 9000 }, flugdauer: 3 },
      { titel: 'Und anderswo?', text: 'Nicht überall liegt Erz im Berg. Jede Gegend hat andere Voraussetzungen.', aufloesung: true, grundkarte: 'satellit', ansicht: 'oesterreich',
        frage: 'Wovon leben Menschen dort, wo das Land flach und der Boden fruchtbar ist?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Voraussetzung und Wirtschaft', text: 'Verbinde jede natürliche Voraussetzung mit der passenden Wirtschaftsform.',
        paare: [['flaches Land, fruchtbarer Boden, warm', 'Ackerbau und Gemüse'], ['hohe Berge, Schnee im Winter', 'Wintertourismus'], ['Fluss, Bahn und Autobahn', 'Industrie'], ['Seen und schöne Landschaft', 'Sommertourismus']] },
      { art: 'atlas', titel: 'Drei Regionen von oben', text: 'Suche im Geoatlas (Grundkarte „Satellit“) nacheinander: das Marchfeld, Sölden und Linz. Beschreibe zu jedem Ort in einem Satz, woran du die Wirtschaftsform erkennst.', linien: 4,
        loesung: 'Marchfeld: große, ebene Felder. Sölden: Skipisten, Lifte und viele Hotels im engen Tal. Linz: großes Werksgelände mit Hafen und Gleisen an der Donau.' },
      { art: 'tabelle', titel: 'Tourismus hat zwei Seiten', text: 'Ein Bergdorf lebt vom Wintertourismus. Trage je zwei Vorteile und zwei Nachteile ein.',
        kopf: ['Vorteile für das Dorf', 'Nachteile für das Dorf'], zeilen: [['?Arbeitsplätze in Hotels und bei Liften', '?viel Verkehr in der Saison'], ['?Einnahmen für Betriebe und Gemeinde', '?hoher Verbrauch von Wasser, Energie und Boden']] },
      { art: 'fehlertext', text: 'Lies den Text genau.',
        satz: 'Das Marchfeld liegt [westlich|östlich] von Wien. Dort ist das Land [steil|flach] und fruchtbar. Industrie gibt es vor allem in den Zentralräumen, zum Beispiel im Raum Linz–Wels–[Lienz|Steyr]. Das BIP pro Kopf zeigt die [Einwohnerzahl|Wirtschaftsleistung] je Einwohnerin und Einwohner.' },
      { art: 'offen', titel: 'Wovon lebt meine Region?', stern: true, text: 'Welche Wirtschaftsform ist in deiner Region besonders wichtig: Landwirtschaft, Tourismus oder Industrie? Nenne zwei Beispiele für Betriebe und erkläre, warum sie gerade hier sind.', linien: 4,
        loesung: 'Eigene Antwort mit zwei Betrieben und einer Begründung über natürliche Voraussetzungen oder Verkehrswege.' },
    ],
  },
});
