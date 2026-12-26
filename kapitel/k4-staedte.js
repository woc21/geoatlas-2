// 4. Klasse – Kapitel: Städte und Ballungsräume (Lehrplan GW 2023: 4.8). Texte selbst formuliert, Daten: Weltbank und Natural Earth über das Thema „Bevölkerung und Städte“.
Geoatlas.kapitel({
  id: 'k4-staedte',
  klasse: 4,
  nr: 8,
  titel: 'Städte und Ballungsräume',
  untertitel: 'Warum Städte wachsen – und was das bedeutet',
  lehrplan: ['4.8'],
  farbe: '#4527a0',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, warum Menschen in Städte ziehen.',
    'Ich kann Megastädte zeigen und ihre Herausforderungen nennen.',
    'Ich kann Stadtteile im Satellitenbild unterscheiden.',
  ],

  ausThemen: { bevoelkerung: ['stadt', 'grossstaedte'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (Tokio) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Bild zeigen. Zwei Kinder versuchen nacheinander, den Rand der Stadt mit dem Finger nachzufahren. Die Klasse ruft „Stopp“, wenn sie glaubt, dass die Stadt dort endet. Dann raten alle, welche Stadt es ist. In Schritt 2 zeigt die Klasse 1, 2 oder 3 Finger, Mehrheit antippen, „Auflösen“.\n\n**Mögliche Antworten:** „New York“, „Shanghai“, „Tokio“. „Man findet kein Ende.“\n\n**Zum Bild:** Der Ballungsraum Tokio in Japan, einer der größten der Erde. Die graue Fläche ist dicht verbaut, die Stadt geht ohne sichtbare Grenze in die Nachbarstädte über.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann mit Schritt 2 beginnen; die Zahl ist im Atlas gespeichert.\n\n**Danach:** Station 1 zeigt den Anteil der Stadtbevölkerung für alle Länder.',
    schritte: [
      { titel: 'Wo hört die Stadt auf?', text: 'Alles Graue in diesem Bild ist verbaut: Häuser, Straßen, Fabriken, Häfen.', raetsel: true, grundkarte: 'satellit',
        frage: 'Wo endet diese Stadt? Fahrt den Rand mit dem Finger nach. Welche Stadt könnte das sein?', loesung: 'Das ist der Ballungsraum **Tokio** in Japan. Er ist einer der größten der Erde. Viele Städte sind hier zusammengewachsen.',
        ansicht: { lon: 139.7, lat: 35.65, hoehe: 220000 }, flugdauer: 4 },
      { titel: 'Stadt oder Land?', text: 'Auch in Österreich wohnen viele Menschen in Städten. Stellt euch 100 Menschen aus Österreich vor.',
        frage: 'Wie viele davon leben in einer Stadt: etwa 30, etwa 50 oder etwa 70?',
        schaetzen: { ausEbene: 'stadt', land: 'AUT', auswahl: [30, 50, 70], einheit: '%', text: 'der Menschen in Österreich leben in Städten ({jahr}).' }, ansicht: 'oesterreich', markiere: ['AUT'] },
    ],
  },

  stationen: [
    { titel: 'Die Welt wird städtisch',
      text: 'Heute lebt **mehr als die Hälfte** der Menschen in Städten – und der Anteil steigt. Die Karte zeigt den Anteil der Stadtbevölkerung.',
      frage: 'Warum ziehen Menschen vom Land in die Stadt?',
      loesung: 'Hoffnung auf Arbeit, bessere Schulen und Krankenhäuser, Freizeitangebote. Auf dem Land fehlen oft Arbeitsplätze.',
      ebenen: ['stadt'], ansicht: 'welt' },
    { titel: 'Megastädte',
      text: 'Ballungsräume mit über **10 Millionen** Menschen heißen **Megastädte**. Viele liegen in **Asien**, aber auch in Afrika und Amerika.',
      aufgabe: 'Tippt auf drei Megastädte auf verschiedenen Kontinenten.',
      ebenen: ['grossstaedte'], ansicht: 'welt' },
    { titel: 'Eine Stadt von oben',
      text: 'In einer Stadt gibt es verschiedene Viertel: das **Zentrum** mit Geschäften und Büros, **Wohngebiete**, **Industriegebiete**, Parks und Verkehrsflächen.',
      aufgabe: 'Zoomt im Satellitenbild über Wien. Findet das Zentrum, ein Wohngebiet, ein Industriegebiet und einen großen Park.',
      ebenen: [], ansicht: { lon: 16.37, lat: 48.21, hoehe: 30000 }, grundkarte: 'satellit' },
    { titel: 'Herausforderungen',
      text: 'Schnell wachsende Städte haben oft Probleme: zu wenig **Wohnungen**, **Staus**, **Luftverschmutzung**, fehlende **Wasser- und Abwasserleitungen**. Am Stadtrand entstehen manchmal **informelle Siedlungen** (Slums).',
      frage: 'Was könnte eine Stadt tun, damit sie lebenswert bleibt?',
      loesung: 'Öffentlichen Verkehr ausbauen, leistbare Wohnungen bauen, Grünflächen schützen, Wasser- und Abwassernetze erweitern.',
      ebenen: ['grossstaedte', 'stadt'], ansicht: 'asien' },
  ],

  heft: {
    ueberschrift: 'Städte und Ballungsräume',
    merktext: 'Mehr als die **Hälfte** der Menschen lebt in Städten. Viele ziehen dorthin wegen **Arbeit**, Bildung und Gesundheitsversorgung.\n\n**Megastädte** haben über 10 Millionen Einwohnerinnen und Einwohner. Die meisten liegen in **Asien**.\n\nProbleme schnell wachsender Städte sind **Wohnungsmangel**, Verkehr und **Luftverschmutzung**.',
    begriffe: [
      ['Verstädterung', 'immer mehr Menschen leben in Städten'],
      ['Ballungsraum', 'großes, dicht besiedeltes Gebiet um eine Stadt'],
      ['informelle Siedlung', 'ohne Genehmigung gebautes Wohnviertel, oft ohne Wasser und Strom'],
    ],
    skizze: 'Zeichne einen einfachen Stadtplan mit Zentrum, Wohngebiet, Industriegebiet, Park und Hauptstraßen. Mach eine Legende.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Hin und weg', text: 'Was zieht Menschen in die Stadt? Was drängt sie vom Land weg? Ordne ein: fehlende Arbeitsplätze · höhere Schulen · weite Wege zur Ärztin · Krankenhäuser · viele Berufe zur Auswahl · wenige Freizeitangebote.',
        kopf: ['Das drängt vom Land weg', 'Das zieht in die Stadt'], zeilen: [['?fehlende Arbeitsplätze', '?viele Berufe zur Auswahl'], ['?weite Wege zur Ärztin', '?Krankenhäuser'], ['?wenige Freizeitangebote', '?höhere Schulen']] },
      { art: 'atlas', titel: 'Megastädte suchen', text: 'Öffne im Kapitel die Station „Megastädte“. Tippe auf fünf Punkte auf mindestens drei Kontinenten. Schreibe Stadt, Land und Kontinent auf. Auf welchem Kontinent liegen die meisten Punkte?', linien: 5,
        loesung: 'Eigene Lösung mit fünf Ballungsräumen, z. B. Tokio (Japan, Asien), Mumbai (Indien, Asien), Mexiko-Stadt (Mexiko, Amerika), New York City (USA, Amerika). Die meisten Punkte liegen in Asien.' },
      { art: 'zeichnen', titel: 'Stadt im Querschnitt', text: 'Zeichne eine Stadt von der Seite: links das Umland, in der Mitte das Zentrum, rechts ein Industriegebiet. Wo sind die Häuser am höchsten? Beschrifte Zentrum, Wohngebiet, Industriegebiet und Park.', hoehe: 7,
        loesung: 'Eigene Zeichnung. Die höchsten Gebäude stehen meist im Zentrum, zum Rand hin werden die Häuser niedriger. Industrie liegt oft am Rand an Bahn oder Straße.' },
      { art: 'zuordnen', titel: 'Problem und Lösung', text: 'Verbinde jedes Problem einer wachsenden Stadt mit einer möglichen Lösung.',
        paare: [['Stau', 'U-Bahn, Busse und Radwege ausbauen'], ['Wohnungsmangel', 'leistbare Wohnungen bauen'], ['Luftverschmutzung', 'weniger Autos, mehr Bäume und Parks'], ['fehlende Wasserleitungen', 'Wasser- und Abwassernetz erweitern']] },
      { art: 'offen', titel: 'Meine lebenswerte Stadt', stern: true, text: 'Was macht eine Stadt für Jugendliche lebenswert? Nenne drei Dinge und erkläre, welches dir am wichtigsten ist.', linien: 4,
        loesung: 'Eigene Antwort, z. B. Treffpunkte und Sportplätze, sichere Radwege, gute Öffi-Verbindungen am Abend, Grünflächen.' },
    ],
  },
});
