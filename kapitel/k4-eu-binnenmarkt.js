// 4. Klasse – Kapitel: Werte der EU, Grundfreiheiten, Euro (Lehrplan GW 2023: 4.5). Texte selbst formuliert, Daten: EU-Quellen über das Thema „Die Europäische Union“.
Geoatlas.kapitel({
  id: 'k4-eu-binnenmarkt',
  klasse: 4,
  nr: 5,
  titel: 'Werte, Binnenmarkt und Euro',
  untertitel: 'Was die EU zusammenhält und was sie uns im Alltag bringt',
  lehrplan: ['4.5'],
  farbe: '#283593',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann die Grundwerte der EU nennen.',
    'Ich kann die vier Grundfreiheiten erklären.',
    'Ich kann Schengen-Raum, Euro-Raum und EU unterscheiden.',
  ],

  ausThemen: { eu: ['eu-mitglieder', 'eu-binnenmarkt', 'eu-schengen', 'eu-euro'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ (über die Schlussfrage) · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 keine Zahlen aus Statistiken ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 6 Minuten',
    lehrer: '**Ablauf:** Ein Kind fährt die Strecke Wien–Lissabon am Globus mit dem Finger nach und nennt die Länder (z. B. Österreich, Deutschland, Frankreich, Spanien, Portugal). Alle anderen zeigen zwei Zahlen mit den Fingern: links, wie oft man den Pass zeigen muss, rechts, wie oft man Geld wechseln muss. In Schritt 2 dasselbe für Wien–Kopenhagen.\n\n**Lösung:** Wien–Lissabon: normalerweise keine Passkontrolle und kein Geldwechsel. Wien–Kopenhagen: normalerweise keine Passkontrolle, aber Geldwechsel, denn Dänemark zahlt mit Kronen.\n\n**Bitte beachten:** Mehrere Staaten haben zeitweise wieder Kontrollen an einzelnen Grenzen eingeführt. Ein Ausweis muss immer dabei sein.\n\n**Ohne Internet:** Die Strecke auf der Wandkarte zeigen.\n\n**Danach:** Station 1 nimmt die Schlussfrage auf. Die Stationen 3 und 4 zeigen die Karten zu Schengen und Euro.',
    schritte: [
      { titel: 'Mit dem Zug nach Lissabon', text: 'Ein Beispiel: Ihr fahrt mit dem Zug von Wien nach Lissabon. Fahrt die Strecke am Globus nach.', ansicht: 'europa', markiere: ['AUT', 'PRT'],
        frage: 'Durch welche Länder kommt ihr? Wie oft müsst ihr den Pass zeigen? Wie oft Geld wechseln?' },
      { titel: 'Und nach Kopenhagen?', text: 'Die nächste Reise geht von Wien nach Kopenhagen in Dänemark.', ansicht: 'europa', markiere: ['AUT', 'DNK'],
        frage: 'Ist hier etwas anders? Und warum machen so viele Länder überhaupt gemeinsame Regeln?' },
    ],
  },

  stationen: [
    { titel: 'Gemeinsame Werte',
      text: 'Die EU beruht auf gemeinsamen **Werten**: Achtung der **Menschenwürde**, **Freiheit**, **Demokratie**, **Gleichheit**, **Rechtsstaatlichkeit** und Wahrung der **Menschenrechte**.',
      frage: 'Wo merkt ihr im Alltag, dass diese Werte gelten?',
      ebenen: ['eu-mitglieder'], ansicht: 'europa' },
    { titel: 'Der Binnenmarkt: vier Freiheiten',
      text: 'Im **Binnenmarkt** gibt es vier **Grundfreiheiten**:\n- freier Verkehr von **Waren**\n- freier **Personenverkehr** (leben, arbeiten, studieren in anderen Ländern)\n- freier **Dienstleistungsverkehr**\n- freier **Kapitalverkehr** (Geld)',
      aufgabe: 'Findet zu jeder Grundfreiheit ein Beispiel aus eurem Alltag oder dem eurer Familie.',
      ebenen: ['eu-binnenmarkt'], ansicht: 'europa' },
    { titel: 'Schengen: Reisen ohne Passkontrolle',
      text: 'Im **Schengen-Raum** gibt es an den Grenzen zwischen den Mitgliedern normalerweise **keine Passkontrollen**. Auch einige Nicht-EU-Staaten wie die Schweiz und Norwegen gehören dazu.',
      frage: 'Welche EU-Staaten gehören nicht zum Schengen-Raum?',
      ebenen: ['eu-schengen'], ansicht: 'europa' },
    { titel: 'Der Euro',
      text: 'Nicht alle EU-Staaten haben den **Euro**. Österreich zahlt seit **2002** mit Euro-Münzen und -Scheinen.',
      frage: 'Welche Vorteile hat eine gemeinsame Währung beim Reisen und beim Handel?',
      loesung: 'Kein Geldwechseln, Preise lassen sich leicht vergleichen, keine Wechselkursschwankungen für Betriebe.',
      ebenen: ['eu-euro'], ansicht: 'europa' },
  ],

  heft: {
    ueberschrift: 'Werte und Grundfreiheiten der EU',
    merktext: 'Die EU beruht auf gemeinsamen Werten: Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit und Menschenrechte.\n\nIm **Binnenmarkt** gelten **vier** Grundfreiheiten: freier Verkehr von **Waren**, **Personen**, **Dienstleistungen** und **Kapital**.\n\n**EU**, **Schengen-Raum** und **Euro-Raum** sind nicht dasselbe: Nicht jedes EU-Land hat den Euro, und auch Nicht-EU-Länder gehören zu Schengen.',
    begriffe: [
      ['Binnenmarkt', 'gemeinsamer Markt ohne Zölle zwischen den Ländern'],
      ['Schengen-Raum', 'Staaten ohne Passkontrollen an den gemeinsamen Grenzen'],
    ],
    skizze: 'Zeichne drei Kreise, die sich überschneiden: EU, Schengen, Euro. Schreibe Österreich, die Schweiz und Dänemark an die richtige Stelle.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Vier Freiheiten im Alltag', text: 'Verbinde jedes Beispiel mit der passenden Grundfreiheit.',
        paare: [['Eine Tirolerin studiert in Amsterdam.', 'freier Personenverkehr'], ['Im Supermarkt gibt es Käse aus Frankreich ohne Zoll.', 'freier Warenverkehr'], ['Ein Installateur aus Kärnten repariert eine Heizung in Slowenien.', 'freier Dienstleistungsverkehr'], ['Eine Familie eröffnet ein Sparkonto bei einer Bank in Deutschland.', 'freier Kapitalverkehr']] },
      { art: 'atlas', titel: 'Drei Karten, ein Vergleich', text: 'Öffne im Kapitel die Stationen zu Schengen und Euro. Finde heraus: a) Welche EU-Länder haben den Euro nicht? b) Welche EU-Länder sind nicht (voll) bei Schengen? c) Welche Nicht-EU-Länder gehören zum Schengen-Raum?', linien: 5,
        loesung: 'Laut Karte (Stand siehe Legende): a) Dänemark, Schweden, Tschechien, Ungarn, Polen, Rumänien · b) Irland und Zypern · c) Island, Liechtenstein, Norwegen, Schweiz.' },
      { art: 'tabelle', titel: 'Ländercheck', text: 'Kreuze an oder schreibe „ja“ und „nein“. Nimm die Karten im Geoatlas zu Hilfe.',
        kopf: ['Land', 'in der EU?', 'Schengen?', 'Euro?'], zeilen: [['Österreich', '?ja', '?ja', '?ja'], ['Schweiz', '?nein', '?ja', '?nein'], ['Dänemark', '?ja', '?ja', '?nein'], ['Irland', '?ja', '?nein', '?ja'], ['Norwegen', '?nein', '?ja', '?nein']] },
      { art: 'rechnen', titel: 'Geld wechseln', text: 'Ein erfundenes Beispiel: Du fährst in ein Land ohne Euro. Für 1 Euro bekommst du 10 Taler. a) Wie viele Taler bekommst du für 50 Euro? b) Ein Eis kostet 35 Taler. Wie viel ist das in Euro? c) Nenne einen Vorteil einer gemeinsamen Währung.', linien: 4,
        loesung: 'a) 500 Taler · b) 3,50 Euro · c) z. B. kein Geldwechseln, Preise lassen sich leicht vergleichen.' },
      { art: 'offen', titel: 'Werte im Schulalltag', stern: true, text: 'Wähle zwei Werte der EU aus (Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit, Menschenrechte). Beschreibe zu jedem eine Situation aus der Schule, in der dieser Wert wichtig ist.', linien: 5,
        loesung: 'Eigene Antwort, z. B. Demokratie: Wahl der Klassensprecherin oder des Klassensprechers. Gleichheit: Für alle gelten dieselben Regeln.' },
    ],
  },
});
