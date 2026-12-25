// 4. Klasse – Kapitel: Nachhaltig leben und mitgestalten (Lehrplan GW 2023: 4.3, 4.11). Texte selbst formuliert, Daten: Weltbank über das Thema „Klimawandel und Energie“.
Geoatlas.kapitel({
  id: 'k4-nachhaltigkeit',
  klasse: 4,
  nr: 3,
  titel: 'Nachhaltig leben – Zukunft mitgestalten',
  untertitel: 'Was Staaten, Betriebe und jede und jeder Einzelne tun können',
  lehrplan: ['4.3', '4.11'],
  farbe: '#43a047',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was Nachhaltigkeit bedeutet.',
    'Ich kann Maßnahmen auf verschiedenen Ebenen nennen (Welt, Staat, Gemeinde, ich).',
    'Ich kann die Ziele für nachhaltige Entwicklung (SDGs) kurz erklären.',
    'Ich kann eigene Zukunftsvorstellungen formulieren.',
  ],

  ausThemen: { 'klima-energie': ['erneuerbar'] },

  stationen: [
    { titel: 'Was heißt nachhaltig?',
      text: '**Nachhaltig** handeln heißt: so leben und wirtschaften, dass auch **künftige Generationen** gut leben können. Dabei geht es um drei Bereiche: **Umwelt**, **Gesellschaft** und **Wirtschaft**.',
      frage: 'Ist ein T-Shirt um 3 € nachhaltig? Denkt an alle drei Bereiche.',
      loesung: 'Meist nicht: Oft schlechte Löhne (Gesellschaft), viel Wasser und Chemie (Umwelt), kurze Lebensdauer – nur billig für uns (Wirtschaft).',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Weltweite Ziele',
      text: 'Die Vereinten Nationen haben **17 Ziele für nachhaltige Entwicklung** (SDGs, „Agenda 2030“) beschlossen – z. B. kein Hunger, sauberes Wasser, hochwertige Bildung, Maßnahmen zum Klimaschutz.\n\nIm **Pariser Klimaabkommen** (2015) haben sich fast alle Staaten verpflichtet, die Erderwärmung auf deutlich unter 2 °C zu begrenzen.',
      aufgabe: 'Wählt eines der 17 Ziele aus und überlegt, was eure Schule dazu beitragen könnte.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Erneuerbare Energie',
      text: 'Ein wichtiger Schritt ist der Umstieg auf **erneuerbare Energie**. Die Karte zeigt den Anteil erneuerbarer Energie am Endenergieverbrauch.\n\nAchtung: Ein hoher Anteil kann auch bedeuten, dass viele Menschen mit Holz kochen, weil es nichts anderes gibt.',
      frage: 'Welche europäischen Länder haben einen hohen Anteil?',
      ebenen: ['erneuerbar'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Meine Zukunft – meine Stimme',
      text: 'Junge Menschen können mitgestalten: im **Schulgemeinschaftsausschuss**, im **Jugendgemeinderat**, in Vereinen, mit Projekten und Petitionen – und ab **16 Jahren bei Wahlen** in Österreich.',
      aufgabe: 'Wie stellt ihr euch euren Wohnort in 20 Jahren vor? Setzt einen Marker auf einen Ort, den ihr verändern möchtet, und schreibt eure Idee dazu.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Nachhaltigkeit',
    merktext: '**Nachhaltig** handeln heißt, so zu leben, dass auch künftige Generationen gut leben können. Nachhaltigkeit betrifft **Umwelt, Gesellschaft und Wirtschaft**.\n\nDie Vereinten Nationen haben **17 Ziele für nachhaltige Entwicklung** (Agenda 2030) beschlossen.\n\nMaßnahmen gibt es auf allen Ebenen: weltweit (Klimaabkommen), im Staat (Gesetze, Förderungen), in der Gemeinde (Radwege, Öffis) und bei mir selbst (Konsum, Mobilität). In Österreich darf man ab **16** wählen.',
    tabelle: {
      kopf: ['Ebene', 'Beispiel für eine Maßnahme'],
      zeilen: [['Welt', 'Pariser Klimaabkommen'], ['Staat', ''], ['Gemeinde', ''], ['ich', '']],
    },
    begriffe: [['SDGs', '17 Ziele der Vereinten Nationen für nachhaltige Entwicklung']],
    aufgabe: 'Ergänze die Tabelle mit eigenen Beispielen.',
  },
});
