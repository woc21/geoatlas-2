// Thema: Bevölkerung und Städte – Verteilung, Dynamik, Urbanisierung (4. Klasse 4.7, 4.8; auch 1.6, 3.1).
(function () {
  const K = Geoatlas.kern, O = Geoatlas.daten.orte;
  const gross = O.orte.filter((o) => o.bev >= 10000000).sort((a, b) => b.bev - a.bev);

  Geoatlas.thema({
    id: 'bevoelkerung',
    titel: 'Bevölkerung und Städte',
    untertitel: 'Wo leben die Menschen, wie verändert sich die Bevölkerung, warum wachsen Städte?',
    lehrplan: ['1.6', '3.1', '4.7', '4.8'], farbe: '#8e24aa',

    ebenen: [
      K.weltbankEbene('EN.POP.DNST', { id: 'dichte', kurz: 'Einwohner je km²', dezimalen: 0, stufen: [25, 50, 100, 250], farben: ['#fcfbfd', '#dadaeb', '#9e9ac8', '#6a51a3', '#3f007d'],
        hinweis: 'Durchschnitt für das ganze Land. Auch dicht besiedelte Länder haben fast leere Gebiete – und umgekehrt.' }),
      K.weltbankEbene('SP.POP.GROW', { id: 'wachstum', kurz: 'Wachstum', stufen: [0, 1, 2, 3], farben: ['#2166ac', '#d1e5f0', '#fddbc7', '#ef8a62', '#b2182b'],
        hinweis: 'Unter 0 % (blau): Die Bevölkerung schrumpft. Enthält Geburten, Sterbefälle und Wanderung.' }),
      K.weltbankEbene('SP.DYN.TFRT.IN', { id: 'geburten', titel: 'Kinderzahl je Frau', kurz: 'Kinder je Frau', stufen: [1.5, 2.1, 3, 4.5], farben: ['#f7fcf0', '#ccebc5', '#7bccc4', '#2b8cbe', '#084081'],
        hinweis: 'Etwa 2,1 Kinder je Frau braucht es, damit eine Bevölkerung ohne Zuwanderung langfristig gleich groß bleibt.' }),
      K.weltbankEbene('SP.POP.0014.TO.ZS', { id: 'jung', kurz: '0–14 Jahre', stufen: [15, 20, 30, 40], farben: ['#ffffe5', '#d9f0a3', '#78c679', '#238443', '#004529'] }),
      K.weltbankEbene('SP.URB.TOTL.IN.ZS', { id: 'stadt', kurz: 'Stadtbevölkerung', stufen: [30, 50, 70, 85], farben: ['#fff5eb', '#fdd0a2', '#fd8d3c', '#d94801', '#7f2704'],
        hinweis: 'Was als „Stadt“ zählt, legt jedes Land teilweise selbst fest – Vergleiche sind deshalb nur ungefähr möglich.' }),
      { id: 'grossstaedte', art: 'punkte', titel: 'Ballungsräume mit über 10 Millionen Menschen', farbe: '#ff4081', namenReichweite: 20000000, legendeText: 'Ballungsraum (größerer Punkt = mehr Menschen)',
        punkte: gross.map((o) => ({ name: o.n, lon: o.lon, lat: o.lat, groesse: Math.round(8 + o.bev / 3e6), text: `Ballungsraum, geschätzt rund ${(o.bev / 1e6).toLocaleString('de-AT', { maximumFractionDigits: 0 })} Millionen Menschen.` })),
        quelle: O.quelle, stand: O.stand, genauigkeit: 'Punkt = Stadtzentrum; Einwohnerzahl ist eine Schätzung für den Ballungsraum', inhaltstyp: 'Datenwert',
        hinweis: O.hinweis + ' Abgrenzungen von Ballungsräumen sind uneinheitlich; Zahlen nur grob vergleichbar.' },
    ],

    stationen: [
      { titel: 'Über 8 Milliarden Menschen',
        text: 'Auf der Erde leben heute mehr als **8 Milliarden** Menschen – aber sehr ungleich verteilt. Die Karte zeigt die **Bevölkerungsdichte**: Wie viele Menschen leben durchschnittlich auf einem Quadratkilometer?',
        frage: 'Wo leben besonders viele Menschen auf engem Raum? Wo fast niemand?',
        loesung: 'Dicht: z. B. Süd- und Ostasien, Teile Europas, das Niltal. Dünn: Wüsten, Polargebiete, Regenwälder, Hochgebirge.',
        ebenen: ['dichte'], ansicht: { lon: 70, lat: 25, hoehe: 18000000 } },
      { titel: 'Wachsende und schrumpfende Bevölkerung',
        text: 'In manchen Ländern wächst die Bevölkerung schnell, in anderen schrumpft sie. Das hängt von **Geburten**, **Sterbefällen** und **Wanderung** (Zu- und Abwanderung) ab.',
        frage: 'In welchem Kontinent wächst die Bevölkerung am stärksten? Wo schrumpft sie?',
        loesung: 'Am stärksten in Afrika südlich der Sahara. Schrumpfend z. B. in Teilen Ost- und Südosteuropas, Japan.',
        ebenen: ['wachstum'], ansicht: 'welt' },
      { titel: 'Junge und alte Länder',
        text: 'In manchen Ländern ist fast die Hälfte der Menschen **jünger als 15 Jahre**, in Österreich ist es etwa jede siebte Person.\n\nZusammen mit der Zahl der **Kinder je Frau** erklärt das, wie sich eine Bevölkerung in Zukunft entwickelt.',
        frage: 'Welche Herausforderungen hat ein Land mit sehr vielen Kindern – und eines mit sehr vielen alten Menschen?',
        ebenen: ['jung'], ansicht: { lon: 20, lat: 15, hoehe: 16000000 } },
      { titel: 'Die Welt wird städtisch',
        text: 'Heute lebt mehr als die Hälfte der Menschheit in **Städten**. Viele Menschen ziehen vom Land in die Stadt – wegen Arbeit, Schulen, Krankenhäusern und Freizeitangeboten (**Verstädterung**).',
        frage: 'Was zieht Menschen in die Stadt? Was spricht fürs Leben am Land?',
        ebenen: ['stadt'], ansicht: 'welt' },
      { titel: 'Megastädte',
        text: 'Die rosa Punkte sind **Ballungsräume mit mehr als 10 Millionen Menschen**. Viele davon liegen in Asien.\n\nZoomt mit dem Satellitenbild hinein: Wie groß sind diese Städte im Vergleich zu Wien?',
        aufgabe: 'Messt den Durchmesser der bebauten Fläche einer Megastadt und vergleicht mit Wien (von West nach Ost knapp 30 km).',
        ebenen: ['grossstaedte', 'dichte'], ansicht: { lon: 90, lat: 20, hoehe: 15000000 } },
    ],
  });
})();
