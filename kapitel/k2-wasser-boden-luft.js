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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas (abstimmen, zeigen) ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Behauptung', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Zu jeder Behauptung stimmt die Klasse mit Daumen hoch oder Daumen hinunter ab. Tippt die Mehrheit an. Aufgelöst wird erst am Ende bei „Ins Heft“. In Schritt 2 kommen zwei Kinder zum Globus und zeigen, woher das Wasser kommen könnte.\n\n**Mögliche Antworten:** „Aus dem Fluss“, „aus den Bergen“, „aus dem Boden“, „aus dem Wasserwerk“. Nur sammeln.\n\n**Ohne Internet:** Die Abstimmung geht trotzdem. In Schritt 2 fehlt das Satellitenbild, die Kinder zeigen dann auf der Wandkarte.\n\n**Danach:** Station 1 beantwortet die Frage aus Schritt 2.',
    schritte: [
      { titel: 'Stimmt das?', text: 'Vier Behauptungen über Wasser, Boden und Luft. Daumen hoch oder Daumen hinunter!', ansicht: 'oesterreich',
        aussagen: [
          { text: 'Unser Trinkwasser kommt in Österreich fast ganz aus Flüssen und Seen.', stimmt: false, erklaerung: 'Es kommt fast ganz aus Grundwasser und Quellen.' },
          { text: 'Auf einem Parkplatz kann Regen schlecht versickern.', stimmt: true, erklaerung: 'Der Boden ist dort versiegelt, also zugedeckt.' },
          { text: 'Neuer Boden entsteht in wenigen Jahren.', stimmt: false, erklaerung: 'Es dauert sehr lange, bis neuer Boden entsteht.' },
          { text: 'In Städten ist die Luft oft schlechter als auf dem Land.', stimmt: true, erklaerung: 'In Städten gibt es mehr Abgase von Autos, Heizungen und Fabriken.' },
        ] },
      { titel: 'Woher kommt euer Wasser?', text: 'Heute früh habt ihr den Wasserhahn aufgedreht. Das Wasser hatte schon einen Weg hinter sich.', ansicht: 'oesterreich', grundkarte: 'satellit',
        frage: 'Woher kommt das Wasser bei uns? Zeigt die Richtung am Globus.' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Darf das in den Abfluss?', text: 'Ordne ein: Speiseöl · Nudelwasser · alte Medikamente · Farbreste · Duschwasser · Zigarettenstummel.',
        kopf: ['Das darf in den Abfluss', 'Das gehört zur Sammelstelle oder in den Müll'], zeilen: [['?Nudelwasser', '?Speiseöl'], ['?Duschwasser', '?alte Medikamente'], ['', '?Farbreste'], ['', '?Zigarettenstummel']] },
      { art: 'atlas', titel: 'Versiegelt oder nicht?', text: 'Suche im Geoatlas deine Schule (Grundkarte „Satellit“). Schau dir die Umgebung an. Schätze: Welcher Teil ist versiegelt (Dächer, Straßen, Parkplätze), welcher ist offen (Wiese, Garten, Feld)? Nenne je zwei Flächen.', linien: 3,
        loesung: 'Eigene Lösung: zwei versiegelte Flächen (z. B. Schulhof aus Asphalt, Parkplatz) und zwei offene Flächen (z. B. Sportwiese, Garten).' },
      { art: 'zuordnen', titel: 'Ursache und Folge', text: 'Verbinde.',
        paare: [['Ein Parkplatz wird asphaltiert.', 'Regen kann nicht mehr versickern.'], ['Öl gelangt in den Boden.', 'Das Grundwasser wird verschmutzt.'], ['Viele Autos fahren durch die Stadt.', 'Die Luft wird schlechter.'], ['In einer Straße werden Bäume gepflanzt.', 'Die Luft wird besser und es wird kühler.']] },
      { art: 'zeichnen', titel: 'Der Weg des Regens', text: 'Zeichne zwei Bilder nebeneinander: Regen fällt auf eine Wiese und Regen fällt auf einen Parkplatz. Zeige mit Pfeilen, wohin das Wasser fließt.', hoehe: 7,
        loesung: 'Wiese: Pfeile nach unten in den Boden (versickert, wird zu Grundwasser). Parkplatz: Pfeile zur Seite in den Kanal (rinnt ab).' },
      { art: 'offen', titel: 'Ein Vorschlag für unsere Schule', stern: true, text: 'Schreibe einen Vorschlag an die Direktion: Was könnte die Schule tun, damit rund um die Schule weniger Abgase entstehen oder mehr Regen versickern kann? Begründe.', linien: 4,
        loesung: 'Eigene Antwort, z. B. Radständer und ein Tag ohne Elterntaxi (weniger Abgase) oder ein Stück Schulhof entsiegeln und bepflanzen (Regen versickert).' },
    ],
  },
});
