// EU-Grunddaten (von Hand erfasst, Stand 28.11.2026). Jede Angabe nennt ihre Quelle.
// Ländercodes: ISO 3166-1 alpha-3 (wie in daten/laender.js). Kosovo = XKX.
// Beim Aktualisieren: Datum in `stand` ändern und Quelle prüfen. Keine Werte schätzen.
(window.Geoatlas = window.Geoatlas || {}).daten = window.Geoatlas.daten || {};

Geoatlas.daten.eu = {
  stand: '28.11.2026',

  // Beitrittsjahr zur EU bzw. ihren Vorgängern (EWG ab 1958). austritt = Jahr des Austritts.
  mitglieder: {
    quelle: { name: 'Europäische Union: Länderprofile der EU-Mitgliedstaaten', url: 'https://european-union.europa.eu/principles-countries-history/eu-countries_de' },
    hinweis: 'Dargestellt auf heutigen Grenzen. Deutschland: 1958 die Bundesrepublik, das Gebiet der ehemaligen DDR seit der Wiedervereinigung 1990. Grönland gehörte als Teil Dänemarks 1973–1985 dazu. Das Vereinigte Königreich trat am 31.01.2020 aus.',
    laender: {
      BEL: { von: 1958 }, DEU: { von: 1958 }, FRA: { von: 1958 }, ITA: { von: 1958 }, LUX: { von: 1958 }, NLD: { von: 1958 },
      DNK: { von: 1973 }, IRL: { von: 1973 }, GBR: { von: 1973, bis: 2020 }, GRL: { von: 1973, bis: 1985, teil: "DNK" },
      GRC: { von: 1981 },
      ESP: { von: 1986 }, PRT: { von: 1986 },
      AUT: { von: 1995 }, FIN: { von: 1995 }, ALA: { von: 1995, teil: "FIN" }, SWE: { von: 1995 },
      CYP: { von: 2004 }, CZE: { von: 2004 }, EST: { von: 2004 }, HUN: { von: 2004 }, LVA: { von: 2004 },
      LTU: { von: 2004 }, MLT: { von: 2004 }, POL: { von: 2004 }, SVK: { von: 2004 }, SVN: { von: 2004 },
      BGR: { von: 2007 }, ROU: { von: 2007 },
      HRV: { von: 2013 },
    },
  },

  // Jahr der Euro-Einführung als Buchgeld (Bargeld in den ersten zwölf Ländern ab 2002).
  euro: {
    quelle: { name: 'Europäische Union: Länder, die den Euro verwenden', url: 'https://european-union.europa.eu/institutions-law-budget/euro/countries-using-euro_de' },
    quelle2: { name: 'EZB: Bulgarien führt am 1.1.2026 den Euro ein (Pressemitteilung)', url: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html' },
    laender: {
      AUT: 1999, BEL: 1999, DEU: 1999, ESP: 1999, FIN: 1999, ALA: 1999, FRA: 1999, IRL: 1999, ITA: 1999, LUX: 1999, NLD: 1999, PRT: 1999,
      GRC: 2001, SVN: 2007, CYP: 2008, MLT: 2008, SVK: 2009, EST: 2011, LVA: 2014, LTU: 2015, HRV: 2023, BGR: 2026,
    },
    // Nicht-EU-Staaten, die den Euro verwenden (mit Abkommen bzw. einseitig)
    ohneEU: { AND: 'mit Abkommen', MCO: 'mit Abkommen', SMR: 'mit Abkommen', VAT: 'mit Abkommen', MNE: 'einseitig', XKX: 'einseitig' },
  },

  // Schengen-Raum: volle Anwendung der Schengen-Regeln (keine regulären Kontrollen an den Binnengrenzen).
  schengen: {
    quelle: { name: 'Europäische Kommission: Schengen-Raum', url: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en' },
    quelle2: { name: 'Cyprus Mail, 11.10.2026: Zypern erwartet vollen Schengen-Beitritt 2027', url: 'https://cyprus-mail.com/2026/10/11/cyprus-to-be-fully-integrated-into-schengen-area-by-next-year' },
    hinweis: 'Mehrere Staaten (auch Österreich) haben zeitweise wieder Kontrollen an einzelnen Binnengrenzen eingeführt. Zypern: technisch bereit, politische Entscheidung laut Bericht vom Oktober 2026 noch offen. Irland nimmt nicht teil.',
    eu: ['AUT', 'BEL', 'BGR', 'HRV', 'CZE', 'DNK', 'EST', 'FIN', 'ALA', 'FRA', 'DEU', 'GRC', 'HUN', 'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE'],
    nichtEU: ['ISL', 'LIE', 'NOR', 'CHE'],
    euOhne: ['IRL', 'CYP'],
  },

  // Europäischer Wirtschaftsraum: EU + Island, Liechtenstein, Norwegen. Schweiz: bilaterale Abkommen.
  binnenmarkt: {
    quelle: { name: 'EFTA: Das EWR-Abkommen', url: 'https://www.efta.int/eea' },
    ewr: ['ISL', 'LIE', 'NOR'],
    bilateral: ['CHE'],
  },

  kandidaten: {
    quelle: { name: 'Rat der EU: EU-Erweiterung', url: 'https://www.consilium.europa.eu/en/topics/eu-enlargement/' },
    quelle2: { name: 'Europäische Kommission: Erweiterungspaket vom 04.11.2026', url: 'https://commission.europa.eu/news-and-media/news/assessing-candidate-countries-progress-towards-eu-membership-2026-11-04_en' },
    kandidaten: ['ALB', 'BIH', 'GEO', 'MDA', 'MNE', 'MKD', 'SRB', 'TUR', 'UKR'],
    potenziell: ['XKX'],
    hinweis: 'Status laut Rat der EU. Der Verhandlungsstand ist sehr unterschiedlich (z. B. Montenegro und Albanien weit fortgeschritten, Georgien gestoppt).',
  },

  // Sitze wichtiger Einrichtungen. Koordinaten von Hand gesetzt (ungefähre Lage des Gebäudes).
  institutionen: {
    quelle: { name: 'Europäische Union: Institutionen, Einrichtungen und Agenturen', url: 'https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/search-all-eu-institutions-and-bodies_de' },
    orte: [
      { name: 'Europäische Kommission', ort: 'Brüssel', lon: 4.3826, lat: 50.8433, text: 'Schlägt Gesetze vor und achtet darauf, dass sich alle an die EU-Regeln halten.' },
      { name: 'Rat der EU und Europäischer Rat', ort: 'Brüssel', lon: 4.3810, lat: 50.8418, text: 'Hier treffen sich die Ministerinnen und Minister bzw. die Staats- und Regierungschefs der Mitgliedstaaten.' },
      { name: 'Europäisches Parlament', ort: 'Straßburg (Plenarsitzungen) und Brüssel', lon: 7.7700, lat: 48.5970, text: 'Die direkt gewählte Vertretung der EU-Bürgerinnen und -Bürger. Beschließt Gesetze gemeinsam mit dem Rat.' },
      { name: 'Gerichtshof der Europäischen Union', ort: 'Luxemburg', lon: 6.1380, lat: 49.6210, text: 'Sorgt dafür, dass EU-Recht in allen Mitgliedstaaten gleich ausgelegt und angewendet wird.' },
      { name: 'Europäische Zentralbank', ort: 'Frankfurt am Main', lon: 8.7020, lat: 50.1090, text: 'Verantwortlich für den Euro und die Geldpolitik im Euroraum.' },
      { name: 'EU-Agentur für Grundrechte (FRA)', ort: 'Wien', lon: 16.3760, lat: 48.1990, text: 'Eine EU-Agentur mit Sitz in Österreich. Berät zu Grund- und Menschenrechten.' },
    ],
  },
};
