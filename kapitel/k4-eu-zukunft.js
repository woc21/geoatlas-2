// 4. Klasse – Kapitel: Chancen und Herausforderungen der EU (Lehrplan GW 2023: 4.6). Texte selbst formuliert, Daten: EU-Quellen über das Thema „Die Europäische Union“.
Geoatlas.kapitel({
  id: 'k4-eu-zukunft',
  klasse: 4,
  nr: 6,
  titel: 'Die EU: Chancen und Herausforderungen',
  untertitel: 'Wer entscheidet – und wohin geht die Union?',
  lehrplan: ['4.6'],
  farbe: '#3f51b5',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die wichtigsten EU-Einrichtungen und ihre Sitze nennen.',
    'Ich kann Chancen und Herausforderungen der EU für Österreich nennen.',
    'Ich kann Beitrittskandidaten zeigen und den Brexit erklären.',
  ],

  ausThemen: { eu: ['eu-mitglieder', 'eu-institutionen', 'eu-kandidaten', 'eu-wachstum'] },

  stationen: [
    { titel: 'Wo wird entschieden?',
      text: 'Wichtige EU-Einrichtungen:\n- **Europäisches Parlament** (von den Bürgerinnen und Bürgern gewählt)\n- **Europäische Kommission** (schlägt Gesetze vor)\n- **Rat der EU** (Ministerinnen und Minister der Staaten)\n- **Gerichtshof der EU** in Luxemburg\n- **Europäische Zentralbank** in Frankfurt\n\nTippt auf die Punkte.',
      ebenen: ['eu-mitglieder', 'eu-institutionen'], ansicht: { lon: 8.2, lat: 49.3, hoehe: 1500000 } },
    { titel: 'Chancen',
      text: 'Die EU bringt z. B. **Frieden** zwischen früheren Gegnern, einen großen **Markt** für Betriebe, **Reisen und Studieren** ohne Grenzen, gemeinsame Regeln für **Umwelt- und Verbraucherschutz**.',
      aufgabe: 'Sammelt in Gruppen: Was bringt die EU euch persönlich?',
      ebenen: ['eu-mitglieder'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Herausforderungen',
      text: 'Es gibt auch Streit und Probleme: Staaten haben **unterschiedliche Interessen**, Entscheidungen dauern oft lange, und es gibt große Unterschiede im **Wohlstand** zwischen den Regionen.\n\n2020 hat das **Vereinigte Königreich** die EU verlassen (**Brexit**).',
      frage: 'Welche Folgen hat ein Austritt für Menschen, die im anderen Land arbeiten oder studieren wollen?',
      loesung: 'Sie brauchen z. B. Visa oder Arbeitserlaubnisse, Studieren wird teurer, Waren werden an der Grenze kontrolliert.',
      ebenen: ['eu-wachstum'], jahr: 2020, ansicht: { lon: -2, lat: 53, hoehe: 2600000 }, markiere: ['GBR'] },
    { titel: 'Wer möchte dazu?',
      text: 'Mehrere Staaten wollen der EU **beitreten**. Dafür müssen sie Bedingungen erfüllen, z. B. bei Demokratie, Rechtsstaat und Wirtschaft.',
      frage: 'Welche Beitrittskandidaten liegen in Südosteuropa?',
      ebenen: ['eu-kandidaten'], ansicht: { lon: 24, lat: 46, hoehe: 4800000 } },
  ],

  heft: {
    ueberschrift: 'Chancen und Herausforderungen der EU',
    merktext: 'In der EU entscheiden mehrere Einrichtungen gemeinsam. Die Bürgerinnen und Bürger wählen das Europäische **Parlament**. Die **Kommission** schlägt Gesetze vor. Im **Rat** sitzen Ministerinnen und Minister der Staaten. Der **Gerichtshof** ist in Luxemburg, die **Zentralbank** in Frankfurt.',
    tabelle: {
      kopf: ['Chancen', 'Herausforderungen'],
      zeilen: [
        ['**Frieden** in Europa', 'unterschiedliche Interessen der Staaten'],
        ['großer gemeinsamer Markt', 'lange Entscheidungen'],
        ['Reisen, Arbeiten, Studieren ohne Grenzen', 'Unterschiede im **Wohlstand**'],
      ],
    },
    begriffe: [
      ['Brexit', 'Austritt des Vereinigten Königreichs aus der EU (2020)'],
      ['Beitrittskandidat', 'Staat, der in die EU aufgenommen werden möchte'],
    ],
    aufgabe: 'Was bringt die EU dir persönlich? Schreibe zwei Beispiele auf.',
  },
});
