# Geoatlas 2

Interaktiver 3D-Globus für den Geographie- und Wirtschaftsbildungsunterricht (GW) – zum Zeigen, Erkunden und Besprechen.
Stand: 26.12.2026 · Version 3.1.0

**Verhältnis zu Version 1:** Die Unterrichtsversion [woc21/geoatlas](https://github.com/woc21/geoatlas) (0.5.0) bleibt unverändert bestehen. Dieses Repository ist eine eigene Kopie.
Beide liegen unter derselben Domain, deshalb hat Version 2 eigene Speichernamen (`atlas2-…`). Marker und Einstellungen aus Version 1 erscheinen hier nicht von selbst; Übernahme: in Version 1 „Sicherung speichern“, hier „Datei öffnen …“.

## Versionen

| Version | Datum | Was ist neu |
|---|---|---|
| 3.1.0 | 26.12.2026 | Länder-Steckbrief mit vier Aufklappbereichen und Karten zu jeder Angabe; Einstiege für alle 36 Kapitel; eigenes Arbeitsblatt zu jedem Kapitel und Thema |
| 3.0.1 | 26.12.2026 | Sieben Fehler behoben: Quiz (Auflösen, Neustart, ausgeblendete Karte), eigene Grundkarte bleibt erhalten, drei Texte berichtigt |
| 3.0.0 | 26.12.2026 | Prüfbericht umgesetzt: Erdbeben-Einstieg repariert, Lückentext neu, Heftseiten überarbeitet, Einstiege für die ganze 1. Klasse, Abstimmung bleibt gespeichert, Themen-Karten mit Heftseite, größere Schrift am Beamer, automatische Ablauftests |
| 2.0.0 | 25.12.2026 | Einstiege vor Station 1 (drei Probekapitel: Erdbeben, Energie, Europa); Heftseite auch für alle 12 Themen; Heftseite als Text, Lückentext und Lösungsblatt, Druck auf A4; Kapitelsuche, „Weiter, wo du warst“, Schriftgröße der Karte, größere Tippflächen |
| 0.5.0 | 06.12.2026 | Ausgangsstand aus Version 1: Menü „Unterricht“ mit 36 Kapiteln und Heftseiten |

## Neu in 3.1

- **Länder-Steckbrief:** Unter Hauptstadt, Einwohnerzahl und BIP stehen vier Aufklappbereiche: **Naturraum** (physische Geographie), **Bevölkerung und Gesellschaft** (Humangeographie), **Wirtschaft** (Wirtschaftsgeographie) und **Mensch und Umwelt** (integrative Geographie). Je Land sind das rund 50 Angaben, zum Beispiel Nachbarländer mit Grenzlänge, höchster Punkt, Klima, Naturgefahren, Bodennutzung, Medianalter, Geburten, Wanderung, Handelspartner, Ungleichheit, Kraftwerke, Feinstaub, Umweltprobleme.
- **Jede Angabe als Karte:** Der Knopf „Karte“ färbt den Globus nach dieser Angabe. Bei Zahlen zeigt ein Balken, wo das Land zwischen dem kleinsten und dem größten Wert liegt, mit Österreich als Vergleich und dem Rang. Stichworte wie „Erdbeben“ oder „Entwaldung“ zeigen alle Länder, bei denen die Quelle dasselbe nennt. Die Karte bleibt beim Antippen weiterer Länder stehen. Welche Bereiche offen sind, merkt sich das Gerät.
- **Einstiege für alle 36 Kapitel:** Neu sind 26 Einstiege in der 2. bis 4. Klasse (Rätselbild, Schätzfrage, Behauptung, Geschichte). Jeder hat einen Hinweis für die Lehrperson.
- **Arbeitsblatt:** Die Leiste über der Heftseite heißt jetzt „Heftseite · Lückentext · Arbeitsblatt · Lösung“. Die Heftseite hält den Stoff fest. Das Arbeitsblatt wiederholt und vertieft ihn mit vier bis sieben Aufgaben: zuordnen, richtig oder falsch, Reihenfolge, Tabelle, Fehlertext, Buchstabensalat, Rechnen, Zeichnen, Auswahl, offene Fragen und mindestens eine Forschungsaufgabe im Geoatlas. Die letzte Aufgabe (★) ist zum Weiterdenken. „Lösung“ zeigt das Lösungsblatt zur gerade offenen Fassung. Es gibt 48 Arbeitsblätter (36 Kapitel, 12 Themen); Kapitel- und Themenkarten haben einen Knopf „Arbeitsblatt“.

## Behoben in 3.0.1

- **Quiz:** Zweimal „Auflösen“ überspringt keine Frage mehr. Nach „Beenden“ und sofortigem Neustart bleibt Frage 1 stehen. War die Stationskarte mit „–“ ausgeblendet, ist der Knopf „Station zeigen“ nach dem Quiz wieder da.
- **Grundkarte:** Gibt eine Station eine Grundkarte vor, gilt sie nur dort. Danach und nach dem Neuladen gilt wieder die eigene Wahl.
- **Texte:** Östlichste Landeshauptstadt ist Eisenstadt, nicht Wien (3. Klasse, Österreich und seine Bundesländer). Umsatzsteuer mit 4,9 % für einige Grundnahrungsmittel seit 1.7.2026, Quelle: [Unternehmensserviceportal](https://www.usp.gv.at/aktuelles/newsliste/neuer_ustsatz.html) (3. Klasse, Staat und Unternehmen). Der Zeitregler ist oben, nicht unten (4. Klasse, Europa).

## Neu in 3.0

- **Einstiege für alle 9 Kapitel der 1. Klasse** (dazu weiterhin Energie und Europa). Jeder hat einen Hinweis für die Lehrperson: Ablauf, mögliche Antworten, ohne Internet, was danach kürzer geht.
- **Schätzen ohne Tastatur:** Bei den Schätzfragen Erdbeben und Lebenserwartung tippt man eine von drei Zahlen an. Eine eigene Zahl geht weiterhin.
- **Erdbeben:** Die Punkte erscheinen erst beim Auflösen, und bei „Weiter“ geht keiner verloren. Fehlen die Live-Daten, sagt der Atlas das sofort und überspringt den Schritt.
- **Lückentext:** 5 bis 12 Lücken je Seite. Kein Lösungswort steht mehr anderswo auf dem Blatt. Auch Tabellen haben Lücken. „(2×)“ im Wortkasten heißt: Das Wort kommt zweimal vor. Linien mit * füllen die Kinder selbst aus.
- **Heftseiten:** Texte fast aller Kapitel und Themen überarbeitet; jede Seite hat jetzt eine Skizze oder eine Aufgabe. Wer ältere Ausdrucke verwendet, sollte sie neu drucken.
- **Abstimmung und Tipps bleiben 14 Tage** auf dem Gerät, auch nach dem Neuladen. Für die nächste Klasse: „Abstimmung löschen“ in der Einstiegskarte.
- **Ins Heft:** Der Knopf „Heftseite zeigen“ ist immer sichtbar. Nach dem Auflösen zeigt ein Zeichen, ob die Klasse richtig vermutet hat.
- **Teilen:** Schüler-Links beginnen bei Station 1; ein Häkchen schaltet den Einstieg dazu. „Lösungen ausblenden“ gilt jetzt auch für Einstieg und Rückblick.
- **Themen-Karten** haben Knöpfe „Starten“ und „Heftseite“. Alle Karten nennen die Zahl der Stationen.
- **Beamer:** Im Präsentationsmodus beginnt die Schrift größer, die Einstiegskarte wächst mit. Läuft die Uhr, braucht es zum Weitergehen zwei Tastendrücke.

## Geplant

Noch nicht enthalten; Beschreibung und Abnahmekriterien stehen im [Prüfbericht](docs/PRUEFBERICHT_v2.0.md) unter „Auftrag für Version 3.0“:

- **S1** Einstiege für die Themen (für alle Kapitel seit 3.1 erledigt)
- **S6** Punkte und Abzeichen, nur auf dem Gerät und ohne Namen · **S7** Lückentext am Gerät lösen
- **K1** Befehlsfeld · **K2** Klimazonen-Ebene · **K4** Barrierefreiheit · **K5** Fußzeile und zwei Lückentexte je A4-Blatt

## Neu in 2.0

- **Einstieg:** Kapitel mit Einstieg zeigen auf der Karte Art und Dauer. „Starten“ beginnt mit dem Einstieg, „Ohne Einstieg“ direkt bei Station 1. Ganz abschalten: Werkzeuge → Einstellungen.
  Der Einstieg zählt nicht als Station: Links mit `station=…` führen weiterhin genau dorthin.
- **Behauptungen:** Die Abstimmung vom Anfang erscheint bei „Ins Heft“ wieder und wird dort aufgelöst.
- **Heftseite:** Oben zwischen **Text**, **Lückentext** und **Lösung** wählen, dann „Drucken“. In der Schüleransicht gibt es keine Lösung und keinen Druckknopf.
- **Eigene Marker aus Version 1** übertragen: in Version 1 „Werkzeuge → Sicherung speichern“, in Version 2 oder 3 „Werkzeuge → Datei öffnen …“ und die Sicherung wählen. Von selbst liest der Atlas den Speicher von Version 1 nicht.

## Menü „Unterricht“: Klasse → Kapitel → Heftseite

Der Startbildschirm öffnet mit dem Reiter **„Unterricht: Kapitel“**:

1. **Klasse wählen** (1.–4.).
2. **Kapitel wählen.** Jede Kapitelkarte zeigt Lernziele („Ich kann …“), Lehrplan-Kompetenzen und – für die Lehrperson – die Buchseiten.
3. **Starten:** Die Stationen führen durch das Kapitel – mit Karten am Globus, Fragen, Aufgaben, Lösungen und Quiz (wie bei den Themen).
4. **Ins Heft:** Die letzte Station ist immer die **Heftseite**: Merktext, Tabelle, wichtige Begriffe, Skizzen-Auftrag – groß, hell,
   zum Abschreiben. Taste **H** zeigt sie jederzeit, **A−/A+** ändern die Schriftgröße, **Drucken** macht ein Blatt oder PDF. Der Knopf
   „Heftseite“ auf der Kapitelkarte springt direkt dorthin.
5. **Arbeitsblatt:** Über der Heftseite lässt sich auf „Lückentext“ und „Arbeitsblatt“ umschalten; „Lösung“ zeigt das passende Lösungsblatt. Der Knopf „Arbeitsblatt“ auf der Kapitelkarte öffnet es direkt.

Links und QR-Codes funktionieren wie bei Themen: `#thema=k1-erdbeben&station=3&schueler`.

**Kapitel anlegen:** `kapitel/_vorlage.js` kopieren, ausfüllen, Dateinamen in `kapitel/liste.js` eintragen. Kapitel können Ebenen aus den
Themen mitbenutzen (`ausThemen: { naturgefahren: ['erdbeben'] }`) – Quelle und Stand kommen mit. Buchseiten: Feld
`buch: { schulbuch: '12–17', arbeitsbuch: '4', lehrerband: '' }`.

**Schulbücher:** Die Kapiteltexte sind **selbst formuliert** nach dem Lehrplan GW 2023. Buchinhalte (Texte, Bilder, Aufgaben) gehören
nicht in diese Dateien: Die Fassung ist online öffentlich, und die öbv-Nutzungsbedingungen (Stand abgerufen 06.12.2026, Punkte 4.2 und 13)
untersagen das Anbieten im Internet sowie KI-Zugriffe und KI-Zusammenfassungen ohne schriftliche Lizenz. Erlaubt und vorgesehen ist der
**Verweis auf die Seiten** im Buch.

Angelegt: **36 Kapitel** – 1. Klasse 9, 2. Klasse 8, 3. Klasse 10, 4. Klasse 9. Zusammen decken sie alle 48 Kompetenzen des Lehrplans ab (automatisch geprüft).
Gliederung und Nummern folgen vorerst dem Lehrplan; sie werden an die Reihenfolge im Schulbuch angepasst, sobald die Kapitelliste mit Seiten vorliegt.

| Klasse | Kapitel |
|---|---|
| 1. | Kontinente und Ozeane · Gradnetz und Karten · Wohnort und Schulweg · Bedürfnisse, Einkaufen, Geld · Arm und reich · Stadt und Land · Woher kommt unser Essen? · Das Klima verändert sich · Naturgefahr Erdbeben |
| 2. | Energie · Ressourcen der Erde · Wasser, Boden, Luft schützen · Berufe und Wirtschaftssektoren · Arbeitsteilung · Verkehr, Handel, Internet · Märkte · Eigene Geschäftsidee |
| 3. | Bundesländer · Bevölkerung Österreichs · Vielfalt · Bildungswege, Arbeit, Einkommen · Standortfaktoren · Wirtschaftsregionen · Preise und Marktwirtschaft · Steuern, Unternehmen, Innovation · Wirtschaft in Zahlen · Zentren und Peripherien |
| 4. | Der Mensch verändert die Natur · Klimawandel und Artensterben · Nachhaltigkeit und Mitgestalten · Europa und EU · Werte, Binnenmarkt, Euro · Chancen und Herausforderungen der EU · Weltbevölkerung · Städte und Ballungsräume · Eine vernetzte Welt |

## Starten

**Doppelklick auf `Geoatlas.html`.** Kein Installieren, kein Server. Läuft in Chrome, Edge, Firefox und Safari.

Internet ist nötig (Globus-Bibliothek und Satellitenbild werden beim Öffnen geladen). Ohne Internet erscheint eine Meldung.

Direkt in ein Thema springen (z. B. als Lesezeichen): `Geoatlas.html#thema=eu&station=3` · freies Erkunden: `Geoatlas.html#frei`.

### Für Schülerinnen und Schüler (iPad, Handy, Computer)

Einmal online stellen (kostenlos, z. B. GitHub Pages) – Schritt für Schritt in **`docs/VEROEFFENTLICHEN.md`**.
Danach im Atlas **„Teilen“**: Link kopieren oder **QR-Code** am Beamer zeigen. Mit „Schüleransicht“ fehlen die Lehrer-Werkzeuge,
mit „Lösungen ausblenden“ die Lösungen. Der Einstieg ist für die gemeinsame Arbeit am Beamer gedacht und in Schüler-Links ausgeschaltet (Häkchen im Dialog). Am iPad lässt sich der Atlas „Zum Home-Bildschirm“ hinzufügen und startet dann wie eine App.

## Im Unterricht

| Was | Wie |
|---|---|
| Thema wählen | Startbildschirm (Klick auf „Geoatlas“ oben links bringt ihn zurück) |
| Stationen durchgehen | „Weiter ›“ bzw. Pfeiltasten, Leertaste, Bild↓/Bild↑ (funktioniert mit Präsentations-Klicker) |
| Station aus-/einblenden | Taste **S** oder „–“ an der Karte |
| Präsentationsmodus | Taste **P**: weniger Knöpfe, größere Schrift · **F** = Vollbild |
| Land anklicken | Steckbrief: Hauptstadt, Einwohner, BIP/Kopf, Beschäftigte nach Sektoren, Werte des Themas, Quellen; darunter vier Aufklappbereiche (Naturraum, Bevölkerung und Gesellschaft, Wirtschaft, Mensch und Umwelt) mit „Karte“-Knöpfen |
| Ebenen | Taste **E**: Themenebenen ein/aus, Deckkraft, Legende, „i“ = Quelle und Datenstand; Grundkarte (Satellit, Landkarte, Relief, Schlicht), Globus/flache Karte |
| Zeitleiste | erscheint automatisch bei Zeit-Ebenen (z. B. EU-Erweiterung) – Regler oder ▶ |
| Suchen | Feld oben (Taste **/**): Länder und Städte sofort, alles andere „online suchen“ |
| Werkzeuge | Marker setzen, **Nachricht verorten**, Linie/Route zeichnen, **Entfernung messen**, **Quiz „Finde das Land“** |
| Teilen | Link oder QR-Code zur aktuellen Station, wahlweise Schüleransicht und ohne Lösungen |
| iPad / Smartboard | ein Finger dreht, zwei Finger zoomen und neigen, Antippen zeigt den Steckbrief; größere Tippflächen |

### Nach Lehrplan geordnet

Der Startbildschirm hat Reiter **„Alle Themen“** und **„1.–4. Klasse“**. Jede Klasse zeigt die Kompetenzbereiche des
Lehrplans GW 2023 (Mittelschule und AHS-Unterstufe) mit allen 48 Kompetenzen (in Kurzform). Neben jeder Kompetenz steht,
welches Atlas-Thema passt – oder eine Idee, wie man die Werkzeuge dafür nutzt, oder der Hinweis, dass sie kaum kartografisch ist.
Ein Thema kann mehreren Klassen dienen (z. B. „Bevölkerung“ für 3. und 4. Klasse) und erscheint dann überall.

**Ebenen kombinieren:** In jeder Stunde lassen sich über die Ebenen-Leiste („Ebenen kombinieren“) Ebenen aus anderen Themen dazunehmen –
z. B. Erdbeben + Einkommensgruppen oder Bevölkerungsdichte + Megastädte. So kann man jederzeit auf frühere Themen zurückgreifen.

| Klasse | Thema | Lehrplan | Inhalt |
|---|---|---|---|
| 1. | **Orientierung auf der Erde** | 1.3, 1.4 (4.4) | Kontinente, Ozeane, Gradnetz, Wende- und Polarkreise, Maßstabsebenen bis zur eigenen Schule |
| 1. | **Arm und reich** | 1.5, 1.7, 4.10 | Einkommensgruppen, BIP pro Kopf, Lebenserwartung, Säuglingssterblichkeit, Strom, Trinkwasser |
| 1. | **Ernährung und Landwirtschaft** | 1.8, 1.10, 2.3 | Agrarfläche, Getreideertrag, Unterernährung, Klimawandel und Ernte |
| 1. | **Naturgefahren: Erdbeben** | 1.11, 1.12 | Plattengrenzen, **Erdbeben der letzten 30 Tage live**, Betroffenheit, Naturgefahren in Österreich |
| 1./2./4. | **Klimawandel und Energie** | 1.9, 2.1, 4.1–4.3 | Treibhauseffekt, CO₂ pro Kopf, erneuerbare Energie, Wald, Maßnahmen |
| 2./4. | **Wasser, Boden, Wald** | 2.2, 2.3, 4.1 | Trinkwasser, Waldanteil, Bodennutzung und Versiegelung |
| 1./2. | **Die drei Wirtschaftssektoren** | 1.6, 2.4, 2.5 | Beschäftigte nach Sektoren weltweit, Sektorenwandel, BIP |
| 2./3./4. | **Welthandel und Seewege** | 2.5, 2.6, 3.14, 4.10 | Engstellen, Seewege, Häfen, Internetnutzung |
| 3. | **Zentren und Peripherien in Österreich** | 3.1, 3.5, 3.15–3.17 | 94 politische Bezirke: Dichte, Bevölkerungsveränderung 2017–2024, Statutarstädte, „Speckgürtel“ um Wien, Zentrum–Peripherie im Satellitenbild, Raumnutzung am Stadtrand |
| 3. | **Leben und Wirtschaften in Österreich** | 3.1, 3.4, 3.5, 3.13–3.16 | 9 Bundesländer + Quiz, Einwohner, Dichte, BIP, Arbeitslosigkeit; Österreich im europäischen Vergleich (Inflation, Export, Alterung) |
| 4. | **Die Europäische Union** | 4.4–4.6 | Mitglieder, Erweiterung mit Zeitleiste, Brexit, Grundfreiheiten, Schengen, Euro, Institutionen, Kandidaten, Quiz |
| 1./3./4. | **Bevölkerung und Städte** | 1.6, 3.1, 4.7, 4.8 | Dichte, Wachstum, Kinderzahl je Frau, junge/alte Länder, Verstädterung, Megastädte |
| – | **Freies Erkunden** | alle | alle Grundlagen, Steckbriefe, Werkzeuge, alle Ebenen kombinierbar |

Quiz „Finde das Land“: Nachbarländer, EU-Staaten, Europa, große Länder der Welt, **Bundesländer Österreichs**, **Bezirke eines Bundeslands** (je Bundesland wählbar).
Ein Klick auf einen Bezirk oder ein Bundesland zeigt immer seine Eckdaten (Einwohner, Fläche, Dichte, Veränderung bzw. BIP und Arbeitslosigkeit). Während des Quiz sind Namen und Legende ausgeblendet; beschriftete Grundkarten werden kurz auf Satellit umgestellt.

## Erweitern

- **Neues Thema:** `themen/_vorlage.js` kopieren, anpassen, Dateinamen in `themen/liste.js` eintragen, Seite neu laden. Fehler in der Datei zeigt der Atlas als Hinweis an.
- **Ohne Programmieren:** Im Atlas Marker setzen → Werkzeuge → „Als Themendatei speichern“ → Datei in `themen/` legen und in `liste.js` eintragen. Aus jedem Marker wird eine Station.
- **Eigene Tabellen:** Werkzeuge → „Datei öffnen …“ nimmt CSV (aus Excel: „CSV UTF-8“, Semikolon und Dezimalkomma gehen) und GeoJSON.
  - Spalten `lat` + `lon` (oder `breite` + `länge`) → Punkte; dazu `name`, `text`, `link`, `datum`.
  - Spalte `land` (deutscher Name, englischer Name oder ISO-Code wie `AUT`) + Zahlenspalte → eingefärbte Länder mit Stufen.
  - Spalte `land` + Textspalte → Ländergruppen.
  - Der Atlas fragt nach Quelle und Datenstand. Fehlerhafte Zeilen werden übersprungen und gemeldet, nie ergänzt.
- **Kameraposition für Stationen:** hinfliegen, Werkzeuge → „Aktuelle Ansicht kopieren“, in die Themendatei einfügen.
- Ausführlich: `docs/ERWEITERN.md`. Regeln für KI-Assistenten: `AGENTS.md`.

## Sicherung

Eigene Marker, Linien und importierte Ebenen werden **im Browser** gespeichert – also nur in diesem Browser auf diesem Gerät
(auf iPads auch getrennt zwischen Safari und der Home-Bildschirm-App).
Deshalb regelmäßig: Werkzeuge → „Sicherung speichern“ (JSON-Datei). Wiederherstellen: „Datei öffnen …“ und die Sicherung wählen.
Was dauerhaft und für alle Klassen gelten soll, gehört als Themendatei in `themen/`.

## Daten und Quellen

| Daten | Quelle | Stand | Lizenz |
|---|---|---|---|
| Ländergrenzen, Ländernamen (deutsch), Hauptstädte, Städte, Häfen | [Natural Earth](https://www.naturalearthdata.com/) 1:50 Mio. (Häfen 1:10 Mio.) | Version 5.2.0-pre, abgerufen 28.11.2026 | Public Domain |
| 27 Länderkennzahlen (Sektoren, BIP, Bevölkerung, Lebenserwartung, Strom, Wasser, Landwirtschaft, CO₂, Energie, Wald, Internet, Demografie, Inflation, Arbeitslosigkeit, Export) und Einkommensgruppen | [Weltbank, World Development Indicators](https://data.worldbank.org/) | abgerufen 28.11.2026, je Land jüngster Wert (meist 2024/2025); Werte, die über 10 Jahre älter als der neueste sind, weggelassen | CC BY 4.0 |
| Zusätzliche Länderfakten im Steckbrief (Fläche, Grenzen, Nachbarn, Höhen, Klima, Naturgefahren, Bodennutzung, Medianalter, Geburten, Sterbefälle, Wanderung, Handelspartner, Gini, Kraftwerke, Feinstaub, Umweltprobleme u. a.) | [CIA: The World Factbook](https://github.com/factbook/factbook.json), Archiv als JSON; aufbereitet mit `werkzeuge/laenderfakten_aufbereiten.py` | letzter Archivstand vor der Einstellung des Factbook im Februar 2026, abgerufen 26.12.2026; Bezugsjahr je Wert | Public Domain |
| Bezirke: Einwohner 2017 und 2024, Fläche, Anzahl der Gemeinden | [Eurostat/GISCO, Local Administrative Units](https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/local-administrative-units) (Gemeindedaten, Ursprung Statistik Austria), zu 94 politischen Bezirken summiert; Wien als ein Bezirk | Gemeindestand 2024 bzw. 2017 | Wiederverwendung mit Quellenangabe |
| Bundesländer- und Bezirksgrenzen | [Statistik Austria](https://data.statistik.gv.at) (Stand 01.01.2021), vereinfacht von [F. Perlot](https://github.com/ginseng666/GeoJSON-TopoJSON-Austria) | 2021 | CC BY 4.0 |
| Bundesländer: Einwohner, Fläche, BIP pro Kopf (KKS), Arbeitslosenquote | [Eurostat](https://ec.europa.eu/eurostat) (NUTS 2 = Bundesländer) | Einwohner 1.1.2025, BIP 2024, Arbeitslosigkeit 2025 | Wiederverwendung mit Quellenangabe |
| Plattengrenzen | [Bird (2003), PB2002](https://github.com/fraxen/tectonicplates), aufbereitet von H. Ahlenius | Modell 2003 | ODC-BY 1.0 |
| Erdbeben (live) | [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php), Stärke ≥ 4,5, letzte 30 Tage | beim Einschalten abgerufen | gemeinfrei |
| Französisch-Guayana im Europa-Einstieg | Europäische Kommission: [Outermost regions](https://ec.europa.eu/regional_policy/policy/themes/outermost-regions_en), [Factsheet Französisch-Guayana](https://ec.europa.eu/regional_policy/en/information/publications/factsheets/2017/les-regions-ultraperipheriques-terres-europeennes-dans-le-monde-guyane) | Factsheet vom 24.10.2017 | nur verlinkt |
| Kapiteltexte und Heftseiten (`kapitel/`) | eigene Formulierung nach dem Lehrplan GW 2023; Karten aus den Themen (Quellen dort) | 26.12.2026 | Unterrichtsmaterial; keine Schulbuchinhalte |
| Lehrplan-Gliederung | [BGBl. II Nr. 1/2023, Lehrplan GW](https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2023_II_1/Anlagen_0005_602132D5_6AB7_4D68_B4E4_6CF508085BA2.pdfsig) | 02.01.2023 | Rechtsvorschrift (frei) |
| EU-Mitglieder, Euro, Schengen, EWR, Kandidaten, Institutionen | europa.eu, EZB, Rat der EU, EFTA, EU-Kommission; Zypern-Schengen: Cyprus Mail 11.10.2026 – Links in `daten/eu.js` | 28.11.2026 | Fakten; Koordinaten von Hand gesetzt |
| Engstellen, schematische Seewege | [EIA: World Oil Transit Chokepoints](https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/wotc.pdf) | Bericht vom 25.06.2024 | Lage von Hand gesetzt; Linien schematisch |
| Grundkarte Satellit | [Sentinel-2 cloudless 2024 von EOX](https://s2maps.eu) (enthält veränderte Copernicus-Sentinel-Daten) | 2024 | CC BY-NC-SA 4.0 – nicht-kommerziell, Schulunterricht erlaubt |
| Grundkarte Relief | [OpenTopoMap](https://opentopomap.org) | laufend | CC-BY-SA; für geringe Nutzung gedacht |
| Grundkarte Landkarte | OpenStreetMap, tile.openstreetmap.org | laufend | ODbL; [Nutzungsregeln](https://operations.osmfoundation.org/policies/tiles/): kostenlos für geringe Nutzung, Namensnennung |
| Grundkarte Schlicht | Natural Earth II (mit CesiumJS) | – | Public Domain |
| Online-Suche | [Photon (komoot)](https://photon.komoot.io), Daten OpenStreetMap | laufend | kostenloser öffentlicher Dienst, faire Nutzung |
| Globus-Bibliothek | [CesiumJS 1.147.0](https://cesium.com/platform/cesiumjs/) über cdn.jsdelivr.net | 02.11.2026 | Apache-2.0, kostenlos |
| QR-Code (nur im Teilen-Dialog) | [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) von Kazuhiko Arase über cdn.jsdelivr.net, wird erst beim Teilen geladen | 07.08.2025 | MIT, kostenlos, kein Schlüssel |
| 3D-Gelände (optional) | Cesium ion, eigener kostenloser Schlüssel | – | kostenloses Kontingent; Schlüssel bleibt nur im Browser |

Daten neu laden: `python3 werkzeuge/daten_aufbereiten.py` (Natural Earth und Weltbank; schreibt `daten/*.js`). `daten/eu.js` wird von Hand gepflegt.
Länderfakten neu erzeugen: `python3 werkzeuge/laenderfakten_aufbereiten.py` (lädt das Factbook-Archiv von GitHub; schreibt `daten/laenderfakten.js`). Das Factbook wird nicht mehr aktualisiert; die Werte altern also.

## Geprüft und nicht geprüft

### Version 3.1.0 (26.12.2026)

- `test/tests.html`: 609 Tests bestanden (41 neu: Einstieg in jedem Kapitel, Arbeitsblatt für jedes Kapitel und Thema samt Prüfregeln, keine Lösung auf der Schülerfassung, Steckbrief-Bereiche, jede anklickbare Angabe ergibt eine gültige Karte mit Quelle, Stand und Genauigkeit).
- `test/ablauf.html`: 366 Prüfungen bestanden, darin neu die Teile „Länder-Steckbrief“ und „Arbeitsblatt“; das Durchschalten öffnet jetzt bei allen 48 Kapiteln und Themen auch Arbeitsblatt und Lösungsblatt.
- Ausgeführt in Chromium per `file://`, ohne Zugriff auf Kartenbilder. Steckbrief (Brasilien, Karte „Wald“) und ein Arbeitsblatt samt Lösung als A4-PDF angesehen.
- Länderfakten: Stichproben für Österreich, Brasilien, Niger, Japan, Australien, Ägypten gelesen. Prozentwerte außerhalb 0 bis 100 werden beim Aufbereiten verworfen.
- **Nicht geprüft:** die neuen Satellitenausschnitte der Rätselbilder am echten Gerät (Rotterdam, Naschmarkt, Erzberg, AKH Wien, Wien-Zentrum, Lesachtal, Aralsee, Tokio, UNO-City); die Dauer der neuen Einstiege mit Stoppuhr; die neuen Einstiege und Arbeitsblätter im Unterricht; Ausdruck aller 48 Arbeitsblätter auf Papier (nur eines als PDF angesehen); echtes iPad, Smartboard, Safari, Firefox. Die Factbook-Werte wurden nicht einzeln gegen eine zweite Quelle geprüft.

### Version 3.0.1 (26.12.2026)

- `test/tests.html`: 568 Tests bestanden. `test/ablauf.html`: 210 Prüfungen bestanden, darin neu die Teile „Quiz“ und „Station mit eigener Grundkarte“. Gegenprobe: Mit dem Code von 3.0.0 schlagen die neuen Prüfungen an.
- Ausgeführt in Chrome über einen lokalen Server, ohne Zugriff auf Kartenbilder.
- Nicht geprüft: dieselben Punkte wie bei 3.0.0.

### Version 3.0.0 (26.12.2026)

**Automatisch, jederzeit wiederholbar** (in Chrome per `file://` ausgeführt):

- `test/tests.html`: 567 Tests bestanden. Darin alle 48 Lückentexte (5 bis 12 Lücken, kein Lösungswort sonst auf dem Blatt, Wortkasten passt), Regeln für Einstiege, Zahlen der Schätzfragen gegen die Daten.
- `test/ablauf.html`: 193 Prüfungen bestanden. Darin alle 36 Kapitel und 12 Themen mit jeder Station, jeder Heftseite in drei Fassungen und jedem Einstiegsschritt; Erdbeben-Einstieg samt Ausfall des Dienstes; Abstimmung, Auflösen, Neuladen und Löschen; Links mit und ohne `station`, `loesung=aus`, `einstieg=aus`; abgeschaltete Einstiege; Tasten bei laufender Uhr und im Quiz; Breite am Handy und iPad (nachgebildet).
  Die Erdbeben sind dabei technische Testpunkte.

**Einmal von Hand gestartet** (Skripte außerhalb des Repositorys): 144 PDF-Ausgaben (48 Heftseiten × Text, Lückentext, Lösung), jede genau eine A4-Seite. Bildschirmfotos angesehen: Handy 390×800, iPad 1180×820 und 820×1180 (nachgebildet), Beamer 1920×1080 im Präsentationsmodus.

**Nicht geprüft – bitte beim ersten Einsatz ansehen:**

- **Satellitenbilder aller Rätselbilder.** Kartenbilder waren in der Prüfumgebung gesperrt. Neu sind: Pazifik, Atlantik, Österreich, Nauru, Tokio, Marchfeld, Sahara, Antarktis. Am Rand der Antarktis und bei starkem Heranzoomen kann das Bild grob oder leer sein.
- **Dauer der Einstiege.** Die Minuten sind geschätzt, nicht mit der Stoppuhr erprobt.
- Echter Erdbebendienst (USGS) mit dieser Fassung; Verhalten im Schulnetz (Filter können cdn.jsdelivr.net, Kartenserver oder USGS sperren).
- Echtes iPad mit Safari, Smartboard, Ausdruck auf Papier, Firefox und Edge.
- Online-Fassung von 3.0 auf GitHub Pages samt Offline-Speicher, „Zum Home-Bildschirm“ und Scannen des QR-Codes.
- 3D-Gelände mit eigenem Cesium-ion-Schlüssel.
- Ob tile.openstreetmap.org Aufrufe aus einer lokalen Datei dauerhaft annimmt. Bleibt die Landkarte leer: „Relief“ oder „Satellit“ verwenden.

### Version 2.0.0 (25.12.2026)

Unabhängig geprüft; Ergebnis in [docs/PRUEFBERICHT_v2.0.md](docs/PRUEFBERICHT_v2.0.md). Was daraus geworden ist: [docs/UMSETZUNG_v3.0.md](docs/UMSETZUNG_v3.0.md).
Damals gesehen: Der USGS-Dienst war erreichbar (486 Beben); die Satellitenausschnitte Kaprun und Kourou wurden in Version 1 angesehen.

### Übernommen aus Version 1 (dort geprüft, nicht mit dieser Fassung wiederholt)

Geprüft am 28.11.2026:
- 83 automatische Tests (`test/tests.html` per Doppelklick öffnen): Klassen, Zeitlogik, EU-Mitgliederzahlen je Jahr (1958: 6, 1995: 15, 2004: 25, 2013: 28, 2020: 27), Euro (21) und Schengen (29), Punkt-in-Land samt Enklaven und Bundesländern, CSV-Import, Textformat, Themenexport, Bausteine, Lehrplan (4 Klassen, 14 Bereiche, 48 Kompetenzen; jede Kompetenz hat Thema, Idee oder Vermerk), Bezirke (94, davon 15 Statutarstädte, Summe ≈ 9,16 Mio., alle mit Werten), Vollständigkeit aller Themendateien.
- Bezirke: alle 12 Themen mit 75 Stationen fehlerfrei durchgeschaltet, Bezirks-Info, Bezirks-Quiz (Steiermark), Doppelklick-Start.
- 28.11.2026 abends: alle 11 Themen mit 67 Stationen im Browser durchgeschaltet (keine Fehler), Lehrplan-Startbildschirm, Ebenen kombinieren, Bundesländer-Info und -Quiz, Erdbeben live geladen.
- Im Browser (Chrome, über lokalen Testserver): Startbildschirm, alle drei Themen, Stationen mit Tastatur, Zeitleiste mit Abspielen, Länder-Steckbrief mit Sektorbalken, Quiz, Online-Suche und Flug nach Graz, Satellitenbild im Stadtzoom, Marker setzen und speichern, Präsentationsmodus.
- **Doppelklick-Betrieb (file://) in Chrome:** Globus, Themen, Daten und Beschriftung laden; Satellit, Landkarte, Relief, Schlicht und Online-Suche sind von einer lokalen Datei aus abrufbar.
  Dafür nötig: `atlas/dateimodus.js` (Chrome/Edge/Firefox blockieren sonst die Hintergrund-Worker der Globus-Bibliothek → schwarze Erde).

- 28.11.2026 (Version 0.4.0): 92 Tests grün (neu: Links zum Teilen). Im Browser mit Touch-Nachbildung in iPad-Größe hoch (820×1180) und quer (1180×820)
  sowie Handy-Größe (375×812): Startbildschirm, Station, Antippen eines Landes (ohne hängenbleibenden Tooltip), Schüleransicht ohne Lösung und ohne Lehrer-Knöpfe,
  Teilen-Dialog mit Link und QR-Code, QR-Code groß, Esc-Reihenfolge, Link-Wechsel bei offener Seite. Offline-Zwischenspeicher in Chrome registriert
  und befüllt (eigene Dateien und CesiumJS). Doppelklick-Start weiterhin ohne Konsolenfehler.

- 06.12.2026 abends, **online** (https://woc21.github.io/geoatlas/, in drei Schritten hochgeladen, GitHub-Stand Byte für Byte gleich mit `zum-hochladen`):
  Kapitel-Menü erscheint, alle 36 Kapitel mit 188 Stationen ohne Fehler, Schüler-Link ohne Lösungen und ohne Lehrer-Knöpfe, Offline-Speicher aktiv, Konsole ohne Fehler.
- 06.12.2026, Zusammenführung in diesen Ordner: 218 Tests grün; alle 36 Kapitel und 12 Themen (263 Stationen) ohne Fehler durchgeschaltet.
  **Update eines Geräts, das 0.4.0 schon kannte** (lokaler Testserver mit altem Offline-Speicher): Einstellungen bleiben erhalten (gleiche Speichernamen), das Menü „Unterricht“ erscheint einmal als Startreiter.
  Offline-Speicher fragt bei eigenen Dateien jetzt beim Server nach (`no-cache`), damit Updates sofort statt erst nach bis zu 10 Minuten ankommen.
- 06.12.2026 abends: **218 Tests grün** (neu: jede Lehrplan-Kompetenz hat ein Kapitel, Codes passen zur Klasse, Nummern eindeutig, alle 36 Kapitel fehlerfrei und mit vollständigen Quellen).
  Im Browser alle **36 Kapitel mit 188 Stationen** automatisch durchgeschaltet: keine Fehler, jede Heftseite erscheint. Datenaussagen in Lösungen (z. B. schrumpfende Bezirke, Arbeitslosigkeit Wien) an den mitgelieferten Daten nachgeprüft.
- 06.12.2026 (Version 0.5.0, Menü „Unterricht“): 113 Tests grün (neu: Kapitelprüfung, geliehene Ebenen, Heftseite, Buchverweis, beide Probekapitel).
  Im Browser über lokalen Testserver: Kapitelmenü, beide Kapitel mit allen Stationen, geliehene Ebenen (Kontinente, Plattengrenzen, Erdbeben live, Einkommensgruppen),
  Heftseite (Station, Knopf auf der Kapitelkarte, Taste H, Esc, ← schließt sie), Schüleransicht ohne Lösungen und ohne Druckknopf, Konsole ohne Fehler.

## Bekannte Grenzen

- Menü „Unterricht“: Buchseiten noch nicht eingetragen, Kapitelnummern und -grenzen vorläufig nach Lehrplan (nicht nach Schulbuch). Die Reihenfolge folgt `nr` in jeder Datei.
- Einige Kapitel sind kaum kartografisch (z. B. Märkte, Steuern, Vielfalt): Dort dient der Globus nur für Marker und Beispiele.
- Kameraansichten auf Beispielorte (z. B. Marchfeld, Stahlwerk Linz, Pasterze, Rondônia) sind von Hand gesetzt und gerundet.
- Der Lückentext entsteht automatisch aus dem Fettgedruckten und den Begriffen. Vor dem Ausdrucken ansehen.
- Das Rätselbild stellt eine beschriftete Grundkarte vorübergehend auf Satellit; danach gilt wieder die eigene Wahl.
- **Länderfakten:** Sie stammen aus dem Archiv des World Factbook, das seit Februar 2026 nicht mehr aktualisiert wird. Viele Werte sind Schätzungen; das Bezugsjahr steht beim Wert. Klima, Naturgefahren, Bodenschätze und Umweltprobleme sind **Stichworte**, die aus den englischen Texten der Quelle herausgesucht wurden: Fehlt ein Stichwort, heißt das nur, dass die Quelle es nicht nennt. Namen von Bergen und Tiefpunkten stehen in der Schreibweise der Quelle. „Kraftwerke“ zeigt Anteile an der installierten Leistung, nicht am erzeugten Strom. Für einige Länder und Gebiete fehlen Angaben.
- **Steckbrief-Karte:** Es ist immer nur eine solche Karte aktiv. Sie ist nicht Teil eines Themas und wird nicht mit Links geteilt.
- **Arbeitsblätter:** Rechenaufgaben verwenden erfundene, als Beispiel gekennzeichnete Zahlen. Bei Forschungsaufgaben mit Live- oder Steckbriefdaten nennt das Lösungsblatt den Weg, nicht jeden Wert, weil sich die Werte mit dem Datenstand ändern. Länge auf Papier vor dem Kopieren ansehen (meist zwei A4-Seiten).

- Ohne Internet startet der Globus per Doppelklick nicht. Die Online-Fassung startet nach einmaligem Laden auch offline, aber ohne Kartenbilder (nur „Schlicht“, wenn vorher geladen).
- Viele gleichzeitige Geräte belasten die kostenlosen Kartendienste. Satellit (EOX) ist voreingestellt; „Landkarte“ (OpenStreetMap) und „Relief“ sind nur für geringe Nutzung gedacht.
- Vollbild-Knopf fehlt auf dem iPhone (Apple erlaubt es dort nicht) – dort „Zum Home-Bildschirm“ verwenden.
- Ländergrenzen 1:50 Mio.: für Welt- und Länderansicht gedacht, nicht für Bezirke oder Stadtviertel.
- Historische Inhalte (EU-Erweiterung) werden auf **heutigen Grenzen** gezeigt; das steht als Hinweis an der Ebene (z. B. DDR/Deutschland, Grönland).
- Länderwerte gelten für das ganze Land; der Atlas zeigt keine Regionen.
- Eigene Einträge bleiben im jeweiligen Browser; Sicherung als Datei nötig.
- Keine automatischen Nachrichten. Nachrichten werden von Hand verortet (mit Medium, Link, Datum, Art des Ortsbezugs).
- Noch nicht aus der früheren Fassung übernommen: Klimazonen (GloH2O), UCDP-Konfliktereignisse, Chat-Befehle, gespeicherte Szenen, Rückgängig.
- Österreich bis auf Bezirksebene; Gemeinden fehlen noch. Wien zählt als ein Bezirk (die 23 Gemeindebezirke sind nicht einzeln dargestellt). Wirtschaftsregionen (3.6) gibt es nicht als Datensatz – dafür Marker/Themendatei.
- Bezirksdichte bezieht sich auf die Gesamtfläche (inkl. Gebirge und Wald), nicht auf den Dauersiedlungsraum. Statistik Austrias eigene Open-Data-Seite war beim Abruf überlastet; die Zahlen stammen daher aus den Eurostat-Gemeindedaten (Ursprung Statistik Austria).
- Kompetenzen ohne räumlichen Bezug (z. B. 2.7 Märkte, 3.10 Steuern) sind im Lehrplan-Reiter angeführt, haben aber bewusst kein Kartenthema.
- Erdbeben-Ebene braucht Internet zum USGS; fällt der Dienst aus, erscheint eine Meldung, der Rest läuft weiter.

## Aufbau

```
Geoatlas.html          ← öffnen
index.html             kurze Online-Adresse (leitet zu Geoatlas.html weiter)
manifest.webmanifest   „Zum Home-Bildschirm“ (nur online)
zwischenspeicher.js    Offline-Zwischenspeicher (Service Worker, nur online)
atlas/online.js        bindet die beiden nur online ein (beim Doppelklick passiert nichts)
atlas/symbol*.png/svg  App-Symbol
atlas/atlas.js         Globus (CesiumJS), Ebenen, Stationen, Zeitleiste, Suche, Werkzeuge, Quiz, Oberfläche
atlas/kern.js          reine Logik (getestet): Themenprüfung, Klassen, Zeit, Punkt-in-Land, CSV, Export, Länderfakten, Arbeitsblatt
atlas/atlas.css        Aussehen
atlas/dateimodus.js    macht den Doppelklick-Start möglich (Worker-Umgehung für file://)
daten/                 mitgelieferte Daten als .js (Doppelklick-tauglich), erzeugt von werkzeuge/ (eu.js von Hand)
kapitel/               Menü „Unterricht“: ein Kapitel je Datei (Klasse, Nr., Einstieg, Stationen, Heftseite, Arbeitsblatt); liste.js; _vorlage.js
themen/                Unterrichtsthemen; heftseiten.js = Heftseiten der Themen; arbeitsblaetter.js = Arbeitsblätter der Themen; liste.js = welche geladen werden; lehrplan.js = Lehrplan-Gliederung; _vorlage.js
test/tests.html        Tests der Kernlogik, Kapitel, Themen und Heftseiten
test/ablauf.html       spielt den Atlas von selbst durch (einige Minuten, Fenster offen lassen); test/ablauf.js = die Abläufe
werkzeuge/             Datenaufbereitung (Python 3)
docs/                  Erweiterungsanleitung, VEROEFFENTLICHEN.md (online stellen und teilen), PRUEFBERICHT_v2.0.md, UMSETZUNG_v3.0.md
```

### Geprüfte Anbieterbedingungen (28.11.2026)

- **EOX Sentinel-2 cloudless 2024:** CC BY-NC-SA 4.0 (Versionen 2018–2024), Namensnennung mit Link nötig, kommerzielle Nutzung kostenpflichtig – Schulunterricht ist nicht-kommerziell. [Quelle](https://eox.at/2025/03/sentinel-2-cloudless-2024/)
- **CARTO-Basiskarten:** verlangen außerhalb der CARTO-Plattform inzwischen einen API-Schlüssel – deshalb **nicht** verwendet. [Quelle](https://docs.carto.com/faqs/carto-basemaps)
- **OpenStreetMap-Kacheln, OpenTopoMap, Photon:** kostenlose Dienste für geringe Nutzung; keine Massenabrufe.
- **qrcode-generator 2.0.4:** MIT-Lizenz, kostenlos, kein Schlüssel; feste Version über jsDelivr. [Quelle](https://github.com/kazuhikoarase/qrcode-generator)
- **GitHub Pages (Hosting, Empfehlung):** kostenlos für öffentliche Repositories, nicht für kommerzielle Seiten gedacht, weiche Grenze 10 Builds pro Stunde. [Quelle](https://docs.github.com/pages/getting-started-with-github-pages/github-pages-limits)
- **Netlify Drop (Hosting, Alternative):** Hochladen ohne Konto möglich, die Seite bleibt aber nur nach Anmeldung („claim“) bestehen. [Quelle](https://docs.netlify.com/start/get-started-with-drop/)
