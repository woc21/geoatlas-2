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
    merktext: 'Die EU beruht auf gemeinsamen **Werten**: Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit und Menschenrechte.\n\nIm **Binnenmarkt** gelten **vier Grundfreiheiten**: freier Verkehr von **Waren**, **Personen**, **Dienstleistungen** und **Kapital**.\n\n**EU**, **Schengen-Raum** und **Euro-Raum** sind nicht dasselbe: Nicht jedes EU-Land hat den Euro, und auch Nicht-EU-Länder gehören zu Schengen.',
    begriffe: [
      ['Binnenmarkt', 'gemeinsamer Markt ohne Zölle und Grenzkontrollen für Waren'],
      ['Schengen-Raum', 'Staaten ohne Personenkontrollen an den gemeinsamen Grenzen'],
    ],
    skizze: 'Zeichne drei Kreise, die sich überschneiden: EU, Schengen, Euro. Schreibe Österreich, die Schweiz und Dänemark an die richtige Stelle.',
  },
});
