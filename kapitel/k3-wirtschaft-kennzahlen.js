// 3. Klasse – Kapitel: Wirtschaft in Zahlen und Außenhandel (Lehrplan GW 2023: 3.13, 3.14). Texte selbst formuliert, Daten: Eurostat und Weltbank über das Thema „Leben und Wirtschaften in Österreich“.
Geoatlas.kapitel({
  id: 'k3-wirtschaft-kennzahlen',
  klasse: 3,
  nr: 9,
  titel: 'Österreichs Wirtschaft in Zahlen',
  untertitel: 'BIP, Inflation, Arbeitslosigkeit – und der Handel mit der Welt',
  lehrplan: ['3.13', '3.14'],
  farbe: '#1e88e5',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was das BIP ist.',
    'Ich kann drei wichtige Kennzahlen der Wirtschaft nennen.',
    'Ich kann Import und Export unterscheiden.',
    'Ich kann erklären, warum der Außenhandel für Österreich wichtig ist.',
  ],

  ausThemen: { oesterreich: ['bl-bip', 'eu-export', 'eu-inflation', 'eu-arbeitslos'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** In Schritt 1 ruft die Klasse Produkte aus Österreich zu, die man auch im Ausland kaufen kann; drei Kinder tippen dazu ein Land an, in dem sie das Produkt gesehen haben. In Schritt 2 zeigt die Klasse 1, 2 oder 3 Finger. Mehrheit antippen, dann „Auflösen“.\n\n**Mögliche Antworten:** Getränke, Süßwaren, Ski, Motorräder, Seilbahnen, Kristallglas, Urlaub in Österreich.\n\n**Bitte beachten:** Die Zahl vergleicht den Wert der Exporte mit der Wirtschaftsleistung. Sie ist kein Anteil „von“ der Wirtschaftsleistung, weil in Exporten auch eingeführte Teile stecken.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 3 zeigt die Export-Karte. Dort genügt die Frage, warum kleine Länder viel exportieren.',
    schritte: [
      { titel: 'Aus Österreich in die Welt', text: 'Manche Produkte aus Österreich findet man auf der ganzen Welt.', ansicht: 'welt', markiere: ['AUT'],
        frage: 'Welche Produkte aus Österreich kennt ihr? Wo auf der Welt habt ihr sie schon gesehen?' },
      { titel: 'Wie viel geht ins Ausland?', text: 'Österreich verkauft viele Waren und Dienstleistungen ins Ausland. Vergleicht ihren Wert mit der ganzen Wirtschaftsleistung des Landes.',
        frage: 'Wie groß ist der Wert der Exporte im Vergleich dazu: eher 10, 25 oder 55 Prozent? Und wie misst man, was ein ganzes Land erwirtschaftet?',
        schaetzen: { ausEbene: 'eu-export', land: 'AUT', auswahl: [10, 25, 55], einheit: '%', text: 'der Wirtschaftsleistung entspricht der Wert der Exporte Österreichs ({jahr}).' }, ansicht: 'europa', markiere: ['AUT'] },
    ],
  },

  stationen: [
    { titel: 'Das BIP',
      text: 'Das **Bruttoinlandsprodukt (BIP)** ist der Wert aller Waren und Dienstleistungen, die in einem Jahr in einem Land hergestellt werden. Teilt man es durch die Einwohnerzahl, erhält man das **BIP pro Kopf**.',
      frage: 'Welche Bundesländer haben ein hohes BIP pro Kopf?',
      ebenen: ['bl-bip'], ansicht: 'oesterreich' },
    { titel: 'Drei wichtige Kennzahlen',
      text: 'Ob es einer Wirtschaft gut geht, sieht man z. B. an:\n- **Wirtschaftswachstum** (steigt das BIP?)\n- **Inflation** (wie stark steigen die Preise?)\n- **Arbeitslosigkeit** (wie viele finden keine Arbeit?)',
      aufgabe: 'Vergleicht Österreich mit seinen Nachbarländern bei Inflation und Arbeitslosigkeit (Ebenen-Leiste: beide Ebenen nacheinander einschalten).',
      ebenen: ['eu-inflation'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Import und Export',
      text: '**Export:** Waren und Dienstleistungen, die Österreich ins Ausland verkauft – z. B. Maschinen, Fahrzeugteile, Getränke, Tourismus.\n\n**Import:** was Österreich aus dem Ausland kauft – z. B. Erdöl, Erdgas, Elektronik, Kleidung.\n\nDie Karte zeigt, wie groß der Export im Verhältnis zur Wirtschaftsleistung ist.',
      frage: 'Warum exportieren kleine Länder wie Österreich verhältnismäßig viel?',
      loesung: 'Weil der eigene Markt klein ist. Um viel zu verkaufen, brauchen Betriebe Kundschaft im Ausland.',
      ebenen: ['eu-export'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Unser wichtigster Handelspartner',
      text: 'Österreichs wichtigster Handelspartner ist **Deutschland**. Viele österreichische Betriebe liefern Teile für deutsche Unternehmen.',
      frage: 'Warum handelt Österreich besonders viel mit Nachbarländern?',
      loesung: 'Kurze Wege, gleiche Sprache (Deutschland), gemeinsamer EU-Binnenmarkt und gemeinsame Währung Euro mit vielen Nachbarn.',
      ebenen: ['eu-export'], ansicht: 'mitteleuropa', markiere: ['AUT', 'DEU'] },
  ],

  heft: {
    ueberschrift: 'Wirtschaft in Zahlen',
    merktext: 'Das **BIP** ist der Wert aller Waren und Dienstleistungen, die in einem Jahr in einem Land erzeugt werden.\n\nWichtige **Kennzahlen** der Wirtschaft sind: **Wirtschaftswachstum**, **Inflation** und **Arbeitslosigkeit**.\n\n**Export** heißt Verkauf ins Ausland, **Import** heißt Einkauf aus dem Ausland. Österreichs wichtigster Handelspartner ist **Deutschland**.',
    begriffe: [
      ['BIP', 'Abkürzung für Bruttoinlandsprodukt'],
      ['Inflation', 'wie stark die Preise allgemein steigen'],
    ],
    aufgabe: 'Nenne zwei Waren, die Österreich verkauft, und zwei, die es im Ausland kauft.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Import oder Export?', text: 'Schreibe aus der Sicht Österreichs „Import“ oder „Export“ dazu.',
        kopf: ['Beispiel', 'Import oder Export?'], zeilen: [['Ein Betrieb in der Steiermark liefert Fahrzeugteile nach Deutschland.', '?Export'], ['Österreich kauft Erdgas aus dem Ausland.', '?Import'], ['Gäste aus den Niederlanden machen Skiurlaub in Tirol.', '?Export'], ['Ein Geschäft in Wien verkauft Handys aus Asien.', '?Import']] },
      { art: 'atlas', titel: 'Handelspartner auf der Karte', text: 'Öffne „Frei erkunden“, tippe Österreich an und klappe „Wirtschaft“ auf. Schreibe die fünf wichtigsten Abnehmer der Exporte mit ihren Prozentwerten auf. Tippe auf „Karte“. Wie viele davon sind Nachbarländer?', linien: 4,
        loesung: 'Die fünf Länder und Werte stehen im Steckbrief (mit Jahr). An erster Stelle steht Deutschland. Die meisten dieser Länder sind Nachbarländer Österreichs.' },
      { art: 'rechnen', titel: 'BIP pro Kopf', text: 'Ein erfundenes Beispiel: Auf einer Insel leben 10 Menschen. Zusammen stellen sie in einem Jahr Waren und Dienstleistungen im Wert von 300 000 Euro her. a) Wie hoch ist das BIP der Insel? b) Wie hoch ist das BIP pro Kopf? c) Verdient deshalb jede Person gleich viel?', linien: 4,
        loesung: 'a) 300 000 Euro · b) 300 000 : 10 = 30 000 Euro pro Kopf · c) Nein. Das BIP pro Kopf ist ein Durchschnitt und sagt nichts über die Verteilung.' },
      { art: 'zuordnen', titel: 'Drei Kennzahlen', text: 'Welche Frage beantwortet welche Kennzahl? Verbinde.',
        paare: [['Wirtschaftswachstum', 'Wird mehr hergestellt als im Vorjahr?'], ['Inflation', 'Wie stark steigen die Preise?'], ['Arbeitslosigkeit', 'Wie viele Menschen finden keine Arbeit?'], ['BIP pro Kopf', 'Wie viel wird je Einwohnerin und Einwohner erwirtschaftet?']] },
      { art: 'offen', titel: 'Nachrichten verstehen', stern: true, text: 'In den Nachrichten heißt es als Beispiel: „Die Wirtschaft wächst, aber die Preise steigen stark.“ Erkläre in eigenen Worten, was das für eine Familie bedeuten kann.', linien: 4,
        loesung: 'Zum Beispiel: Betriebe verkaufen mehr und es gibt eher Arbeit. Gleichzeitig wird der Einkauf teurer. Steigt das Einkommen nicht mit, kann sich die Familie weniger leisten.' },
    ],
  },
});
