// 4. Klasse – Kapitel: Zusammenarbeit und Welthandel (Lehrplan GW 2023: 4.9, 4.10). Texte selbst formuliert, Daten: Weltbank, EIA, EU-Quellen über die Themen „Arm und reich“, „Welthandel“, „Die EU“.
Geoatlas.kapitel({
  id: 'k4-globale-welt',
  klasse: 4,
  nr: 9,
  titel: 'Eine vernetzte Welt',
  untertitel: 'Staaten arbeiten zusammen – und handeln miteinander',
  lehrplan: ['4.9', '4.10'],
  farbe: '#00838f',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann internationale Organisationen nennen und ihre Aufgaben beschreiben.',
    'Ich kann erklären, was Globalisierung ist.',
    'Ich kann Merkmale fairer und nachhaltiger Wirtschaftsbeziehungen nennen.',
  ],

  ausThemen: { eu: ['eu-mitglieder'], 'arm-reich': ['einkommen'], welthandel: ['engstellen', 'seewege'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  // Noch offen: Der Satellitenausschnitt (UNO-City Wien) wurde am echten Gerät noch nicht angesehen.
  einstieg: {
    art: 'Rätselbild', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Bild zeigen. Zu zweit raten die Kinder, was das für Gebäude sind, und rufen ihre Tipps. Nach „Lösung zeigen“ läuft in Schritt 2 die Uhr eine Minute: Jedes Paar schreibt zwei Probleme auf.\n\n**Mögliche Antworten:** „Ein Hotel“, „Bürotürme“, „ein Krankenhaus“, „die UNO-City“. Schritt 2: Klimawandel, Kriege, Krankheiten, Hunger, Müll im Meer.\n\n**Zum Bild:** Das Vienna International Centre („UNO-City“) in Wien an der Donau, erkennbar an den geschwungenen, Y-förmigen Türmen.\n\n**Ohne Internet:** Das Satellitenbild fehlt. Dann fragen: „Wer hilft, wenn zwei Staaten streiten?“\n\n**Danach:** Station 1 stellt die UNO und andere Zusammenschlüsse vor.',
    schritte: [
      { titel: 'Türme an der Donau', text: 'Diese Gebäude stehen in Wien. Hier arbeiten Menschen aus fast allen Ländern der Erde.', raetsel: true, grundkarte: 'satellit',
        frage: 'Was könnte das sein? Wer arbeitet hier woran?', loesung: 'Das ist die **UNO-City** in Wien. Wien ist einer der Sitze der **Vereinten Nationen**. Hier arbeiten Staaten aus aller Welt zusammen.',
        ansicht: { lon: 16.4165, lat: 48.2347, hoehe: 2200 }, flugdauer: 3 },
      { titel: 'Allein geht es nicht', text: 'Manche Probleme machen an keiner Grenze halt.', uhr: 60, ansicht: 'welt',
        frage: 'Welche Probleme kann kein Land der Erde allein lösen? Schreibt zwei auf.' },
    ],
  },

  stationen: [
    { titel: 'Staaten arbeiten zusammen',
      text: 'Staaten schließen sich zusammen, um gemeinsam Probleme zu lösen:\n- die **Vereinten Nationen (UNO)** mit 193 Mitgliedstaaten – ein Sitz ist in **Wien**\n- die **Europäische Union**\n- Militärbündnisse wie die **NATO** (Österreich ist **neutral** und kein Mitglied)',
      frage: 'Warum ist es sinnvoll, Probleme wie den Klimawandel gemeinsam zu lösen?',
      loesung: 'Weil sie an keiner Grenze haltmachen – ein Land allein kann sie nicht lösen.',
      ebenen: ['eu-mitglieder'], ansicht: 'welt' },
    { titel: 'Globalisierung',
      text: '**Globalisierung** heißt: Länder sind immer enger verbunden – durch **Handel**, **Reisen**, **Internet** und **Unternehmen**, die in vielen Ländern arbeiten. Waren reisen über die Weltmeere.',
      frage: 'Welche Dinge in eurem Zimmer kommen aus anderen Kontinenten?',
      ebenen: ['seewege', 'engstellen'], ansicht: 'welt' },
    { titel: 'Wer profitiert?',
      text: 'Nicht alle profitieren gleich vom Welthandel. Viele arme Länder verkaufen vor allem **Rohstoffe** (z. B. Kaffee, Kakao, Erze) zu niedrigen Preisen, reiche Länder verkaufen **teurere Fertigwaren**.\n\nDie Karte zeigt die Einkommensgruppen. Sie allein erklärt aber nicht, warum ein Land arm oder reich ist.',
      frage: 'Warum verdient ein Land mehr, wenn es Kakao selbst zu Schokolade verarbeitet?',
      loesung: 'Weil die Verarbeitung Arbeitsplätze schafft und das fertige Produkt viel mehr wert ist als der Rohstoff.',
      ebenen: ['einkommen'], ansicht: 'afrika' },
    { titel: 'Fair und nachhaltig handeln',
      text: '**Fairer Handel** zahlt Produzentinnen und Produzenten höhere, verlässliche Preise. Nachhaltige Wirtschaftsbeziehungen achten auf **Menschenrechte**, **Umwelt** und **faire Löhne** entlang der ganzen Lieferkette.',
      aufgabe: 'Sucht im Supermarkt (oder zu Hause) Produkte mit einem Fairtrade- oder Bio-Siegel. Woher kommen sie? Setzt Marker.',
      ebenen: [], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Eine vernetzte Welt',
    merktext: 'Staaten arbeiten in internationalen Organisationen zusammen, z. B. in der **UNO** (**193** Mitgliedstaaten, ein Sitz in Wien) und der EU. Österreich gehört zu keinem Militärbündnis.\n\n**Globalisierung** bedeutet, dass die Welt durch Handel, Reisen und **Internet** eng verbunden ist.\n\nNicht alle profitieren gleich. **Fairer Handel** zahlt höhere, verlässliche Preise.',
    begriffe: [
      ['Neutralität', 'ein Staat tritt keinem Militärbündnis bei und beteiligt sich nicht an Kriegen anderer'],
      ['Lieferkette', 'alle Schritte vom Rohstoff bis zum fertigen Produkt im Geschäft'],
    ],
    aufgabe: 'Suche zu Hause drei Dinge aus anderen Kontinenten. Schreibe auf, woher sie kommen.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'atlas', titel: 'Engstellen des Welthandels', text: 'Öffne im Kapitel die Station „Globalisierung“. Ein Schiff fährt von Shanghai nach Rotterdam. Verfolge den Seeweg und schreibe auf, an welchen Engstellen es vorbeikommt. Welchen Umweg müsste es fahren, wenn der Suezkanal gesperrt wäre?', linien: 4,
        loesung: 'Straße von Malakka, Bab al-Mandab, Suezkanal (dann durch das Mittelmeer). Bei einer Sperre des Suezkanals: Umweg um Afrika, vorbei am Kap der Guten Hoffnung.' },
      { art: 'reihenfolge', titel: 'Die Reise einer Tafel Schokolade', text: 'Bringe die Schritte der Lieferkette in die richtige Reihenfolge.',
        schritte: ['Bäuerinnen und Bauern ernten Kakaofrüchte.', 'Die Kakaobohnen werden getrocknet und in Säcke gefüllt.', 'Ein Schiff bringt die Bohnen nach Europa.', 'Eine Fabrik verarbeitet die Bohnen zu Schokolade.', 'Die Schokolade liegt im Supermarkt.'] },
      { art: 'rechnen', titel: 'Wer bekommt wie viel?', text: 'Ein erfundenes Beispiel: Eine Tafel Schokolade kostet 2 Euro. Davon bekommen die Kakaobäuerinnen und Kakaobauern 14 Cent. a) Wie viel Cent bleiben für alle anderen (Transport, Fabrik, Handel, Steuern)? b) Wie viel Prozent des Preises bekommen die Bäuerinnen und Bauern?', linien: 3,
        loesung: 'a) 200 − 14 = 186 Cent · b) 14 von 200 = 7 Prozent.' },
      { art: 'zuordnen', titel: 'Begriffe der vernetzten Welt', text: 'Verbinde.',
        paare: [['UNO', 'Zusammenschluss fast aller Staaten der Erde'], ['Neutralität', 'Österreich gehört zu keinem Militärbündnis'], ['Globalisierung', 'die Welt ist durch Handel, Reisen und Internet eng verbunden'], ['Fairer Handel', 'höhere, verlässliche Preise für Produzentinnen und Produzenten'], ['Lieferkette', 'alle Schritte vom Rohstoff bis ins Geschäft']] },
      { art: 'offen', titel: 'Rohstoff oder Fertigware?', stern: true, text: 'Ein Land verkauft Kakaobohnen ins Ausland und kauft fertige Schokolade ein. Erkläre, warum das für das Land ein Nachteil ist. Was könnte es ändern?', linien: 4,
        loesung: 'Der Rohstoff bringt wenig Geld, die fertige Ware ist viel mehr wert. Wenn das Land den Kakao selbst verarbeitet, entstehen Arbeitsplätze und es verdient mehr.' },
    ],
  },
});
