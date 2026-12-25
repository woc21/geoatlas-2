// Thema: Klimawandel und Energie (1. Klasse 1.9; 2. Klasse 2.1; 4. Klasse 4.1–4.3).
(function () {
  const K = Geoatlas.kern;

  Geoatlas.thema({
    id: 'klima-energie',
    titel: 'Klimawandel und Energie',
    untertitel: 'Wer stößt wie viel CO₂ aus – und woher kommt unsere Energie?',
    lehrplan: ['1.9', '2.1', '4.1', '4.2', '4.3'], farbe: '#ef5350',

    ebenen: [
      K.weltbankEbene('EN.GHG.CO2.PC.CE.AR5', { id: 'co2', kurz: 'CO₂ pro Kopf', stufen: [1, 3, 6, 10], farben: ['#fff5eb', '#fdd0a2', '#fd8d3c', '#d94801', '#7f2704'],
        hinweis: 'Ausstoß innerhalb des Landes geteilt durch die Einwohnerzahl, ohne Landnutzung (z. B. Abholzung). Emissionen für importierte Waren zählen beim Herstellerland.' }),
      K.weltbankEbene('EG.FEC.RNEW.ZS', { id: 'erneuerbar', kurz: 'Erneuerbare Energie', stufen: [10, 25, 50, 75], farben: ['#f7fcb9', '#d9f0a3', '#78c679', '#31a354', '#006837'],
        hinweis: 'Anteil am gesamten Endenergieverbrauch (Strom, Wärme, Verkehr). In armen Ländern oft hoch, weil viel mit Holz gekocht und geheizt wird.' }),
      K.weltbankEbene('AG.LND.FRST.ZS', { id: 'wald', kurz: 'Waldfläche', stufen: [10, 25, 40, 60], farben: ['#f7fcf5', '#c7e9c0', '#74c476', '#238b45', '#00441b'] }),
    ],

    stationen: [
      { titel: 'Der Treibhauseffekt',
        text: 'Die Erde ist von einer Lufthülle umgeben. Gase wie **Kohlenstoffdioxid (CO₂)** halten einen Teil der Wärme zurück – wie das Glas eines Treibhauses. Ohne diesen natürlichen Effekt wäre es auf der Erde eisig kalt.\n\nSeit Menschen viel **Kohle, Erdöl und Erdgas** verbrennen, gelangt zusätzliches CO₂ in die Luft. Dadurch wird es auf der Erde wärmer: der **Klimawandel**.',
        frage: 'Wo verbrennen wir im Alltag Kohle, Öl oder Gas?',
        loesung: 'Zum Beispiel beim Autofahren, Fliegen, Heizen mit Öl oder Gas, und bei der Herstellung vieler Waren.',
        ebenen: ['co2'], ansicht: 'welt' },
      { titel: 'CO₂ pro Kopf',
        text: 'Die Karte zeigt, wie viel CO₂ **pro Person** in einem Land ausgestoßen wird. In Österreich sind es rund **6 Tonnen** pro Jahr. In vielen Ländern Afrikas ist es weniger als 1 Tonne.',
        frage: 'Warum ist der Ausstoß pro Person so unterschiedlich?',
        loesung: 'Unterschiede bei Einkommen, Autos, Heizung, Industrie, Flugreisen und der Art der Stromerzeugung.',
        ebenen: ['co2'], ansicht: { lon: 30, lat: 30, hoehe: 15000000 } },
      { titel: 'Woher kommt unsere Energie?',
        text: '**Erneuerbare** Energieträger wachsen nach oder sind unbegrenzt: Wasserkraft, Wind, Sonne, Holz, Biogas, Erdwärme. **Nicht erneuerbare** gehen zu Ende: Kohle, Erdöl, Erdgas, Uran.\n\nÖsterreich nutzt besonders viel **Wasserkraft** aus Flüssen wie Donau, Inn und Enns.',
        frage: 'Welche Energieträger gibt es in eurer Umgebung (Windräder, Kraftwerke, Solaranlagen)?',
        aufgabe: 'Sucht ein Wasserkraftwerk an der Donau im Satellitenbild und setzt einen Marker.',
        ebenen: ['erneuerbar'], ansicht: 'europa' },
      { titel: 'Achtung beim Vergleichen',
        text: 'Ein hoher Anteil erneuerbarer Energie bedeutet nicht immer „umweltfreundlich“: In manchen armen Ländern wird vor allem **Holz** zum Kochen verbrannt.\n\nUnd: Ähnliche Muster auf zwei Karten beweisen noch nicht, dass das eine die Ursache des anderen ist.',
        frage: 'Vergleicht die Karte mit der CO₂-Karte. Was fällt euch auf?',
        ebenen: ['erneuerbar'], ansicht: { lon: 20, lat: 0, hoehe: 15000000 } },
      { titel: 'Wälder als CO₂-Speicher',
        text: 'Bäume nehmen beim Wachsen CO₂ auf und speichern es. Werden Wälder gerodet oder verbrannt, gelangt das CO₂ wieder in die Luft. Fast die Hälfte Österreichs ist von **Wald** bedeckt.',
        frage: 'Wo auf der Erde gibt es sehr viel Wald? Was bedroht diese Wälder?',
        ebenen: ['wald'], ansicht: { lon: -55, lat: -5, hoehe: 12000000 }, grundkarte: 'satellit' },
      { titel: 'Was können wir tun?',
        text: 'Gegen den Klimawandel helfen viele Maßnahmen – von der Politik, von Unternehmen und von jeder und jedem Einzelnen: erneuerbare Energie, Energie sparen, öffentlicher Verkehr, Rad- und Fußwege, regionale Lebensmittel, langlebige Produkte.',
        aufgabe: 'Entwickelt in Gruppen eine Idee für eure Schule. Was würde sie bringen, was kostet sie, wer muss mitmachen?',
        ebenen: ['co2'], ansicht: 'oesterreich' },
    ],
  });
})();
