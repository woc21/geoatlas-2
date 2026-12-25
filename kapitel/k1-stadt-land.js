// 1. Klasse – Kapitel: Leben in Stadt und Land weltweit (Lehrplan GW 2023: 1.6). Texte selbst formuliert, Daten: Weltbank und Natural Earth über das Thema „Bevölkerung und Städte“.
Geoatlas.kapitel({
  id: 'k1-stadt-land',
  klasse: 1,
  nr: 6,
  titel: 'Leben in der Stadt und auf dem Land',
  untertitel: 'Wohnen, Arbeiten und Unterwegssein – hier und anderswo',
  lehrplan: ['1.6'],
  farbe: '#3949ab',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Unterschiede zwischen Stadt und Land beschreiben.',
    'Ich kann Megastädte auf dem Globus zeigen.',
    'Ich kann Vor- und Nachteile von Stadt und Land nennen.',
  ],

  ausThemen: { bevoelkerung: ['stadt', 'grossstaedte', 'dichte'] },

  stationen: [
    { titel: 'Stadt oder Land?',
      text: 'In der **Stadt** wohnen viele Menschen auf engem Raum. Es gibt viele Geschäfte, Schulen, Ärztinnen und Ärzte, Arbeitsplätze und öffentlichen Verkehr.\n\nAuf dem **Land** gibt es mehr Platz und Natur, aber die Wege sind oft länger.',
      aufgabe: 'Sucht Wien im Suchfeld und dann ein kleines Dorf in den Bergen. Vergleicht die beiden im Satellitenbild.',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'satellit' },
    { titel: 'Wo leben viele Menschen?',
      text: 'Die Karte zeigt, wie **dicht** ein Land besiedelt ist: wie viele Menschen durchschnittlich auf einem Quadratkilometer leben.',
      frage: 'Wo leben die Menschen besonders dicht? Wo sehr wenige?',
      loesung: 'Dicht: z. B. in Süd- und Ostasien und in Teilen Europas. Wenige: z. B. in Wüsten, im hohen Norden, in Australien und in der Mongolei.',
      ebenen: ['dichte'], ansicht: 'welt' },
    { titel: 'Riesige Städte',
      text: 'Manche Städte sind riesig: In **Megastädten** leben über **10 Millionen** Menschen – mehr als in ganz Österreich.\n\nTippt auf die Punkte, um die Namen zu sehen.',
      frage: 'Auf welchem Kontinent liegen die meisten Megastädte?',
      loesung: 'In Asien.',
      ebenen: ['grossstaedte'], ansicht: 'asien' },
    { titel: 'Immer mehr Menschen in Städten',
      text: 'Heute lebt **mehr als die Hälfte** aller Menschen in Städten. Viele ziehen vom Land in die Stadt, weil sie dort Arbeit, Schulen und Krankenhäuser finden.\n\nDie Karte zeigt den Anteil der Stadtbevölkerung in jedem Land.',
      frage: 'Welche Probleme kann es geben, wenn eine Stadt sehr schnell wächst?',
      loesung: 'Zum Beispiel zu wenig Wohnungen, Staus, schlechte Luft, zu wenig Wasser- und Abwasserleitungen, Armenviertel am Stadtrand.',
      ebenen: ['stadt'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Stadt und Land',
    merktext: 'Heute lebt mehr als die Hälfte aller Menschen in **Städten**. Städte mit mehr als 10 Millionen Menschen heißen **Megastädte**. Die meisten liegen in Asien.',
    tabelle: {
      kopf: ['', 'Stadt', 'Land'],
      zeilen: [
        ['Vorteile', 'viele Geschäfte, Schulen, Arbeitsplätze, öffentlicher Verkehr', 'mehr Platz, Natur, ruhiger'],
        ['Nachteile', 'Lärm, Verkehr, teure Wohnungen', 'weite Wege, weniger Angebote'],
      ],
    },
    begriffe: [
      ['Megastadt', 'eine Stadt mit mehr als 10 Millionen Einwohnerinnen und Einwohnern'],
      ['Bevölkerungsdichte', 'wie viele Menschen auf einem Quadratkilometer leben'],
    ],
  },
});
