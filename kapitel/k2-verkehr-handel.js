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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (Containerhafen) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild 1 ohne Erklärung zeigen. Jedes Kind schreibt einen Tipp auf einen Zettel und hält ihn hoch. Dann „Lösung zeigen“. In Schritt 2 zeigt ein Kind mit dem Finger einen möglichen Weg nach Österreich.\n\n**Mögliche Antworten:** „Legosteine“, „Häuser“, „Lastwagen“, „Container“. Zum Weg: „mit dem Lkw“, „mit dem Zug“, „auf dem Fluss“.\n\n**Zum Bild:** Zu sehen ist ein Containerhafen in Rotterdam (Niederlande). Sind die Container im Bild schlecht zu erkennen, etwas näher heranzoomen.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann mit der Frage aus Schritt 2 beginnen.\n\n**Danach:** Station 3 zeigt die Häfen noch einmal. Dort genügt die Frage nach den Häfen für Österreich.',
    schritte: [
      { titel: 'Was ist das?', text: 'Ein Ort am Meer, von oben gesehen. Achtet auf die vielen kleinen bunten Rechtecke.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was könnten die bunten Rechtecke sein? Schreibt einen Tipp auf.', loesung: 'Das sind **Container** in einem großen Hafen in Rotterdam in den Niederlanden. In jedem Container stecken Waren.',
        ansicht: { lon: 4.03, lat: 51.955, hoehe: 7000 }, flugdauer: 3 },
      { titel: 'Von hier zu uns', text: 'Die Punkte zeigen große Häfen. Österreich liegt nicht am Meer.', aufloesung: true, ebenen: ['haefen'], ansicht: 'europa', markiere: ['AUT'],
        frage: 'Wie kommt ein Container vom Hafen bis in ein Geschäft bei uns?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Verkehrsmittel im Vergleich', text: 'Ergänze die Tabelle mit „schnell“ oder „langsam“, „billig“ oder „teuer“ und einem passenden Beispiel für eine Ware.',
        kopf: ['Verkehrsmittel', 'Tempo', 'Kosten für große Mengen', 'passt gut für'], zeilen: [['Schiff', '?langsam', '?billig', '?z. B. Autos, Getreide, Container'], ['Flugzeug', '?schnell', '?teuer', '?z. B. frische Blumen, eilige Pakete'], ['Lkw', 'mittel', 'mittel', '?z. B. Lieferung bis zum Geschäft']] },
      { art: 'atlas', titel: 'Abkürzung durch die Wüste', text: 'Miss im Geoatlas mit „Entfernung messen“ zwei Wege von Singapur nach Rotterdam: einmal durch den Suezkanal, einmal rund um Afrika (mehrere Punkte entlang der Küste setzen). Wie viele Kilometer spart der Kanal ungefähr?', linien: 3,
        loesung: 'Eigene Messung. Der Weg rund um Afrika ist mehrere tausend Kilometer länger. Der Suezkanal verbindet das Mittelmeer mit dem Roten Meer.' },
      { art: 'auswahl', titel: 'Welches Verkehrsmittel?', text: 'Kreuze das passendste Verkehrsmittel an.',
        fragen: [['Tausend neue Autos von Asien nach Europa:', ['Flugzeug', 'Schiff', 'Fahrrad'], 1], ['Frische Rosen aus Ostafrika für morgen:', ['Flugzeug', 'Schiff', 'Zug'], 0], ['Semmeln von der Bäckerei ins Geschäft im Nachbarort:', ['Schiff', 'Flugzeug', 'Lieferwagen'], 2]] },
      { art: 'fehlertext', text: 'Lies den Text genau.',
        satz: 'Der Suezkanal liegt in [Panama|Ägypten]. Er verbindet das Mittelmeer mit dem [Schwarzen|Roten] Meer. Österreich hat keinen Meerhafen, aber Häfen an der [Mur|Donau], zum Beispiel in Wien und Linz.' },
      { art: 'offen', titel: 'Online oder im Ort?', stern: true, text: 'Deine Familie braucht neue Turnschuhe. Nenne je zwei Gründe für den Kauf im Internet und für den Kauf im Geschäft im Ort. Wie würdest du entscheiden?', linien: 4,
        loesung: 'Internet: bequem, große Auswahl. Geschäft im Ort: anprobieren, kein Lieferverkehr und weniger Verpackung, das Geschäft bleibt erhalten. Dazu eine eigene Entscheidung.' },
    ],
  },
});
