// 2. Klasse – Kapitel: Energie (Lehrplan GW 2023: 2.1). Texte selbst formuliert, Daten: Weltbank über das Thema „Klimawandel und Energie“.
Geoatlas.kapitel({
  id: 'k2-energie',
  klasse: 2,
  nr: 1,
  titel: 'Energie: erneuerbar oder nicht?',
  untertitel: 'Woher unser Strom und unsere Wärme kommen',
  lehrplan: ['2.1'],
  farbe: '#fdd835',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erneuerbare und nicht erneuerbare Energieträger unterscheiden.',
    'Ich kann Vor- und Nachteile von Energieträgern nennen.',
    'Ich kann auf der Karte zeigen, wo viel erneuerbare Energie genutzt wird.',
    'Ich kann Wege nennen, Energie zu sparen.',
  ],

  ausThemen: { 'klima-energie': ['erneuerbar', 'co2'] },

  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 8 Minuten',
    lehrer: '**Ablauf:** Schritt 1 ohne Vorwarnung starten, der Globus wird dunkel. 60 Sekunden lang sammeln die Kinder in Partnerarbeit. Danach das Rätselbild zeigen und raten lassen, dann die Schätzfrage.\n\n**Mögliche Antworten:** Handy laden, Licht, Kühlschrank, Heizung (braucht oft Strom für die Pumpe), Ampeln, Kassen im Geschäft.\n\n**Zum Bild:** Die zwei Stauseen gehören zu den Kraftwerken in Kaprun (Salzburg). Station 4 führt noch einmal dorthin.\n\n**Danach:** Station 1 sammelt noch einmal, wofür wir Energie brauchen. Nach diesem Einstieg genügt dort ein kurzer Blick.\n\n**Kürzer:** Schritt 3 mit „Weiter“ übergehen, dann dauert der Einstieg etwa 5 Minuten.\n\n**Ohne Internet:** Schritt 1 und 3 gehen trotzdem. In Schritt 2 fehlt dann das Satellitenbild.',
    schritte: [
      { titel: 'Stromausfall!', art: 'Geschichte', text: 'Ein Beispiel zum Mitdenken: In ganz Österreich ist gerade der Strom ausgefallen.', dunkel: true, uhr: 60,
        frage: 'Was funktioniert jetzt nicht mehr? Schreibt in einer Minute so viel wie möglich auf.', ansicht: 'oesterreich', grundkarte: 'satellit' },
      { titel: 'Was seht ihr hier?', text: 'Dieser Ort in Österreich hat etwas mit unserem Strom zu tun.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was ist das? Und wie kommt daraus Strom in eure Steckdose?', loesung: 'Zwei **Stauseen** bei Kaprun in Salzburg. Das Wasser fließt durch Rohre ins Tal und treibt dort Turbinen an. So entsteht Strom.',
        ansicht: { lon: 12.72, lat: 47.155, hoehe: 13000 }, flugdauer: 3 },
      { titel: 'Wie viel ist erneuerbar?', art: 'Schätzfrage', text: 'Wasser, Wind, Sonne und Holz sind erneuerbar. Wir brauchen aber nicht nur Strom, sondern auch Energie für Heizung, Autos und Fabriken.',
        frage: 'Denkt an die ganze Energie, die Österreich in einem Jahr verbraucht. Teilt sie in Gedanken in 100 gleich große Teile. Wie viele davon kommen aus erneuerbaren Quellen?',
        schaetzen: { ausEbene: 'erneuerbar', land: 'AUT', einheit: 'von 100 Teilen', text: 'der Energie, die Österreich {jahr} verbraucht hat, waren erneuerbar. Das ist etwas mehr als ein Drittel.' }, ansicht: 'oesterreich' },
    ],
  },

  stationen: [
    { titel: 'Wofür brauchen wir Energie?',
      text: 'Wir brauchen Energie zum **Heizen**, für **Licht**, zum **Kochen**, für **Handy und Computer**, für **Autos, Busse und Züge** und in **Fabriken**.',
      aufgabe: 'Sammelt: Wo habt ihr heute schon Energie verbraucht – vom Aufstehen bis jetzt?',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Zwei Arten von Energieträgern',
      text: '**Nicht erneuerbar:** Kohle, Erdöl und Erdgas sind vor Millionen Jahren entstanden. Wenn sie verbraucht sind, sind sie weg. Beim Verbrennen entsteht CO₂.\n\n**Erneuerbar:** Wasser, Wind, Sonne, Holz und Erdwärme stehen immer wieder zur Verfügung.',
      frage: 'Welche erneuerbaren Energiequellen kennt ihr aus eurer Umgebung?',
      loesung: 'Zum Beispiel Wasserkraftwerke an Flüssen, Windräder, Solaranlagen auf Dächern, Holz- und Pelletsheizungen.',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Erneuerbare Energie weltweit',
      text: 'Die Karte zeigt, welcher Anteil der Energie in einem Land aus **erneuerbaren Quellen** kommt.\n\nVorsicht: In sehr armen Ländern ist der Anteil oft hoch, weil viele Menschen mit **Holz** kochen und heizen – nicht wegen moderner Anlagen.',
      frage: 'Wie steht Österreich im Vergleich zu seinen Nachbarländern da?',
      ebenen: ['erneuerbar'], ansicht: 'europa', markiere: ['AUT'] },
    { titel: 'Strom aus Wasserkraft',
      text: 'Österreich hat viele Flüsse und Berge. Deshalb kommt ein großer Teil unseres Stroms aus **Wasserkraft**: Laufkraftwerke an Donau und Inn, Speicherkraftwerke in den Alpen.',
      aufgabe: 'Sucht im Suchfeld „Kaprun“ und schaut im Satellitenbild nach den Stauseen in den Bergen.',
      ebenen: [], ansicht: { lon: 12.72, lat: 47.18, hoehe: 40000 }, grundkarte: 'satellit' },
    { titel: 'Energie sparen',
      text: 'Die sauberste Energie ist die, die man **gar nicht braucht**:\n- Licht ausschalten, Geräte nicht im Standby lassen\n- Stoßlüften statt Fenster gekippt lassen\n- kurze Wege zu Fuß oder mit dem Rad',
      frage: 'Wer verbraucht pro Person viel CO₂ – und warum?',
      ebenen: ['co2'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Energieträger',
    merktext: 'Wir brauchen Energie für Wärme, Licht, Strom und Verkehr.\n\n**Nicht erneuerbare** Energieträger gehen einmal zu Ende. Beim Verbrennen entsteht **CO₂**, das den **Klimawandel** verstärkt.\n\n**Erneuerbare** Energieträger wachsen nach oder sind immer vorhanden. In Österreich ist die **Wasserkraft** besonders wichtig.',
    tabelle: {
      kopf: ['erneuerbar', 'nicht erneuerbar'],
      zeilen: [['Wasser', '**Kohle**'], ['**Wind**', '**Erdöl**'], ['**Sonne**', 'Erdgas'], ['Holz, Erdwärme', '']],
    },
    begriffe: [['Energieträger', 'ein Stoff oder eine Quelle, aus der wir Energie gewinnen']],
    aufgabe: 'Schreibe drei Möglichkeiten auf, wie du zu Hause Energie sparen kannst.',
  },
});
