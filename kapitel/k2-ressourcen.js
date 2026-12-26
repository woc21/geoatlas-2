// 2. Klasse – Kapitel: Ressourcen sind ungleich verteilt (Lehrplan GW 2023: 2.2). Texte selbst formuliert, Daten: Weltbank und EIA über die Themen „Wasser, Boden, Wald“ und „Welthandel“.
Geoatlas.kapitel({
  id: 'k2-ressourcen',
  klasse: 2,
  nr: 2,
  titel: 'Ressourcen der Erde',
  untertitel: 'Rohstoffe, Wasser und Wald – nicht überall gleich viel',
  lehrplan: ['2.2'],
  farbe: '#6d4c41',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was natürliche Ressourcen sind.',
    'Ich kann Beispiele für Rohstoffe nennen.',
    'Ich kann zeigen, dass Ressourcen auf der Erde ungleich verteilt sind.',
  ],

  ausThemen: { ressourcen: ['trinkwasser', 'waldanteil'], welthandel: ['engstellen'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Die Klasse zeigt mit den Fingern 1, 2 oder 3 für eine der drei Zahlen. Tippt die Zahl der Mehrheit an, dann „Auflösen“. In Schritt 2 legt jedes Kind einen Gegenstand aus der Schultasche auf den Tisch.\n\n**Mögliche Antworten:** „Holz für den Bleistift“, „Metall für die Schere“, „Plastik, das kommt aus Erdöl“, „Papier kommt auch vom Baum“.\n\n**Ohne Internet:** Die Zahl ist im Atlas gespeichert. Es fehlt nur das Satellitenbild.\n\n**Danach:** Station 4 zeigt den Wald in Europa. Dort genügt dann der Vergleich mit den Nachbarländern.',
    schritte: [
      { titel: 'Österreich von oben', text: 'Stellt euch Österreich aus dem Flugzeug vor. Teilt das Land in Gedanken in 100 gleich große Teile.',
        frage: 'Wie viele von 100 Teilen sind Wald: eher 10, eher 30 oder eher 50?',
        schaetzen: { ausEbene: 'waldanteil', land: 'AUT', auswahl: [10, 30, 50], einheit: 'von 100 Teilen', text: 'der Fläche Österreichs sind Wald ({jahr}). Das ist fast die Hälfte.' }, ansicht: 'oesterreich', grundkarte: 'satellit', markiere: ['AUT'] },
      { titel: 'Was steckt in eurer Schultasche?', text: 'Wald gibt uns Holz. Legt einen Gegenstand aus der Schultasche auf den Tisch.', ansicht: 'welt',
        frage: 'Woraus ist er gemacht? Und was davon kommt aus der Natur?' },
    ],
  },

  stationen: [
    { titel: 'Was sind Ressourcen?',
      text: '**Natürliche Ressourcen** sind alles, was die Natur uns gibt und was wir nutzen: Wasser, Boden, Wald, Luft – und **Rohstoffe** wie Erdöl, Erze (für Metalle), Sand, Kies und Salz.',
      aufgabe: 'Nehmt einen Gegenstand aus der Schultasche. Aus welchen Rohstoffen ist er gemacht?',
      loesung: 'Beispiel Bleistift: Holz (Wald), Grafit (Rohstoff aus dem Bergbau), Lack (oft aus Erdöl).',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Erdöl kommt von weit her',
      text: 'Manche Rohstoffe gibt es nur an wenigen Orten in großer Menge. Viel **Erdöl** wird zum Beispiel rund um den **Persischen Golf** gefördert. Es wird mit Tankschiffen durch schmale **Meerengen** in die ganze Welt gebracht.',
      frage: 'Was passiert, wenn so eine Meerenge gesperrt ist?',
      loesung: 'Schiffe müssen warten oder lange Umwege fahren. Waren werden knapp und oft teurer – auch bei uns.',
      ebenen: ['engstellen'], ansicht: { lon: 52, lat: 25, hoehe: 5000000 } },
    { titel: 'Sauberes Wasser',
      text: 'Österreich hat sehr viel **sauberes Wasser** aus Quellen und Grundwasser. In anderen Ländern haben viele Menschen keinen sicheren Zugang zu Trinkwasser.',
      frage: 'In welchen Gebieten der Welt haben viele Menschen kein sicheres Trinkwasser?',
      ebenen: ['trinkwasser'], ansicht: 'welt' },
    { titel: 'Wald',
      text: 'Wälder liefern **Holz**, speichern **CO₂**, schützen vor **Lawinen und Muren** und sind Lebensraum für Tiere. Österreich ist eines der waldreichsten Länder Europas.',
      frage: 'Welche Länder Europas haben besonders viel Wald?',
      ebenen: ['waldanteil'], ansicht: 'europa', markiere: ['AUT'] },
  ],

  heft: {
    ueberschrift: 'Natürliche Ressourcen',
    merktext: '**Natürliche Ressourcen** sind Dinge aus der Natur, die wir nutzen: Wasser, Boden, Wald und Luft. Auch **Rohstoffe** wie Erdöl, Erze und Sand gehören dazu. Aus ihnen wird etwas hergestellt.\n\nRessourcen sind auf der Erde **ungleich** verteilt. Deshalb werden sie oft weit transportiert.\n\nViele Ressourcen sind **begrenzt**. Wir müssen **sparsam** damit umgehen.',
    begriffe: [['Meerenge', 'schmale Wasserstraße zwischen zwei Landmassen']],
    aufgabe: 'Nimm einen Gegenstand aus deiner Schultasche. Schreibe auf, woraus er gemacht ist.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Woraus ist das gemacht?', text: 'Verbinde jeden Gegenstand mit dem Rohstoff, aus dem er vor allem besteht.',
        paare: [['Heft', 'Holz'], ['Plastikflasche', 'Erdöl'], ['Fensterglas', 'Sand'], ['Schere', 'Erz (für Metall)'], ['Speisesalz', 'Salz aus dem Bergwerk']] },
      { art: 'atlas', titel: 'Bodenschätze im Steckbrief', text: 'Öffne „Frei erkunden“. Tippe Österreich an und klappe „Naturraum“ auf. Schreibe drei Bodenschätze oder Naturgüter auf, die dort stehen. Tippe dann auf eines davon: Die Karte zeigt, für welche Länder es noch genannt wird. Nenne zwei.', linien: 3,
        loesung: 'Eigene Lösung. Für Österreich stehen im Steckbrief zum Beispiel Holz, Eisenerz, Salz und Wasserkraft. Die Karte zeigt die Länder, für die die Quelle dasselbe Stichwort nennt.' },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['Rohstoffe sind auf der Erde gleichmäßig verteilt.', false, 'Ressourcen sind ungleich verteilt. Manche gibt es nur an wenigen Orten in großer Menge.'], ['Viel Erdöl wird rund um den Persischen Golf gefördert.', true], ['Wälder schützen vor Lawinen und Muren.', true], ['Erdöl wächst nach, wenn man lange genug wartet.', false, 'Erdöl ist begrenzt. Was verbraucht ist, ist weg.']] },
      { art: 'reihenfolge', titel: 'Wenn eine Meerenge gesperrt ist', text: 'Was passiert der Reihe nach? Nummeriere.',
        schritte: ['Eine wichtige Meerenge wird gesperrt.', 'Die Tankschiffe müssen warten oder Umwege fahren.', 'Das Erdöl kommt später an und wird knapp.', 'Benzin und Heizöl werden teurer – auch bei uns.'] },
      { art: 'offen', titel: 'Zweites Leben', stern: true, text: 'Wähle einen Gegenstand, den du oft wegwirfst. Wie könnte man ihn noch einmal verwenden oder verwerten? Warum spart das Ressourcen?', linien: 4,
        loesung: 'Eigene Antwort, z. B. Glasflasche wieder befüllen oder zum Altglas geben: Dann braucht man weniger neuen Sand und weniger Energie.' },
    ],
  },
});
