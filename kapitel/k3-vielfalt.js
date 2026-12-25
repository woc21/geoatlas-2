// 3. Klasse – Kapitel: Vielfalt in Österreich (Lehrplan GW 2023: 3.2). Kaum kartografisch – Arbeit mit Markern. Texte selbst formuliert; keine Zahlen.
Geoatlas.kapitel({
  id: 'k3-vielfalt',
  klasse: 3,
  nr: 3,
  titel: 'Vielfalt in Österreich',
  untertitel: 'Wer sind „wir“? Selbstbilder, Fremdbilder und Zusammenleben',
  lehrplan: ['3.2'],
  farbe: '#ec407a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann beschreiben, was mich selbst ausmacht.',
    'Ich kann Vorurteile erkennen und hinterfragen.',
    'Ich kann Beispiele für Vielfalt in Österreich nennen.',
  ],

  ausThemen: { oesterreich: ['bundeslaender'] },

  stationen: [
    { titel: 'Wer bin ich?',
      text: 'Jeder Mensch ist **vielfältig**: Wir haben Hobbys, Sprachen, Lieblingsessen, Familienwurzeln, Träume.',
      aufgabe: 'Schreibt fünf Dinge auf, die zu euch gehören. Sucht im Raum jemanden, der mindestens zwei davon mit euch teilt.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Unsere Wurzeln',
      text: 'Viele Familien in Österreich haben Verwandte oder Wurzeln in einem anderen Bundesland oder einem anderen Land.',
      aufgabe: 'Wer möchte, setzt einen Marker an einen Ort, der für die eigene Familie wichtig ist. Niemand muss etwas Persönliches zeigen.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Selbstbild und Fremdbild',
      text: 'Wie wir uns selbst sehen (**Selbstbild**), ist oft anders, als andere uns sehen (**Fremdbild**).\n\nAuch über Bundesländer gibt es Sprüche und Klischees: „Die Tiroler …“, „Die Wiener …“. Solche Verallgemeinerungen nennt man **Vorurteile** – sie stimmen für einzelne Menschen meistens nicht.',
      frage: 'Welche Sprüche über Bundesländer kennt ihr? Warum sind sie nicht fair?',
      ebenen: ['bundeslaender'], ansicht: 'oesterreich' },
    { titel: 'Vielfalt in Österreich',
      text: 'In Österreich gibt es viele **Sprachen, Religionen und Lebensweisen**. Neben Deutsch sind auch Sprachen **anerkannter Volksgruppen** geschützt, z. B. Kroatisch und Ungarisch im Burgenland oder Slowenisch in Kärnten.',
      frage: 'Was braucht es, damit Menschen mit unterschiedlichen Lebensweisen gut zusammenleben?',
      ebenen: ['bundeslaender'], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Vielfalt',
    merktext: 'Jeder Mensch ist **einzigartig**. Das **Selbstbild** (wie ich mich sehe) und das **Fremdbild** (wie andere mich sehen) können verschieden sein.\n\n**Vorurteile** sind Verallgemeinerungen über Gruppen von Menschen. Sie werden einzelnen Menschen nicht gerecht.\n\nIn Österreich leben Menschen mit vielen Sprachen, **Religionen** und Lebensweisen. Auch die Sprachen der **Volksgruppen** sind geschützt.',
    begriffe: [
      ['Vorurteile', 'Meinungen über Menschen, ohne sie zu kennen'],
      ['Volksgruppen', 'seit langem in Österreich lebende Gruppen mit eigener Sprache, z. B. Kärntner Slowenen'],
    ],
    aufgabe: 'Schreibe drei Dinge auf, die dich ausmachen.',
  },
});
