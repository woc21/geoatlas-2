// 1. Klasse – Kapitel: Mein Wohnort, mein Schulweg (Lehrplan GW 2023: 1.4). Texte selbst formuliert.
// Keine Daten-Ebenen: Die Klasse arbeitet mit Suche, Satellitenbild, Landkarte, Markern und Messen.
Geoatlas.kapitel({
  id: 'k1-umfeld',
  klasse: 1,
  nr: 3,
  titel: 'Mein Wohnort, mein Schulweg',
  untertitel: 'Die eigene Umgebung erkunden und beschreiben',
  lehrplan: ['1.4'],
  farbe: '#43a047',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann meinen Schulort auf dem Globus und auf der Karte finden.',
    'Ich kann meinen Schulweg beschreiben.',
    'Ich kann sagen, wofür Flächen in meiner Umgebung genutzt werden.',
  ],

  ebenen: [],

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 4 Minuten',
    lehrer: '**Ablauf:** In Schritt 1 zeigen drei oder vier Kinder mit dem Finger, wo sie den Schulort vermuten. Die Klasse stimmt mit Handzeichen ab. In Schritt 2 dürfen sie ihren Tipp verbessern. Merkt euch die letzte Stelle.\n\n**Mögliche Antworten:** „Dort, wo die Berge sind“, „neben dem Fluss“, „weiter links“. Fragt immer nach: Woran erkennst du das?\n\n**Ohne Internet:** Das Satellitenbild fehlt dann. In diesem Fall „Überspringen“.\n\n**Danach:** Station 1 fliegt über das Suchfeld zum Schulort. Vergleicht dort mit der gemerkten Stelle.',
    schritte: [
      { titel: 'Wo sind wir gerade?', text: 'Alle Namen sind weg. Irgendwo in diesem Bild sitzt ihr gerade.', raetsel: true, grundkarte: 'satellit',
        frage: 'Wo ungefähr liegt unsere Schule? Zeigt mit dem Finger darauf.', ansicht: 'mitteleuropa' },
      { titel: 'Etwas näher', text: 'Jetzt seht ihr mehr. Bleibt ihr bei eurem Tipp?', raetsel: true, grundkarte: 'satellit',
        frage: 'Woran erkennt ihr unsere Gegend? Und wie könnten wir den Tipp prüfen?', ansicht: 'oesterreich' },
    ],
  },

  stationen: [
    { titel: 'Wo liegt unsere Schule?',
      text: 'Gebt oben im **Suchfeld** euren Schulort ein. Der Globus fliegt hin.\n\nZoomt dann Schritt für Schritt näher heran, bis ihr das Schulgebäude erkennt.',
      aufgabe: 'Setzt mit „Werkzeuge → Marker setzen“ einen Marker auf die Schule.',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'satellit' },
    { titel: 'Satellitenbild und Landkarte',
      text: 'Das **Satellitenbild** ist ein Foto von oben. Die **Landkarte** ist gezeichnet: Sie zeigt Straßen, Namen und Grenzen mit **Farben und Zeichen**.\n\nWechselt in der Ebenen-Leiste (Taste E) zwischen „Satellit“ und „Landkarte“.',
      frage: 'Woran erkennt ihr auf dem Satellitenbild einen Wald, ein Feld, einen Fluss, ein Wohngebiet?',
      loesung: 'Wald: dunkelgrün und „flauschig“. Feld: gleichmäßige Rechtecke. Fluss: schmales, oft dunkles Band. Wohngebiet: viele kleine Dächer und Straßen.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Unser Schulweg',
      text: 'Jedes Kind hat einen anderen **Schulweg**: zu Fuß, mit dem Rad, mit dem Bus oder mit dem Auto.\n\nMit „Werkzeuge → Linie zeichnen“ könnt ihr einen Weg einzeichnen. „Entfernung messen“ zeigt die **Luftlinie**.',
      aufgabe: 'Zeichnet den Schulweg eines Kindes ein. Vergleicht: Wie lang ist die Luftlinie, wie lang der echte Weg?',
      frage: 'Warum ist der echte Weg fast immer länger als die Luftlinie?',
      loesung: 'Weil Straßen und Wege nicht gerade verlaufen – man muss um Häuser, Felder, Flüsse oder Hügel herum.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Was gibt es in unserer Umgebung?',
      text: 'In der Umgebung der Schule gibt es Flächen zum **Wohnen**, zum **Arbeiten**, zum **Einkaufen**, für **Freizeit** und für **Verkehr**.',
      aufgabe: 'Setzt Marker auf einen Spielplatz, ein Geschäft, eine Haltestelle und euren Lieblingsort. Speichert sie mit „Werkzeuge → Sicherung speichern“.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Meine Umgebung',
    merktext: 'Meine Schule liegt in ______________________ (Gemeinde) im Bundesland ______________________.\n\nEin **Satellitenbild** ist ein Foto von oben. Eine **Landkarte** ist gezeichnet und zeigt Straßen, Namen und Grenzen mit Farben und Zeichen.\n\nMein Schulweg ist etwa ______ km lang. Ich komme ______________________ zur Schule.',
    begriffe: [
      ['Satellitenbild', 'ein Foto der Erde von oben, aus dem Weltall aufgenommen'],
      ['Luftlinie', 'die kürzeste, gerade Verbindung zwischen zwei Orten'],
      ['Legende', 'erklärt die Farben und Zeichen einer Karte'],
    ],
    skizze: 'Zeichne eine einfache Karte deines Schulwegs: Zuhause, Schule, wichtige Straßen und zwei Orte, an denen du vorbeikommst. Erkläre deine Zeichen in einem Kästchen daneben.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Von oben gesehen', text: 'So sehen Dinge auf einem Satellitenbild aus. Verbinde.',
        paare: [['dunkelgrün und „flauschig“', 'Wald'], ['gleichmäßige Rechtecke', 'Felder'], ['schmales, dunkles Band', 'Fluss'], ['viele kleine Dächer und Straßen', 'Wohngebiet']] },
      { art: 'atlas', text: 'Suche im Geoatlas deine Schule. Miss mit „Werkzeuge → Entfernung messen“ die Luftlinie von deinem Zuhause (oder von deiner Haltestelle) bis zur Schule. Schreibe das Ergebnis auf.', linien: 2,
        loesung: 'Eigene Lösung. Die Luftlinie ist kürzer als der echte Weg, weil Wege nicht gerade verlaufen.' },
      { art: 'tabelle', titel: 'Wofür wird die Fläche genutzt?', text: 'Schreibe zu jeder Nutzung ein Beispiel aus der Umgebung deiner Schule.',
        kopf: ['Nutzung', 'Beispiel aus meiner Umgebung'], zeilen: [['Wohnen', '?eigene Antwort, z. B. eine Siedlung'], ['Arbeiten', '?eigene Antwort, z. B. ein Betrieb'], ['Einkaufen', '?eigene Antwort, z. B. ein Geschäft'], ['Freizeit', '?eigene Antwort, z. B. ein Sportplatz'], ['Verkehr', '?eigene Antwort, z. B. eine Haltestelle']] },
      { art: 'zeichnen', titel: 'Erfinde eine Legende', text: 'Zeichne vier eigene Kartenzeichen: für eine Schule, einen Spielplatz, eine Bushaltestelle und einen Bach. Schreibe daneben, was sie bedeuten.', hoehe: 6,
        loesung: 'Eigene Zeichen. Gut sind einfache Zeichen, die man sofort erkennt, und eine Erklärung daneben (Legende).' },
      { art: 'offen', titel: 'Schulweg-Detektiv', stern: true, text: 'Welche Stelle auf deinem Schulweg ist gefährlich oder unangenehm? Beschreibe sie und mache einen Vorschlag, was man verbessern könnte.', linien: 3,
        loesung: 'Eigene Antwort, z. B. eine Kreuzung ohne Zebrastreifen; Vorschlag: Schutzweg, Ampel oder Schülerlotsen.' },
    ],
  },
});
