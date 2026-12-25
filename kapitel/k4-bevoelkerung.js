// 4. Klasse – Kapitel: Bevölkerung der Welt (Lehrplan GW 2023: 4.7). Texte selbst formuliert, Daten: Weltbank über das Thema „Bevölkerung und Städte“.
Geoatlas.kapitel({
  id: 'k4-bevoelkerung',
  klasse: 4,
  nr: 7,
  titel: 'Die Weltbevölkerung',
  untertitel: 'Wo Menschen leben und wie sich die Bevölkerung verändert',
  lehrplan: ['4.7'],
  farbe: '#6a1b9a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann zeigen, wo auf der Erde viele und wo wenige Menschen leben.',
    'Ich kann erklären, warum die Bevölkerung in manchen Ländern wächst und in anderen schrumpft.',
    'Ich kann „junge“ und „alte“ Länder unterscheiden.',
  ],

  ausThemen: { bevoelkerung: ['dichte', 'wachstum', 'geburten', 'jung'] },

  stationen: [
    { titel: 'Über 8 Milliarden Menschen',
      text: 'Auf der Erde leben heute **über 8 Milliarden** Menschen. Sie sind sehr **ungleich verteilt**: viele in Süd- und Ostasien, wenige in Wüsten, im Hochgebirge und im hohen Norden.',
      frage: 'Welche natürlichen Bedingungen machen einen Raum dünn besiedelt?',
      loesung: 'Kälte, Trockenheit, große Höhe, steile Berge, dichter Regenwald.',
      ebenen: ['dichte'], ansicht: 'welt' },
    { titel: 'Wachsende und schrumpfende Bevölkerung',
      text: 'Die Karte zeigt, wie stark die Bevölkerung in einem Jahr **wächst** oder **schrumpft**. Das hängt von **Geburten**, **Sterbefällen** und **Wanderung** ab.',
      frage: 'Wo wächst die Bevölkerung besonders stark?',
      loesung: 'Vor allem in vielen Ländern Afrikas und in Teilen Westasiens.',
      ebenen: ['wachstum'], ansicht: 'welt' },
    { titel: 'Wie viele Kinder?',
      text: 'Die **Kinderzahl je Frau** gibt an, wie viele Kinder eine Frau durchschnittlich bekommt. Sie ist z. B. hoch, wo Kinder bei der Arbeit helfen und im Alter versorgen, und niedriger, wo Frauen lange Ausbildung haben und es Pensionen gibt.',
      frage: 'Vergleicht Europa mit Afrika. Was fällt auf?',
      ebenen: ['geburten'], ansicht: 'welt' },
    { titel: 'Junge und alte Länder',
      text: 'In manchen Ländern ist fast die Hälfte der Menschen **unter 15 Jahre** alt. In anderen, z. B. in Europa und Japan, gibt es viele **ältere** Menschen.',
      frage: 'Was braucht ein Land mit sehr vielen Kindern? Was ein Land mit vielen alten Menschen?',
      loesung: 'Viele Kinder: Schulen, Ausbildung, später Arbeitsplätze. Viele Ältere: Pflege, Gesundheitsversorgung, Pensionen.',
      ebenen: ['jung'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Die Weltbevölkerung',
    merktext: 'Auf der Erde leben über **8 Milliarden** Menschen. Sie sind **ungleich** verteilt.\n\nDie Bevölkerung verändert sich durch **Geburten**, **Sterbefälle** und Wanderung. In vielen Ländern **Afrikas** wächst sie stark, in manchen Ländern Europas schrumpft sie.\n\nEs gibt **junge** Länder mit vielen Kindern und alte Länder mit vielen älteren Menschen.',
    begriffe: [
      ['Kinderzahl je Frau', 'wie viele Kinder eine Frau im Durchschnitt bekommt'],
      ['Migration', 'Wanderung von Menschen, z. B. in ein anderes Land'],
    ],
    aufgabe: 'Was braucht ein Land mit sehr vielen Kindern? Schreibe zwei Dinge auf.',
  },
});
