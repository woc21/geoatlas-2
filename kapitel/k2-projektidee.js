// 2. Klasse – Kapitel: Eine eigene Projektidee (Lehrplan GW 2023: 2.8). Kaum kartografisch – der Globus dient zur Standortsuche mit Markern. Texte selbst formuliert.
Geoatlas.kapitel({
  id: 'k2-projektidee',
  klasse: 2,
  nr: 8,
  titel: 'Unsere eigene Geschäftsidee',
  untertitel: 'Eine Idee entwickeln und den besten Standort finden',
  lehrplan: ['2.8'],
  farbe: '#ffb300',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann eine eigene Idee für ein kleines Projekt oder Geschäft entwickeln.',
    'Ich kann überlegen, wer meine Kundinnen und Kunden sind.',
    'Ich kann einen passenden Standort begründen.',
  ],

  ebenen: [],

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen, Geschichte als Beispiel gekennzeichnet ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓
  // 10 nicht ganz erfüllt: In Schritt 2 gibt die Lehrperson einmal den Schulort ins Suchfeld ein.
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Die Geschichte vorlesen. Die Klasse stimmt mit Aufstehen ab: Wer verkauft mehr? Zwei Kinder begründen. Für Schritt 2 vorher den Schulort ins Suchfeld eingeben. Dann zeigen Kinder am Bild Stellen, an denen viele Menschen vorbeikommen.\n\n**Mögliche Antworten:** „Tarik, weil im Freibad alle durstig sind“, „am Waldweg kommt fast niemand vorbei“. Stellen im Ort: Hauptplatz, Supermarkt, Bahnhof, Sportplatz.\n\n**Ohne Internet:** Die Geschichte geht trotzdem. Für Schritt 2 eine Skizze des Ortes an die Tafel zeichnen.\n\n**Danach:** Station 3 fragt wieder nach dem Standort. Dort können die Gruppen die gesammelten Stellen verwenden.',
    schritte: [
      { titel: 'Zwei Limonadenstände', text: 'Ein Beispiel: Lena und Tarik verkaufen selbst gemachte Limonade. Lena steht an einem Waldweg. Tarik steht vor dem Freibad.', ansicht: 'oesterreich',
        frage: 'Wer verkauft an einem heißen Samstag mehr? Steht auf für Tarik, bleibt sitzen für Lena.' },
      { titel: 'Und bei uns?', text: 'Das ist unser Schulort von oben.', grundkarte: 'satellit', ansicht: 'oesterreich',
        frage: 'Wo kommen bei uns viele Menschen vorbei? Und was könnte man ihnen dort anbieten?' },
    ],
  },

  stationen: [
    { titel: 'Eine Idee finden',
      text: 'Gute Ideen lösen ein **Problem** oder erfüllen einen **Wunsch**. Zum Beispiel: ein Pausenbrot-Verkauf, ein Fahrrad-Reparaturtag, ein Flohmarkt für Spielsachen.',
      aufgabe: 'Bildet Gruppen. Jede Gruppe sammelt drei Ideen und wählt eine aus.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Wer kauft bei uns?',
      text: 'Überlegt: Wer sind eure **Kundinnen und Kunden**? Was brauchen sie? Wie viel würden sie bezahlen? Was kostet es euch, das Angebot herzustellen?',
      aufgabe: 'Schreibt einen kleinen Plan: Idee – Kundschaft – Preis – Kosten.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Wo soll unser Stand stehen?',
      text: 'Der **Standort** ist wichtig: Wo kommen viele Menschen vorbei? Ist der Ort gut erreichbar? Gibt es dort schon etwas Ähnliches?',
      aufgabe: 'Sucht euren Schulort. Setzt einen Marker auf den besten Standort für eure Idee und schreibt in den Marker, warum ihr ihn gewählt habt.',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'satellit' },
    { titel: 'Vorstellen',
      text: 'Jede Gruppe stellt ihre Idee in einer Minute vor und zeigt den Standort am Globus.',
      frage: 'Welche Idee würdet ihr unterstützen – und warum?',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Unsere Geschäftsidee',
    merktext: 'Gute Ideen lösen ein **Problem** oder erfüllen einen **Wunsch**.\n\nUnsere Idee: ______________________________________\nWer kauft bei uns? ______________________________\nDort soll unser Stand stehen: ______________________\nWarum gerade dort? ______________________\n\nBei einer Geschäftsidee muss man an die **Kundschaft**, den **Preis**, die **Kosten** und den **Standort** denken.',
    begriffe: [
      ['Standort', 'der Ort, an dem ein Geschäft oder Betrieb liegt'],
      ['Kosten', 'Geld, das man ausgeben muss, um etwas anzubieten'],
    ],
    skizze: 'Zeichne ein Plakat, das für eure Idee wirbt.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'rechnen', titel: 'Lohnt sich das?', text: 'Ein Beispiel: Eure Gruppe verkauft 40 Becher Limonade um je 1 Euro. Zitronen, Zucker und Becher kosten zusammen 15 Euro. a) Wie viel nehmt ihr ein? b) Wie viel bleibt übrig, wenn ihr die Kosten abzieht?', linien: 3,
        loesung: 'a) 40 · 1 = 40 Euro Einnahmen · b) 40 − 15 = 25 Euro bleiben übrig (Gewinn).' },
      { art: 'tabelle', titel: 'Unser Plan', text: 'Fülle den Plan für eure eigene Idee aus.',
        kopf: ['Frage', 'Unsere Antwort'], zeilen: [['Was bieten wir an?', '?eigene Antwort'], ['Für wen ist das?', '?eigene Antwort (Kundschaft)'], ['Was kostet es bei uns?', '?eigene Antwort (Preis)'], ['Was müssen wir vorher kaufen?', '?eigene Antwort (Kosten)']] },
      { art: 'atlas', titel: 'Der beste Standort', text: 'Suche im Geoatlas deinen Schulort. Wähle drei mögliche Standorte für euren Stand und setze je einen Marker. Vergib für jeden Standort Punkte von 1 bis 3: Kommen viele Menschen vorbei? Ist er gut erreichbar? Gibt es dort noch nichts Ähnliches?', linien: 4,
        loesung: 'Eigene Lösung: drei Standorte mit Punkten. Der beste Standort hat die meisten Punkte und eine Begründung.' },
      { art: 'zuordnen', text: 'Was gehört zusammen? Verbinde.',
        paare: [['Kundschaft', 'die Menschen, die bei uns kaufen'], ['Kosten', 'Geld, das wir ausgeben müssen'], ['Preis', 'so viel verlangen wir für unser Angebot'], ['Standort', 'der Ort, an dem unser Stand steht']] },
      { art: 'zeichnen', titel: 'Ein Satz, der hängen bleibt', stern: true, text: 'Erfinde einen kurzen Werbespruch für eure Idee und gestalte ihn als kleines Schild.', hoehe: 6,
        loesung: 'Eigene Lösung. Gut ist ein kurzer Spruch, der sagt, was es gibt und warum man es haben möchte.' },
    ],
  },
});
