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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (Aralsee) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild zeigen, 30 Sekunden still schauen lassen. Jedes Kind schreibt eine Vermutung auf: Was war hier früher? Zwei Kinder fahren am Bild die hellen Flächen mit dem Finger nach. Nach „Lösung zeigen“ überlegen alle zu zweit die Frage aus Schritt 2.\n\n**Mögliche Antworten:** „Eine Wüste“, „Salz“, „ein ausgetrockneter See“, „Schnee“. Schritt 2: „Die Fischer haben keine Arbeit“, „Schiffe liegen im Sand“, „Staub und Salz in der Luft“.\n\n**Zum Bild:** Der Aralsee in Zentralasien. Er war einmal einer der größten Seen der Erde. Seit den 1960er-Jahren wird den Zuflüssen viel Wasser für die Bewässerung von Feldern entnommen, vor allem für Baumwolle.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann erzählen: „Ein riesiger See ist fast verschwunden. Wie kann das sein?“\n\n**Danach:** Station 1 erklärt, warum ein Eingriff an einer Stelle Folgen an anderen Stellen hat.',
    schritte: [
      { titel: 'Was war hier einmal?', text: 'Dieses Bild zeigt eine Gegend in Zentralasien. Vor 70 Jahren hätte es von oben ganz anders ausgesehen.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was war hier früher? Was ist passiert?', loesung: 'Das ist der **Aralsee**. Er war einmal einer der größten Seen der Erde. Den Flüssen, die ihn speisen, wird viel Wasser für **Felder** entnommen. Deshalb ist der See fast ausgetrocknet.',
        ansicht: { lon: 59.6, lat: 45.1, hoehe: 700000 }, flugdauer: 3 },
      { titel: 'Ein Eingriff, viele Folgen', text: 'Die Felder liegen weit weg vom See. Trotzdem hat sich am See alles verändert.', aufloesung: true, grundkarte: 'satellit', ansicht: { lon: 59.6, lat: 45.1, hoehe: 700000 },
        frage: 'Was bedeutet das für die Menschen, die Tiere und das Wetter am See?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'reihenfolge', titel: 'Eine Kette von Folgen', text: 'Ein Hang wird gerodet. Was passiert der Reihe nach? Nummeriere.',
        schritte: ['Der Wald auf dem Hang wird gerodet.', 'Die Wurzeln halten den Boden nicht mehr fest.', 'Starker Regen spült den Boden ab.', 'Schlamm und Geröll rutschen ins Tal.', 'Straßen und Häuser im Tal werden beschädigt.'] },
      { art: 'atlas', titel: 'Wald im Ländervergleich', text: 'Öffne „Frei erkunden“ und tippe Brasilien an. Klappe „Naturraum“ auf und schreibe auf, wie die Landfläche genutzt wird (Wald, Ackerland, Weideland). Schau unter „Mensch und Umwelt“ bei „Umweltprobleme“ nach. Vergleiche mit Österreich.', linien: 4,
        loesung: 'Eigene Lösung mit den Anteilen aus dem Steckbrief. Bei Brasilien ist unter den Umweltproblemen „Entwaldung“ genannt. Beide Länder haben einen hohen Waldanteil.' },
      { art: 'zuordnen', titel: 'Eingriff und Folge', text: 'Verbinde jeden Eingriff mit einer Folge.',
        paare: [['Fluss begradigen', 'Das Hochwasser fließt schneller und steigt flussabwärts höher.'], ['Moor trockenlegen', 'Seltene Pflanzen und Tiere verlieren ihren Lebensraum.'], ['Boden versiegeln', 'Regenwasser kann nicht mehr versickern.'], ['Regenwald roden', 'Viele Arten verschwinden, der Boden wird abgespült.']] },
      { art: 'tabelle', titel: 'Vorher – nachher', text: 'Ein Fluss wird renaturiert. Trage ein, was sich verändert.',
        kopf: ['', 'begradigter Fluss', 'renaturierter Fluss'], zeilen: [['Flusslauf', '?gerade, eng', '?Kurven, breiter'], ['Ufer', '?verbaut', '?natürlich, mit Pflanzen'], ['Tiere und Pflanzen', '?wenige Arten', '?mehr Arten'], ['bei Hochwasser', '?Wasser fließt schnell ab', '?Wasser kann sich ausbreiten']] },
      { art: 'offen', titel: 'Abwägen', stern: true, text: 'Eine Gemeinde möchte auf einer Wiese am Ortsrand ein Einkaufszentrum mit großem Parkplatz bauen. Schreibe je ein Argument dafür und dagegen. Wie würdest du entscheiden?', linien: 5,
        loesung: 'Dafür z. B. Arbeitsplätze und Einkaufsmöglichkeit. Dagegen z. B. versiegelter Boden, mehr Verkehr, leere Geschäfte im Ortskern. Dazu eine eigene Entscheidung mit Begründung.' },
    ],
  },
});
