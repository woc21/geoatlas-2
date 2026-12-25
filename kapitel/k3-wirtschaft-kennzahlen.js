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
});
