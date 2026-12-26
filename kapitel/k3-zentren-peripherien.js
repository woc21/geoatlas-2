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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Die Satellitenausschnitte (Wien, Lesachtal) wurden am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild 1 und Bild 2 nacheinander zeigen. Zu jedem Bild schreibt jedes Kind in Stichworten auf: Wie weit ist es von hier wohl ins Kino, ins Krankenhaus, in eine höhere Schule? Bei Schritt 3 stellen sich die Kinder auf eine Linie im Raum: links „lieber Bild 1“, rechts „lieber Bild 2“.\n\n**Mögliche Antworten:** Bild 1: „alles ums Eck“, „laut“, „viele Leute“. Bild 2: „ruhig“, „schöne Natur“, „man braucht ein Auto“.\n\n**Zu den Bildern:** Bild 1 zeigt das Zentrum von Wien, Bild 2 das Lesachtal in Kärnten.\n\n**Ohne Internet:** Zwei Fotos oder die Beschreibung „Großstadt“ und „abgelegenes Tal“ verwenden.\n\n**Danach:** Station 1 gibt den beiden Orten ihre Fachwörter.',
    schritte: [
      { titel: 'Ort 1', text: 'Hier wohnen sehr viele Menschen.', raetsel: true, grundkarte: 'satellit',
        frage: 'Wie weit ist es von hier ins Kino, ins Krankenhaus, in eine höhere Schule?', ansicht: { lon: 16.372, lat: 48.208, hoehe: 9000 } },
      { titel: 'Ort 2', text: 'Auch hier wohnen Menschen.', raetsel: true, grundkarte: 'satellit',
        frage: 'Und wie weit ist es von hier?', ansicht: { lon: 12.78, lat: 46.7, hoehe: 9000 }, flugdauer: 4 },
      { titel: 'Wo wärt ihr lieber 14?', text: 'Ort 1 ist das Zentrum von Wien. Ort 2 ist das Lesachtal in Kärnten.', aufloesung: true, ansicht: 'oesterreich',
        frage: 'Wo würdet ihr lieber wohnen? Was gibt es am einen Ort, das am anderen fehlt?' },
    ],
  },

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
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Mein Erreichbarkeits-Test', text: 'Wie lange brauchst du von zu Hause bis dorthin? Schätze die Minuten und schreibe das Verkehrsmittel dazu.',
        kopf: ['Ziel', 'Minuten', 'Verkehrsmittel'], zeilen: [['Supermarkt', '?eigene Antwort', '?eigene Antwort'], ['Ärztin oder Arzt', '?eigene Antwort', '?eigene Antwort'], ['Kino', '?eigene Antwort', '?eigene Antwort'], ['Krankenhaus', '?eigene Antwort', '?eigene Antwort'], ['höhere Schule (z. B. HTL, HAK)', '?eigene Antwort', '?eigene Antwort']] },
      { art: 'atlas', titel: 'Speckgürtel sichtbar machen', text: 'Öffne im Kapitel die Station „Der Speckgürtel“. Tippe Wien und vier Bezirke rund um Wien an. Schreibe auf, um wie viel Prozent sich die Einwohnerzahl verändert hat. Wächst das Umland schneller oder langsamer als Wien?', linien: 4,
        loesung: 'Eigene Lösung mit den Werten aus der Karte (Veränderung 2017 bis 2024). Viele Bezirke rund um Wien wachsen stark.' },
      { art: 'zuordnen', titel: 'Folgen des Pendelns', text: 'Verbinde jede Ursache mit ihrer Folge.',
        paare: [['Viele fahren täglich mit dem Auto in die Stadt.', 'Stau und Abgase auf den Einfahrtsstraßen'], ['Im Umland werden viele Einfamilienhäuser gebaut.', 'Felder und Wiesen werden verbaut.'], ['Eine neue Schnellbahn wird gebaut.', 'Mehr Menschen können ohne Auto pendeln.'], ['Viele arbeiten tageweise von zu Hause.', 'Es gibt weniger Fahrten in die Stadt.']] },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['Ein Zentrum bietet viele Arbeitsplätze, Schulen und Geschäfte.', true], ['In der Peripherie sind die Wege meist kürzer als im Zentrum.', false, 'In der Peripherie sind die Wege zu Schule, Arbeit und Ärztin meist weiter.'], ['Der Speckgürtel ist der Ring von Gemeinden rund um eine große Stadt.', true], ['Die Raumplanung legt fest, wie Flächen genutzt werden.', true]] },
      { art: 'zeichnen', titel: 'Raumplanerin, Raumplaner', stern: true, text: 'Zeichne einen einfachen Plan für einen neuen Ortsteil mit Wohnhäusern, einem Geschäft, einem Spielplatz, einer Bushaltestelle und einem Grünstreifen. Achte auf kurze Wege. Erkläre deine Farben in einer Legende.', hoehe: 9,
        loesung: 'Eigene Lösung. Gut ist ein Plan, in dem Geschäft, Haltestelle und Spielplatz von den Wohnhäusern zu Fuß erreichbar sind und Grünflächen frei bleiben.' },
    ],
  },
});
