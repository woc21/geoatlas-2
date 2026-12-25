// 1. Klasse – Kapitel: Klimawandel – Grundlagen und Ernährung (Lehrplan GW 2023: 1.9, 1.10). Texte selbst formuliert, Daten: Weltbank über die Themen „Klimawandel und Energie“ und „Ernährung“.
Geoatlas.kapitel({
  id: 'k1-klimawandel',
  klasse: 1,
  nr: 8,
  titel: 'Das Klima verändert sich',
  untertitel: 'Was der Klimawandel ist – und was er mit unserem Essen zu tun hat',
  lehrplan: ['1.9', '1.10'],
  farbe: '#f4511e',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Wetter und Klima unterscheiden.',
    'Ich kann den Treibhauseffekt einfach erklären.',
    'Ich kann Folgen des Klimawandels für die Landwirtschaft nennen.',
    'Ich kann sagen, was ich selbst tun kann.',
  ],

  ausThemen: { 'klima-energie': ['co2', 'wald'], ernaehrung: ['hunger'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Zu jedem Bild nennt jedes Kind seiner Nachbarin oder seinem Nachbarn drei Dinge für den Koffer. Danach zwei oder drei Antworten laut sammeln. In Schritt 3 nur sammeln, nicht erklären.\n\n**Mögliche Antworten:** „Sonnencreme und Wasser“, „eine dicke Jacke“, „Das weiß man doch, dort ist es immer so“. Die letzte Antwort führt genau zu Station 1.\n\n**Zu den Bildern:** Schritt 1 zeigt die Sahara, Schritt 2 die Antarktis.\n\n**Ohne Internet:** Das Satellitenbild fehlt dann. In diesem Fall „Überspringen“.\n\n**Danach:** Station 1 gibt der Antwort aus Schritt 3 einen Namen. Dort genügt das Beispiel aus Graz.',
    schritte: [
      { titel: 'Koffer packen, Teil 1', text: 'Ihr reist morgen an diesen Ort.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was kommt in den Koffer? Nennt drei Dinge.', ansicht: { lon: 10, lat: 25, hoehe: 1500000 } },
      { titel: 'Koffer packen, Teil 2', text: 'Danach geht die Reise hierher.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was müsst ihr umpacken? Warum?', ansicht: { lon: 0, lat: -80, hoehe: 3000000 }, flugdauer: 4 },
      { titel: 'Woher wisst ihr das?', text: 'Niemand von euch hat nachgeschaut, wie es dort heute draußen ist.', ansicht: 'welt',
        frage: 'Warum konntet ihr trotzdem den richtigen Koffer packen?' },
    ],
  },

  stationen: [
    { titel: 'Wetter oder Klima?',
      text: 'Das **Wetter** ist, wie es heute draußen ist: sonnig, regnerisch, kalt. Es ändert sich oft.\n\nDas **Klima** ist das Wetter, wie es an einem Ort **über viele Jahre** im Durchschnitt ist.',
      frage: '„Morgen regnet es in Graz.“ – Ist das Wetter oder Klima?',
      loesung: 'Wetter. Klima wäre z. B.: „In Graz ist es im Sommer meist warm.“',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Der Treibhauseffekt',
      text: 'Die Erde ist von **Luft** umgeben. Gase in der Luft halten Wärme fest – wie das Glas eines Glashauses. Das ist gut, sonst wäre es auf der Erde eiskalt.\n\nWenn Menschen **Kohle, Erdöl und Erdgas** verbrennen, kommt mehr **CO₂** in die Luft. Dann bleibt mehr Wärme auf der Erde: Es wird wärmer. Das ist der **Klimawandel**.',
      frage: 'Wo verbrennen wir im Alltag Erdöl, Erdgas oder Kohle?',
      loesung: 'Zum Beispiel beim Autofahren (Benzin, Diesel), beim Heizen mit Öl oder Gas, beim Fliegen, bei manchen Kraftwerken für Strom.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Wer stößt viel CO₂ aus?',
      text: 'Die Karte zeigt, wie viel CO₂ **pro Person** in einem Land ausgestoßen wird. Menschen in reichen Ländern verursachen meist viel mehr als Menschen in armen Ländern.',
      frage: 'Vergleicht Österreich mit Ländern in Afrika. Was fällt auf?',
      ebenen: ['co2'], ansicht: 'welt', markiere: ['AUT'] },
    { titel: 'Klimawandel und Ernte',
      text: 'Wenn es wärmer wird, gibt es häufiger **Hitze**, **Trockenheit** und **Starkregen**. Das kann Ernten zerstören.\n\nDie Karte zeigt, wo viele Menschen schon heute **zu wenig zu essen** haben. Sie zeigt aber nicht, wie viel davon am Klimawandel liegt – Hunger hat viele Gründe, z. B. auch Armut und Krieg.',
      frage: 'Warum trifft eine Dürre arme Bauernfamilien besonders hart?',
      loesung: 'Sie haben oft keine Bewässerung, keine Ersparnisse und keine Versicherung – fällt die Ernte aus, fehlt das Essen und das Einkommen.',
      ebenen: ['hunger'], ansicht: 'afrika' },
    { titel: 'Was können wir tun?',
      text: 'Jede und jeder kann etwas beitragen:\n- zu Fuß, mit dem Rad oder den Öffis fahren\n- Licht und Geräte ausschalten\n- Essen nicht wegwerfen, regionale und saisonale Lebensmittel\n- Bäume und Wälder schützen – sie speichern CO₂',
      aufgabe: 'Sucht euch gemeinsam einen Klimatipp aus, den die Klasse eine Woche lang ausprobiert.',
      ebenen: ['wald'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Der Klimawandel',
    merktext: 'Das **Wetter** ist, wie es heute draußen ist. Das Klima beschreibt, wie es an einem Ort über viele Jahre im Durchschnitt ist.\n\nGase in der Luft halten Wärme fest. Wenn wir Kohle, Erdöl und Erdgas **verbrennen**, entsteht mehr **CO₂**. Dann wird es auf der Erde wärmer. Das nennt man **Klimawandel**.\n\nFolgen sind mehr Hitze, **Trockenheit** und Starkregen. Das kann **Ernten** zerstören.',
    begriffe: [
      ['CO₂', 'ein Gas in der Luft, das Wärme festhält'],
      ['Treibhauseffekt', 'Gase in der Luft wirken wie das Glas eines Glashauses'],
    ],
    skizze: 'Zeichne die Erde mit einer Lufthülle. Zeichne Sonnenstrahlen, die hineinkommen, und Wärmestrahlen, die zum Teil zurückgehalten werden.',
    aufgabe: 'Schreibe zwei Dinge auf, die du selbst für das Klima tun kannst.',
  },
});
