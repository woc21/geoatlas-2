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
});
