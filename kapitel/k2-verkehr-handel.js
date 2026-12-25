// 2. Klasse – Kapitel: Verkehr, Handel und Digitalisierung (Lehrplan GW 2023: 2.6). Texte selbst formuliert, Daten: EIA, Natural Earth, Weltbank über das Thema „Welthandel und Seewege“.
Geoatlas.kapitel({
  id: 'k2-verkehr-handel',
  klasse: 2,
  nr: 6,
  titel: 'Verkehr, Handel und Internet',
  untertitel: 'Wie Waren, Geld und Nachrichten um die Welt kommen',
  lehrplan: ['2.6'],
  farbe: '#00acc1',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Verkehrsmittel für Waren nennen und vergleichen.',
    'Ich kann wichtige Meerengen und Kanäle auf dem Globus zeigen.',
    'Ich kann Beispiele nennen, wie das Internet Handel und Banken verändert.',
  ],

  ausThemen: { welthandel: ['engstellen', 'seewege', 'haefen', 'internet'] },

  stationen: [
    { titel: 'Wie kommen Waren zu uns?',
      text: 'Waren werden mit **Lkw**, **Zug**, **Schiff** und **Flugzeug** transportiert.\n- Das **Schiff** ist langsam, kann aber riesige Mengen billig transportieren.\n- Das **Flugzeug** ist schnell, aber teuer und schlecht für das Klima.',
      frage: 'Welches Verkehrsmittel würdet ihr für frische Blumen wählen, welches für Autos?',
      loesung: 'Blumen verderben schnell: oft Flugzeug oder Lkw. Autos: Schiff, Zug oder Lkw.',
      ebenen: ['seewege'], ansicht: 'welt' },
    { titel: 'Nadelöhre des Welthandels',
      text: 'Viele Schiffe müssen durch schmale **Meerengen** und **Kanäle** fahren, z. B. den **Suezkanal** in Ägypten oder den **Panamakanal**. Dort ist besonders viel Verkehr.',
      aufgabe: 'Tippt auf die Punkte und lest die Namen. Sucht den Suezkanal: Welche Meere verbindet er?',
      loesung: 'Das Mittelmeer und das Rote Meer (und damit Europa mit Asien).',
      ebenen: ['engstellen', 'seewege'], ansicht: { lon: 33, lat: 28, hoehe: 4500000 } },
    { titel: 'Häfen',
      text: 'In großen **Häfen** werden Container von Schiffen auf Züge und Lkw geladen. Österreich hat keinen Meerhafen – aber **Donauhäfen**, z. B. in Wien und Linz.',
      frage: 'Über welche Meerhäfen kommen Waren nach Österreich?',
      loesung: 'Zum Beispiel über Hamburg, Rotterdam, Koper oder Triest – von dort weiter mit Zug oder Lkw.',
      ebenen: ['haefen'], ansicht: 'europa' },
    { titel: 'Digital vernetzt',
      text: 'Heute wird viel **online** eingekauft und bezahlt. Banken, Geschäfte und Firmen sind über das **Internet** verbunden.\n\nDie Karte zeigt, wie viele Menschen eines Landes das Internet nutzen.',
      frage: 'Welche Vorteile und Nachteile hat es, online einzukaufen?',
      loesung: 'Vorteile: bequem, große Auswahl. Nachteile: viel Verpackung und Lieferverkehr, Geschäfte im Ort verlieren Kundschaft, Datenschutz.',
      ebenen: ['internet'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Verkehr und Handel',
    merktext: 'Waren werden mit Lkw, Zug und anderen Verkehrsmitteln transportiert. Ein **Schiff** ist langsam, kann aber riesige Mengen billig befördern. Ein **Flugzeug** ist schnell, aber teuer und schlecht für das Klima.\n\nWichtige Engstellen sind der **Suezkanal** in **Ägypten** und der Panamakanal.\n\nDurch das **Internet** wird heute viel von zu Hause aus eingekauft, bezahlt und gearbeitet.',
    begriffe: [
      ['Container', 'genormte Metallkiste für Waren'],
      ['Kanal', 'künstlich gebaute Wasserstraße'],
      ['Onlinehandel', 'Einkaufen am Handy oder Computer'],
    ],
    luecken: ['Schiff', 'Flugzeug', 'Suezkanal', 'Ägypten', 'Internet', 'Container', 'Onlinehandel'],
    aufgabe: 'Notiere: Welche Dinge hat deine Familie zuletzt online bestellt?',
  },
});
