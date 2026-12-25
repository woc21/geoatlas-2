// 4. Klasse – Kapitel: Zusammenarbeit und Welthandel (Lehrplan GW 2023: 4.9, 4.10). Texte selbst formuliert, Daten: Weltbank, EIA, EU-Quellen über die Themen „Arm und reich“, „Welthandel“, „Die EU“.
Geoatlas.kapitel({
  id: 'k4-globale-welt',
  klasse: 4,
  nr: 9,
  titel: 'Eine vernetzte Welt',
  untertitel: 'Staaten arbeiten zusammen – und handeln miteinander',
  lehrplan: ['4.9', '4.10'],
  farbe: '#00838f',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann internationale Organisationen nennen und ihre Aufgaben beschreiben.',
    'Ich kann erklären, was Globalisierung ist.',
    'Ich kann Merkmale fairer und nachhaltiger Wirtschaftsbeziehungen nennen.',
  ],

  ausThemen: { eu: ['eu-mitglieder'], 'arm-reich': ['einkommen'], welthandel: ['engstellen', 'seewege'] },

  stationen: [
    { titel: 'Staaten arbeiten zusammen',
      text: 'Staaten schließen sich zusammen, um gemeinsam Probleme zu lösen:\n- die **Vereinten Nationen (UNO)** mit 193 Mitgliedstaaten – ein Sitz ist in **Wien**\n- die **Europäische Union**\n- Militärbündnisse wie die **NATO** (Österreich ist **neutral** und kein Mitglied)',
      frage: 'Warum ist es sinnvoll, Probleme wie den Klimawandel gemeinsam zu lösen?',
      loesung: 'Weil sie an keiner Grenze haltmachen – ein Land allein kann sie nicht lösen.',
      ebenen: ['eu-mitglieder'], ansicht: 'welt' },
    { titel: 'Globalisierung',
      text: '**Globalisierung** heißt: Länder sind immer enger verbunden – durch **Handel**, **Reisen**, **Internet** und **Unternehmen**, die in vielen Ländern arbeiten. Waren reisen über die Weltmeere.',
      frage: 'Welche Dinge in eurem Zimmer kommen aus anderen Kontinenten?',
      ebenen: ['seewege', 'engstellen'], ansicht: 'welt' },
    { titel: 'Wer profitiert?',
      text: 'Nicht alle profitieren gleich vom Welthandel. Viele arme Länder verkaufen vor allem **Rohstoffe** (z. B. Kaffee, Kakao, Erze) zu niedrigen Preisen, reiche Länder verkaufen **teurere Fertigwaren**.\n\nDie Karte zeigt die Einkommensgruppen. Sie allein erklärt aber nicht, warum ein Land arm oder reich ist.',
      frage: 'Warum verdient ein Land mehr, wenn es Kakao selbst zu Schokolade verarbeitet?',
      loesung: 'Weil die Verarbeitung Arbeitsplätze schafft und das fertige Produkt viel mehr wert ist als der Rohstoff.',
      ebenen: ['einkommen'], ansicht: 'afrika' },
    { titel: 'Fair und nachhaltig handeln',
      text: '**Fairer Handel** zahlt Produzentinnen und Produzenten höhere, verlässliche Preise. Nachhaltige Wirtschaftsbeziehungen achten auf **Menschenrechte**, **Umwelt** und **faire Löhne** entlang der ganzen Lieferkette.',
      aufgabe: 'Sucht im Supermarkt (oder zu Hause) Produkte mit einem Fairtrade- oder Bio-Siegel. Woher kommen sie? Setzt Marker.',
      ebenen: [], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Eine vernetzte Welt',
    merktext: 'Staaten arbeiten in internationalen Organisationen zusammen, z. B. in der **UNO** (**193** Mitgliedstaaten, ein Sitz in Wien) und der EU. Österreich gehört zu keinem Militärbündnis.\n\n**Globalisierung** bedeutet, dass die Welt durch Handel, Reisen und **Internet** eng verbunden ist.\n\nNicht alle profitieren gleich. **Fairer Handel** zahlt höhere, verlässliche Preise.',
    begriffe: [
      ['Neutralität', 'ein Staat tritt keinem Militärbündnis bei und beteiligt sich nicht an Kriegen anderer'],
      ['Lieferkette', 'alle Schritte vom Rohstoff bis zum fertigen Produkt im Geschäft'],
    ],
    aufgabe: 'Suche zu Hause drei Dinge aus anderen Kontinenten. Schreibe auf, woher sie kommen.',
  },
});
