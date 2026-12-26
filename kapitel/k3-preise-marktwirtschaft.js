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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Die Klasse zeigt 1, 2 oder 3 Finger für eine der drei Zahlen. Mehrheit antippen, dann „Auflösen“. Kurz erklären: 4 Prozent heißt, ein Einkauf um 100 Euro kostet ein Jahr später etwa 104 Euro. In Schritt 2 tippen Kinder Nachbarländer an und vergleichen.\n\n**Mögliche Antworten:** Teurer geworden sind Jause, Eis, Kinokarte, Energie. Zur Schlussfrage: „der Eisverkäufer“, „die Bauern“, „der Staat“, „der Vermieter“.\n\n**Bitte beachten:** Die Zahl gilt für ein bestimmtes Jahr und ändert sich mit dem Datenstand.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 2 zeigt dieselbe Karte. Dort genügt die Frage nach den Folgen.',
    schritte: [
      { titel: 'Alles wird teurer?', text: 'Viele Dinge kosten heute mehr als vor einem Jahr.',
        frage: 'Um wie viel Prozent sind die Preise in Österreich in einem Jahr gestiegen: eher um 1, eher um 4 oder eher um 12 Prozent?',
        schaetzen: { ausEbene: 'eu-inflation', land: 'AUT', auswahl: [1, 4, 12], einheit: '%', text: 'sind die Preise in Österreich gegenüber dem Vorjahr gestiegen ({jahr}).' }, ansicht: 'oesterreich', markiere: ['AUT'] },
      { titel: 'Und bei den Nachbarn?', text: 'Die Farbe zeigt, wie stark die Preise in einem Jahr gestiegen sind. Tippt Nachbarländer an.', ebenen: ['eu-inflation'], ansicht: 'europa', markiere: ['AUT'],
        frage: 'Was ist für euch zuletzt teurer geworden? Und wer bekommt das Geld, wenn ihr eine Kugel Eis kauft?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'rechnen', titel: 'Was steckt in einer Kugel Eis?', text: 'Ein erfundenes Beispiel: Eine Kugel Eis kostet 2 Euro. Davon entfallen 50 Cent auf Zutaten, 70 Cent auf Löhne, 30 Cent auf Miete und Energie und 20 Cent auf Steuern. a) Wie viel bleibt als Gewinn? b) Welcher Teil ist der größte?', linien: 3,
        loesung: 'a) 200 − 50 − 70 − 30 − 20 = 30 Cent Gewinn · b) Die Löhne mit 70 Cent.' },
      { art: 'rechnen', titel: 'Inflation spüren', text: 'Ein Beispiel: Du bekommst 20 Euro Taschengeld. Ein Kinobesuch kostet heuer 10 Euro. Im nächsten Jahr kostet er 11 Euro, dein Taschengeld bleibt gleich. a) Wie oft kannst du heuer ins Kino gehen? b) Wie oft im nächsten Jahr? c) Was ist mit deinem Geld passiert?', linien: 4,
        loesung: 'a) zweimal · b) einmal (es bleiben 9 Euro übrig) · c) Es ist weniger wert geworden: Man kann sich mit dem gleichen Geld weniger kaufen.' },
      { art: 'atlas', titel: 'Preise in Europa', text: 'Öffne „Frei erkunden“, tippe Österreich an und klappe „Wirtschaft“ auf. Tippe bei „Inflation“ auf „Karte“. Tippe drei Nachbarländer an und schreibe ihre Werte auf. Wo steigen die Preise am stärksten, wo am wenigsten?', linien: 3,
        loesung: 'Eigene Lösung mit drei Ländern und Werten aus dem Steckbrief (mit Jahr).' },
      { art: 'zuordnen', titel: 'Wer vertritt wen?', text: 'Verbinde.',
        paare: [['Arbeiterkammer', 'vertritt Arbeitnehmerinnen und Arbeitnehmer'], ['Wirtschaftskammer', 'vertritt Unternehmen (Arbeitgeber)'], ['Kollektivvertrag', 'legt Löhne und Arbeitsbedingungen für eine Branche fest'], ['Inflation', 'die Preise steigen allgemein']] },
      { art: 'tabelle', titel: 'Öko oder sozial?', stern: true, text: 'Die ökosoziale Marktwirtschaft hat Regeln für Menschen und für die Umwelt. Ordne ein und ergänze je ein eigenes Beispiel: Mindesturlaub · Grenzwerte für Abgase · Kündigungsschutz · Mülltrennung.',
        kopf: ['sozial: schützt Menschen', 'ökologisch: schützt die Umwelt'], zeilen: [['?Mindesturlaub', '?Grenzwerte für Abgase'], ['?Kündigungsschutz', '?Mülltrennung'], ['?eigenes Beispiel, z. B. Arbeitszeitregeln', '?eigenes Beispiel, z. B. Naturschutzgebiete']] },
    ],
  },
});
