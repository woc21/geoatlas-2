// 4. Klasse – Kapitel: Bevölkerung der Welt (Lehrplan GW 2023: 4.7). Texte selbst formuliert, Daten: Weltbank über das Thema „Bevölkerung und Städte“.
Geoatlas.kapitel({
  id: 'k4-bevoelkerung',
  klasse: 4,
  nr: 7,
  titel: 'Die Weltbevölkerung',
  untertitel: 'Wo Menschen leben und wie sich die Bevölkerung verändert',
  lehrplan: ['4.7'],
  farbe: '#6a1b9a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann zeigen, wo auf der Erde viele und wo wenige Menschen leben.',
    'Ich kann erklären, warum die Bevölkerung in manchen Ländern wächst und in anderen schrumpft.',
    'Ich kann „junge“ und „alte“ Länder unterscheiden.',
  ],

  ausThemen: { bevoelkerung: ['dichte', 'wachstum', 'geburten', 'jung'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ (über die Schlussfrage; die Zahl selbst gehört zu Station 4) · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Zuerst zeigen, wo Niger liegt. Die Klasse zeigt 1, 2 oder 3 Finger für eine der Zahlen. Mehrheit antippen, dann „Auflösen“. Anschaulich machen: Fast jeder zweite Mensch dort ist ein Kind unter 15. In Schritt 2 tippen Kinder Österreich und weitere Länder an.\n\n**Mögliche Antworten:** „Dort gibt es viele Kinder“, „man braucht viele Schulen“, „bei uns gibt es mehr alte Leute“.\n\n**Bitte beachten:** Sachlich bleiben. Viele Kinder oder wenige Kinder sind weder gut noch schlecht. Kinder mit Wurzeln in den genannten Ländern nicht als Fachleute befragen.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 1 nimmt die Schlussfrage auf: Wo leben viele, wo wenige Menschen?',
    schritte: [
      { titel: 'Ein junges Land', text: 'Niger liegt in Afrika, am Südrand der Sahara. Stellt euch 100 Menschen aus Niger vor.',
        frage: 'Wie viele davon sind jünger als 15 Jahre: etwa 15, etwa 30 oder etwa 45?',
        schaetzen: { ausEbene: 'jung', land: 'NER', auswahl: [15, 30, 45], einheit: '%', text: 'der Menschen in Niger sind jünger als 15 Jahre ({jahr}).' }, ansicht: 'afrika', markiere: ['NER'] },
      { titel: 'Und bei uns?', text: 'Die Farbe zeigt, wie groß der Anteil der Kinder unter 15 Jahren ist. Tippt Österreich und drei andere Länder an.', ebenen: ['jung'], ansicht: 'welt', markiere: ['AUT', 'NER'],
        frage: 'Wie groß ist der Unterschied zu Österreich? Und wo auf der Erde leben überhaupt die meisten Menschen?' },
    ],
  },

  stationen: [
    { titel: 'Über 8 Milliarden Menschen',
      text: 'Auf der Erde leben heute **über 8 Milliarden** Menschen. Sie sind sehr **ungleich verteilt**: viele in Süd- und Ostasien, wenige in Wüsten, im Hochgebirge und im hohen Norden.',
      frage: 'Welche natürlichen Bedingungen machen einen Raum dünn besiedelt?',
      loesung: 'Kälte, Trockenheit, große Höhe, steile Berge, dichter Regenwald.',
      ebenen: ['dichte'], ansicht: 'welt' },
    { titel: 'Wachsende und schrumpfende Bevölkerung',
      text: 'Die Karte zeigt, wie stark die Bevölkerung in einem Jahr **wächst** oder **schrumpft**. Das hängt von **Geburten**, **Sterbefällen** und **Wanderung** ab.',
      frage: 'Wo wächst die Bevölkerung besonders stark?',
      loesung: 'Vor allem in vielen Ländern Afrikas und in Teilen Westasiens.',
      ebenen: ['wachstum'], ansicht: 'welt' },
    { titel: 'Wie viele Kinder?',
      text: 'Die **Kinderzahl je Frau** gibt an, wie viele Kinder eine Frau durchschnittlich bekommt. Sie ist z. B. hoch, wo Kinder bei der Arbeit helfen und im Alter versorgen, und niedriger, wo Frauen lange Ausbildung haben und es Pensionen gibt.',
      frage: 'Vergleicht Europa mit Afrika. Was fällt auf?',
      ebenen: ['geburten'], ansicht: 'welt' },
    { titel: 'Junge und alte Länder',
      text: 'In manchen Ländern ist fast die Hälfte der Menschen **unter 15 Jahre** alt. In anderen, z. B. in Europa und Japan, gibt es viele **ältere** Menschen.',
      frage: 'Was braucht ein Land mit sehr vielen Kindern? Was ein Land mit vielen alten Menschen?',
      loesung: 'Viele Kinder: Schulen, Ausbildung, später Arbeitsplätze. Viele Ältere: Pflege, Gesundheitsversorgung, Pensionen.',
      ebenen: ['jung'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Die Weltbevölkerung',
    merktext: 'Auf der Erde leben über **8 Milliarden** Menschen. Sie sind **ungleich** verteilt.\n\nDie Bevölkerung verändert sich durch **Geburten**, **Sterbefälle** und Wanderung. In vielen Ländern **Afrikas** wächst sie stark, in manchen Ländern Europas schrumpft sie.\n\nEs gibt **junge** Länder mit vielen Kindern und alte Länder mit vielen älteren Menschen.',
    begriffe: [
      ['Kinderzahl je Frau', 'wie viele Kinder eine Frau im Durchschnitt bekommt'],
      ['Migration', 'Wanderung von Menschen, z. B. in ein anderes Land'],
    ],
    aufgabe: 'Was braucht ein Land mit sehr vielen Kindern? Schreibe zwei Dinge auf.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'atlas', titel: 'Zwei Länder im Vergleich', text: 'Öffne „Frei erkunden“. Tippe Österreich und Niger an und klappe „Bevölkerung und Gesellschaft“ auf. Trage die Werte ein.', linien: 2,
        loesung: 'Werte laut Steckbrief (mit Jahr): Kinder je Frau, Medianalter, Kinder und Jugendliche (0–14 Jahre), Lebenserwartung. Niger hat deutlich mehr Kinder je Frau und ein viel niedrigeres Medianalter als Österreich.' },
      { art: 'tabelle', titel: 'Meine Vergleichstabelle', text: 'Übertrage die Werte aus dem Geoatlas in die Tabelle.',
        kopf: ['', 'Österreich', 'Niger'], zeilen: [['Kinder je Frau', '?Wert laut Steckbrief', '?Wert laut Steckbrief'], ['Medianalter', '?Wert laut Steckbrief', '?Wert laut Steckbrief'], ['Kinder und Jugendliche (0–14 Jahre)', '?Wert laut Steckbrief', '?Wert laut Steckbrief'], ['Lebenserwartung', '?Wert laut Steckbrief', '?Wert laut Steckbrief']] },
      { art: 'rechnen', titel: 'Wachsen oder schrumpfen?', text: 'Ein erfundenes Beispiel: In einem Land kommen in einem Jahr auf 1 000 Menschen 30 Geburten und 10 Sterbefälle. Zu- und Wegzug sind gleich groß. a) Um wie viele Menschen wächst die Bevölkerung je 1 000? b) Wie viel Prozent sind das?', linien: 3,
        loesung: 'a) 30 − 10 = 20 Menschen je 1 000 · b) 20 von 1 000 = 2 Prozent.' },
      { art: 'zuordnen', titel: 'Warum hier viele, dort wenige?', text: 'Verbinde jeden Raum mit dem Grund für die dichte oder dünne Besiedlung.',
        paare: [['Sahara', 'zu trocken'], ['Himalaya', 'zu hoch und zu steil'], ['Norden Kanadas', 'zu kalt'], ['Flussebenen in Süd- und Ostasien', 'fruchtbarer Boden und genug Wasser']] },
      { art: 'offen', titel: 'Jung und alt', stern: true, text: 'In einem Land ist fast die Hälfte der Menschen jünger als 15 Jahre. In einem anderen Land ist jeder Fünfte älter als 65. Schreibe für jedes Land zwei Aufgaben auf, die die Regierung lösen muss.', linien: 5,
        loesung: 'Junges Land: genug Schulen und Lehrkräfte, später Ausbildungs- und Arbeitsplätze. Altes Land: Pflege und Gesundheitsversorgung, Pensionen finanzieren.' },
    ],
  },
});
