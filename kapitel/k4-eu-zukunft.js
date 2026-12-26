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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Erlebnis ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ (Schritt 2) · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen aus Statistiken ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Behauptung', dauer: 'ca. 7 Minuten',
    lehrer: '**Ablauf:** Schritt 1 ist ein Versuch: Die Klasse soll sich in zwei Minuten auf ein Ziel für einen Ausflug einigen. Regel: Es gilt nur, wenn **alle** einverstanden sind. Die Uhr läuft. Meist klappt es nicht. Kurz besprechen: Was hat es schwer gemacht? Welche Regel wäre besser? In Schritt 2 stimmt die Klasse mit Daumen ab; aufgelöst wird bei „Ins Heft“.\n\n**Mögliche Antworten:** „Jeder will etwas anderes“, „einer sagt immer Nein“, „abstimmen, die Mehrheit gewinnt“, „eine Gruppe macht Vorschläge“.\n\n**Ohne Internet:** Beide Schritte gehen ohne Karte.\n\n**Danach:** Station 1 zeigt, wer in der EU Vorschläge macht und wer entscheidet.',
    schritte: [
      { titel: 'Alle müssen Ja sagen', text: 'Einigt euch auf ein Ziel für einen gemeinsamen Ausflug. Die Regel: Es gilt nur, wenn alle einverstanden sind.', uhr: 120, ansicht: 'europa',
        frage: 'Habt ihr es geschafft? Was hat es schwer gemacht?' },
      { titel: 'Stimmt das?', text: 'In der EU müssen sich 27 Staaten einigen. Drei Behauptungen dazu: Daumen hoch oder Daumen hinunter!', ebenen: ['eu-mitglieder'], ansicht: 'europa',
        aussagen: [
          { text: 'Das Europäische Parlament wird von den Bürgerinnen und Bürgern gewählt.', stimmt: true, erklaerung: 'Es ist die direkt gewählte Vertretung der Menschen in der EU.' },
          { text: 'Alle wichtigen EU-Einrichtungen sind in Brüssel.', stimmt: false, erklaerung: 'Der Gerichtshof ist in Luxemburg, die Zentralbank in Frankfurt am Main.' },
          { text: 'Aus der EU ist noch nie ein Staat ausgetreten.', stimmt: false, erklaerung: 'Das Vereinigte Königreich hat die EU 2020 verlassen (Brexit).' },
        ],
        frage: 'Wer macht in der EU die Vorschläge – und wer entscheidet?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'atlas', titel: 'Wer sitzt wo?', text: 'Öffne im Kapitel die Station „Wo wird entschieden?“ und tippe auf die Punkte. Trage die Städte ein.', linien: 4,
        loesung: 'Europäische Kommission: Brüssel · Europäisches Parlament: Straßburg und Brüssel · Gerichtshof der EU: Luxemburg · Europäische Zentralbank: Frankfurt am Main · EU-Agentur für Grundrechte: Wien.' },
      { art: 'zuordnen', titel: 'Wer macht was?', text: 'Verbinde jede Einrichtung mit ihrer Aufgabe.',
        paare: [['Europäische Kommission', 'schlägt Gesetze vor'], ['Europäisches Parlament', 'wird von den Bürgerinnen und Bürgern gewählt'], ['Rat der EU', 'hier treffen sich Ministerinnen und Minister der Staaten'], ['Gerichtshof der EU', 'achtet darauf, dass EU-Recht überall gleich gilt'], ['Europäische Zentralbank', 'ist für den Euro verantwortlich']] },
      { art: 'tabelle', titel: 'Chance oder Herausforderung?', text: 'Ordne ein: Frieden zwischen früheren Gegnern · Entscheidungen dauern lange · Studieren in anderen Ländern · Unterschiede im Wohlstand · großer gemeinsamer Markt · unterschiedliche Interessen der Staaten.',
        kopf: ['Chancen', 'Herausforderungen'], zeilen: [['?Frieden zwischen früheren Gegnern', '?Entscheidungen dauern lange'], ['?Studieren in anderen Ländern', '?Unterschiede im Wohlstand'], ['?großer gemeinsamer Markt', '?unterschiedliche Interessen der Staaten']] },
      { art: 'fehlertext', text: 'Lies den Text genau.',
        satz: 'Die EU hat heute [28|27] Mitgliedstaaten. Im Jahr 2020 hat [Norwegen|das Vereinigte Königreich] die EU verlassen. Staaten, die beitreten wollen, heißen [Gründerstaaten|Beitrittskandidaten]. Sie müssen Bedingungen bei Demokratie, [Wetter|Rechtsstaat] und Wirtschaft erfüllen.' },
      { art: 'offen', titel: 'Deine Rede', stern: true, text: 'Stell dir vor, du darfst eine Minute lang im Europäischen Parlament sprechen. Welches Thema ist dir für die Zukunft Europas am wichtigsten? Schreibe drei Sätze deiner Rede.', linien: 5,
        loesung: 'Eigene Antwort mit einem Thema (z. B. Klimaschutz, Frieden, Ausbildung, faire Löhne) und einer Begründung.' },
    ],
  },
});
