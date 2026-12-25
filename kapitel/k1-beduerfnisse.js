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
    merktext: '**Grundbedürfnisse** braucht jeder Mensch zum Leben: Essen, Trinken, Kleidung, Wohnung, Sicherheit und Gemeinschaft. **Wünsche** sind Dinge, die wir gerne hätten, aber nicht unbedingt brauchen.\n\nWer etwas herstellt, **produziert**. Wer etwas kauft und verbraucht, **konsumiert**. Viele unserer Waren kommen von weit her.',
    tabelle: {
      kopf: ['Das brauche ich (Grundbedürfnis)', 'Das wünsche ich mir'],
      zeilen: [['', ''], ['', ''], ['', '']],
    },
    begriffe: [
      ['Produzent', 'jemand, der etwas herstellt'],
      ['Konsument', 'jemand, der etwas kauft und verbraucht'],
    ],
    aufgabe: 'Fülle die Tabelle mit je drei Beispielen aus deinem Leben.',
  },
});
