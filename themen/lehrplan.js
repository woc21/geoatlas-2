// Lehrplan GW 2023 (Mittelschule und AHS-Unterstufe), BGBl. II Nr. 1/2023 – Gliederung für den Startbildschirm.
// „kurz“ fasst jede Kompetenzbeschreibung in wenigen Worten zusammen (Wortlaut: siehe Link unten).
// Welche Atlas-Themen eine Kompetenz abdecken, steht in den Themendateien selbst (Feld „lehrplan“).
// „idee“: Vorschlag, wie der Atlas genutzt werden kann, wenn (noch) kein eigenes Thema existiert.
// „raeumlich: false“: Kompetenz ist kaum kartografisch – der Atlas hilft höchstens mit Fallbeispielen.
(window.Geoatlas = window.Geoatlas || {}).lehrplan = {
  titel: 'Lehrplan GW 2023 – Unterstufe',
  quelle: { name: 'BMBWF: Lehrplan Geographie und wirtschaftliche Bildung, BGBl. II Nr. 1/2023 (MS: Anlage 1 zu Art. 3; AHS: Anlage A zu Art. 4)', url: 'https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2023_II_1/Anlagen_0005_602132D5_6AB7_4D68_B4E4_6CF508085BA2.pdfsig' },
  klassen: [
    { nr: 1, titel: 'Leben und Wirtschaften', bereiche: [
      { titel: 'Leben und Wirtschaften im eigenen Umfeld', kompetenzen: [
        { code: '1.1', kurz: 'Wünsche und Bedürfnisse formulieren und reflektieren', raeumlich: false },
        { code: '1.2', kurz: 'Produzieren, Konsumieren, Umgang mit Geld', idee: 'Herkunft von Produkten aus dem eigenen Einkauf mit Markern verorten (Werkzeuge → Marker setzen) und Wege messen.' },
        { code: '1.3', kurz: 'Eigenes Leben auf Maßstabsebenen mit Geomedien einordnen' },
        { code: '1.4', kurz: 'Räumliche Umwelt erheben und beschreiben', idee: 'Schulort auf Satellitenbild und Landkarte vergleichen; Lieblingsorte der Klasse als Marker sammeln.' },
        { code: '1.5', kurz: 'Lebensqualität und nachhaltige Lebensstile' },
      ] },
      { titel: 'Leben und Wirtschaften in der Welt', kompetenzen: [
        { code: '1.6', kurz: 'Arbeiten, Wohnen, Mobilität in Zentren und Peripherien weltweit vergleichen' },
        { code: '1.7', kurz: 'Armut und Reichtum: Kriterien und Vergleich' },
      ] },
      { titel: 'Leben und Wirtschaften im Hinblick auf nachhaltige Ernährung', kompetenzen: [
        { code: '1.8', kurz: 'Landwirtschaftliche Produktion verorten und vergleichen' },
        { code: '1.9', kurz: 'Grundlagen des Klimawandels' },
        { code: '1.10', kurz: 'Klimawandel und Nahrungsmittelerzeugung' },
      ] },
      { titel: 'Leben und Wirtschaften unter Beachtung der natürlichen Prozesse', kompetenzen: [
        { code: '1.11', kurz: 'Naturereignisse, Lebensqualität und Wirtschaften' },
        { code: '1.12', kurz: 'Betroffenheit durch Naturgefahren, solidarisches Handeln' },
      ] },
    ] },
    { nr: 2, titel: 'Nachhaltiges Leben und Wirtschaften', bereiche: [
      { titel: 'Nachhaltiger Umgang mit Energie und Ressourcen', kompetenzen: [
        { code: '2.1', kurz: 'Erneuerbare und nicht erneuerbare Energieträger' },
        { code: '2.2', kurz: 'Ungleiche Verteilung von Ressourcen' },
        { code: '2.3', kurz: 'Verantwortungsvoller Umgang mit Wasser, Luft, Boden' },
      ] },
      { titel: 'Vernetztes Wirtschaften zwischen Produktion und Konsum', kompetenzen: [
        { code: '2.4', kurz: 'Berufe und Arbeitswelt erkunden' },
        { code: '2.5', kurz: 'Arbeitsteiliges, spezialisiertes Produzieren' },
        { code: '2.6', kurz: 'Bank-, Verkehrs-, Handelsdienstleistungen; Digitalisierung' },
        { code: '2.7', kurz: 'Angebot, Nachfrage und Märkte', raeumlich: false },
        { code: '2.8', kurz: 'Eigene Projektideen (Entrepreneurship)', raeumlich: false, idee: 'Standort für die Projektidee suchen und mit Marker begründen (Kundschaft, Erreichbarkeit).' },
      ] },
    ] },
    { nr: 3, titel: 'Leben und Wirtschaften in Österreich', bereiche: [
      { titel: 'Österreichische Gesellschaftsentwicklung', kompetenzen: [
        { code: '3.1', kurz: 'Demografische Strukturen und Prozesse' },
        { code: '3.2', kurz: 'Selbst- und Fremdbilder, Diversität', raeumlich: false },
      ] },
      { titel: 'Bildungswege und Arbeitswelten', kompetenzen: [
        { code: '3.3', kurz: 'Berufswelt und Bildungswege', raeumlich: false, idee: 'Schulstandorte und Betriebe der Region als Marker sammeln, Wege messen.' },
        { code: '3.4', kurz: 'Arbeit, Einkommen, Arbeitslosigkeit, Konsumentenschutz' },
      ] },
      { titel: 'Entwicklungen am Wirtschaftsstandort Österreich', kompetenzen: [
        { code: '3.5', kurz: 'Standortfaktoren und Standortentscheidungen' },
        { code: '3.6', kurz: 'Industrie-, Tourismus- und Agrarregionen verorten', idee: 'Regionen mit Markern/Linien einzeichnen und als Themendatei speichern (Werkzeuge).' },
        { code: '3.7', kurz: 'Folgen einer Betriebsansiedlung für eine Region', idee: 'Betrieb als Marker setzen, Verkehrswege einzeichnen, Satellitenbild vorher/nachher besprechen.' },
        { code: '3.8', kurz: 'Preise und Preisbildung', raeumlich: false },
        { code: '3.9', kurz: 'Akteure der ökosozialen Marktwirtschaft', raeumlich: false },
        { code: '3.10', kurz: 'Steuern und Abgaben', raeumlich: false },
        { code: '3.11', kurz: 'Österreichische Unternehmen und Rahmenbedingungen', idee: 'Firmensitze bekannter Unternehmen aus der Region verorten.' },
        { code: '3.12', kurz: 'Unternehmerische Innovation', raeumlich: false },
        { code: '3.13', kurz: 'Kenngrößen: BIP, Inflation, Arbeitslosigkeit' },
        { code: '3.14', kurz: 'Außenwirtschaft: Import und Export' },
      ] },
      { titel: 'Zentren und Peripherien in Österreich', kompetenzen: [
        { code: '3.15', kurz: 'Zentren und Peripherien abgrenzen und verorten' },
        { code: '3.16', kurz: 'Zentrale und periphere Lebensräume vergleichen' },
        { code: '3.17', kurz: 'Raumnutzung und Raumplanung', idee: 'Satellitenbild und Landkarte im Stadtzoom vergleichen: Wohnen, Arbeiten, Verkehr, Freizeit.' },
      ] },
    ] },
    { nr: 4, titel: 'Leben und Wirtschaften in einer globalisierten Welt', bereiche: [
      { titel: 'Mensch und Natursysteme', kompetenzen: [
        { code: '4.1', kurz: 'Menschlicher Einfluss auf Natursysteme' },
        { code: '4.2', kurz: 'Belastungsgrenzen der Erde, Klimawandel, Artensterben' },
        { code: '4.3', kurz: 'Maßnahmen für nachhaltiges Leben und Wirtschaften' },
      ] },
      { titel: 'Europa und europäische Integration', kompetenzen: [
        { code: '4.4', kurz: 'Gliederungen und Darstellungen Europas und der EU' },
        { code: '4.5', kurz: 'Werte der EU, vier Grundfreiheiten, Euro' },
        { code: '4.6', kurz: 'Chancen und Herausforderungen der Integration' },
      ] },
      { titel: 'Entwicklungen in einer globalisierten Welt', kompetenzen: [
        { code: '4.7', kurz: 'Verteilung und Dynamik der Bevölkerung' },
        { code: '4.8', kurz: 'Städte, Ballungsräume und Peripherien' },
        { code: '4.9', kurz: 'Zusammenarbeit und Macht: Staaten, Bündnisse, Organisationen', idee: 'Mitgliedsländer einer Organisation als CSV (Spalten land, gruppe) importieren – Quelle angeben.' },
        { code: '4.10', kurz: 'Nachhaltige globale Wirtschaftsbeziehungen' },
      ] },
      { titel: 'Das eigene Ich in einer vernetzten Welt', kompetenzen: [
        { code: '4.11', kurz: 'Eigene Zukunftsvorstellungen und Mitgestaltung', raeumlich: false },
      ] },
    ] },
  ],
};
