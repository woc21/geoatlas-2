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
});
