// 2. Klasse – Kapitel: Märkte, Angebot und Nachfrage (Lehrplan GW 2023: 2.7). Kaum kartografisch – der Globus dient nur zur Verortung von Beispielen. Texte selbst formuliert.
Geoatlas.kapitel({
  id: 'k2-maerkte',
  klasse: 2,
  nr: 7,
  titel: 'Märkte: Angebot und Nachfrage',
  untertitel: 'Warum Erdbeeren im Juni billiger sind als im Dezember',
  lehrplan: ['2.7'],
  farbe: '#d81b60',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was ein Markt ist.',
    'Ich kann die Begriffe Angebot und Nachfrage erklären.',
    'Ich kann an einem Beispiel zeigen, wie sich ein Preis bildet.',
  ],

  ebenen: [],

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (Naschmarkt) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 4 Minuten',
    lehrer: '**Ablauf:** Das Bild zeigen. Die Kinder beraten sich 30 Sekunden zu zweit und rufen dann ihre Tipps. „Lösung zeigen“ erst nach mindestens fünf Tipps. Schritt 2 ist eine Blitzrunde: Jedes Kind nennt einen Ort, an dem die Familie einkauft.\n\n**Mögliche Antworten:** „Ein Bahnhof“, „Garagen“, „ein Zug“, „Marktstände“. Blitzrunde: Supermarkt, Bauernmarkt, Internet, Flohmarkt.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann gleich mit der Blitzrunde beginnen.\n\n**Danach:** Station 1 zeigt denselben Ort und erklärt, was ein Markt ist. Den Flug dorthin kann man überspringen.',
    schritte: [
      { titel: 'Was ist das?', text: 'Mitten in Wien liegt ein langer, schmaler Streifen mit vielen kleinen Dächern.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was könnte das sein? Was machen die Menschen dort?', loesung: 'Das ist der **Naschmarkt** in Wien. Dort stehen viele Stände nebeneinander. Menschen kaufen und verkaufen Obst, Gemüse und vieles mehr.',
        ansicht: { lon: 16.363, lat: 48.198, hoehe: 1800 }, flugdauer: 3 },
      { titel: 'Wo kauft ihr ein?', text: 'Am Naschmarkt treffen Menschen aufeinander, die etwas verkaufen und etwas kaufen wollen.', aufloesung: true, ansicht: 'oesterreich',
        frage: 'Wo kauft eure Familie ein? Ist das auch ein Markt?' },
    ],
  },

  stationen: [
    { titel: 'Was ist ein Markt?',
      text: 'Ein **Markt** ist überall dort, wo **Verkäuferinnen und Verkäufer** auf **Käuferinnen und Käufer** treffen: am Bauernmarkt, im Supermarkt, im Internet.',
      aufgabe: 'Sucht im Suchfeld einen bekannten Markt, z. B. den Wiener Naschmarkt, und schaut ihn im Satellitenbild an.',
      ebenen: [], ansicht: { lon: 16.363, lat: 48.198, hoehe: 2500 }, grundkarte: 'satellit' },
    { titel: 'Angebot und Nachfrage',
      text: '**Angebot:** wie viel von einer Ware verkauft werden soll.\n\n**Nachfrage:** wie viel Menschen davon kaufen möchten.\n\nIst viel da, aber nur wenige wollen kaufen, sinkt meist der **Preis**. Wollen viele kaufen, aber es gibt wenig, steigt meist der Preis.',
      frage: 'Im Juni gibt es viele Erdbeeren aus Österreich. Im Dezember kommen sie von weit her. Wann sind sie billiger?',
      loesung: 'Im Juni: Das Angebot ist groß und der Transportweg kurz.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Spiel: Der Klassenmarkt',
      text: 'Spielt einen Markt: Einige verkaufen (z. B. 10 Äpfel), die anderen haben Spielgeld und wollen kaufen.\n\nRunde 1: wenige Äpfel, viele Käuferinnen und Käufer. Runde 2: viele Äpfel, wenige Käuferinnen und Käufer.',
      frage: 'Was ist mit dem Preis in den beiden Runden passiert?',
      loesung: 'Runde 1: Der Preis steigt, weil viele wenig Ware wollen. Runde 2: Der Preis sinkt, weil die Verkäufer ihre Ware loswerden wollen.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Der Markt',
    merktext: 'Auf einem **Markt** treffen Angebot und Nachfrage aufeinander: am Bauernmarkt, im **Supermarkt** oder im **Internet**.\n- Angebot: was **verkauft** werden soll\n- Nachfrage: was Menschen **kaufen** möchten\n\nIm Juni gibt es viele Erdbeeren aus Österreich. Dann sind sie **billiger** als im **Dezember**.',
    tabelle: {
      kopf: ['Angebot', 'Nachfrage', 'Preis'],
      zeilen: [['groß', 'klein', '**sinkt** meist ↓'], ['klein', 'groß', '**steigt** meist ↑']],
    },
    begriffe: [['Preis', 'wie viel Geld man für eine Ware bezahlen muss']],
    aufgabe: 'Beobachte den Preis einer Obstsorte im Geschäft. Schreibe auf, wann er sich ändert.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Steigt oder sinkt der Preis?', text: 'Überlege bei jedem Beispiel: Was passiert meist mit dem Preis? Schreibe „steigt“ oder „sinkt“ und einen kurzen Grund.',
        kopf: ['Beispiel', 'Preis', 'Grund'], zeilen: [['Im Sommer gibt es sehr viele Marillen.', '?sinkt', '?großes Angebot'], ['Vor dem Schulanfang wollen alle neue Hefte.', '?steigt', '?große Nachfrage'], ['Ein Hagel zerstört die halbe Apfelernte.', '?steigt', '?kleines Angebot'], ['Ein Spielzeug ist nicht mehr beliebt.', '?sinkt', '?kleine Nachfrage']] },
      { art: 'atlas', titel: 'Märkte von oben', text: 'Suche im Geoatlas (Grundkarte „Satellit“) einen Platz in deiner Gemeinde oder deiner Bezirkshauptstadt, an dem ein Markt stattfindet oder stattfinden könnte. Beschreibe den Ort: Was liegt rundherum? Warum eignet er sich?', linien: 3,
        loesung: 'Eigene Lösung, z. B. der Hauptplatz: viele Menschen kommen vorbei, gut erreichbar, genug Platz für Stände.' },
      { art: 'rechnen', titel: 'Am Krapfenstand', text: 'Ein Beispiel: Am Vormittag kostet ein Krapfen 2 Euro, es werden 30 Stück verkauft. Am Abend sind noch 20 Krapfen da. Die Verkäuferin senkt den Preis auf 1 Euro und verkauft alle. a) Wie viel nimmt sie am Vormittag ein? b) Wie viel am Abend? c) Warum senkt sie den Preis?', linien: 4,
        loesung: 'a) 30 · 2 = 60 Euro · b) 20 · 1 = 20 Euro · c) Am Abend ist das Angebot noch groß, die Nachfrage aber klein. Mit dem niedrigeren Preis wird sie die Ware noch los.' },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['Ein Markt ist immer ein Platz mit Ständen.', false, 'Auch der Supermarkt und das Internet sind Märkte.'], ['Die Nachfrage sagt, wie viel Menschen von einer Ware kaufen möchten.', true], ['Wenn es viel von einer Ware gibt und wenige sie wollen, steigt meist der Preis.', false, 'Dann sinkt meist der Preis.'], ['Erdbeeren aus Österreich sind im Juni meist billiger als im Dezember.', true]] },
      { art: 'offen', titel: 'Preis-Detektiv', stern: true, text: 'Kurz vor Geschäftsschluss kleben manche Geschäfte Aufkleber mit „−50 %“ auf Brot oder Obst. Erkläre mit den Wörtern Angebot und Nachfrage, warum sie das tun.', linien: 3,
        loesung: 'Es ist noch Angebot da, aber kaum mehr Nachfrage. Mit dem niedrigeren Preis finden sich doch noch Käuferinnen und Käufer, und es muss weniger weggeworfen werden.' },
    ],
  },
});
