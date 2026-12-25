// Thema: Leben und Wirtschaften in Österreich – Bundesländer, Bevölkerung, Wirtschaftskennzahlen (3. Klasse).
(function () {
  const K = Geoatlas.kern, OE = Geoatlas.daten.oesterreich;
  const BL = OE.bundeslaender;
  const farben = { AT11: '#f2b134', AT12: '#4e8fe0', AT13: '#d9574a', AT21: '#4cb782', AT22: '#9ccc65', AT31: '#9b6fd6', AT32: '#e07fb3', AT33: '#3bb6c4', AT34: '#8c9aa8' };
  const europa = ['AUT', 'DEU', 'CHE', 'ITA', 'SVN', 'HUN', 'SVK', 'CZE', 'POL', 'FRA', 'ESP', 'PRT', 'NLD', 'BEL', 'LUX', 'IRL', 'DNK', 'SWE', 'FIN', 'NOR', 'GRC', 'HRV', 'ROU', 'BGR', 'EST', 'LVA', 'LTU', 'GBR', 'ISL', 'CYP', 'MLT'];
  const nurEuropa = (ebene) => ({ ...ebene, werte: Object.fromEntries(Object.entries(ebene.werte).filter(([i]) => europa.includes(i))), keineDaten: false,
    hinweis: [ebene.hinweis, 'Hier nur ausgewählte Staaten Europas zum Vergleich.'].filter(Boolean).join(' ') });

  Geoatlas.thema({
    id: 'oesterreich',
    titel: 'Leben und Wirtschaften in Österreich',
    untertitel: 'Bundesländer, Bevölkerung, Wirtschaft – und Österreich im Vergleich',
    lehrplan: ['3.1', '3.4', '3.5', '3.13', '3.14', '3.15', '3.16'], farbe: '#d32f2f',

    ebenen: [
      { id: 'bundeslaender', art: 'gruppen', gebiete: 'bundeslaender', titel: 'Die neun Bundesländer', kurz: 'Bundesland',
        gruppen: BL.map((b) => ({ text: b.name, farbe: farben[b.iso], laender: [b.iso] })),
        quelle: OE.quelle, stand: 'Grenzen Stand 01.01.2021', genauigkeit: OE.genauigkeit, inhaltstyp: 'Datenwert', deckkraft: 0.55 },
      { id: 'landeshauptstaedte', art: 'punkte', titel: 'Bundeshauptstadt und Landeshauptstädte', farbe: '#ffd54f', groesse: 11, legendeText: 'Landeshauptstadt', namenReichweite: 2500000, ersetztStaedte: true,
        punkte: BL.map((b) => ({ name: b.hauptstadt, lon: b.hauptstadtLage[0], lat: b.hauptstadtLage[1],
          text: b.name === 'Wien' ? 'Bundeshauptstadt und zugleich Bundesland.' : b.name === 'Niederösterreich' ? 'Landeshauptstadt von Niederösterreich (seit 1986).' : `Landeshauptstadt: ${b.name}.` })),
        quelle: { name: 'eigene Erfassung' }, stand: '2026', genauigkeit: 'Punkt von Hand gesetzt (Stadtzentrum, gerundet)', inhaltstyp: 'Unterrichtsmaterial' },
      K.bundeslandEbene('bevoelkerung', { id: 'bl-einwohner', kurz: 'Einwohner', dezimalen: 0, stufen: [500000, 1000000, 1500000, 2000000], farben: ['#fee5d9', '#fcae91', '#fb6a4a', '#de2d26', '#a50f15'] }),
      K.bundeslandEbene('dichte', { id: 'bl-dichte', kurz: 'Einwohner je km²', stufen: [70, 80, 100, 150], farben: ['#f2f0f7', '#cbc9e2', '#9e9ac8', '#756bb1', '#54278f'],
        hinweis: 'Berechnet aus Einwohnern (Eurostat) und Gesamtfläche (Eurostat). In den Alpen ist ein großer Teil der Fläche kaum bewohnbar – der Dauersiedlungsraum ist viel kleiner.' }),
      K.bundeslandEbene('bip_kks', { id: 'bl-bip', kurz: 'BIP/Kopf (KKS)', dezimalen: 0, stufen: [40000, 45000, 50000, 55000], farben: ['#edf8e9', '#bae4b3', '#74c476', '#31a354', '#006d2c'],
        hinweis: 'Das BIP wird dort gezählt, wo gearbeitet wird. Pendlerinnen und Pendler (z. B. nach Wien oder Salzburg) erhöhen den Wert im Arbeitsort.' }),
      K.bundeslandEbene('arbeitslos', { id: 'bl-arbeitslos', kurz: 'Arbeitslosenquote', stufen: [4, 5, 6, 8], farben: ['#ffffcc', '#ffeda0', '#feb24c', '#f03b20', '#bd0026'],
        hinweis: 'Eurostat-Berechnung nach internationalem Konzept (Befragung). Die Zahlen des AMS werden anders berechnet und sind meist höher.' }),
      nurEuropa(K.weltbankEbene('SL.UEM.TOTL.ZS', { id: 'eu-arbeitslos', titel: 'Arbeitslosenquote in Europa', kurz: 'Arbeitslosenquote', stufen: [4, 6, 8, 10], farben: ['#ffffcc', '#ffeda0', '#feb24c', '#f03b20', '#bd0026'] })),
      nurEuropa(K.weltbankEbene('FP.CPI.TOTL.ZG', { id: 'eu-inflation', titel: 'Inflation in Europa', kurz: 'Inflation', stufen: [2, 3, 4, 6], farben: ['#f7fbff', '#c6dbef', '#6baed6', '#2171b5', '#08306b'] })),
      nurEuropa(K.weltbankEbene('NE.EXP.GNFS.ZS', { id: 'eu-export', titel: 'Exporte im Verhältnis zur Wirtschaftsleistung', kurz: 'Exportquote', dezimalen: 0, stufen: [30, 45, 60, 80], farben: ['#fff7f3', '#fcc5c0', '#f768a1', '#ae017e', '#49006a'],
        hinweis: 'Exporte in Prozent des BIP. Kleine Länder mit viel Handel (z. B. Luxemburg, Irland) haben sehr hohe Werte.' })),
      nurEuropa(K.weltbankEbene('SP.POP.65UP.TO.ZS', { id: 'eu-alter', titel: 'Anteil der Menschen ab 65 Jahren', kurz: 'ab 65 Jahren', stufen: [16, 19, 21, 23], farben: ['#f7fcfd', '#bfd3e6', '#8c96c6', '#88419d', '#4d004b'] })),
    ],

    stationen: [
      { titel: 'Österreich und seine neun Bundesländer',
        text: 'Österreich ist ein **Bundesstaat** aus neun Bundesländern. Jedes hat eine **Landeshauptstadt**; Wien ist zugleich Bundeshauptstadt und Bundesland.\n\nKlickt auf ein Bundesland: Das Infofeld zeigt Name und Landeshauptstadt.',
        aufgabe: 'Startet danach das Quiz „Bundesländer Österreichs“.',
        ebenen: ['bundeslaender', 'landeshauptstaedte'], ansicht: 'oesterreich',
        quiz: { titel: 'Bundesländer Österreichs', laender: BL.map((b) => b.iso), gebiete: 'bundeslaender', ansicht: 'oesterreich', runden: 9 } },
      { titel: 'Wo leben die Menschen?',
        text: `Am 1. Jänner ${OE.werte.bevoelkerung.jahr} lebten in Österreich rund **${(Object.values(OE.werte.bevoelkerung.werte).reduce((a, b) => a + b[0], 0) / 1e6).toLocaleString('de-AT', { maximumFractionDigits: 1 })} Millionen Menschen**. Die meisten wohnen in Wien, Niederösterreich und Oberösterreich.`,
        frage: 'Warum leben in Tirol oder Kärnten weniger Menschen als in Oberösterreich, obwohl die Bundesländer ähnlich groß sind?',
        loesung: 'Ein großer Teil ist Hochgebirge und Wald – dort kann man kaum wohnen. Man spricht vom kleineren „Dauersiedlungsraum“.',
        ebenen: ['bl-einwohner'], ansicht: 'oesterreich' },
      { titel: 'Zentren und Peripherien',
        text: '**Zentren** sind Orte mit vielen Menschen, Arbeitsplätzen, Schulen, Geschäften und guten Verkehrsverbindungen. **Peripherien** liegen am Rand – mit weniger Angeboten, aber oft mehr Natur und Platz.\n\nDie Bevölkerungsdichte zeigt Unterschiede zwischen den Bundesländern. Aber Achtung: Auch innerhalb eines Bundeslands gibt es Zentren und Peripherien – jede Abgrenzung hängt vom Maßstab ab.',
        aufgabe: 'Vergleicht im Satellitenbild das Zentrum von Graz mit einem Tal in der Obersteiermark. Was ist anders?',
        ebenen: ['bl-dichte'], ansicht: 'oesterreich' },
      { titel: 'Wirtschaftskraft der Bundesländer',
        text: 'Das **BIP pro Kopf** zeigt, wie viel in einem Bundesland pro Einwohnerin und Einwohner erwirtschaftet wird. Salzburg und Wien liegen vorne, das Burgenland hinten.',
        frage: 'Warum ist das BIP pro Kopf im Burgenland niedriger, obwohl dort viele Menschen gut verdienen?',
        loesung: 'Viele Burgenländerinnen und Burgenländer pendeln zur Arbeit nach Wien oder Niederösterreich. Das BIP zählt dort, wo gearbeitet wird.',
        ebenen: ['bl-bip'], ansicht: 'oesterreich' },
      { titel: 'Arbeit und Arbeitslosigkeit',
        text: 'Die **Arbeitslosenquote** gibt an, wie viele Menschen, die arbeiten wollen und können, keine Arbeit finden. In Wien ist sie deutlich höher als in Salzburg oder Tirol.',
        frage: 'Welche Gründe könnte es für die Unterschiede geben?',
        ebenen: ['bl-arbeitslos'], ansicht: 'oesterreich' },
      { titel: 'Österreichs Wirtschaft im europäischen Vergleich',
        text: 'Wichtige **Kenngrößen** einer Volkswirtschaft sind: Wirtschaftswachstum, **Inflation** (wie stark Preise steigen) und **Arbeitslosigkeit**.\n\nSchaltet in der Ebenen-Leiste zwischen Arbeitslosenquote und Inflation in Europa um.',
        frage: 'Wo steht Österreich im Vergleich zu seinen Nachbarländern?',
        ebenen: ['eu-arbeitslos'], ansicht: 'europa' },
      { titel: 'Export: Österreich handelt mit der Welt',
        text: 'Österreich verkauft viele Waren und Dienstleistungen ins Ausland (**Export**) – etwa Maschinen, Fahrzeuge, Metallwaren, Lebensmittel und Tourismus. Der Wert der Exporte entspricht mehr als der Hälfte der österreichischen Wirtschaftsleistung. Der wichtigste Handelspartner ist Deutschland.',
        frage: 'Welche Produkte aus Österreich kennt ihr, die im Ausland verkauft werden?',
        ebenen: ['eu-export'], ansicht: 'europa' },
      { titel: 'Eine Gesellschaft wird älter',
        text: 'In Österreich ist heute etwa **jede fünfte Person 65 Jahre oder älter**. Weil Menschen länger leben und weniger Kinder geboren werden, steigt dieser Anteil.',
        frage: 'Was bedeutet eine ältere Bevölkerung für Pflege, Pensionen, Wohnen und Arbeitsplätze?',
        ebenen: ['eu-alter'], ansicht: 'europa' },
    ],
  });
})();
