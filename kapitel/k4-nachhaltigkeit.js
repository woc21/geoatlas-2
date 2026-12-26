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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig: nur teilweise, der Globus trägt erst Schritt 2 · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Geschichte als erfundenes Beispiel gekennzeichnet, Zahlen gehören zum Beispiel ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Die Geschichte vorlesen. Die Uhr läuft eine Minute: Zu zweit rechnen und eine Zahl auf einen Zettel schreiben. Zettel hochhalten. Dann gemeinsam durchdenken: Wer mehr fängt, als nachwächst, hat jedes Jahr weniger Fische.\n\n**Lösung:** Höchstens 20 Fische im Jahr, also 5 je Familie. Dann bleibt der Teich gleich voll.\n\n**Mögliche Antworten:** „So viele wie möglich“, „25 pro Familie“, „nur so viele, wie dazukommen“. Schritt 2: Wald, Wasser, Boden, Erdöl, Fische im Meer, saubere Luft.\n\n**Ohne Internet:** Beide Schritte gehen ohne Globus.\n\n**Danach:** Station 1 gibt der Regel aus der Geschichte einen Namen: nachhaltig.',
    schritte: [
      { titel: 'Der Fischteich', text: 'Ein erfundenes Beispiel: In einem Teich leben 100 Fische. Jedes Jahr kommen 20 junge Fische dazu. Vier Familien leben vom Fischfang.', uhr: 60, ansicht: 'welt',
        frage: 'Wie viele Fische darf jede Familie im Jahr höchstens fangen? In 20 Jahren soll es noch gleich viele Fische geben.' },
      { titel: 'Die Erde als Teich', text: 'Auch die Erde ist so ein Teich: Manches wächst nach, aber nur in einem bestimmten Tempo.', ansicht: 'welt',
        frage: 'Was verbrauchen wir Menschen, das nachwachsen muss oder gar nicht nachwächst?' },
    ],
  },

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
    merktext: '**Nachhaltig** handeln heißt, so zu leben, dass auch künftige **Generationen** gut leben können. Dabei geht es um drei Bereiche: **Umwelt**, **Gesellschaft** und **Wirtschaft**.\n\nDie **Vereinten Nationen** haben **17** Ziele für nachhaltige Entwicklung beschlossen.\n\nMaßnahmen gibt es auf allen Ebenen: weltweit, im Staat, in der Gemeinde und bei mir selbst. In Österreich darf man ab **16** wählen.',
    tabelle: {
      kopf: ['Ebene', 'Beispiel für eine Maßnahme'],
      zeilen: [['Welt', 'Pariser Klimaabkommen'], ['Staat', ''], ['Gemeinde', ''], ['ich', '']],
    },
    begriffe: [['SDGs', 'Abkürzung für die weltweiten Ziele für nachhaltige Entwicklung (Agenda 2030)']],
    aufgabe: 'Ergänze die Tabelle mit eigenen Beispielen.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Das Drei-Bereiche-Prüfglas', text: 'Prüfe ein Produkt, das du oft kaufst (z. B. ein Getränk, ein T-Shirt, eine Jause). Schreibe zu jedem Bereich eine Frage, die du stellen musst.',
        kopf: ['Bereich', 'Meine Prüffrage'], zeilen: [['Umwelt', '?z. B. Wie viel Verpackung, Wasser und Transport steckt darin?'], ['Gesellschaft', '?z. B. Bekommen die Arbeiterinnen und Arbeiter faire Löhne?'], ['Wirtschaft', '?z. B. Wie lange hält es? Können Betriebe davon leben?']] },
      { art: 'atlas', titel: 'Woher kommt der Strom?', text: 'Öffne „Frei erkunden“ und tippe nacheinander Österreich, Norwegen und Polen an. Klappe „Mensch und Umwelt“ auf. Schau dir den Balken „Kraftwerke“ an: Welcher Teil ist jeweils der größte? Tippe dann bei „Erneuerbare Energie am Verbrauch“ auf „Karte“.', linien: 4,
        loesung: 'Eigene Lösung mit den Angaben aus dem Steckbrief. In Österreich und Norwegen ist die Wasserkraft der größte Teil. Bei Polen sind es laut Steckbrief die fossilen Energieträger.' },
      { art: 'zuordnen', titel: 'Wer kann was tun?', text: 'Verbinde jede Ebene mit einer passenden Maßnahme.',
        paare: [['Welt', 'Pariser Klimaabkommen'], ['Staat', 'Gesetze und Förderungen für erneuerbare Energie'], ['Gemeinde', 'Radwege und Busverbindungen ausbauen'], ['Schule', 'Müll trennen und eine Tauschbörse einrichten'], ['ich', 'kurze Wege zu Fuß oder mit dem Rad zurücklegen']] },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['Nachhaltig heißt, dass auch künftige Generationen gut leben können.', true], ['Die Vereinten Nationen haben 17 Ziele für nachhaltige Entwicklung beschlossen.', true], ['Bei der Nachhaltigkeit geht es nur um die Umwelt.', false, 'Es geht um drei Bereiche: Umwelt, Gesellschaft und Wirtschaft.'], ['In Österreich darf man erst ab 18 Jahren wählen.', false, 'In Österreich darf man ab 16 Jahren wählen.']] },
      { art: 'offen', titel: 'Unser Antrag', stern: true, text: 'Schreibe einen kurzen Antrag an die Schulleitung oder an die Gemeinde: Was soll sich ändern, damit eure Schule oder euer Ort nachhaltiger wird? Begründe mit zwei Argumenten.', linien: 6,
        loesung: 'Eigene Antwort mit einem klaren Vorschlag und zwei Begründungen, z. B. Trinkbrunnen statt Getränkeautomat: weniger Müll und geringere Kosten.' },
    ],
  },
});
