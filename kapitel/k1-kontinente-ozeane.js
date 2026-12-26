// 1. Klasse – Kapitel: Kontinente und Ozeane (Lehrplan GW 2023: 1.3). Probelauf für das Menü „Unterricht“.
// Texte selbst formuliert nach dem Lehrplan; Ebenen aus dem Thema „Orientierung auf der Erde“ (Natural Earth).
Geoatlas.kapitel({
  id: 'k1-kontinente-ozeane',
  klasse: 1,
  nr: 1,
  titel: 'Die Erde: Kontinente und Ozeane',
  untertitel: 'Wie die Erde aufgebaut ist – und wo wir leben',
  lehrplan: ['1.3'],
  farbe: '#26a69a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die sieben Kontinente nennen und am Globus zeigen.',
    'Ich kann die fünf Ozeane nennen.',
    'Ich weiß, auf welchem Kontinent Österreich liegt.',
  ],

  ausThemen: { orientierung: ['kontinente', 'ozeane'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Schritt 1 kurz raten lassen. In Schritt 2 kommen mehrere Kinder nacheinander zum Globus. Ein Kind dreht, schließt die Augen und tippt. Die anderen führen eine Strichliste mit „Land“ und „Wasser“.\n\n**Mögliche Antworten:** „Das ist nur Meer“, „ein anderer Planet“, „Beim Tippen war es fast immer Wasser“. Das Ergebnis noch nicht erklären, Zufall gehört dazu.\n\n**Ohne Internet:** Das Satellitenbild fehlt dann. In der Ebenen-Leiste „Schlicht“ wählen, falls sie schon einmal geladen war.\n\n**Danach:** Station 1 fragt nach Land und Wasser. Dort nur noch mit der Strichliste vergleichen.',
    schritte: [
      { titel: 'Ist das wirklich unsere Erde?', text: 'So sieht ein Planet von einer Seite aus.', raetsel: true, grundkarte: 'satellit',
        frage: 'Kann das die Erde sein? Woran erkennt ihr es?', ansicht: { lon: -160, lat: 0, hoehe: 22000000 } },
      { titel: 'Der Finger-Test', text: 'Dreht den Globus kräftig. Schließt die Augen und tippt mit dem Finger darauf. Macht das zehnmal und führt eine Strichliste.', raetsel: true, grundkarte: 'satellit',
        frage: 'Wo landet der Finger öfter: auf Land oder auf Wasser? Was sagt das über die Erde?', ansicht: 'welt' },
    ],
  },

  stationen: [
    { titel: 'Unser Planet von oben',
      text: 'So sieht die Erde aus dem Weltall aus. Der **Globus** ist ein kleines Modell der Erde.\n\nDreht den Globus einmal ganz herum. Was seht ihr mehr: **Land** (grün, braun, weiß) oder **Wasser** (blau)?',
      frage: 'Was bedeckt mehr von der Erde: Land oder Wasser?',
      loesung: 'Wasser. Etwa zwei Drittel der Erde sind von Meeren bedeckt.',
      ebenen: [], ansicht: 'welt', grundkarte: 'satellit' },
    { titel: 'Sieben Kontinente',
      text: 'Die großen Landflächen heißen **Kontinente**. Es gibt sieben:\n- Asien\n- Afrika\n- Nordamerika\n- Südamerika\n- Antarktis\n- Europa\n- Australien und Ozeanien\n\nJeder Kontinent hat hier eine eigene Farbe.',
      aufgabe: 'Kommt an die Tafel und zeigt einen Kontinent. Die Klasse sagt den Namen.',
      frage: 'Welcher Kontinent ist der größte? Welcher ist ganz mit Eis bedeckt?',
      loesung: 'Asien ist der größte Kontinent. Die Antarktis am Südpol ist fast ganz mit Eis bedeckt.',
      ebenen: ['kontinente'], ansicht: 'welt' },
    { titel: 'Fünf Ozeane',
      text: 'Zwischen den Kontinenten liegen die **Ozeane**:\n- Pazifischer Ozean (Pazifik)\n- Atlantischer Ozean (Atlantik)\n- Indischer Ozean\n- Südlicher Ozean\n- Arktischer Ozean (Nordpolarmeer)\n\nTippt auf die blauen Punkte: Dort steht der Name.',
      frage: 'Welcher Ozean liegt zwischen Europa und Amerika?',
      loesung: 'Der Atlantische Ozean (Atlantik).',
      ebenen: ['kontinente', 'ozeane'], ansicht: { lon: -20, lat: 15, hoehe: 21000000 } },
    { titel: 'Der größte Ozean',
      text: 'Der **Pazifik** ist der größte Ozean. Dreht den Globus so, dass ihr fast nur Wasser seht – dann schaut ihr auf den Pazifik.',
      frage: 'Welche Kontinente liegen am Rand des Pazifiks?',
      loesung: 'Asien, Australien und Ozeanien, Nordamerika, Südamerika – und im Süden die Antarktis.',
      ebenen: ['kontinente', 'ozeane'], ansicht: { lon: -160, lat: 0, hoehe: 22000000 } },
    { titel: 'Hier leben wir: Österreich in Europa',
      text: 'Österreich liegt in **Europa**, ungefähr in der Mitte des Kontinents. Europa ist einer der kleineren Kontinente.\n\nÖsterreich ist hier blau umrandet.',
      frage: 'Hat Österreich einen Zugang zum Meer? Welches Meer ist am nächsten?',
      loesung: 'Nein, Österreich ist ein Binnenland. Am nächsten ist die Adria, ein Teil des Mittelmeers. Das Mittelmeer gehört zum Atlantischen Ozean.',
      ebenen: ['kontinente'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Quiz: Die größten Staaten der Erde',
      text: 'Die zehn flächengrößten Staaten der Erde liegen auf verschiedenen Kontinenten. Findet sie am Globus!\n\nNach dem Quiz: Auf welchem Kontinent liegt jeder Staat?',
      ebenen: ['kontinente'], ansicht: 'welt',
      quiz: { titel: 'Die zehn größten Staaten', laender: ['RUS', 'CAN', 'CHN', 'USA', 'BRA', 'AUS', 'IND', 'ARG', 'KAZ', 'DZA'], ansicht: 'welt', runden: 10 } },
  ],

  heft: {
    ueberschrift: 'Kontinente und Ozeane',
    merktext: 'Etwa **zwei Drittel** der Erde sind mit Wasser bedeckt. Die großen Landflächen heißen **Kontinente**. Die großen Meere dazwischen heißen **Ozeane**.\n\nÖsterreich liegt in **Europa**. Es hat keinen Zugang zum Meer und ist deshalb ein **Binnenland**.',
    tabelle: {
      kopf: ['7 Kontinente (vom größten zum kleinsten)', '5 Ozeane (vom größten zum kleinsten)'],
      zeilen: [
        ['1. **Asien**', '1. **Pazifischer** Ozean'],
        ['2. Afrika', '2. **Atlantischer** Ozean'],
        ['3. Nordamerika', '3. Indischer Ozean'],
        ['4. Südamerika', '4. Südlicher Ozean'],
        ['5. **Antarktis**', '5. Arktischer Ozean'],
        ['6. **Europa**', ''],
        ['7. Australien und Ozeanien', ''],
      ],
    },
    begriffe: [
      ['Globus', 'ein verkleinertes Modell der Erde'],
      ['Kontinent', 'eine sehr große Landfläche (Erdteil)'],
      ['Ozean', 'ein sehr großes Meer zwischen den Kontinenten'],
    ],
    skizze: 'Zeichne eine einfache Weltkarte (nur Umrisse). Male jeden Kontinent in einer anderen Farbe an und beschrifte Kontinente und Ozeane.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'raetsel', text: 'Hier sind die Buchstaben durcheinandergeraten. Welche Kontinente und Ozeane sind das? Die Hinweise helfen dir.',
        woerter: [['Afrika', 'Kontinent südlich von Europa'], ['Pazifik', 'der größte Ozean'], ['Antarktis', 'Kontinent am Südpol, fast ganz mit Eis bedeckt'], ['Atlantik', 'Ozean zwischen Europa und Amerika'], ['Asien', 'der größte Kontinent']] },
      { art: 'richtigfalsch', text: 'Stimmt das? Kreuze an.',
        aussagen: [['Auf der Erde gibt es mehr Wasser als Land.', true], ['Österreich liegt am Meer.', false, 'Österreich ist ein Binnenland. Es hat keinen Zugang zum Meer.'], ['Europa ist der größte Kontinent.', false, 'Asien ist der größte Kontinent. Europa ist einer der kleineren.'], ['Der Atlantik liegt zwischen Europa und Amerika.', true], ['Es gibt fünf Ozeane.', true]] },
      { art: 'atlas', text: 'Öffne im Geoatlas „Frei erkunden“. Tippe diese fünf Länder an und lies im Steckbrief, auf welchem Kontinent sie liegen: Brasilien, Ägypten, Japan, Kanada, Australien.', linien: 3,
        loesung: 'Brasilien: Südamerika · Ägypten: Afrika · Japan: Asien · Kanada: Nordamerika · Australien: Ozeanien (Australien und Ozeanien).' },
      { art: 'offen', titel: 'Eine Reise mit dem Schiff', text: 'Ein Schiff fährt von Europa nach Nordamerika und von dort weiter nach Asien. Über welche zwei Ozeane fährt es? Schreibe in ganzen Sätzen.', linien: 3,
        loesung: 'Von Europa nach Nordamerika fährt es über den Atlantischen Ozean. Von Nordamerika nach Asien fährt es über den Pazifischen Ozean.' },
      { art: 'zeichnen', titel: 'Meine Welt-Torte', stern: true, text: 'Zeichne einen Kreis und teile ihn in drei gleich große Stücke. Male die Stücke für Wasser blau und das Stück für Land grün an. Schreibe einen Satz dazu.', hoehe: 7,
        loesung: 'Zwei Stücke blau (Wasser), ein Stück grün (Land). Satz zum Beispiel: Etwa zwei Drittel der Erde sind mit Wasser bedeckt.' },
    ],
  },
});
