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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 4 Minuten',
    lehrer: '**Ablauf:** Bei jedem Bild entscheidet die Klasse mit dem Körper: aufstehen heißt „Stadt“, sitzen bleiben heißt „Land“. Danach begründen zwei Kinder. In Schritt 3 langsam weiter hinauszoomen, bis der Rand der Stadt zu sehen ist.\n\n**Mögliche Antworten:** „Alles ist grau“, „Man sieht Felder“, „Die Stadt hört gar nicht auf“.\n\n**Zu den Bildern:** Schritt 1 und 3 zeigen Tokio, Schritt 2 das Marchfeld östlich von Wien.\n\n**Ohne Internet:** Das Satellitenbild fehlt dann. In diesem Fall „Überspringen“.\n\n**Danach:** In Station 1 kann der Vergleich im Satellitenbild kürzer werden.',
    schritte: [
      { titel: 'Stadt oder Land? Bild 1', text: 'Steht auf, wenn ihr „Stadt“ meint. Bleibt sitzen, wenn ihr „Land“ meint.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was seht ihr? Woran erkennt ihr es?', ansicht: { lon: 139.749, lat: 35.687, hoehe: 15000 } },
      { titel: 'Stadt oder Land? Bild 2', text: 'Und hier? Steht auf oder bleibt sitzen.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was ist hier anders als auf dem ersten Bild?', ansicht: { lon: 16.6, lat: 48.25, hoehe: 15000 } },
      { titel: 'Wo hört die Stadt auf?', text: 'Das ist wieder der Ort von Bild 1, aber von weiter oben.', raetsel: true, grundkarte: 'satellit',
        frage: 'Zeigt den Rand der Stadt. Wie lebt man wohl in der Mitte, wie draußen?', ansicht: { lon: 139.749, lat: 35.687, hoehe: 250000 }, flugdauer: 5 },
    ],
  },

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
    merktext: 'Heute lebt mehr als die **Hälfte** aller Menschen in Städten. Viele ziehen vom Land in die Stadt, weil sie dort Arbeit, Schulen und Krankenhäuser finden.\n\nDie meisten Riesenstädte der Erde liegen in **Asien**.',
    tabelle: {
      kopf: ['', 'Stadt', 'Land'],
      zeilen: [
        ['Vorteile', 'viele Geschäfte, Schulen, **Arbeitsplätze**, öffentlicher Verkehr', 'mehr Platz, **Natur**, ruhiger'],
        ['Nachteile', '**Lärm**, Verkehr, teure Wohnungen', 'weite **Wege**, weniger Angebote'],
      ],
    },
    begriffe: [
      ['Megastadt', 'eine Stadt mit mehr als 10 Millionen Einwohnerinnen und Einwohnern'],
      ['Bevölkerungsdichte', 'wie viele Menschen auf einem Quadratkilometer leben'],
    ],
    aufgabe: 'Wo möchtest du lieber leben: in der Stadt oder auf dem Land? Begründe.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Wer wohnt wo am liebsten?', text: 'Vier erfundene Personen erzählen. Verbinde jede Aussage mit dem passenden Grund für Stadt oder Land.',
        paare: [['„Ich will zu Fuß ins Kino und zur Arbeit.“', 'Stadt: kurze Wege'], ['„Ich brauche einen großen Garten für meine Tiere.“', 'Land: viel Platz'], ['„Ich fahre ohne Auto mit Bus und Straßenbahn.“', 'Stadt: öffentlicher Verkehr'], ['„Ich will es ruhig haben und den Wald vor der Tür.“', 'Land: Natur und Ruhe']] },
      { art: 'atlas', text: 'Öffne „Frei erkunden“ und tippe Österreich an. Klappe „Bevölkerung und Gesellschaft“ auf und tippe bei „Menschen in Städten“ auf „Karte“. Suche ein Land, in dem fast alle Menschen in Städten leben, und eines, in dem nur wenige in Städten leben.', linien: 3,
        loesung: 'Eigene Lösung mit zwei Ländern und ihren Werten aus dem Steckbrief. Dunkle Farbe: hoher Anteil in Städten, helle Farbe: niedriger Anteil.' },
      { art: 'rechnen', titel: 'Wie dicht ist das?', text: 'Ein Beispiel: Im Dorf A leben 200 Menschen auf 4 Quadratkilometern. In der Stadt B leben 20 000 Menschen auf 4 Quadratkilometern. Wie viele Menschen leben jeweils auf einem Quadratkilometer?', linien: 3,
        loesung: 'Dorf A: 200 : 4 = 50 Menschen je km² · Stadt B: 20 000 : 4 = 5 000 Menschen je km². Die Stadt ist viel dichter besiedelt.' },
      { art: 'fehlertext', text: 'Lies den Text genau.',
        satz: 'In einer Megastadt leben mehr als [1 Million|10 Millionen] Menschen. Die meisten Megastädte liegen in [Europa|Asien]. Viele Menschen ziehen vom Land in die Stadt, weil sie dort [Ruhe|Arbeit] suchen. Heute lebt [weniger|mehr] als die Hälfte aller Menschen in Städten.' },
      { art: 'offen', titel: 'Stadtplanerin, Stadtplaner', stern: true, text: 'Eine Stadt wächst sehr schnell. Nenne zwei Probleme, die entstehen können, und zu jedem eine Idee, was die Stadt dagegen tun kann.', linien: 4,
        loesung: 'Zum Beispiel: zu wenig Wohnungen → neue Wohnungen bauen; Stau und schlechte Luft → Busse, Bahnen und Radwege ausbauen.' },
    ],
  },
});
