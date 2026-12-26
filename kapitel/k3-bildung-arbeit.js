// 3. Klasse – Kapitel: Bildungswege, Arbeit und Einkommen (Lehrplan GW 2023: 3.3, 3.4). Texte selbst formuliert, Daten: Eurostat und Weltbank über das Thema „Leben und Wirtschaften in Österreich“.
Geoatlas.kapitel({
  id: 'k3-bildung-arbeit',
  klasse: 3,
  nr: 4,
  titel: 'Bildungswege, Arbeit und Einkommen',
  untertitel: 'Wie geht es nach der Schule weiter?',
  lehrplan: ['3.3', '3.4'],
  farbe: '#3949ab',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Bildungswege nach der 8. Schulstufe nennen.',
    'Ich kann erklären, wovon ein Einkommen abhängt.',
    'Ich kann erklären, was Arbeitslosigkeit bedeutet.',
    'Ich weiß, wo ich mich als Konsumentin oder Konsument beraten lassen kann.',
  ],

  ausThemen: { oesterreich: ['bl-arbeitslos', 'eu-arbeitslos'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen, Gedankenreise als Beispiel gekennzeichnet ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Die Gedankenreise ruhig vorlesen, dann läuft die Uhr eine Minute: Jedes Kind schreibt einen Beruf und einen Ort auf einen Zettel. Vier bis fünf Kinder tippen ihren Ort am Globus an und nennen den Beruf. In Schritt 2 überlegen alle zu zweit.\n\n**Mögliche Antworten:** Mechatronikerin in Graz, Koch auf einem Schiff, Tierärztin am Land, Programmierer in Wien. Zur Schlussfrage: „eine Lehre“, „die HTL“, „Matura und dann studieren“.\n\n**Bitte beachten:** Auch „weiß ich noch nicht“ ist eine gute Antwort.\n\n**Ohne Internet:** Die Orte auf der Wandkarte zeigen.\n\n**Danach:** Station 1 ordnet die genannten Wege.',
    schritte: [
      { titel: 'In zehn Jahren', text: 'Ein Beispiel für eine Gedankenreise: Es ist in zehn Jahren. Ihr seid erwachsen und geht in der Früh zur Arbeit.', uhr: 60, ansicht: 'welt',
        frage: 'Was arbeitet ihr? Und wo? Schreibt beides auf einen Zettel.' },
      { titel: 'Der Weg dorthin', text: 'Zwischen heute und diesem Tag liegen einige Jahre Schule oder Ausbildung.', ansicht: 'oesterreich',
        frage: 'Welche Schule oder Ausbildung braucht ihr dafür nach der 4. Klasse?' },
    ],
  },

  stationen: [
    { titel: 'Nach der 8. Schulstufe',
      text: 'Nach der Mittelschule oder AHS-Unterstufe gibt es viele Wege:\n- **AHS-Oberstufe** (Matura)\n- **berufsbildende höhere Schule** wie HAK, HTL, HLW (Matura und Beruf)\n- **berufsbildende mittlere Schule** wie Fachschule, Handelsschule\n- **Polytechnische Schule** und danach eine **Lehre** (Betrieb und Berufsschule)',
      aufgabe: 'Sucht Schulen in eurer Nähe und setzt Marker. Wie weit sind sie entfernt?',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Arbeit und Einkommen',
      text: 'Wer arbeitet, bekommt ein **Einkommen** (Lohn oder Gehalt). Es hängt z. B. von der **Ausbildung**, der **Branche**, der **Erfahrung** und der **Arbeitszeit** ab. Vom **Brutto**-Einkommen werden Steuern und Sozialversicherung abgezogen – übrig bleibt das **Netto**-Einkommen.',
      frage: 'Wofür zahlt man Sozialversicherung?',
      loesung: 'Für Krankenversicherung, Pensionsversicherung, Unfallversicherung und Arbeitslosenversicherung.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Arbeitslosigkeit in den Bundesländern',
      text: 'Wer Arbeit sucht und keine findet, ist **arbeitslos**. Die Karte zeigt die **Arbeitslosenquote** in den Bundesländern.',
      frage: 'In welchem Bundesland ist die Quote am höchsten? Warum könnte das so sein?',
      loesung: 'In Wien. Mögliche Gründe: In Großstädten suchen viele Menschen Arbeit, auch aus anderen Gegenden. Die Karte allein erklärt die Ursachen aber nicht.',
      ebenen: ['bl-arbeitslos'], ansicht: 'oesterreich' },
    { titel: 'Österreich in Europa',
      text: 'Die Karte vergleicht die **Arbeitslosenquote** in Europa.',
      frage: 'Liegt Österreich eher hoch oder eher niedrig?',
      ebenen: ['eu-arbeitslos'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Sich als Konsumentin oder Konsument schützen',
      text: 'Bei Problemen mit einem Kauf, einem Handyvertrag oder einem Abo helfen in Österreich z. B. die **Arbeiterkammer** und der **Verein für Konsumenteninformation (VKI)**.',
      frage: 'Was solltet ihr vor dem Abschluss eines Handyvertrags genau lesen?',
      loesung: 'Kosten pro Monat, Vertragsdauer, Kündigungsfrist, Zusatzkosten (z. B. im Ausland, für Zusatzdienste).',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Bildung, Arbeit und Einkommen',
    merktext: 'Nach der 8. Schulstufe kann man eine **AHS-Oberstufe**, eine **berufsbildende** Schule oder die **Polytechnische** Schule mit anschließender **Lehre** besuchen.\n\nDas **Einkommen** hängt von Ausbildung, Branche, Erfahrung und Arbeitszeit ab. Vom **Bruttoeinkommen** werden Steuern und Sozialversicherung abgezogen, es bleibt das **Nettoeinkommen**.\n\n**Arbeitslos** ist, wer Arbeit sucht und keine findet.',
    begriffe: [
      ['Lehre', 'Ausbildung im Betrieb und in der Berufsschule'],
      ['Arbeitslosenquote', 'Anteil der Arbeitslosen an allen Erwerbspersonen'],
    ],
    aufgabe: 'Welcher Bildungsweg interessiert dich? Schreibe zwei Gründe dazu.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Welcher Weg passt?', text: 'Vier erfundene Jugendliche erzählen. Verbinde jede Aussage mit einem passenden Bildungsweg.',
        paare: [['„Ich will gleich im Betrieb arbeiten und Geld verdienen.“', 'Polytechnische Schule, dann Lehre'], ['„Ich will Matura machen und zugleich Technik lernen.“', 'HTL'], ['„Mich interessiert Wirtschaft, und ich will die Matura.“', 'HAK'], ['„Ich weiß noch nicht, was ich werden will, und möchte später studieren.“', 'AHS-Oberstufe']] },
      { art: 'rechnen', titel: 'Brutto und netto', text: 'Ein erfundenes Beispiel: Auf einem Lohnzettel stehen 2 000 Euro brutto. Abgezogen werden 360 Euro Sozialversicherung und 140 Euro Lohnsteuer. a) Wie viel bleibt netto? b) Wofür wird die Sozialversicherung verwendet? Nenne zwei Beispiele.', linien: 3,
        loesung: 'a) 2 000 − 360 − 140 = 1 500 Euro netto · b) z. B. Krankenversicherung, Pensionsversicherung, Unfallversicherung, Arbeitslosenversicherung.' },
      { art: 'atlas', titel: 'Arbeitslosigkeit vergleichen', text: 'Öffne „Frei erkunden“, tippe Österreich an und klappe „Wirtschaft“ auf. Schreibe die Werte für „Arbeitslosigkeit“ und „Jugendarbeitslosigkeit“ auf. Tippe bei „Jugendarbeitslosigkeit“ auf „Karte“ und suche in Europa ein Land mit einem deutlich höheren Wert.', linien: 3,
        loesung: 'Eigene Lösung mit den Werten aus dem Steckbrief (mit Jahr). Auffällig: Die Jugendarbeitslosigkeit ist meist deutlich höher als die Arbeitslosigkeit insgesamt.' },
      { art: 'auswahl', titel: 'Handyvertrag-Check', text: 'Was solltest du vor der Unterschrift wissen? Kreuze die wichtigste Antwort an.',
        fragen: [['Wie lange bin ich gebunden?', ['die Farbe des Handys', 'die Vertragsdauer und die Kündigungsfrist', 'der Name des Verkäufers'], 1], ['Was kostet es wirklich?', ['nur der Preis im ersten Monat', 'die Kosten pro Monat und alle Zusatzkosten', 'der Preis der Hülle'], 1], ['Wer hilft bei Problemen mit einem Vertrag?', ['Arbeiterkammer und VKI', 'der Wetterdienst', 'die Bergrettung'], 0]] },
      { art: 'offen', titel: 'Wovon hängt das Einkommen ab?', stern: true, text: 'Zwei Menschen arbeiten gleich viele Stunden und verdienen trotzdem unterschiedlich. Nenne drei mögliche Gründe. Findest du alle Gründe gerecht?', linien: 4,
        loesung: 'Gründe: Ausbildung, Branche, Erfahrung (auch Verantwortung oder Arbeitszeiten). Dazu eine eigene Meinung mit Begründung.' },
    ],
  },
});
