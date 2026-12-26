// 1. Klasse – Kapitel: Wünsche, Bedürfnisse und Geld (Lehrplan GW 2023: 1.1, 1.2). Texte selbst formuliert.
Geoatlas.kapitel({
  id: 'k1-beduerfnisse',
  klasse: 1,
  nr: 4,
  titel: 'Bedürfnisse, Einkaufen und Geld',
  untertitel: 'Was brauchen wir – und woher kommen die Dinge, die wir kaufen?',
  lehrplan: ['1.1', '1.2'],
  farbe: '#fb8c00',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Grundbedürfnisse und Wünsche unterscheiden.',
    'Ich kann erklären, was Produzieren und Konsumieren heißt.',
    'Ich kann zeigen, woher ein Produkt aus meinem Alltag kommt.',
    'Ich kann überlegen, wofür ich mein Taschengeld ausgebe.',
  ],

  ausThemen: { welthandel: ['seewege', 'haefen'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Behauptung', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Die Insel zeigen und die Uhr starten. Jedes Kind schreibt allein, danach vergleichen die Kinder zu zweit. In Schritt 2 stimmt die Klasse mit Handzeichen ab. Tippt die Mehrheit an, löst aber noch nicht auf.\n\n**Mögliche Antworten:** „Wasser“, „ein Messer“, „mein Handy“, „jemanden zum Reden“. Fragt nach: Brauchst du das oder hättest du es gern?\n\n**Zum Bild:** Es zeigt die Insel Nauru im Pazifik. Dort leben in Wirklichkeit Menschen.\n\n**Ohne Internet:** Das Satellitenbild fehlt, der Umriss der Insel bleibt sichtbar.\n\n**Am Ende der Stunde:** Bei „Ins Heft“ mit „Auflösen“ prüfen.\n\n**Danach:** In Station 1 können die fünf Wünsche entfallen. Ordnet stattdessen die Insel-Liste.',
    schritte: [
      { titel: 'Allein auf der Insel', text: 'Stellt euch als Beispiel vor: Ihr strandet auf so einer kleinen Insel mitten im Meer.', art: 'Geschichte', raetsel: true, grundkarte: 'satellit', uhr: 60,
        frage: 'Was braucht ihr dort unbedingt? Schreibt in einer Minute eine Liste.', ansicht: { lon: 166.93, lat: -0.53, hoehe: 25000 } },
      { titel: 'Braucht das jeder Mensch zum Leben?', text: 'Stimmt mit der Hand ab. Wo hört Brauchen auf, wo beginnt Wünschen?', ansicht: 'welt',
        aussagen: [
          { text: 'Jeder Mensch braucht genug zu trinken.', stimmt: true, erklaerung: 'Trinken ist ein Grundbedürfnis.' },
          { text: 'Jeder Mensch braucht ein neues Handy.', stimmt: false, erklaerung: 'Ein neues Handy ist ein Wunsch.' },
          { text: 'Jeder Mensch braucht Freundschaft.', stimmt: true, erklaerung: 'Auch Freundschaft und Gemeinschaft gehören zu den Grundbedürfnissen.' },
          { text: 'Jeder Mensch braucht Markenschuhe.', stimmt: false, erklaerung: 'Kleidung ist ein Grundbedürfnis. Eine bestimmte Marke ist ein Wunsch.' },
        ] },
    ],
  },

  stationen: [
    { titel: 'Brauchen oder wollen?',
      text: 'Manche Dinge **brauchen** alle Menschen zum Leben: Essen, Trinken, Kleidung, eine Wohnung, Sicherheit, Freundschaft. Das sind **Grundbedürfnisse**.\n\nAndere Dinge **wünschen** wir uns: ein neues Handy, ein Spiel, Markenschuhe.',
      aufgabe: 'Schreibt fünf Dinge auf, die ihr gerne hättet. Ordnet sie: Brauche ich das – oder wünsche ich es mir?',
      frage: 'Kann sich etwas, das man sich nur wünscht, wie ein Bedürfnis anfühlen? Warum?',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Produzieren und konsumieren',
      text: 'Wer etwas herstellt, **produziert**. Wer etwas kauft und benutzt, **konsumiert**.\n\nBevor eine Banane im Supermarkt liegt, waren viele Menschen beteiligt: auf der Plantage, beim Verpacken, beim Transport, im Geschäft.',
      frage: 'Wer alles hat mitgearbeitet, bis euer Pausenbrot fertig war?',
      loesung: 'Zum Beispiel Bäuerinnen und Bauern (Getreide), die Mühle, die Bäckerei, Fahrerinnen und Fahrer, das Geschäft – und jemand zu Hause.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Woher kommen unsere Sachen?',
      text: 'Auf vielen Produkten steht, wo sie herkommen: **„Hergestellt in …“** oder **„Made in …“**. Viele Waren kommen mit großen Schiffen über die Meere nach Europa. Die gestrichelten Linien zeigen wichtige Seewege (vereinfacht).',
      aufgabe: 'Schaut auf Etiketten von Kleidung, Federpenal oder Obst. Sucht das Herkunftsland im Suchfeld und setzt dort einen Marker. Messt die Entfernung bis zu eurer Schule.',
      ebenen: ['seewege', 'haefen'], ansicht: 'welt' },
    { titel: 'Mit Geld umgehen',
      text: 'Geld kann man nur **einmal** ausgeben. Wer spart, kann sich später einen größeren Wunsch erfüllen.\n\nBeim Einkaufen hilft es zu fragen: **Brauche ich das wirklich? Gibt es das billiger, gebraucht oder aus der Nähe?**',
      frage: 'Was spricht dafür, Obst aus der eigenen Region zu kaufen?',
      loesung: 'Kürzere Transportwege, oft frischer, man unterstützt Betriebe in der Nähe. Allerdings gibt es nicht jedes Obst zu jeder Jahreszeit aus der Region.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Bedürfnisse und Konsum',
    merktext: '**Grundbedürfnisse** hat jeder Mensch: Essen, Trinken, Kleidung, Wohnung, Sicherheit und Gemeinschaft. **Wünsche** sind Dinge, die wir gerne hätten, aber nicht unbedingt brauchen.\n\nWer etwas herstellt, **produziert**. Wer etwas kauft und verbraucht, **konsumiert**. Viele unserer Waren kommen von weit her.',
    tabelle: {
      kopf: ['Das brauche ich zum Leben', 'Das hätte ich gerne'],
      zeilen: [['', ''], ['', ''], ['', '']],
    },
    begriffe: [
      ['Produzent', 'jemand, der etwas herstellt'],
      ['Konsument', 'jemand, der etwas kauft und verbraucht'],
    ],
    aufgabe: 'Fülle die Tabelle mit je drei Beispielen aus deinem Leben.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Brauchen oder wünschen?', text: 'Ordne ein. Schreibe jedes Wort in die richtige Spalte: Trinkwasser · Spielkonsole · warme Jacke · Markenschuhe · Freundschaft · neues Handy.',
        kopf: ['Grundbedürfnis', 'Wunsch'], zeilen: [['?Trinkwasser', '?Spielkonsole'], ['?warme Jacke', '?Markenschuhe'], ['?Freundschaft', '?neues Handy']] },
      { art: 'reihenfolge', titel: 'Der Weg eines Pausenbrots', text: 'Viele Menschen arbeiten mit, bis dein Brot fertig ist. Nummeriere die Schritte.',
        schritte: ['Auf dem Feld wächst Getreide.', 'Die Mühle mahlt das Getreide zu Mehl.', 'Die Bäckerei bäckt aus dem Mehl Brot.', 'Das Brot wird ins Geschäft geliefert.', 'Zu Hause wird das Pausenbrot gestrichen.'] },
      { art: 'atlas', text: 'Schau zu Hause oder in der Klasse auf drei Etiketten (Kleidung, Federpenal, Obst). Suche die Herkunftsländer im Geoatlas und miss mit „Entfernung messen“, wie weit sie von deiner Schule entfernt sind.', linien: 3,
        loesung: 'Eigene Lösung: drei Länder mit Entfernung in Kilometern. Viele Waren kommen von weit her, oft mit dem Schiff.' },
      { art: 'rechnen', titel: 'Sparen', text: 'Ein Beispiel: Mia bekommt 5 Euro Taschengeld in der Woche. Sie möchte ein Spiel um 30 Euro kaufen. a) Wie viele Wochen muss sie sparen, wenn sie nichts ausgibt? b) Wie lange dauert es, wenn sie jede Woche 2 Euro ausgibt?', linien: 3,
        loesung: 'a) 30 : 5 = 6 Wochen · b) Sie spart 3 Euro pro Woche: 30 : 3 = 10 Wochen.' },
      { art: 'offen', titel: 'Drei Fragen vor dem Kaufen', stern: true, text: 'Du möchtest etwas kaufen. Welche drei Fragen kannst du dir vorher stellen? Schreibe sie auf und beantworte sie für einen eigenen Wunsch.', linien: 4,
        loesung: 'Zum Beispiel: Brauche ich das wirklich? Gibt es das billiger oder gebraucht? Gibt es das aus der Nähe? Dazu eine eigene Antwort.' },
    ],
  },
});
