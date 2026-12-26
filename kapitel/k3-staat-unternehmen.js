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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (AKH Wien) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild zeigen. Die Kinder raten zu zweit, was das für ein Gebäude ist, und rufen ihre Tipps. Nach „Lösung zeigen“ stimmt die Klasse in Schritt 2 mit Daumen ab; aufgelöst wird bei „Ins Heft“.\n\n**Mögliche Antworten:** „Ein Hotel“, „eine Fabrik“, „Bürotürme“, „ein Krankenhaus“. Zur Schlussfrage: „von den Steuern“, „von den Eltern“, „von den Firmen“.\n\n**Zum Bild:** Das Allgemeine Krankenhaus (AKH) in Wien, erkennbar an den zwei großen Bettentürmen.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann fragen: „Wer hat unsere Schule bezahlt?“\n\n**Danach:** Station 1 beantwortet die Schlussfrage.',
    schritte: [
      { titel: 'Wer bezahlt das?', text: 'Ein riesiges Gebäude mitten in Wien. Tausende Menschen gehen hier täglich ein und aus.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was könnte das sein? Und wer hat es bezahlt?', loesung: 'Das ist das **Allgemeine Krankenhaus (AKH)** in Wien. Öffentliche Krankenhäuser werden vor allem mit **Steuern** und Beiträgen zur **Sozialversicherung** bezahlt.',
        ansicht: { lon: 16.3467, lat: 48.2206, hoehe: 2500 }, flugdauer: 3 },
      { titel: 'Stimmt das?', text: 'Drei Behauptungen über Steuern. Daumen hoch oder Daumen hinunter!', ansicht: 'oesterreich',
        aussagen: [
          { text: 'Kinder zahlen keine Steuern.', stimmt: false, erklaerung: 'In fast jedem Preis steckt die Umsatzsteuer. Wer etwas kauft, zahlt sie mit.' },
          { text: 'Mit Steuern werden Schulen und Straßen bezahlt.', stimmt: true, erklaerung: 'Auch Krankenhäuser, Polizei und Pensionen werden damit bezahlt.' },
          { text: 'Auf allen Waren ist die Umsatzsteuer gleich hoch.', stimmt: false, erklaerung: 'Es gibt verschiedene Sätze. Für Lebensmittel ist sie niedriger als für die meisten anderen Waren.' },
        ],
        frage: 'Woher bekommt der Staat das Geld für Krankenhäuser und Schulen?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'rechnen', titel: 'Die Steuer im Preis', text: 'Ein Beispiel: Ein Paar Kopfhörer kostet ohne Steuer 50 Euro. Dazu kommen 20 Prozent Umsatzsteuer. a) Wie viel Euro Umsatzsteuer sind das? b) Was steht auf dem Preisschild?', linien: 3,
        loesung: 'a) 20 % von 50 Euro = 10 Euro · b) 50 + 10 = 60 Euro.' },
      { art: 'atlas', titel: 'Steuergeld in meiner Gemeinde', text: 'Suche im Geoatlas deinen Wohnort (Grundkarte „Satellit“ oder „Landkarte“). Finde fünf Dinge, die mit Steuergeld gebaut oder betrieben werden, und setze Marker. Schreibe sie auf.', linien: 4,
        loesung: 'Eigene Lösung, z. B. Schule, Gemeindeamt, Straße, Feuerwehrhaus, Spielplatz, Bahnhof, Krankenhaus.' },
      { art: 'tabelle', titel: 'Wer bezahlt das?', text: 'Wird das vor allem mit Steuergeld bezahlt oder privat? Schreibe „Steuergeld“ oder „privat“ dazu.',
        kopf: ['Beispiel', 'Steuergeld oder privat?'], zeilen: [['Schulgebäude', '?Steuergeld'], ['Kinokarte', '?privat'], ['Polizei', '?Steuergeld'], ['neues Handy', '?privat'], ['Landesstraße', '?Steuergeld']] },
      { art: 'zuordnen', text: 'Was gehört zusammen? Verbinde.',
        paare: [['Umsatzsteuer', 'steckt in fast jedem Preis'], ['Lohnsteuer', 'wird vom Einkommen abgezogen'], ['Unternehmen', 'bietet Waren oder Dienstleistungen an'], ['Innovation', 'eine neue Idee, die umgesetzt wird']] },
      { art: 'offen', titel: 'Erfinderwerkstatt', stern: true, text: 'Welches Problem in deinem Schulalltag könnte eine Erfindung lösen? Beschreibe das Problem und deine Idee. Wer würde sie kaufen?', linien: 4,
        loesung: 'Eigene Antwort mit Problem, Idee und möglicher Kundschaft.' },
    ],
  },
});
