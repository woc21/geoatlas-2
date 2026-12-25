// 2. Klasse – Kapitel: Berufe und Arbeitswelt (Lehrplan GW 2023: 2.4). Texte selbst formuliert, Daten: Weltbank/ILO über das Thema „Die drei Wirtschaftssektoren“.
Geoatlas.kapitel({
  id: 'k2-berufe',
  klasse: 2,
  nr: 4,
  titel: 'Berufe und die drei Wirtschaftssektoren',
  untertitel: 'Wer arbeitet wo – und womit?',
  lehrplan: ['2.4'],
  farbe: '#5e35b1',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Berufe den drei Wirtschaftssektoren zuordnen.',
    'Ich kann erklären, warum in Österreich die meisten Menschen im Dienstleistungssektor arbeiten.',
    'Ich kann Berufe aus meiner Umgebung beschreiben.',
  ],

  ausThemen: { wirtschaftssektoren: ['sektor-groesster', 'sektor-landwirtschaft', 'sektor-dienstleistungen'] },

  stationen: [
    { titel: 'Viele verschiedene Berufe',
      text: 'Es gibt tausende **Berufe**. Manche arbeiten draußen, manche im Büro, manche mit Maschinen, manche mit Menschen.',
      aufgabe: 'Fragt zu Hause nach: Welche Berufe haben eure Eltern, Großeltern oder Geschwister? Sammelt sie an der Tafel.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Drei Wirtschaftssektoren',
      text: 'Man ordnet die Arbeit in **drei Bereiche** (Sektoren):\n- **Primärer Sektor:** Rohstoffe gewinnen – Landwirtschaft, Forstwirtschaft, Fischerei, Bergbau\n- **Sekundärer Sektor:** etwas herstellen – Industrie, Handwerk, Bau\n- **Tertiärer Sektor:** Dienstleistungen – Handel, Schule, Krankenhaus, Verkehr, Tourismus',
      aufgabe: 'Ordnet die Berufe von der Tafel den drei Sektoren zu.',
      ebenen: ['sektor-groesster'], ansicht: 'welt' },
    { titel: 'Wo arbeiten die meisten Menschen?',
      text: 'Die Karte zeigt, in welchem Sektor in einem Land **die meisten Menschen** arbeiten.',
      frage: 'In welchem Sektor arbeiten in Österreich die meisten? Und in vielen Ländern Afrikas?',
      loesung: 'In Österreich im Dienstleistungssektor. In vielen Ländern Afrikas in der Landwirtschaft.',
      ebenen: ['sektor-groesster'], ansicht: 'welt', markiere: ['AUT'] },
    { titel: 'Dienstleistungen in Österreich',
      text: 'In Österreich arbeiten die meisten Menschen im **Dienstleistungssektor**: im Handel, in Schulen und Krankenhäusern, in Büros, im Tourismus.',
      frage: 'Warum arbeiten bei uns so wenige Menschen in der Landwirtschaft?',
      loesung: 'Maschinen erledigen viel Arbeit. Wenige Menschen können viel Nahrung erzeugen.',
      ebenen: ['sektor-dienstleistungen'], ansicht: 'europa', markiere: ['AUT'] },
  ],

  heft: {
    ueberschrift: 'Die drei Wirtschaftssektoren',
    merktext: 'Berufe kann man drei **Wirtschaftssektoren** zuordnen. In Österreich arbeiten die meisten Menschen im **tertiären Sektor** (Dienstleistungen).',
    tabelle: {
      kopf: ['Sektor', 'Was passiert?', 'Beispiele für Berufe'],
      zeilen: [
        ['primär', 'Rohstoffe gewinnen', 'Landwirtin, Förster, Fischer'],
        ['sekundär', 'Waren herstellen', 'Tischlerin, Mechatroniker, Maurerin'],
        ['tertiär', 'Dienstleistungen anbieten', 'Lehrerin, Verkäufer, Ärztin, Busfahrer'],
      ],
    },
    begriffe: [['Dienstleistung', 'Arbeit für andere Menschen, bei der kein Gegenstand hergestellt wird']],
    aufgabe: 'Welchen Beruf möchtest du später haben? Zu welchem Sektor gehört er?',
  },
});
