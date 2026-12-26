// 2. Klasse – Kapitel: Arbeitsteilung und Produktion (Lehrplan GW 2023: 2.5). Texte selbst formuliert, Daten: Weltbank/ILO und Natural Earth über die Themen „Wirtschaftssektoren“ und „Welthandel“.
Geoatlas.kapitel({
  id: 'k2-arbeitsteilung',
  klasse: 2,
  nr: 5,
  titel: 'Wie Waren entstehen: Arbeitsteilung',
  untertitel: 'Vom Handwerk zur Fabrik – und um die halbe Welt',
  lehrplan: ['2.5'],
  farbe: '#546e7a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, was Arbeitsteilung ist.',
    'Ich kann Handwerk und Industrie unterscheiden.',
    'Ich kann am Beispiel einer Jeans zeigen, dass viele Länder an einem Produkt beteiligt sind.',
  ],

  ausThemen: { wirtschaftssektoren: ['sektor-industrie'], welthandel: ['seewege', 'haefen'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Bezug zum eigenen Leben ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Je zwei Kinder lesen einander das Etikett im Kragen vor („Made in …“). Die Länder werden zugerufen. Ein Kind tippt jedes genannte Land am Globus an, die Klasse führt an der Tafel eine Strichliste. In Schritt 2 erscheinen Seewege und Häfen.\n\n**Mögliche Antworten:** China, Bangladesch, Türkei, Indien, Vietnam. Auf die Frage: „Das dauert viel zu lang“, „man braucht Maschinen“, „eine Person kann nicht alles“.\n\n**Bitte beachten:** Niemand muss sein Etikett zeigen. Die Geschichte in Schritt 2 ist ein Beispiel.\n\n**Ohne Internet:** Strichliste und Gespräch gehen auch mit der Wandkarte.\n\n**Danach:** Station 3 (Reise einer Jeans) geht schneller, weil die Länder schon gefunden sind.',
    schritte: [
      { titel: 'Made in …?', text: 'Schaut auf das Etikett in eurem Pullover oder eurer Jacke. Dort steht, wo das Kleidungsstück genäht wurde.', ansicht: 'welt',
        frage: 'Welche Länder findet ihr? Tippt sie am Globus an und führt eine Strichliste.' },
      { titel: 'Ein weiter Weg', text: 'Ein Beispiel: Ein T-Shirt wird in Asien genäht und kommt mit dem Schiff nach Europa. Die Linien zeigen wichtige Seewege (vereinfacht).', ebenen: ['seewege', 'haefen'], ansicht: { lon: 60, lat: 20, hoehe: 17000000 },
        frage: 'Könnte eine Person allein ein T-Shirt herstellen – vom Baumwollfeld bis ins Geschäft?' },
    ],
  },

  stationen: [
    { titel: 'Handwerk',
      text: 'Im **Handwerk** stellt eine Person viele Arbeitsschritte selbst her – z. B. eine Tischlerin, die einen Tisch vom Brett bis zum Lack fertigt. Oft wird **auf Bestellung** und in kleiner Stückzahl gearbeitet.',
      frage: 'Welche Handwerksbetriebe gibt es in eurer Gemeinde?',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Industrie: viele Hände, viele Maschinen',
      text: 'In der **Industrie** werden Waren in großer Menge hergestellt. Jede Person oder Maschine macht nur **einen Arbeitsschritt** – das ist **Arbeitsteilung**. So geht es schneller und billiger.\n\nDie Karte zeigt, wie viele Menschen in einem Land in der Industrie arbeiten.',
      frage: 'Was ist ein Vorteil, was ein Nachteil, wenn man jeden Tag nur einen Handgriff macht?',
      loesung: 'Vorteil: schnell und geübt, große Mengen. Nachteil: eintönig, man sieht das fertige Produkt nicht, die Arbeit kann leichter durch Maschinen ersetzt werden.',
      ebenen: ['sektor-industrie'], ansicht: 'welt' },
    { titel: 'Die Reise einer Jeans',
      text: 'Eine Jeans kann sehr weit reisen, bevor sie im Geschäft hängt:\n- **Baumwolle** wächst auf Feldern, z. B. in Indien, China oder den USA.\n- Daraus wird **Garn** und **Stoff** gemacht.\n- **Genäht** wird oft in Ländern mit niedrigen Löhnen, z. B. in Bangladesch.\n- Mit dem **Schiff** kommt die Jeans nach Europa.',
      aufgabe: 'Setzt Marker für die Stationen einer Jeans und verbindet sie mit „Linie zeichnen“. Lest dazu das Etikett eurer eigenen Kleidung.',
      ebenen: ['seewege', 'haefen'], ansicht: { lon: 50, lat: 25, hoehe: 16000000 } },
    { titel: 'Wer verdient woran?',
      text: 'Viele Menschen in Nähfabriken verdienen **sehr wenig** und arbeiten lange. Gütesiegel wie **Fairtrade** zeigen, dass auf faire Löhne und Arbeitsbedingungen geachtet wird.',
      frage: 'Was könnt ihr beim Kleiderkauf tun?',
      loesung: 'Weniger, dafür länger tragen, auf Gütesiegel achten, Second Hand kaufen, tauschen, reparieren.',
      ebenen: [], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Wie Waren hergestellt werden',
    merktext: 'Im **Handwerk** macht eine Person viele Arbeitsschritte selbst. In der **Industrie** entstehen Waren in großer Menge mit **Maschinen**. Jede Person macht dort nur einen Teil der Arbeit. Das nennt man **Arbeitsteilung**.\n\nHeute arbeiten oft viele Länder an einem Produkt mit, zum Beispiel an einer Jeans. Das ist **internationale** **Arbeitsteilung**.',
    begriffe: [['Fairtrade', 'Gütesiegel für faire Löhne und Arbeitsbedingungen']],
    skizze: 'Zeichne den Weg einer Jeans als Pfeilkette: Baumwollfeld → Spinnerei → Weberei → Näherei → Schiff → Geschäft.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Handwerk oder Industrie?', text: 'Schreibe zu jeder Beschreibung „Handwerk“ oder „Industrie“.',
        kopf: ['Beschreibung', 'Handwerk oder Industrie?'], zeilen: [['Ein Tisch wird nach den Wünschen einer Kundin gebaut.', '?Handwerk'], ['Am Fließband entstehen jeden Tag tausend gleiche Sessel.', '?Industrie'], ['Eine Person macht alle Arbeitsschritte selbst.', '?Handwerk'], ['Jede Person macht immer denselben Handgriff.', '?Industrie']] },
      { art: 'reihenfolge', titel: 'Die Reise einer Jeans', text: 'Bringe die Stationen in die richtige Reihenfolge.',
        schritte: ['Auf einem Feld wächst Baumwolle.', 'Aus der Baumwolle wird Garn gesponnen.', 'Aus dem Garn wird Stoff gewebt.', 'In einer Fabrik wird die Jeans genäht.', 'Ein Schiff bringt die Jeans nach Europa.', 'Die Jeans hängt im Geschäft.'] },
      { art: 'atlas', titel: 'Wie weit ist das?', text: 'Miss im Geoatlas mit „Werkzeuge → Entfernung messen“ die Luftlinie von Bangladesch bis nach Österreich. Miss dann die Strecke von deinem Wohnort nach Wien. Wie oft passt die zweite Strecke ungefähr in die erste?', linien: 3,
        loesung: 'Eigene Lösung mit zwei gemessenen Strecken. Bangladesch ist mehrere tausend Kilometer entfernt, also ein Vielfaches jeder Strecke innerhalb Österreichs.' },
      { art: 'rechnen', titel: 'Wer bekommt wie viel?', text: 'Ein erfundenes Beispiel: Ein T-Shirt kostet im Geschäft 20 Euro. Die Näherin bekommt davon 20 Cent. a) Wie viele T-Shirts muss sie nähen, bis sie 20 Euro verdient hat? b) Findest du das gerecht? Begründe in einem Satz.', linien: 3,
        loesung: 'a) 20 Euro = 2 000 Cent; 2 000 : 20 = 100 T-Shirts. b) Eigene Meinung mit Begründung.' },
      { art: 'offen', titel: 'Mein Kleiderkasten', stern: true, text: 'Nenne drei Dinge, die du selbst tun kannst, damit weniger Kleidung unter schlechten Bedingungen hergestellt wird.', linien: 3,
        loesung: 'Zum Beispiel: Kleidung länger tragen, reparieren, tauschen oder gebraucht kaufen, auf Gütesiegel wie Fairtrade achten.' },
    ],
  },
});
