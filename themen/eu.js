// Thema: Die Europäische Union – für GW, 4. Klasse (Unterstufe).
// Alle Länderlisten kommen aus daten/eu.js (mit Quellen). Hier stehen nur Darstellung und Stationen.
(function () {
  const EU = Geoatlas.daten.eu;
  const JETZT = new Date().getFullYear();
  const mitgliedHeute = Object.keys(EU.mitglieder.laender).filter((i) => Geoatlas.kern.giltImJahr(EU.mitglieder.laender[i], JETZT));
  const euro = Object.keys(EU.euro.laender);
  const ohneEuro = mitgliedHeute.filter((i) => !euro.includes(i));
  const name = (iso) => (Geoatlas.daten.laender.laender.find((l) => l.iso === iso) || {}).name || iso;

  Geoatlas.thema({
    id: 'eu',
    titel: 'Die Europäische Union',
    untertitel: 'Mitglieder, Erweiterung, Binnenmarkt, Schengen, Euro, Institutionen',
    lehrplan: ['4.4', '4.5', '4.6'], farbe: '#2f6fdb',

    ebenen: [
      { id: 'eu-mitglieder', art: 'gruppen', titel: 'EU-Mitgliedstaaten heute', kurz: 'EU',
        gruppen: [
          { text: 'Österreich', farbe: '#ffd54f', laender: ['AUT'] },
          { text: 'EU-Mitgliedstaat', farbe: '#2f6fdb', laender: mitgliedHeute },
        ],
        info: (iso) => (EU.mitglieder.laender[iso] && !EU.mitglieder.laender[iso].bis ? `EU-Mitglied seit ${EU.mitglieder.laender[iso].von}` : EU.mitglieder.laender[iso] ? `EU-Mitglied ${EU.mitglieder.laender[iso].von}–${EU.mitglieder.laender[iso].bis}` : 'kein EU-Mitglied'),
        quelle: EU.mitglieder.quelle, stand: EU.stand, genauigkeit: 'Länderebene (Natural Earth 1:50 Mio.)', inhaltstyp: 'Datenwert',
        hinweis: 'Åland gehört zu Finnland und damit zur EU. Nordzypern: EU-Recht dort ausgesetzt, daher nicht eingefärbt.' },

      { id: 'eu-wachstum', art: 'jahre', titel: 'Wie die EU gewachsen ist', kurz: 'Mitglied',
        laender: EU.mitglieder.laender, bereich: [1958, JETZT], start: 1958,
        farbe: '#2f6fdb', farbeNeu: '#ffd54f', legendeText: 'Mitglied im Jahr', zaehlText: 'Mitgliedstaaten',
        quelle: EU.mitglieder.quelle, stand: EU.stand, genauigkeit: 'Beitrittsjahr; Länderebene', inhaltstyp: 'Datenwert',
        zeit: 'jährlich von 1958 bis heute; vor 1958 keine Daten (EWG-Gründung)',
        hinweis: EU.mitglieder.hinweis },

      { id: 'eu-binnenmarkt', art: 'gruppen', titel: 'Binnenmarkt (vier Grundfreiheiten)', kurz: 'Binnenmarkt',
        gruppen: [
          { text: 'EU-Mitgliedstaat', farbe: '#2f6fdb', laender: mitgliedHeute },
          { text: 'EWR: Binnenmarkt ohne EU-Mitgliedschaft', farbe: '#4cb782', laender: EU.binnenmarkt.ewr },
          { text: 'Schweiz: Teilnahme über Verträge mit der EU', farbe: '#9ccc65', laender: EU.binnenmarkt.bilateral },
        ],
        quelle: EU.binnenmarkt.quelle, stand: EU.stand, genauigkeit: 'Länderebene', inhaltstyp: 'Datenwert' },

      { id: 'eu-schengen', art: 'gruppen', titel: 'Schengen-Raum', kurz: 'Schengen',
        gruppen: [
          { text: 'Schengen-Raum (EU-Land)', farbe: '#26a69a', laender: EU.schengen.eu },
          { text: 'Schengen-Raum (kein EU-Land)', farbe: '#80cbc4', laender: EU.schengen.nichtEU },
          { text: 'EU-Land, nicht (voll) bei Schengen', farbe: '#ef8354', laender: EU.schengen.euOhne },
        ],
        quelle: EU.schengen.quelle, stand: EU.stand + ' (Zypern: Bericht vom 11.10.2026)', genauigkeit: 'Länderebene', inhaltstyp: 'Datenwert',
        hinweis: EU.schengen.hinweis },

      { id: 'eu-euro', art: 'gruppen', titel: 'Der Euro', kurz: 'Euro',
        gruppen: [
          { text: 'Euro seit 1999 (Bargeld 2002)', farbe: '#1e4fa8', laender: euro.filter((i) => EU.euro.laender[i] === 1999) },
          { text: 'Euro später eingeführt', farbe: '#5c9bf0', laender: euro.filter((i) => EU.euro.laender[i] > 1999) },
          { text: 'EU-Land ohne Euro', farbe: '#ef8354', laender: ohneEuro },
          { text: 'kein EU-Land, verwendet aber den Euro', farbe: '#b39ddb', laender: Object.keys(EU.euro.ohneEU) },
        ],
        info: (iso) => (EU.euro.laender[iso] ? `Euro seit ${EU.euro.laender[iso]}` : EU.euro.ohneEU[iso] ? `verwendet den Euro (${EU.euro.ohneEU[iso]})` : mitgliedHeute.includes(iso) ? 'EU-Land ohne Euro' : null),
        quelle: EU.euro.quelle, stand: EU.stand, genauigkeit: 'Länderebene; Einführungsjahr als Buchgeld', inhaltstyp: 'Datenwert' },

      { id: 'eu-institutionen', art: 'punkte', titel: 'Wichtige EU-Einrichtungen', farbe: '#ffd54f', legendeText: 'Sitz einer EU-Einrichtung',
        punkte: EU.institutionen.orte, namenReichweite: 3500000,
        quelle: EU.institutionen.quelle, stand: EU.stand, genauigkeit: 'Punkt von Hand gesetzt (ungefähre Lage des Gebäudes)', inhaltstyp: 'Quellenbehauptung' },

      { id: 'eu-kandidaten', art: 'gruppen', titel: 'Beitrittskandidaten', kurz: 'Status',
        gruppen: [
          { text: 'EU-Mitgliedstaat', farbe: '#2f6fdb', laender: mitgliedHeute },
          { text: 'Beitrittskandidat', farbe: '#f2b134', laender: EU.kandidaten.kandidaten },
          { text: 'möglicher Kandidat (Kosovo)', farbe: '#f6d58e', laender: EU.kandidaten.potenziell },
        ],
        quelle: EU.kandidaten.quelle, stand: EU.stand + ' (Erweiterungspaket 04.11.2026)', genauigkeit: 'Länderebene', inhaltstyp: 'Datenwert',
        hinweis: EU.kandidaten.hinweis },
    ],

    stationen: [
      { titel: 'Willkommen in der Europäischen Union',
        text: `Die **Europäische Union (EU)** ist ein Zusammenschluss von **${mitgliedHeute.filter((i) => !EU.mitglieder.laender[i].teil).length} Staaten** in Europa. Sie arbeiten in vielen Bereichen eng zusammen – zum Beispiel beim Handel, beim Reisen und beim Umweltschutz.\n\nÖsterreich ist gelb markiert. Klickt auf ein Land, um mehr zu erfahren.`,
        frage: 'Welche Nachbarländer Österreichs sind in der EU – und welche nicht?',
        loesung: 'In der EU: Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien. Nicht in der EU: Schweiz und Liechtenstein.',
        ebenen: ['eu-mitglieder'], ansicht: 'europa' },

      { titel: 'Österreich in der EU',
        text: 'Österreich ist seit dem **1. Jänner 1995** Mitglied der EU. Vorher haben die Österreicherinnen und Österreicher in einer **Volksabstimmung** (12. Juni 1994) darüber entschieden.\n\nMit Österreich kamen damals auch **Finnland** und **Schweden** dazu.',
        frage: 'Was könnte sich für eure Familien durch die EU verändert haben? Fragt zu Hause nach!',
        ebenen: ['eu-mitglieder'], ansicht: { land: 'AUT' }, markiere: ['AUT', 'FIN', 'SWE'] },

      { titel: 'Wie die EU gewachsen ist',
        text: '1958 haben **sechs Staaten** begonnen: Belgien, Deutschland, Frankreich, Italien, Luxemburg und die Niederlande. Danach kamen immer mehr Länder dazu.\n\nDrückt oben auf **▶** oder zieht den Regler. Gelb leuchten die Länder, die in diesem Jahr neu dazugekommen sind.',
        aufgabe: 'In welchem Jahr kamen die meisten Länder auf einmal dazu? Wie viele waren es?',
        loesung: '2004 – zehn Länder: Estland, Lettland, Litauen, Polen, Tschechien, Slowakei, Ungarn, Slowenien, Malta und Zypern.',
        ebenen: ['eu-wachstum'], jahr: 1958, ansicht: 'europa' },

      { titel: 'Ein Land verlässt die EU: der Brexit',
        text: 'Das **Vereinigte Königreich** war ab 1973 Mitglied. Nach einer Volksabstimmung 2016 ist es am **31. Jänner 2020** ausgetreten – das nennt man „Brexit“ (Britain + Exit).\n\nSchiebt den Regler zwischen 2019 und 2020 hin und her.',
        frage: 'Was bedeutet der Austritt wohl für Menschen, die zwischen Großbritannien und der EU reisen, arbeiten oder Waren verkaufen?',
        ebenen: ['eu-wachstum'], jahr: 2019, ansicht: { lon: -2, lat: 53, hoehe: 2600000 }, markiere: ['GBR'] },

      { titel: 'Der Binnenmarkt: die vier Grundfreiheiten',
        text: 'In der EU gibt es einen gemeinsamen Markt ohne Zölle – den **Binnenmarkt** (seit 1993). Dazu gehören auch Island, Liechtenstein und Norwegen. Die Schweiz nimmt über eigene Verträge teil.\n\nIm Binnenmarkt gelten **vier Grundfreiheiten**:\n- **Waren** dürfen ohne Zoll verkauft werden.\n- **Personen** dürfen in jedem Land leben, arbeiten und studieren.\n- **Dienstleistungen** dürfen überall angeboten werden.\n- **Kapital** (Geld) darf frei überwiesen und angelegt werden.',
        aufgabe: 'Findet für jede Grundfreiheit ein Beispiel aus eurem Alltag oder aus eurer Region.',
        loesung: 'Mögliche Beispiele: Waren – Obst aus Spanien im Supermarkt. Personen – eine Pflegerin aus der Slowakei arbeitet in Österreich. Dienstleistungen – eine Firma aus Ungarn renoviert ein Haus im Burgenland. Kapital – Geld auf ein Konto in Deutschland überweisen.',
        ebenen: ['eu-binnenmarkt'], ansicht: 'europa' },

      { titel: 'Schengen: Reisen ohne Passkontrolle',
        text: 'Im **Schengen-Raum** gibt es normalerweise keine Kontrollen an den Grenzen zwischen den Ländern. Benannt ist er nach dem Ort **Schengen** in Luxemburg, wo der Vertrag 1985 unterschrieben wurde.\n\nAchtung: Nicht alle EU-Länder sind dabei, und manche Nicht-EU-Länder schon!\n\n*Hinweis:* Einige Staaten, auch Österreich, kontrollieren zeitweise wieder an einzelnen Grenzen.',
        frage: 'Welche EU-Länder sind nicht im Schengen-Raum? Welche Länder sind dabei, obwohl sie nicht in der EU sind?',
        loesung: 'Nicht (voll) dabei: Irland und Zypern. Dabei ohne EU-Mitgliedschaft: Island, Norwegen, Schweiz, Liechtenstein.',
        ebenen: ['eu-schengen'], ansicht: 'europa' },

      { titel: 'Der Euro',
        text: `Der **Euro** ist die gemeinsame Währung von **${euro.filter((i) => i !== 'ALA').length} EU-Ländern**. Österreich hat ihn seit 1999, als Bargeld seit **1. Jänner 2002** – davor zahlte man mit dem Schilling. Zuletzt kam **Bulgarien** am 1. Jänner 2026 dazu.\n\nGeldpolitik für den Euro macht die Europäische Zentralbank in Frankfurt.`,
        frage: 'Welche EU-Länder haben (noch) keinen Euro? Wohin müsstet ihr Geld wechseln?',
        loesung: 'EU-Länder ohne Euro: ' + ohneEuro.map(name).join(', ') + '.',
        ebenen: ['eu-euro'], ansicht: 'europa' },

      { titel: 'Wo wird entschieden?',
        text: 'Die wichtigsten Einrichtungen der EU sitzen in **Brüssel**, **Straßburg**, **Luxemburg** und **Frankfurt**. Auch in **Wien** gibt es eine EU-Agentur.\n\nKlickt auf die gelben Punkte, um zu sehen, was dort passiert.',
        aufgabe: 'Messt mit „Werkzeuge → Entfernung messen“, wie weit es von eurer Schule nach Brüssel ist.',
        ebenen: ['eu-mitglieder', 'eu-institutionen'], ansicht: { lon: 8.2, lat: 49.3, hoehe: 1500000 } },

      { titel: 'Wer möchte dazu? Beitrittskandidaten',
        text: 'Mehrere Länder möchten Mitglied werden. Dafür müssen sie viele Bedingungen erfüllen, zum Beispiel unabhängige Gerichte, freie Wahlen und eine funktionierende Wirtschaft.\n\nDer Stand ist sehr unterschiedlich: Manche verhandeln schon weit, bei anderen geht es nicht weiter.',
        frage: 'Welche Vorteile und welche Schwierigkeiten könnte eine größere EU haben?',
        ebenen: ['eu-kandidaten'], ansicht: { lon: 24, lat: 46, hoehe: 4800000 } },

      { titel: 'Quiz: Kennt ihr die EU-Länder?',
        text: 'Jetzt seid ihr dran! Ein Land wird genannt – klickt es auf dem Globus an. Die Ländernamen sind während des Quiz ausgeblendet.',
        ebenen: ['eu-mitglieder'], ansicht: 'europa',
        quiz: { titel: 'EU-Mitgliedstaaten', laender: mitgliedHeute.filter((i) => !EU.mitglieder.laender[i].teil), ansicht: 'europa', runden: 10 } },
    ],
  });
})();
