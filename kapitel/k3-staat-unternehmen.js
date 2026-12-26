// 3. Klasse – Kapitel: Steuern, Unternehmen und Innovation (Lehrplan GW 2023: 3.10, 3.11, 3.12). Kaum kartografisch – Arbeit mit Markern. Texte selbst formuliert.
Geoatlas.kapitel({
  id: 'k3-staat-unternehmen',
  klasse: 3,
  nr: 8,
  titel: 'Steuern, Unternehmen und neue Ideen',
  untertitel: 'Was der Staat mit unserem Geld macht – und wie Unternehmen arbeiten',
  lehrplan: ['3.10', '3.11', '3.12'],
  farbe: '#5d4037',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Beispiele für Steuern und Abgaben nennen.',
    'Ich kann erklären, wofür der Staat Steuern verwendet.',
    'Ich kann Unternehmen aus meiner Region nennen und verorten.',
    'Ich kann erklären, was eine Innovation ist.',
  ],

  ebenen: [],

  stationen: [
    { titel: 'Steuern zahlen alle',
      text: 'Auch Kinder zahlen Steuern: In fast jedem Preis steckt die **Umsatzsteuer** (meist 20 %, bei Lebensmitteln 10 %, bei einigen Grundnahrungsmitteln 4,9 %). Wer arbeitet, zahlt **Lohnsteuer**. Dazu kommen **Abgaben** wie Sozialversicherungsbeiträge.',
      aufgabe: 'Sucht auf einem Kassenbon die Umsatzsteuer (oft „USt“ oder „MwSt“).',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Wofür verwendet der Staat das Geld?',
      text: 'Mit Steuern bezahlt der Staat z. B. **Schulen**, **Krankenhäuser**, **Straßen und Bahn**, **Polizei**, **Pensionen** und Hilfe für Menschen in Not.',
      aufgabe: 'Setzt Marker auf drei Einrichtungen in eurer Gemeinde, die mit Steuergeld bezahlt werden.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Unternehmen in unserer Region',
      text: '**Unternehmen** stellen Waren her oder bieten Dienstleistungen an. Es gibt sehr kleine (Ein-Personen-Unternehmen) und sehr große Unternehmen mit tausenden Beschäftigten.',
      aufgabe: 'Sammelt Unternehmen aus eurer Region und setzt Marker auf ihre Standorte. Was stellen sie her oder bieten sie an?',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'karte' },
    { titel: 'Neue Ideen: Innovation',
      text: 'Eine **Innovation** ist eine neue Idee, die umgesetzt wird: ein neues Produkt, eine neue Technik oder ein neuer Weg, etwas zu tun. Viele Unternehmen forschen, um besser zu werden.',
      frage: 'Welche Erfindung der letzten Jahre hat euren Alltag verändert?',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Steuern und Unternehmen',
    merktext: 'Mit Steuern und Abgaben bezahlt der Staat Schulen, Krankenhäuser, Straßen, Sicherheit und **Pensionen**. Beispiele: **Umsatzsteuer** (steckt im Preis), **Lohnsteuer** (vom Einkommen).\n\n**Unternehmen** bieten Waren oder Dienstleistungen an und schaffen **Arbeitsplätze**. Durch **Innovationen** entstehen neue Produkte und Arbeitsweisen.',
    begriffe: [
      ['Umsatzsteuer', 'Steuer, die beim Einkaufen im Preis enthalten ist'],
      ['Innovationen', 'neue Ideen, die in die Tat umgesetzt werden'],
    ],
    aufgabe: 'Nenne drei Dinge in deinem Alltag, die mit Steuergeld bezahlt werden.',
  },
});
