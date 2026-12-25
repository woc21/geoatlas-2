// 4. Klasse – Kapitel: Der Mensch verändert die Natur (Lehrplan GW 2023: 4.1). Texte selbst formuliert, Daten: Weltbank über das Thema „Wasser, Boden, Wald“.
Geoatlas.kapitel({
  id: 'k4-mensch-natur',
  klasse: 4,
  nr: 1,
  titel: 'Der Mensch verändert die Natur',
  untertitel: 'Wälder, Böden, Flüsse – Eingriffe und ihre Folgen',
  lehrplan: ['4.1'],
  farbe: '#2e7d32',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Beispiele für Eingriffe des Menschen in die Natur nennen.',
    'Ich kann Folgen dieser Eingriffe beschreiben.',
    'Ich kann Satellitenbilder als Beleg für Veränderungen nutzen.',
  ],

  ausThemen: { ressourcen: ['waldanteil', 'bodennutzung'] },

  stationen: [
    { titel: 'Natursysteme',
      text: 'Wald, Boden, Wasser, Luft, Tiere und Pflanzen hängen zusammen – sie bilden **Natursysteme**. Greift der Mensch an einer Stelle ein, hat das oft Folgen an anderen Stellen.',
      frage: 'Was passiert mit einem Hang, wenn der Wald darauf gerodet wird?',
      loesung: 'Regen spült den Boden leichter ab (Erosion). Muren und Lawinen werden wahrscheinlicher, Tiere verlieren ihren Lebensraum.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Wald wird zu Feld',
      text: 'In manchen Regionen werden **Regenwälder** gerodet, um Platz für Weiden und Felder (z. B. Soja, Palmöl) zu schaffen. Im Satellitenbild sieht man das oft als **Fischgrätmuster** aus Straßen und Rodungen.',
      aufgabe: 'Schaut euch das Gebiet im Satellitenbild an. Wo ist noch Wald, wo nicht mehr?',
      ebenen: [], ansicht: { lon: -62.5, lat: -10.5, hoehe: 400000 }, grundkarte: 'satellit' },
    { titel: 'Wie viel Wald gibt es noch?',
      text: 'Die Karte zeigt den **Waldanteil** an der Landfläche der Länder.',
      frage: 'Welche Länder haben viel Wald? Welche fast keinen? Warum?',
      loesung: 'Viel Wald z. B. in Nordeuropa, Kanada, Russland, im Amazonasgebiet und in Zentralafrika. Fast keinen in Wüstenländern – dort ist es zu trocken.',
      ebenen: ['waldanteil'], ansicht: 'welt' },
    { titel: 'Eingriffe in Österreich',
      text: 'Auch in Österreich hat der Mensch die Natur stark verändert: Flüsse wurden **begradigt** und **verbaut**, Moore **trockengelegt**, Böden **versiegelt**. Heute werden manche Flüsse wieder **renaturiert**.',
      frage: 'Warum kann es bei Hochwasser helfen, einem Fluss wieder mehr Platz zu geben?',
      loesung: 'Weil sich das Wasser in Auen und Überschwemmungsflächen ausbreiten kann, statt flussabwärts noch höher anzusteigen.',
      ebenen: ['bodennutzung'], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Der Mensch verändert die Natur',
    merktext: 'Wald, Boden, Wasser, Luft, Pflanzen und Tiere bilden **Natursysteme**. Eingriffe des Menschen haben oft weitreichende Folgen.\n\nBeispiele sind die **Rodung** von Wäldern, **Bodenversiegelung**, **Flussbegradigung** und die Trockenlegung von Mooren. Folgen sind **Erosion**, mehr Hochwasser und der Verlust von Lebensräumen.\n\n**Renaturierung** macht manche Eingriffe wieder rückgängig.',
    begriffe: [
      ['Rodung', 'Wald wird gefällt, um die Fläche anders zu nutzen'],
      ['Erosion', 'Boden wird durch Wasser oder Wind abgetragen'],
      ['Renaturierung', 'ein veränderter Lebensraum wird wieder naturnah gestaltet'],
    ],
    aufgabe: 'Nenne einen Eingriff in die Natur aus deiner Umgebung und eine Folge davon.',
  },
});
