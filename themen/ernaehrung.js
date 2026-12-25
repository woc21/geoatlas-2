// Thema: Ernährung und Landwirtschaft (1. Klasse 1.8, 1.10).
(function () {
  const K = Geoatlas.kern, WB = Geoatlas.daten.weltbank.indikatoren;
  const grün = ['#f7fcf5', '#c7e9c0', '#74c476', '#31a354', '#006d2c'];

  Geoatlas.thema({
    id: 'ernaehrung',
    titel: 'Ernährung und Landwirtschaft',
    untertitel: 'Woher kommt unser Essen – und warum ist es nicht überall genug?',
    lehrplan: ['1.8', '1.10', '2.3'], farbe: '#7cb342',

    ebenen: [
      K.weltbankEbene('AG.LND.AGRI.ZS', { id: 'agrarflaeche', kurz: 'Agrarfläche', stufen: [10, 25, 40, 60], farben: grün,
        hinweis: 'Ackerland, Dauerkulturen (z. B. Obst, Wein) und Dauergrünland (Wiesen und Weiden).' }),
      K.weltbankEbene('AG.YLD.CREL.KG', { id: 'getreideertrag', kurz: 'Getreideertrag', dezimalen: 0, stufen: [1000, 2500, 4000, 6000], farben: ['#fff7bc', '#fee391', '#fec44f', '#ec7014', '#993404'],
        hinweis: 'Durchschnitt über alle Getreidearten (z. B. Weizen, Mais, Reis, Hirse). Ertrag in Kilogramm je Hektar (100 m × 100 m).' }),
      K.weltbankEbene('SN.ITK.DEFC.ZS', { id: 'hunger', kurz: 'Unterernährung', stufen: [5, 10, 20, 35], farben: ['#fff5f0', '#fcbba1', '#fb6a4a', '#cb181d', '#67000d'],
        hinweis: 'Schätzung der FAO. Der Wert 2,5 bedeutet: unter 2,5 % (genauer wird es nicht angegeben).' }),
      K.weltbankEbene('SL.AGR.EMPL.ZS', { id: 'agrarbeschaeftigte', titel: 'Beschäftigte in der Landwirtschaft', kurz: 'Beschäftigte Landwirtschaft', stufen: [5, 10, 25, 50], farben: grün,
        hinweis: 'Modellierte Schätzung der ILO.' }),
    ],

    stationen: [
      { titel: 'Woher kommt unser Essen?',
        text: 'Denkt an euer letztes Frühstück oder Mittagessen. Woher kamen die Zutaten?\n\nViele Lebensmittel wachsen in Österreich (Milch, Getreide, Äpfel, Erdäpfel). Andere kommen von weit her (Bananen, Kakao, Kaffee, Reis).',
        aufgabe: 'Schaut zu Hause auf drei Verpackungen, aus welchem Land das Produkt stammt. Setzt dafür in der nächsten Stunde Marker auf dem Globus und messt die Entfernung nach Österreich.',
        ebenen: ['agrarflaeche'], ansicht: 'welt' },
      { titel: 'Wo wird Landwirtschaft betrieben?',
        text: 'Die Karte zeigt, wie viel Prozent der Landfläche eines Landes für **Landwirtschaft** genutzt wird – als Acker, Obstgarten oder Weide.\n\nIn Wüsten, Hochgebirgen und dichten Wäldern ist das kaum möglich.',
        frage: 'Warum ist in Ägypten nur ein kleiner Teil des Landes landwirtschaftlich nutzbar? Schaut euch das Satellitenbild an!',
        loesung: 'Ägypten ist größtenteils Wüste. Landwirtschaft gibt es fast nur entlang des Nils, wo es Wasser gibt.',
        ebenen: ['agrarflaeche'], ansicht: { lon: 25, lat: 25, hoehe: 9000000 } },
      { titel: 'Wie viel wächst auf einem Hektar?',
        text: 'Der **Getreideertrag** zeigt, wie viel Getreide auf einem Hektar Feld geerntet wird. In Österreich sind es rund **6.700 kg**, in manchen Ländern weniger als 1.000 kg.',
        frage: 'Wovon hängt es ab, wie viel auf einem Feld wächst?',
        loesung: 'Zum Beispiel von Klima und Regen, Boden, Bewässerung, Saatgut, Dünger, Maschinen und Wissen.',
        ebenen: ['getreideertrag'], ansicht: 'welt' },
      { titel: 'Hunger auf der Welt',
        text: 'Weltweit wird genug Nahrung erzeugt – trotzdem haben viele Menschen nicht genug zu essen. Die Karte zeigt den geschätzten Anteil **unterernährter** Menschen.',
        frage: 'Warum hungern Menschen, obwohl es weltweit genug Essen gibt?',
        loesung: 'Mögliche Gründe: Armut (Essen ist zu teuer), Kriege, Dürren und Überschwemmungen, schlechte Straßen und Lager, Verschwendung.',
        ebenen: ['hunger'], ansicht: { lon: 30, lat: 5, hoehe: 15000000 } },
      { titel: 'Klimawandel und Ernte',
        text: 'Der **Klimawandel** verändert, wo und wie viel angebaut werden kann: längere Dürren, Starkregen, Hitze und neue Schädlinge. Manche Gebiete werden auch wärmer und dadurch für neue Pflanzen geeignet.\n\nAuch in Österreich merken Bäuerinnen und Bauern das, zum Beispiel bei trockenen Sommern.',
        frage: 'Was könnten Landwirtinnen und Landwirte tun, um sich an den Klimawandel anzupassen?',
        ebenen: ['hunger'], ansicht: 'welt' },
    ],
  });
})();
