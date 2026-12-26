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

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Die Klasse stellt sich in drei Ecken zu den drei Zahlen. Tippt die Zahl der größten Gruppe an, dann „Auflösen“. In Schritt 2 tippen Kinder Länder mit ganz anderer Farbe an.\n\n**Mögliche Antworten:** „Bei uns machen das Maschinen“, „in Afrika arbeiten viel mehr am Feld“, „die anderen arbeiten im Büro, im Geschäft, in der Fabrik“.\n\n**Bitte beachten:** Die Zahl ist eine Schätzung der Weltbank und der ILO, keine Zählung.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 3 und 4 zeigen ähnliche Karten. Dort genügt ein kurzer Blick.',
    schritte: [
      { titel: '100 Menschen bei der Arbeit', text: 'Stellt euch 100 Menschen vor, die in Österreich arbeiten.',
        frage: 'Wie viele von ihnen arbeiten in der Land- und Forstwirtschaft: eher 3, eher 15 oder eher 40?',
        schaetzen: { ausEbene: 'sektor-landwirtschaft', land: 'AUT', auswahl: [3, 15, 40], einheit: 'von 100', text: 'Beschäftigten in Österreich arbeiten in Land- und Forstwirtschaft und Fischerei ({jahr}, Schätzung).' }, ansicht: 'oesterreich', markiere: ['AUT'] },
      { titel: 'Und anderswo?', text: 'Die Farbe zeigt, wie viele Menschen in der Landwirtschaft arbeiten. Tippt Länder mit anderer Farbe an.', ebenen: ['sektor-landwirtschaft'], ansicht: 'welt', markiere: ['AUT'],
        frage: 'Wo ist es ganz anders als bei uns? Und was arbeiten bei uns alle anderen?' },
    ],
  },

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
    merktext: 'Berufe kann man drei **Wirtschaftssektoren** zuordnen.\n\nIn Österreich arbeiten die meisten Menschen im dritten Sektor. In der Landwirtschaft sind es bei uns nur wenige, weil **Maschinen** viel Arbeit erledigen. In vielen Ländern **Afrikas** arbeiten die meisten Menschen in der Landwirtschaft.',
    tabelle: {
      kopf: ['Sektor', 'Was passiert?', 'Beispiele für Berufe'],
      zeilen: [
        ['1. **primär**', '**Rohstoffe** gewinnen', 'Landwirtin, Förster, Fischer'],
        ['2. **sekundär**', '**Waren** herstellen', 'Tischlerin, Mechatroniker, Maurerin'],
        ['3. **tertiär**', '**Dienstleistungen** anbieten', 'Lehrerin, Verkäufer, Ärztin, Busfahrer'],
      ],
    },
    begriffe: [['Dienstleistungen', 'Arbeiten für andere Menschen, bei denen kein Gegenstand hergestellt wird']],
    aufgabe: 'Welchen Beruf möchtest du später haben? Zu welchem Sektor gehört er?',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Welcher Sektor?', text: 'Ordne die Berufe ein: Bäuerin · Koch · Maurer · Fischer · Krankenpfleger · Tischlerin · Försterin · Friseurin · Schweißer.',
        kopf: ['primär: Rohstoffe gewinnen', 'sekundär: Waren herstellen', 'tertiär: Dienstleistungen'], zeilen: [['?Bäuerin', '?Maurer', '?Koch'], ['?Fischer', '?Tischlerin', '?Krankenpfleger'], ['?Försterin', '?Schweißer', '?Friseurin']] },
      { art: 'reihenfolge', titel: 'Vom Baum zum Tisch', text: 'Drei Sektoren arbeiten zusammen. Nummeriere die Schritte.',
        schritte: ['Ein Forstarbeiter fällt einen Baum.', 'Das Sägewerk schneidet den Stamm zu Brettern.', 'Eine Tischlerin baut aus den Brettern einen Tisch.', 'Ein Lkw-Fahrer bringt den Tisch ins Möbelhaus.', 'Eine Verkäuferin verkauft den Tisch.'] },
      { art: 'atlas', titel: 'Drei Länder, drei Balken', text: 'Öffne „Frei erkunden“. Tippe Österreich an: Unter dem Namen siehst du den Balken „Beschäftigte nach Wirtschaftssektoren“. Suche dann ein Land in Afrika und eines in Asien. In welchem Sektor arbeiten dort jeweils die meisten Menschen?', linien: 3,
        loesung: 'Eigene Lösung mit zwei Ländern. Österreich: die meisten im Dienstleistungssektor. In vielen Ländern Afrikas arbeiten die meisten in der Landwirtschaft.' },
      { art: 'offen', titel: 'Interview', text: 'Frage eine erwachsene Person nach ihrem Beruf. Schreibe auf: Wie heißt der Beruf? Was tut die Person den ganzen Tag? Zu welchem Sektor gehört der Beruf?', linien: 4,
        loesung: 'Eigene Antwort mit Beruf, zwei bis drei Tätigkeiten und dem passenden Sektor.' },
      { art: 'offen', titel: 'Blick in die Zukunft', stern: true, text: 'Früher haben viel mehr Menschen am Feld gearbeitet. Heute erledigen Maschinen vieles. Welche Arbeit könnten in Zukunft Maschinen oder Computer übernehmen? Welche nicht? Begründe.', linien: 4,
        loesung: 'Eigene Antwort, z. B. Kassen im Geschäft werden zu Selbstbedienungskassen; Pflege, Unterricht oder Handwerk beim Kunden brauchen weiter Menschen.' },
    ],
  },
});
