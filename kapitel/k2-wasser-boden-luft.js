// 2. Klasse – Kapitel: Wasser, Boden und Luft schützen (Lehrplan GW 2023: 2.3). Texte selbst formuliert, Daten: Weltbank und Eurostat über die Themen „Wasser, Boden, Wald“ und „Zentren und Peripherien“.
Geoatlas.kapitel({
  id: 'k2-wasser-boden-luft',
  klasse: 2,
  nr: 3,
  titel: 'Wasser, Boden und Luft schützen',
  untertitel: 'Verantwortungsvoll mit unseren Lebensgrundlagen umgehen',
  lehrplan: ['2.3'],
  farbe: '#1e88e5',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, warum Wasser, Boden und Luft wertvoll sind.',
    'Ich kann erklären, was Bodenversiegelung ist.',
    'Ich kann sagen, wie ich Wasser, Boden und Luft schützen kann.',
  ],

  ausThemen: { ressourcen: ['bodennutzung', 'trinkwasser'] },

  stationen: [
    { titel: 'Woher kommt unser Leitungswasser?',
      text: 'In Österreich kommt das Trinkwasser fast ganz aus **Grundwasser und Quellen**. Wien bekommt zum Beispiel Wasser aus Quellen in den Bergen über lange **Wasserleitungen**.\n\nDamit das Wasser sauber bleibt, dürfen keine Gifte, kein Öl und kein Müll in den Boden gelangen.',
      frage: 'Was sollte nie in den Abfluss oder auf den Boden geschüttet werden?',
      loesung: 'Zum Beispiel Öl, Farben, Medikamente, Putzmittel in großen Mengen, Zigarettenstummel.',
      ebenen: ['trinkwasser'], ansicht: 'europa' },
    { titel: 'Boden – unter unseren Füßen',
      text: 'Auf **fruchtbarem Boden** wächst unser Essen. Es dauert sehr lange, bis neuer Boden entsteht.\n\nWenn Straßen, Parkplätze und Gebäude gebaut werden, wird Boden **versiegelt**: Regen kann nicht mehr versickern, und es wächst nichts mehr.',
      aufgabe: 'Sucht im Satellitenbild ein Einkaufszentrum am Stadtrand. Wie viel Fläche nehmen die Parkplätze ein?',
      ebenen: [], ansicht: { lon: 16.32, lat: 48.11, hoehe: 15000 }, grundkarte: 'satellit' },
    { titel: 'Felder und Weiden weltweit',
      text: 'Die Karte zeigt, wie viel der Landfläche für **Landwirtschaft** genutzt wird. Boden, der einmal verbaut ist, fehlt für Felder.',
      frage: 'Warum ist es wichtig, dass gute Ackerböden nicht verbaut werden?',
      loesung: 'Weil wir dort Nahrungsmittel anbauen. Verbauter Boden kann nicht mehr Wasser speichern und bringt keine Ernte.',
      ebenen: ['bodennutzung'], ansicht: 'europa' },
    { titel: 'Saubere Luft',
      text: 'Abgase von **Autos, Heizungen und Fabriken** verschmutzen die Luft. Bäume, Parks und weniger Verkehr helfen.\n\nIn Städten ist die Luft oft schlechter als auf dem Land.',
      aufgabe: 'Überlegt: Was könnte eure Schule tun, damit rund um die Schule weniger Abgase entstehen?',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Wasser, Boden und Luft',
    merktext: '**Wasser**, **Boden** und **Luft** sind unsere Lebensgrundlagen.\n- Unser **Trinkwasser** kommt in Österreich fast ganz aus **Grundwasser** und **Quellen**. Es muss sauber bleiben.\n- Boden entsteht sehr langsam. Wird er mit Straßen und Gebäuden zugedeckt, kann Regen nicht mehr **versickern**.\n- **Abgase** verschmutzen die Luft. Weniger **Verkehr** und mehr Grün helfen.',
    begriffe: [
      ['Grundwasser', 'Wasser, das sich unter der Erde sammelt'],
      ['Bodenversiegelung', 'Boden wird mit Asphalt, Beton oder Gebäuden zugedeckt'],
    ],
    aufgabe: 'Schreibe zu Wasser, Boden und Luft je eine Sache auf, die du selbst tun kannst.',
  },
});
