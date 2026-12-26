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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Behauptung', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Schritt 1 ist ein Aufsteh-Spiel. Lest nacheinander vor: „Steht auf, wenn ihr … schon in einem anderen Land wart / mehr als eine Sprache versteht / Verwandte in einem anderen Bundesland habt / ein Hobby habt, das sonst niemand in der Klasse hat.“ Wer mag, tippt dazu einen Ort am Globus an. In Schritt 2 stimmt die Klasse mit Daumen ab; aufgelöst wird bei „Ins Heft“.\n\n**Mögliche Antworten:** auf die Schlussfrage: Hobbys, Sprachen, Familie, Lieblingsessen, Träume.\n\n**Bitte beachten:** Niemand muss aufstehen oder etwas Persönliches zeigen. Nicht nachfragen, wenn ein Kind sitzen bleibt.\n\n**Ohne Internet:** Beide Schritte gehen ohne Globus.\n\n**Danach:** Station 1 beginnt mit der Schlussfrage.',
    schritte: [
      { titel: 'Steht auf, wenn …', text: 'Eure Lehrerin oder euer Lehrer liest Sätze vor. Steht auf, wenn ein Satz für euch stimmt. Schaut euch um.', ansicht: 'welt',
        frage: 'Wer steht mit euch? Hättet ihr das gedacht?' },
      { titel: 'Stimmt das?', text: 'Drei Behauptungen über Menschen in Österreich. Daumen hoch oder Daumen hinunter!', ansicht: 'oesterreich',
        aussagen: [
          { text: 'Jeder Mensch gehört zu mehreren Gruppen zugleich.', stimmt: true, erklaerung: 'Zum Beispiel zu einer Familie, einer Klasse, einem Verein und einem Ort.' },
          { text: 'Ein Vorurteil stimmt für alle Menschen einer Gruppe.', stimmt: false, erklaerung: 'Vorurteile sind Verallgemeinerungen. Sie werden einzelnen Menschen nicht gerecht.' },
          { text: 'In Österreich ist nur die deutsche Sprache geschützt.', stimmt: false, erklaerung: 'Auch die Sprachen anerkannter Volksgruppen sind geschützt, zum Beispiel Kroatisch, Ungarisch und Slowenisch.' },
        ],
        frage: 'Was macht euch aus – außer eurem Namen?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'zeichnen', titel: 'Meine Ich-Blume', text: 'Zeichne eine Blume mit sechs Blütenblättern. Schreibe in die Mitte deinen Namen und in jedes Blatt etwas, das zu dir gehört (z. B. Hobby, Sprache, Lieblingsessen, Ort, Traum, Stärke). Vergleiche mit deiner Sitznachbarin oder deinem Sitznachbarn: Was ist gleich?', hoehe: 8,
        loesung: 'Eigene Lösung. Im Vergleich zeigt sich: Jede Blume ist anders, und trotzdem gibt es Gemeinsamkeiten.' },
      { art: 'tabelle', titel: 'Tatsache oder Vorurteil?', text: 'Lies die Sätze. Schreibe „Tatsache“ oder „Vorurteil“ dazu.',
        kopf: ['Satz', 'Tatsache oder Vorurteil?'], zeilen: [['In Kärnten gibt es zweisprachige Ortstafeln.', '?Tatsache'], ['Alle Menschen aus der Stadt sind unfreundlich.', '?Vorurteil'], ['In Österreich werden mehrere Sprachen gesprochen.', '?Tatsache'], ['Wer vom Land kommt, kennt sich mit Technik nicht aus.', '?Vorurteil']] },
      { art: 'atlas', titel: 'Sprachen an der Grenze', text: 'Im Burgenland sind Kroatisch und Ungarisch geschützt, in Kärnten Slowenisch. Suche im Geoatlas das Burgenland und Kärnten. Welche Nachbarländer grenzen an diese beiden Bundesländer? Was fällt dir auf?', linien: 3,
        loesung: 'Das Burgenland grenzt an Ungarn, die Slowakei und Slowenien. Kärnten grenzt an Slowenien und Italien. Auffällig: Die Sprachen der Volksgruppen werden auch in Nachbarländern gesprochen.' },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['Das Selbstbild ist, wie ich mich selbst sehe.', true], ['Selbstbild und Fremdbild sind immer gleich.', false, 'Sie können verschieden sein: Andere sehen mich oft anders, als ich mich selbst sehe.'], ['Vorurteile sind Verallgemeinerungen über Gruppen von Menschen.', true], ['Über Bundesländer gibt es keine Klischees.', false, 'Es gibt viele Sprüche über „die Tiroler“ oder „die Wiener“. Für einzelne Menschen stimmen sie meistens nicht.']] },
      { art: 'offen', titel: 'Perspektivenwechsel', stern: true, text: 'Stell dir vor, du ziehst in ein Land, dessen Sprache du noch nicht sprichst. Was würde dir in den ersten Wochen in der neuen Klasse helfen? Schreibe drei Dinge auf.', linien: 4,
        loesung: 'Eigene Antwort, z. B. jemand, der mir alles zeigt; langsam sprechen und Bilder verwenden; gemeinsam spielen oder Sport machen; Interesse an meiner Sprache.' },
    ],
  },
});
