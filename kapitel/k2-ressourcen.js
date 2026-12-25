// 2. Klasse – Kapitel: Ressourcen sind ungleich verteilt (Lehrplan GW 2023: 2.2). Texte selbst formuliert, Daten: Weltbank und EIA über die Themen „Wasser, Boden, Wald“ und „Welthandel“.
Geoatlas.kapitel({
  id: 'k2-ressourcen',
  klasse: 2,
  nr: 2,
  titel: 'Ressourcen der Erde',
  untertitel: 'Rohstoffe, Wasser und Wald – nicht überall gleich viel',
  lehrplan: ['2.2'],
  farbe: '#6d4c41',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was natürliche Ressourcen sind.',
    'Ich kann Beispiele für Rohstoffe nennen.',
    'Ich kann zeigen, dass Ressourcen auf der Erde ungleich verteilt sind.',
  ],

  ausThemen: { ressourcen: ['trinkwasser', 'waldanteil'], welthandel: ['engstellen'] },

  stationen: [
    { titel: 'Was sind Ressourcen?',
      text: '**Natürliche Ressourcen** sind alles, was die Natur uns gibt und was wir nutzen: Wasser, Boden, Wald, Luft – und **Rohstoffe** wie Erdöl, Erze (für Metalle), Sand, Kies und Salz.',
      aufgabe: 'Nehmt einen Gegenstand aus der Schultasche. Aus welchen Rohstoffen ist er gemacht?',
      loesung: 'Beispiel Bleistift: Holz (Wald), Grafit (Rohstoff aus dem Bergbau), Lack (oft aus Erdöl).',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Erdöl kommt von weit her',
      text: 'Manche Rohstoffe gibt es nur an wenigen Orten in großer Menge. Viel **Erdöl** wird zum Beispiel rund um den **Persischen Golf** gefördert. Es wird mit Tankschiffen durch schmale **Meerengen** in die ganze Welt gebracht.',
      frage: 'Was passiert, wenn so eine Meerenge gesperrt ist?',
      loesung: 'Schiffe müssen warten oder lange Umwege fahren. Waren werden knapp und oft teurer – auch bei uns.',
      ebenen: ['engstellen'], ansicht: { lon: 52, lat: 25, hoehe: 5000000 } },
    { titel: 'Sauberes Wasser',
      text: 'Österreich hat sehr viel **sauberes Wasser** aus Quellen und Grundwasser. In anderen Ländern haben viele Menschen keinen sicheren Zugang zu Trinkwasser.',
      frage: 'In welchen Gebieten der Welt haben viele Menschen kein sicheres Trinkwasser?',
      ebenen: ['trinkwasser'], ansicht: 'welt' },
    { titel: 'Wald',
      text: 'Wälder liefern **Holz**, speichern **CO₂**, schützen vor **Lawinen und Muren** und sind Lebensraum für Tiere. Österreich ist eines der waldreichsten Länder Europas.',
      frage: 'Welche Länder Europas haben besonders viel Wald?',
      ebenen: ['waldanteil'], ansicht: 'europa', markiere: ['AUT'] },
  ],

  heft: {
    ueberschrift: 'Natürliche Ressourcen',
    merktext: '**Natürliche Ressourcen** sind Dinge aus der Natur, die wir nutzen: Wasser, Boden, Wald und Luft. Auch **Rohstoffe** wie Erdöl, Erze und Sand gehören dazu. Aus ihnen wird etwas hergestellt.\n\nRessourcen sind auf der Erde **ungleich** verteilt. Deshalb werden sie oft weit transportiert.\n\nViele Ressourcen sind **begrenzt**. Wir müssen **sparsam** damit umgehen.',
    begriffe: [['Meerenge', 'schmale Wasserstraße zwischen zwei Landmassen']],
    aufgabe: 'Nimm einen Gegenstand aus deiner Schultasche. Schreibe auf, woraus er gemacht ist.',
  },
});
