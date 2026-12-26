// 4. Klasse – Kapitel: Grenzen der Belastbarkeit – Klimawandel und Artensterben (Lehrplan GW 2023: 4.2). Texte selbst formuliert, Daten: Weltbank über das Thema „Klimawandel und Energie“.
Geoatlas.kapitel({
  id: 'k4-klimawandel',
  klasse: 4,
  nr: 2,
  titel: 'Grenzen der Erde: Klimawandel und Artensterben',
  untertitel: 'Wie viel hält unser Planet aus?',
  lehrplan: ['4.2'],
  farbe: '#c62828',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die Ursachen des menschengemachten Klimawandels erklären.',
    'Ich kann Folgen des Klimawandels weltweit und in Österreich nennen.',
    'Ich kann erklären, was Artensterben bedeutet.',
    'Ich kann den Unterschied zwischen CO₂ gesamt und CO₂ pro Kopf erklären.',
  ],

  ausThemen: { 'klima-energie': ['co2', 'wald'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ (über die Schlussfrage) · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Zuerst eine Tonne anschaulich machen: etwa das Gewicht eines Kleinwagens. Die Klasse zeigt 1, 2 oder 3 Finger für eine der Zahlen. Mehrheit antippen, dann „Auflösen“. In Schritt 2 tippen Kinder Länder mit sehr hellen und sehr dunklen Farben an.\n\n**Mögliche Antworten:** „Durch Autos“, „durch Heizen“, „durch Fabriken“, „durch Flugzeuge“. Zur Schlussfrage: „Es wird wärmer“, „die Gletscher schmelzen“.\n\n**Bitte beachten:** CO₂ ist ein Gas, das man nicht sieht. Die Zahl ist ein Durchschnitt pro Person und enthält auch Industrie und Verkehr.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 1 nimmt die Schlussfrage auf: Wie viel hält die Erde aus?',
    schritte: [
      { titel: 'Unsichtbar, aber schwer', text: 'Beim Verbrennen von Benzin, Heizöl, Gas und Kohle entsteht das Gas CO₂. Man sieht es nicht. Aber man kann es wiegen.',
        frage: 'Wie viele Tonnen CO₂ verursacht ein Mensch in Österreich durchschnittlich in einem Jahr: eher 1, eher 6 oder eher 20 Tonnen?',
        schaetzen: { ausEbene: 'co2', land: 'AUT', auswahl: [1, 6, 20], einheit: 't', text: 'CO₂ pro Person und Jahr in Österreich ({jahr}).' }, ansicht: 'oesterreich', markiere: ['AUT'] },
      { titel: 'Und anderswo?', text: 'Die Farbe zeigt den CO₂-Ausstoß pro Person. Tippt Länder mit sehr heller und sehr dunkler Farbe an.', ebenen: ['co2'], ansicht: 'welt',
        frage: 'Wo ist der Wert viel höher, wo viel niedriger als in Österreich? Was macht so viel CO₂ mit der Erde?' },
    ],
  },

  stationen: [
    { titel: 'Belastungsgrenzen der Erde',
      text: 'Die Erde kann vieles ausgleichen – aber nicht unbegrenzt. Forscherinnen und Forscher beschreiben **Belastungsgrenzen**: Werden sie überschritten, können sich Natursysteme stark und dauerhaft verändern. Zwei besonders wichtige Bereiche sind das **Klima** und die **Artenvielfalt**.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Der menschengemachte Klimawandel',
      text: 'Seit Beginn der Industrialisierung verbrennen Menschen viel **Kohle, Erdöl und Erdgas**. Dadurch steigt der **CO₂-Gehalt** der Luft, der **Treibhauseffekt** wird stärker, und die Erde erwärmt sich.\n\nDie Karte zeigt den CO₂-Ausstoß **pro Person**.',
      frage: 'Ein Land mit sehr vielen Einwohnern kann insgesamt viel CO₂ ausstoßen, pro Person aber wenig. Warum ist es wichtig, beide Zahlen zu kennen?',
      loesung: 'Die Gesamtmenge zeigt, wie viel ein Land zum Problem beiträgt. Der Wert pro Kopf zeigt, wie viel ein durchschnittlicher Mensch dort verursacht – und ist fairer für Vergleiche.',
      ebenen: ['co2'], ansicht: 'welt' },
    { titel: 'Folgen in Österreich',
      text: 'In Österreich zeigt sich der Klimawandel z. B. durch:\n- **schmelzende Gletscher** in den Alpen\n- mehr **Hitzetage** und **Trockenheit**\n- mehr **Starkregen**, Muren und Hochwasser\n- **weniger Schnee** in tieferen Lagen',
      aufgabe: 'Fliegt zur Pasterze am Großglockner und schaut euch den Gletscher im Satellitenbild an.',
      ebenen: [], ansicht: { lon: 12.73, lat: 47.09, hoehe: 25000 }, grundkarte: 'satellit' },
    { titel: 'Artensterben',
      text: 'Viele Tier- und Pflanzenarten sind **bedroht**. Gründe sind z. B. **Zerstörung von Lebensräumen** (Rodung, Verbauung), **Klimawandel**, **Gifte** und **Überfischung**. Wälder sind besonders artenreich – und speichern CO₂.',
      frage: 'Warum betrifft das Artensterben auch uns Menschen?',
      loesung: 'Wir brauchen z. B. Insekten zum Bestäuben von Obst und Gemüse, gesunde Böden, sauberes Wasser und Wälder.',
      ebenen: ['wald'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Grenzen der Erde',
    merktext: 'Die Erde hat **Belastungsgrenzen**. Zwei besonders wichtige sind das Klima und die **Artenvielfalt**.\n\n**Klimawandel**: Durch das Verbrennen von Kohle, Erdöl und Erdgas steigt der CO₂-Gehalt der Luft. Die Erde wird wärmer. In Österreich schmelzen die **Gletscher**, und es gibt mehr Hitze, Trockenheit und **Starkregen**.\n\n**Artensterben**: Viele Tiere und Pflanzen verschwinden, weil ihre **Lebensräume** zerstört werden.',
    begriffe: [
      ['CO₂ pro Kopf', 'CO₂-Ausstoß eines Landes geteilt durch seine Einwohnerzahl'],
      ['Artenvielfalt', 'es gibt viele verschiedene Tiere und Pflanzen'],
      ['Gletscher', 'großes, langsam fließendes Eisfeld im Gebirge'],
    ],
    aufgabe: 'Welche Veränderung durch die Erwärmung hast du selbst schon bemerkt? Schreibe zwei Sätze.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'reihenfolge', titel: 'Vom Auspuff zum Gletscher', text: 'Bringe die Sätze in die richtige Reihenfolge.',
        schritte: ['Menschen verbrennen Kohle, Erdöl und Erdgas.', 'Dabei gelangt viel CO₂ in die Luft.', 'Der Treibhauseffekt wird stärker.', 'Die Erde erwärmt sich.', 'Gletscher schmelzen, Hitze und Starkregen nehmen zu.'] },
      { art: 'atlas', titel: 'Wer stößt wie viel aus?', text: 'Öffne „Frei erkunden“. Tippe nacheinander Österreich, China, Indien und die USA an und klappe „Mensch und Umwelt“ auf. Schreibe den CO₂-Ausstoß pro Kopf auf. Ordne die vier Länder vom höchsten zum niedrigsten Wert.', linien: 4,
        loesung: 'Eigene Lösung mit den vier Werten aus dem Steckbrief (mit Jahr), geordnet vom höchsten zum niedrigsten Wert.' },
      { art: 'rechnen', titel: 'Gesamt oder pro Kopf?', text: 'Ein erfundenes Beispiel: In Land A leben 10 Millionen Menschen. Sie stoßen zusammen 100 Millionen Tonnen CO₂ aus. In Land B leben 100 Millionen Menschen. Sie stoßen zusammen 200 Millionen Tonnen aus. a) Berechne den Ausstoß pro Kopf für beide Länder. b) Welches Land stößt insgesamt mehr aus, welches pro Kopf?', linien: 4,
        loesung: 'a) Land A: 100 : 10 = 10 Tonnen pro Kopf. Land B: 200 : 100 = 2 Tonnen pro Kopf · b) Insgesamt stößt Land B mehr aus, pro Kopf Land A.' },
      { art: 'tabelle', titel: 'Folgen in Österreich', text: 'Wen trifft welche Folge des Klimawandels? Trage ein passendes Beispiel ein.',
        kopf: ['Folge', 'Wen oder was trifft das? Wie?'], zeilen: [['weniger Schnee in tiefen Lagen', '?Skigebiete: kürzere Saison, mehr Kunstschnee'], ['Trockenheit', '?Landwirtschaft: geringere Ernten'], ['Starkregen', '?Orte in Tälern: Muren und Hochwasser'], ['mehr Hitzetage', '?ältere und kranke Menschen, Städte']] },
      { art: 'offen', titel: 'Brief aus der Zukunft', stern: true, text: 'Es ist das Jahr 2060. Schreibe einem Kind von heute einen kurzen Brief: Was hat sich in deinem Ort durch den Klimawandel verändert? Was haben die Menschen dagegen getan?', linien: 6,
        loesung: 'Eigene Antwort. Sie soll mindestens eine Veränderung (z. B. Hitze, weniger Schnee, Starkregen) und eine Maßnahme (z. B. Bäume in der Stadt, öffentlicher Verkehr, erneuerbare Energie) nennen.' },
    ],
  },
});
