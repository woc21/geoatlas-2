// 3. Klasse – Kapitel: Bevölkerung Österreichs (Lehrplan GW 2023: 3.1). Texte selbst formuliert, Daten: Eurostat/Statistik Austria und Weltbank über die Themen „Österreich“ und „Zentren und Peripherien“.
Geoatlas.kapitel({
  id: 'k3-bevoelkerung',
  klasse: 3,
  nr: 2,
  titel: 'Die Bevölkerung Österreichs',
  untertitel: 'Wo die Menschen leben – und wie sich die Bevölkerung verändert',
  lehrplan: ['3.1'],
  farbe: '#8e24aa',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, warum die Menschen in Österreich ungleich verteilt leben.',
    'Ich kann zeigen, welche Bezirke wachsen und welche schrumpfen.',
    'Ich kann erklären, was es heißt, dass die Gesellschaft älter wird.',
  ],

  ausThemen: { oesterreich: ['bl-dichte', 'eu-alter'], 'zentren-peripherien': ['bez-dichte', 'bez-veraenderung', 'bez-hauptstaedte'] },

  stationen: [
    { titel: 'Dicht und dünn besiedelt',
      text: 'Die **Bevölkerungsdichte** zeigt, wie viele Menschen auf einem Quadratkilometer leben.\n\nIn den **Alpen** ist viel Fläche Fels, Wald und Almen – dort leben wenige Menschen. In **Tälern, Becken** und im **Flachland** leben viele.',
      frage: 'Warum leben in Tirol die meisten Menschen im Inntal?',
      loesung: 'Weil es dort flach ist: Platz für Häuser, Straßen, Bahn und Betriebe. Die Hänge sind steil, die Gipfel unbewohnbar.',
      ebenen: ['bez-dichte', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Wo wächst Österreich?',
      text: 'Die Karte zeigt, wie sich die Einwohnerzahl der Bezirke **zwischen 2017 und 2024** verändert hat.',
      frage: 'Wo wächst die Bevölkerung, wo nimmt sie ab?',
      loesung: 'Sie wächst vor allem in und um die großen Städte. In manchen abgelegenen Gebieten nimmt sie ab, z. B. im Waldviertel, in Teilen der Obersteiermark und in Kärnten.',
      ebenen: ['bez-veraenderung', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Warum ändert sich die Einwohnerzahl?',
      text: 'Die Einwohnerzahl ändert sich durch:\n- **Geburten** und **Sterbefälle**\n- **Zuzug** und **Wegzug** – innerhalb Österreichs und aus dem Ausland\n\nJunge Menschen ziehen oft für Ausbildung und Arbeit in die Städte.',
      frage: 'Was bedeutet es für ein Dorf, wenn viele junge Menschen wegziehen?',
      loesung: 'Weniger Kinder in der Schule, Geschäfte und Wirtshäuser schließen, mehr ältere Menschen, die Wege zu Ärztinnen und Ärzten werden weiter.',
      ebenen: ['bez-veraenderung'], ansicht: 'oesterreich' },
    { titel: 'Eine älter werdende Gesellschaft',
      text: 'Die Menschen in Österreich werden **älter** als früher, und es werden weniger Kinder geboren. Der Anteil der Menschen ab 65 Jahren steigt. Die Karte vergleicht Europa.',
      frage: 'Was braucht eine Gesellschaft mit vielen älteren Menschen?',
      loesung: 'Zum Beispiel Pflege, Ärztinnen und Ärzte, barrierefreie Wohnungen und Verkehrsmittel, Pensionen.',
      ebenen: ['eu-alter'], ansicht: 'europa', markiere: ['AUT'] },
  ],

  heft: {
    ueberschrift: 'Bevölkerung Österreichs',
    merktext: 'Die Menschen in Österreich leben **ungleich** verteilt: viele in Städten, Tälern und im **Flachland**, wenige im **Hochgebirge**.\n\nDie Einwohnerzahl ändert sich durch **Geburten**, **Sterbefälle**, Zuzug und Wegzug. Rund um die großen Städte wächst die Bevölkerung, in manchen abgelegenen Gebieten nimmt sie ab.\n\nÖsterreichs Gesellschaft wird **älter**.',
    begriffe: [
      ['Bevölkerungsdichte', 'Einwohner pro Quadratkilometer'],
      ['Zuzug / Wegzug', 'Menschen ziehen in einen Ort / aus einem Ort weg'],
    ],
    aufgabe: 'Wächst oder schrumpft die Bevölkerung in deinem Bezirk? Schau auf der Karte nach und schreibe einen Satz dazu.',
  },
});
