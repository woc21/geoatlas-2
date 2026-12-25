// 3. Klasse – Kapitel: Zentren und Peripherien, Raumplanung (Lehrplan GW 2023: 3.15, 3.16, 3.17). Texte selbst formuliert, Daten: Eurostat/Statistik Austria über das Thema „Zentren und Peripherien in Österreich“.
Geoatlas.kapitel({
  id: 'k3-zentren-peripherien',
  klasse: 3,
  nr: 10,
  titel: 'Zentren und Peripherien',
  untertitel: 'Leben in der Stadt, im Speckgürtel und in abgelegenen Regionen',
  lehrplan: ['3.15', '3.16', '3.17'],
  farbe: '#fb8c00',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was ein Zentrum und was eine Peripherie ist.',
    'Ich kann Zentren und Peripherien in Österreich auf der Karte zeigen.',
    'Ich kann das Leben in Zentrum und Peripherie vergleichen.',
    'Ich kann erklären, wozu Raumplanung da ist.',
  ],

  ausThemen: { 'zentren-peripherien': ['bez-dichte', 'bez-veraenderung', 'bez-typ', 'bez-hauptstaedte'] },

  stationen: [
    { titel: 'Zentrum und Peripherie',
      text: 'Ein **Zentrum** bietet viel: Arbeitsplätze, Schulen, Krankenhäuser, Geschäfte, Kultur. Eine **Peripherie** liegt am Rand, weiter weg von diesen Angeboten.\n\nDie Karte zeigt Städte mit eigenem Statut und die Landeshauptstädte.',
      frage: 'Ist euer Schulort eher ein Zentrum oder eher Peripherie? Woran erkennt ihr das?',
      ebenen: ['bez-typ', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Der Speckgürtel',
      text: 'Rund um große Städte wachsen die Gemeinden stark: Viele Menschen wohnen im Grünen und **pendeln** in die Stadt. Diesen Ring nennt man **Speckgürtel**.',
      frage: 'Welche Probleme entstehen, wenn viele Menschen täglich mit dem Auto in die Stadt pendeln?',
      loesung: 'Staus, Lärm, Abgase, Parkplatzmangel, Bodenverbrauch durch Siedlungen und Straßen.',
      ebenen: ['bez-veraenderung', 'bez-hauptstaedte'], ansicht: { lon: 15.9, lat: 47.9, hoehe: 420000 } },
    { titel: 'Zwei Lebensräume im Vergleich',
      text: 'Vergleicht im Satellitenbild eine Großstadt und ein abgelegenes Alpental.',
      frage: 'Welche Vor- und Nachteile hat das Leben in der Peripherie?',
      loesung: 'Vorteile: Natur, Ruhe, mehr Platz, oft günstigeres Wohnen. Nachteile: weite Wege zu Schule, Arbeit, Ärztin; weniger öffentlicher Verkehr.',
      ebenen: ['bez-dichte'], ansicht: { lon: 14.6, lat: 46.95, hoehe: 260000 }, grundkarte: 'satellit' },
    { titel: 'Raumplanung',
      text: 'Die **Raumplanung** legt fest, wo gewohnt, gearbeitet, eingekauft und erholt wird – und wo Natur und Felder geschützt bleiben. Dafür gibt es z. B. **Flächenwidmungspläne** der Gemeinden.',
      aufgabe: 'Schaut euch euren Schulort im Satellitenbild an. Wo ist Wohngebiet, wo Gewerbe, wo Grünland? Wo würdet ihr einen neuen Spielplatz bauen?',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'satellit' },
  ],

  heft: {
    ueberschrift: 'Zentren und Peripherien',
    merktext: 'Ein **Zentrum** bietet viele Arbeitsplätze, Schulen, Geschäfte und Einrichtungen. Eine **Peripherie** liegt am Rand und hat weniger Angebote.\n\nRund um große Städte liegt der **Speckgürtel**: Hier wohnen viele Menschen, die in die Stadt **pendeln**.\n\nDie **Raumplanung** regelt, wie Flächen genutzt werden.',
    tabelle: {
      kopf: ['', 'Zentrum', 'Peripherie'],
      zeilen: [
        ['Vorteile', 'kurze Wege, viele Angebote, Arbeitsplätze', '**Natur**, Ruhe, Platz'],
        ['Nachteile', 'Verkehr, **Lärm**, teure Wohnungen', 'weite Wege, weniger Angebote'],
      ],
    },
    begriffe: [
      ['pendeln', 'zwischen Wohnort und Arbeitsort hin- und herfahren'],
      ['Flächenwidmungsplan', 'Plan der Gemeinde, wofür jede Fläche genutzt werden darf'],
    ],
    aufgabe: 'Ist dein Wohnort eher Zentrum oder Peripherie? Begründe.',
  },
});
