// 3. Klasse – Kapitel: Preise und ökosoziale Marktwirtschaft (Lehrplan GW 2023: 3.8, 3.9). Kaum kartografisch. Texte selbst formuliert, Daten: Weltbank über das Thema „Österreich“.
Geoatlas.kapitel({
  id: 'k3-preise-marktwirtschaft',
  klasse: 3,
  nr: 7,
  titel: 'Preise und Marktwirtschaft',
  untertitel: 'Wie Preise entstehen – und wer in Österreichs Wirtschaft mitredet',
  lehrplan: ['3.8', '3.9'],
  farbe: '#d81b60',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, wie ein Preis zustande kommt.',
    'Ich kann erklären, was Inflation ist.',
    'Ich kann die Grundidee der ökosozialen Marktwirtschaft beschreiben.',
    'Ich kann die Sozialpartner nennen.',
  ],

  ausThemen: { oesterreich: ['eu-inflation'] },

  stationen: [
    { titel: 'Woraus besteht ein Preis?',
      text: 'Im Preis einer Ware stecken z. B. **Rohstoffe**, **Löhne**, **Transport**, **Miete**, **Steuern** und der **Gewinn**. Dazu kommen **Angebot und Nachfrage**.',
      aufgabe: 'Schätzt: Welcher Teil des Preises einer Kugel Eis geht wohl an wen? Sammelt Ideen.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Wenn alles teurer wird: Inflation',
      text: 'Steigen die Preise allgemein, nennt man das **Inflation**. Dann kann man sich mit dem gleichen Geld **weniger** kaufen.\n\nDie Karte zeigt die Inflationsrate in Europa im letzten verfügbaren Jahr.',
      frage: 'Warum ist hohe Inflation für Menschen mit wenig Einkommen besonders schwierig?',
      loesung: 'Weil sie fast ihr ganzes Geld für Dinge des täglichen Bedarfs (Essen, Miete, Energie) ausgeben müssen und keine Ersparnisse haben.',
      ebenen: ['eu-inflation'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Ökosoziale Marktwirtschaft',
      text: 'In einer **Marktwirtschaft** entscheiden Angebot und Nachfrage über Preise. In Österreich soll die Wirtschaft aber auch **sozial** (Schutz für Arbeitnehmerinnen und Arbeitnehmer, Hilfe für Bedürftige) und **ökologisch** (Schutz der Umwelt) sein. Das nennt man **ökosoziale Marktwirtschaft**.',
      frage: 'Nennt ein Beispiel für eine Regel, die Arbeitnehmer schützt, und eines, das die Umwelt schützt.',
      loesung: 'Zum Beispiel Mindesturlaub, Kündigungsschutz; Grenzwerte für Abgase, Mülltrennung, Naturschutzgebiete.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Die Sozialpartner',
      text: 'In Österreich verhandeln die **Sozialpartner** z. B. über Löhne (Kollektivverträge):\n- **Arbeitgeber:** Wirtschaftskammer, Landwirtschaftskammer\n- **Arbeitnehmer:** Arbeiterkammer, Gewerkschaftsbund (ÖGB)',
      frage: 'Warum ist es sinnvoll, dass beide Seiten miteinander verhandeln?',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Preise und Marktwirtschaft',
    merktext: 'Im **Preis** stecken Rohstoffe, Löhne, Transport, Miete, Steuern und **Gewinn**. Außerdem bestimmen **Angebot** und **Nachfrage** den Preis.\n\nSteigen die Preise allgemein, spricht man von **Inflation**.\n\nIn der **ökosozialen** Marktwirtschaft soll die Wirtschaft erfolgreich, gerecht und umweltfreundlich sein. Die **Sozialpartner** (Arbeitgeber- und Arbeitnehmervertretungen) verhandeln z. B. über Löhne.',
    begriffe: [
      ['Inflation', 'allgemeiner Anstieg der Preise'],
      ['Kollektivvertrag', 'Vereinbarung über Löhne und Arbeitsbedingungen einer Branche'],
    ],
    aufgabe: 'Was ist in den letzten Jahren teurer geworden? Frage zu Hause nach und schreibe zwei Beispiele auf.',
  },
});
