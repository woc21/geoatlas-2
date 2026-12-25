// 3. Klasse – Kapitel: Standortfaktoren und Betriebsansiedlung (Lehrplan GW 2023: 3.5, 3.7). Texte selbst formuliert, Daten: Eurostat über das Thema „Zentren und Peripherien“.
Geoatlas.kapitel({
  id: 'k3-standort',
  klasse: 3,
  nr: 5,
  titel: 'Wo siedelt sich ein Betrieb an?',
  untertitel: 'Standortfaktoren – und was ein neuer Betrieb für eine Region bedeutet',
  lehrplan: ['3.5', '3.7'],
  farbe: '#546e7a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann harte und weiche Standortfaktoren unterscheiden.',
    'Ich kann begründen, warum ein Betrieb an einem bestimmten Ort liegt.',
    'Ich kann Vor- und Nachteile einer Betriebsansiedlung für eine Region nennen.',
  ],

  ausThemen: { 'zentren-peripherien': ['bez-typ', 'bez-hauptstaedte'] },

  stationen: [
    { titel: 'Was braucht ein Betrieb?',
      text: 'Ein Betrieb überlegt genau, wo er sich ansiedelt. Wichtige **Standortfaktoren** sind:\n- **harte Faktoren:** Verkehrsanbindung, Grundstückspreise, Arbeitskräfte, Rohstoffe, Nähe zur Kundschaft, Förderungen\n- **weiche Faktoren:** Lebensqualität, Schulen, Freizeit, Image der Region',
      frage: 'Was braucht ein Bäcker, was ein großes Logistiklager?',
      loesung: 'Bäcker: Kundschaft in der Nähe. Logistiklager: viel Platz, Autobahn oder Bahn in der Nähe.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Industrie an der Donau',
      text: 'In **Linz** liegt ein großes **Stahlwerk** direkt an der Donau. Erz und Kohle können per Schiff und Bahn angeliefert werden, und in der Region gibt es viele Arbeitskräfte.',
      aufgabe: 'Schaut euch das Werksgelände im Satellitenbild an. Woran erkennt ihr die Verkehrswege?',
      loesung: 'Hafenbecken an der Donau, viele Gleise, große Straßen.',
      ebenen: [], ansicht: { lon: 14.33, lat: 48.28, hoehe: 9000 }, grundkarte: 'satellit' },
    { titel: 'Gewerbegebiete am Stadtrand',
      text: 'Viele Betriebe siedeln sich **am Stadtrand** an: Dort ist Platz, der Grund ist billiger als im Zentrum, und die **Autobahn** ist nah.',
      aufgabe: 'Sucht ein Gewerbegebiet am Rand eurer Bezirkshauptstadt. Welche Standortfaktoren erkennt ihr?',
      ebenen: ['bez-typ', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Ein neuer Betrieb kommt',
      text: 'Wenn sich ein großer Betrieb ansiedelt, verändert das eine Region.',
      frage: 'Welche Folgen kann eine Betriebsansiedlung haben – für die Menschen, die Gemeinde und die Umwelt?',
      loesung: 'Positiv: Arbeitsplätze, Steuereinnahmen für die Gemeinde, Zuzug. Negativ: mehr Verkehr und Lärm, verbauter Boden, Belastung der Umwelt.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Standortfaktoren',
    merktext: 'Standortfaktoren entscheiden, wo sich ein Betrieb ansiedelt.\n- **Harte** Standortfaktoren: Verkehr, **Grundstückspreise**, **Arbeitskräfte**, Rohstoffe, Kundschaft, Förderungen\n- **Weiche** Standortfaktoren: **Lebensqualität**, Schulen, Freizeitangebot, Image\n\nEin neuer Betrieb bringt Arbeitsplätze und **Steuereinnahmen**, aber oft auch mehr Verkehr und Bodenverbrauch.',
    tabelle: {
      kopf: ['Vorteile einer Betriebsansiedlung', 'Nachteile'],
      zeilen: [['Arbeitsplätze', 'mehr Verkehr und Lärm'], ['Steuern für die Gemeinde', 'verbauter Boden'], ['Zuzug von Familien', 'Belastung der Umwelt']],
    },
    begriffe: [['Standort', 'der Ort, an dem ein Betrieb liegt']],
    aufgabe: 'Welche zwei Standortfaktoren sind für eine Bäckerei besonders wichtig? Begründe.',
  },
});
