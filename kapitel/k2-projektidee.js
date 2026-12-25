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
});
