// Thema: Ressourcen – Wasser, Boden, Wald (2. Klasse 2.2, 2.3; 4. Klasse 4.1).
(function () {
  const K = Geoatlas.kern;

  Geoatlas.thema({
    id: 'ressourcen',
    titel: 'Wasser, Boden, Wald',
    untertitel: 'Natürliche Ressourcen sind ungleich verteilt',
    lehrplan: ['2.2', '2.3', '4.1'], farbe: '#29b6f6',

    ebenen: [
      K.weltbankEbene('SH.H2O.BASW.ZS', { id: 'trinkwasser', kurz: 'Trinkwasser', stufen: [50, 75, 90, 99], farben: ['#8c2d04', '#e6550d', '#fdae6b', '#9ecae1', '#3182bd'],
        hinweis: '„Grundlegend“ heißt: verbesserte Wasserquelle, höchstens 30 Minuten Weg (hin und zurück). Sagt nichts über die Wassermenge aus.' }),
      K.weltbankEbene('AG.LND.FRST.ZS', { id: 'waldanteil', kurz: 'Waldfläche', stufen: [10, 25, 40, 60], farben: ['#f7fcf5', '#c7e9c0', '#74c476', '#238b45', '#00441b'] }),
      K.weltbankEbene('AG.LND.AGRI.ZS', { id: 'bodennutzung', kurz: 'Agrarfläche', stufen: [10, 25, 40, 60], farben: ['#fff7ec', '#fdd49e', '#fc8d59', '#d7301f', '#7f0000'] }),
    ],

    stationen: [
      { titel: 'Was sind natürliche Ressourcen?',
        text: '**Ressourcen** sind Dinge aus der Natur, die Menschen nutzen: Wasser, Boden, Luft, Wald, Rohstoffe wie Erze, Erdöl oder Sand.\n\nManche erneuern sich (Wasser, Holz – wenn man nicht zu viel nimmt), andere nicht (Erdöl, Erze).',
        frage: 'Welche Ressourcen habt ihr heute schon verwendet?',
        ebenen: ['waldanteil'], ansicht: 'welt' },
      { titel: 'Sauberes Trinkwasser',
        text: 'In Österreich kommt sauberes Wasser aus der Leitung – oft direkt aus Quellen in den Alpen. Weltweit haben nicht alle Menschen Zugang zu sicherem Trinkwasser in der Nähe.',
        frage: 'Wie viel Wasser verbraucht ihr an einem Tag? Wofür?',
        ebenen: ['trinkwasser'], ansicht: { lon: 20, lat: 5, hoehe: 15000000 } },
      { titel: 'Wald – eine Ressource mit vielen Aufgaben',
        text: 'Wald liefert Holz, speichert Wasser und CO₂, schützt vor Lawinen und Muren und ist Lebensraum für Tiere und Pflanzen.\n\nIn Österreich ist fast die **Hälfte** der Fläche bewaldet.',
        frage: 'Welche Aufgaben hat der Wald in den Alpen besonders?',
        loesung: 'Schutzwald: Er hält Lawinen, Muren und Steinschlag von Siedlungen und Straßen ab.',
        ebenen: ['waldanteil'], ansicht: 'europa' },
      { titel: 'Boden: Felder, Weiden – und Beton',
        text: 'Fruchtbarer Boden ist begrenzt. Er wird für Landwirtschaft gebraucht, aber auch für Häuser, Straßen und Parkplätze verbaut. Was einmal versiegelt ist, kann kaum noch Wasser aufnehmen oder Nahrung liefern.',
        aufgabe: 'Sucht im Satellitenbild ein Einkaufszentrum oder Gewerbegebiet am Rand eurer Stadt. Was war dort wohl früher?',
        ebenen: ['bodennutzung'], ansicht: 'europa' },
    ],
  });
})();
