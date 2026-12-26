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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Entscheidung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Geschichte als Beispiel gekennzeichnet, Zahl gehört zum Beispiel ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Die Geschichte vorlesen. Drei Ecken des Raums stehen für die drei Orte: Hochgebirge, Rand einer großen Stadt, Zentrum einer Großstadt. Die Kinder gehen in ihre Ecke; jede Ecke nennt einen Grund. Ein Kind zeigt am Satellitenbild ein Beispiel für jeden Ort. In Schritt 2 läuft die Uhr eine Minute.\n\n**Mögliche Antworten:** „Im Gebirge ist kein Platz“, „im Zentrum ist der Grund zu teuer“, „am Stadtrand ist die Autobahn“. Liste: Platz, Straße, Bahn, Arbeiterinnen und Arbeiter, Strom.\n\n**Ohne Internet:** Die Abstimmung geht ohne Globus.\n\n**Danach:** Station 1 ordnet die gesammelten Dinge in harte und weiche Faktoren.',
    schritte: [
      { titel: 'Wohin mit der Fabrik?', text: 'Ein Beispiel: Eine Firma will eine Fahrradfabrik mit 500 Arbeitsplätzen bauen. Drei Orte stehen zur Wahl: im Hochgebirge, am Rand einer großen Stadt oder mitten im Zentrum einer Großstadt.', grundkarte: 'satellit', ansicht: 'oesterreich',
        frage: 'Wo würdet ihr bauen? Geht in eure Ecke und nennt einen Grund.' },
      { titel: 'Was braucht die Fabrik?', text: 'Die Firma schreibt eine Wunschliste für ihren neuen Standort.', uhr: 60, ansicht: 'oesterreich',
        frage: 'Was muss es dort geben, damit die Fabrik gut arbeiten kann? Schreibt drei Dinge auf.' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Hart oder weich?', text: 'Ordne die Standortfaktoren ein: Autobahnanschluss · gute Schulen · Grundstückspreis · schöne Landschaft · Arbeitskräfte · Freizeitangebot.',
        kopf: ['harte Standortfaktoren', 'weiche Standortfaktoren'], zeilen: [['?Autobahnanschluss', '?gute Schulen'], ['?Grundstückspreis', '?schöne Landschaft'], ['?Arbeitskräfte', '?Freizeitangebot']] },
      { art: 'zuordnen', titel: 'Wer braucht was?', text: 'Verbinde jeden Betrieb mit dem Standortfaktor, der für ihn am wichtigsten ist.',
        paare: [['Bäckerei', 'Kundschaft in der Nähe'], ['Logistiklager', 'viel Platz an der Autobahn'], ['Stahlwerk', 'Anlieferung von Erz und Kohle mit Schiff und Bahn'], ['Skihotel', 'Berge und Schnee'], ['Softwarefirma', 'gut ausgebildete Fachkräfte und schnelles Internet']] },
      { art: 'atlas', titel: 'Standort-Detektiv', text: 'Suche im Geoatlas (Grundkarte „Satellit“) ein Gewerbegebiet am Rand deiner Bezirkshauptstadt oder einer Stadt in deiner Nähe. Welche Verkehrswege erkennst du? Was liegt rundherum? Nenne drei Standortfaktoren, die du im Bild siehst.', linien: 4,
        loesung: 'Eigene Lösung, z. B. Autobahnabfahrt oder Bundesstraße, Bahngleise, große freie Flächen, Nähe zur Stadt (Arbeitskräfte und Kundschaft).' },
      { art: 'offen', titel: 'Pro und Kontra', text: 'In deiner Gemeinde soll ein großes Logistikzentrum gebaut werden. Schreibe zwei Sätze aus der Sicht einer Person, die Arbeit sucht, und zwei Sätze aus der Sicht einer Anrainerin oder eines Anrainers.', linien: 5,
        loesung: 'Arbeitsuchende Person: neue Arbeitsplätze in der Nähe, kein weites Pendeln. Anrainerin oder Anrainer: mehr Lkw-Verkehr und Lärm, Felder werden verbaut.' },
      { art: 'offen', titel: 'Deine Entscheidung', stern: true, text: 'Du gründest eine Firma, die Skateboards baut und im Internet verkauft. Welche drei Standortfaktoren sind dir am wichtigsten? Begründe.', linien: 4,
        loesung: 'Eigene Antwort, z. B. günstige Werkstatt, gute Paketzustellung und Verkehrsanbindung, schnelles Internet, Fachkräfte.' },
    ],
  },
});
