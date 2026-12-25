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
    ueberschrift: 'Arbeitsteilung',
    merktext: 'Im **Handwerk** macht eine Person viele Arbeitsschritte selbst. In der **Industrie** werden Waren in großer Menge mit Maschinen hergestellt, und jede Person macht nur einen Teil der Arbeit: **Arbeitsteilung**.\n\nHeute arbeiten oft **viele Länder** an einem Produkt mit (z. B. bei einer Jeans). Das nennt man **internationale Arbeitsteilung**.',
    begriffe: [
      ['Arbeitsteilung', 'eine Arbeit wird in viele kleine Schritte aufgeteilt'],
      ['Fairtrade', 'Gütesiegel für faire Löhne und Arbeitsbedingungen'],
    ],
    skizze: 'Zeichne den Weg einer Jeans als Pfeilkette: Baumwollfeld → Spinnerei → Weberei → Näherei → Schiff → Geschäft.',
  },
});
