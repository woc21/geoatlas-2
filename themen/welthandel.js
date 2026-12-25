// Thema: Welthandel und Seewege – Engstellen, schematische Seeverbindungen, Häfen.
// Engstellen und Routen übernommen aus der früheren Fassung (entwicklung/vite-version/public/data/handel.json).
(function () {
  const EIA = { name: 'U.S. Energy Information Administration (EIA): World Oil Transit Chokepoints', url: 'https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/wotc.pdf' };
  const H = Geoatlas.daten.haefen;

  Geoatlas.thema({
    id: 'welthandel',
    titel: 'Welthandel und Seewege',
    untertitel: 'Wie Waren um die Welt kommen: Meerengen, Kanäle, Häfen',
    lehrplan: ['2.5', '2.6', '3.14', '4.10'], farbe: '#e040fb',

    ebenen: [
      { id: 'engstellen', art: 'punkte', titel: 'Maritime Engstellen', farbe: '#e040fb', legendeText: 'Engstelle laut EIA (Lage von Hand gesetzt)', groesse: 15, namenReichweite: 25000000,
        quelle: EIA, stand: 'Bericht vom 25.06.2024', genauigkeit: 'Punkt von Hand gesetzt (ungefähre Lage)', inhaltstyp: 'Quellenbehauptung',
        hinweis: 'Auswahl laut EIA-Bericht zu Öltransporten. Keine Mengen hinterlegt.',
        punkte: [
          { name: 'Straße von Hormus', lon: 56.5, lat: 26.6, text: 'Meerenge zwischen Persischem Golf und Golf von Oman.' },
          { name: 'Straße von Malakka', lon: 101.0, lat: 2.5, text: 'Meerenge zwischen der Malaiischen Halbinsel und Sumatra; verbindet Indischen Ozean und Pazifik.' },
          { name: 'Suezkanal', lon: 32.35, lat: 30.6, text: 'Künstlicher Kanal in Ägypten; verbindet Mittelmeer und Rotes Meer. Laut EIA zusammen mit der SUMED-Pipeline genannt.' },
          { name: 'Bab al-Mandab', lon: 43.33, lat: 12.58, text: 'Meerenge zwischen Rotem Meer und Golf von Aden.' },
          { name: 'Dänische Meerengen', lon: 11.0, lat: 55.5, text: 'Mehrere Meerengen zwischen Nord- und Ostsee; der Marker steht stellvertretend.' },
          { name: 'Türkische Meerengen', lon: 29.05, lat: 41.1, text: 'Bosporus und Dardanellen; verbinden Schwarzes Meer und Mittelmeer. Marker am Bosporus.' },
          { name: 'Panamakanal', lon: -79.7, lat: 9.1, text: 'Künstlicher Kanal in Panama; verbindet Atlantik und Pazifik.' },
          { name: 'Kap der Guten Hoffnung', lon: 18.47, lat: -34.36, text: 'Laut EIA keine Engstelle, aber eine wichtige Handels- und Ausweichroute um Afrika.' },
        ] },
      { id: 'seewege', art: 'linien', titel: 'Seeverbindungen (schematisch)', farbe: '#e040fb',
        quelle: { ...EIA, name: 'Eigene schematische Darstellung auf Grundlage des EIA-Berichts' }, stand: 'Bericht vom 25.06.2024', genauigkeit: 'schematisch (von Hand gesetzte Stützpunkte)', inhaltstyp: 'Unterrichtsmaterial',
        hinweis: 'Schematische Linien: kein realer Routenverlauf, kein Handelsvolumen, keine beobachtete Schiffsbewegung.',
        linien: [
          { name: 'Asien – Europa durch den Suezkanal', schematisch: true, text: 'Kürzester Seeweg zwischen Ostasien und Europa.',
            punkte: [[103.8, 1.2], [100, 3.5], [95, 6], [80.5, 5.5], [60, 14], [52, 13.3], [48, 12.6], [45, 12.2], [43.4, 12.6], [39, 19], [34.5, 26.5], [32.55, 29.9], [32.3, 31.3], [25, 34], [15, 35.5], [11, 37.3], [0, 37], [-5.6, 35.95], [-10, 37], [-10, 44], [-5, 48.8], [1.5, 51], [3.9, 52]] },
          { name: 'Ausweichroute um das Kap der Guten Hoffnung', schematisch: true, text: 'Deutlich längerer Weg um Afrika herum.',
            punkte: [[80.5, 5.5], [57, -20], [35, -30], [20, -36], [15, -33], [10, -20], [-5, -5], [-15, 3], [-20, 12], [-20, 22], [-19, 30], [-12, 37], [-10, 44]] },
        ] },
      Geoatlas.kern.weltbankEbene('IT.NET.USER.ZS', { id: 'internet', kurz: 'Internetnutzung', dezimalen: 0, stufen: [25, 50, 75, 90], farben: ['#f7fbff', '#c6dbef', '#6baed6', '#2171b5', '#08306b'],
        hinweis: 'Anteil der Menschen, die in den letzten drei Monaten das Internet genutzt haben (Schätzung der ITU).' }),
      { id: 'haefen', art: 'punkte', titel: 'Häfen (Auswahl Natural Earth)', farbe: '#4fc3f7', groesse: 7, legendeText: 'Hafen', reichweite: 5000000, namenReichweite: 900000,
        punkte: H.haefen.map((h) => ({ name: h.n, lon: h.lon, lat: h.lat })),
        quelle: H.quelle, stand: H.stand, genauigkeit: 'Punktdaten 1:10 Mio.', inhaltstyp: 'Datenwert', hinweis: H.hinweis },
    ],

    stationen: [
      { titel: 'Waren reisen um die Welt',
        text: 'Ein großer Teil aller Waren wird mit **Schiffen** transportiert – in Containern, als Öl oder als Schüttgut wie Getreide und Erz.\n\nDie violetten Linien zeigen **schematisch** zwei wichtige Seewege zwischen Asien und Europa.',
        frage: 'Was in eurem Klassenzimmer ist wohl mit dem Schiff gekommen?',
        ebenen: ['seewege', 'engstellen'], ansicht: { lon: 50, lat: 15, hoehe: 17000000 } },
      { titel: 'Engstellen: Nadelöhre des Welthandels',
        text: 'An **Meerengen** und **Kanälen** müssen viele Schiffe durch einen schmalen Weg. Wird eine Engstelle blockiert, müssen Schiffe große Umwege fahren.',
        aufgabe: 'Messt mit „Werkzeuge → Entfernung messen“ ungefähr, wie viel länger der Weg um Afrika ist.',
        ebenen: ['seewege', 'engstellen'], ansicht: { lon: 35, lat: 10, hoehe: 12000000 } },
      { titel: 'Der Suezkanal',
        text: 'Der **Suezkanal** in Ägypten verbindet das Mittelmeer mit dem Roten Meer. Schiffe sparen sich dadurch den Weg um ganz Afrika.\n\nSchaltet die Grundkarte auf **Satellit** und zoomt hinein – man kann den Kanal erkennen.',
        ebenen: ['engstellen', 'seewege'], ansicht: { lon: 32.4, lat: 30.4, hoehe: 400000 }, grundkarte: 'satellit' },
      { titel: 'Häfen',
        text: 'In **Häfen** werden Waren umgeladen – vom Schiff auf Bahn oder Lkw. Österreich hat keinen Meerhafen, aber Häfen an der **Donau** und nutzt Seehäfen wie Triest, Koper, Hamburg oder Rotterdam.',
        frage: 'Über welche Häfen könnten Waren für Österreich ankommen? Sucht sie auf dem Globus.',
        ebenen: ['haefen'], ansicht: { lon: 12, lat: 48, hoehe: 2800000 } },
      { titel: 'Digital vernetzt',
        text: 'Heute werden nicht nur Waren gehandelt, sondern auch **Daten und Dienstleistungen**: Online-Shopping, Bankgeschäfte am Handy, Streaming. Dafür braucht es Internet – das ist weltweit sehr ungleich verteilt.',
        frage: 'Was verändert sich für Geschäfte, Banken und Verkehr, wenn immer mehr online passiert?',
        ebenen: ['internet'], ansicht: 'welt' },
    ],
  });
})();
