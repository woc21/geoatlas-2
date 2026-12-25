// VORLAGE für ein neues Thema. So geht's:
//   1. Diese Datei kopieren und umbenennen, z. B. „alpen.js“ (keine Leerzeichen, keine Umlaute).
//   2. Unten Titel, Ebenen und Stationen anpassen.
//   3. Den Dateinamen in themen/liste.js eintragen. Geoatlas.html neu laden (⌘R) – fertig.
// Fehler in der Datei? Der Startbildschirm und die Ebenen-Leiste zeigen Hinweise an.
//
// Regeln (siehe AGENTS.md): Keine erfundenen Zahlen. Jede Ebene nennt Quelle, Datenstand und Genauigkeit.
// Ländercodes: ISO-3 (AUT, DEU, ITA …). Liste: daten/laender.js oder im Atlas auf ein Land klicken.
//
// Textformat in Stationen: **fett**, *kursiv*, [Linktext](https://…), Aufzählung mit „- “ am Zeilenanfang,
// Leerzeile (\n\n) = neuer Absatz.
//
// Kameraposition für eine Station: Im Atlas hinfliegen, dann „Werkzeuge → Aktuelle Ansicht kopieren“
// und hier bei „ansicht“ einfügen. Oder kurz: ansicht: 'europa' | 'welt' | 'oesterreich' | 'mitteleuropa'
// | 'afrika' | 'asien' | 'amerika' | 'ozeanien' oder ansicht: { land: 'ITA' }.

Geoatlas.thema({
  id: 'mein-thema',                        // eindeutig, nur Buchstaben/Ziffern/-
  titel: 'Mein neues Thema',
  untertitel: 'Worum es geht – ein Satz',
  lehrplan: ['1.3', '3.6'],              // Kompetenzen laut Lehrplan GW 2023 (Liste: themen/lehrplan.js) – bestimmt Klasse und Platz am Startbildschirm
  farbe: '#4cb782',

  ebenen: [
    // 1) Länder in Gruppen einfärben
    { id: 'beispiel-gruppen', art: 'gruppen', titel: 'Alpenländer',
      gruppen: [
        { text: 'Anteil an den Alpen', farbe: '#4cb782', laender: ['AUT', 'CHE', 'LIE', 'DEU', 'FRA', 'ITA', 'SVN', 'MCO'] },
      ],
      quelle: { name: 'Alpenkonvention: Vertragsparteien', url: 'https://www.alpconv.org/de/startseite/konvention/' },
      stand: '2026', genauigkeit: 'Länderebene', inhaltstyp: 'Datenwert' },

    // 2) Zahlen je Land (Farbstufen). werte: { ISO: Zahl } oder { ISO: [Zahl, Jahr] }
    //    Beispiel mit mitgelieferten Weltbank-Daten:
    { id: 'beispiel-werte', art: 'werte', titel: 'Bevölkerung', einheit: 'Personen', dezimalen: 0,
      werte: Geoatlas.daten.weltbank.indikatoren['SP.POP.TOTL'].werte,
      stufen: [1e6, 1e7, 5e7, 1e8], farben: ['#e8f5e9', '#a5d6a7', '#66bb6a', '#2e7d32', '#1b5e20'], // eine Farbe mehr als Stufen
      quelle: { name: 'Weltbank (WDI): Population, total', url: 'https://data.worldbank.org/indicator/SP.POP.TOTL' },
      stand: Geoatlas.daten.weltbank.stand, genauigkeit: 'Landesdurchschnitt', inhaltstyp: 'Datenwert' },

    // 3) Punkte mit Infotext (Koordinaten: lon = Länge Ost, lat = Breite Nord)
    { id: 'beispiel-orte', art: 'punkte', titel: 'Berge', farbe: '#ffb74d',
      punkte: [
        { name: 'Großglockner', lon: 12.694, lat: 47.074, text: 'Höchster Berg Österreichs.', link: 'https://www.hohetauern.at/' },
      ],
      quelle: { name: 'eigene Auswahl' }, stand: '2026', genauigkeit: 'Punkt von Hand gesetzt', inhaltstyp: 'Unterrichtsmaterial' },

    // 4) Linien (schematisch: true → gestrichelt, „kein realer Verlauf“)
    { id: 'beispiel-linie', art: 'linien', titel: 'Brennerroute', farbe: '#ff8a65',
      linien: [{ name: 'Innsbruck – Bozen (schematisch)', schematisch: true, punkte: [[11.39, 47.27], [11.51, 47.0], [11.35, 46.5]] }],
      quelle: { name: 'eigene schematische Darstellung' }, stand: '2026', genauigkeit: 'schematisch', inhaltstyp: 'Unterrichtsmaterial' },

    // 5) Zeitleiste: Länder gehören von „von“ bis vor „bis“ dazu (siehe themen/eu.js, Ebene eu-wachstum)
  ],

  stationen: [
    { titel: 'Die Alpen',
      text: 'Die Alpen erstrecken sich über **mehrere Staaten**.\n\n- Punkt eins\n- Punkt zwei',
      frage: 'Welche Länder haben Anteil an den Alpen?',
      loesung: 'Siehe Karte.',            // erscheint erst nach Klick auf „Lösung zeigen“
      ebenen: ['beispiel-gruppen', 'beispiel-orte'],   // genau diese Ebenen sind in der Station sichtbar
      ansicht: { lon: 11, lat: 46.5, hoehe: 1400000 },
      markiere: ['AUT'] },                // Länder hervorheben (Umriss)
    { titel: 'Quiz',
      text: 'Findet die Alpenländer!',
      ebenen: ['beispiel-gruppen'], ansicht: 'mitteleuropa',
      quiz: { titel: 'Alpenländer', laender: ['AUT', 'CHE', 'LIE', 'DEU', 'FRA', 'ITA', 'SVN', 'MCO'], ansicht: 'mitteleuropa', runden: 8 } },
  ],
});
