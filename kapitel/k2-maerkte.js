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
});
