# Umsetzung des Prüfberichts in Version 3.0

Stand: 26.12.2026. Grundlage: [PRUEFBERICHT_v2.0.md](PRUEFBERICHT_v2.0.md).

**Wie geprüft wurde**

- **T** = `test/tests.html` (567 Tests, alle bestanden) · **A** = `test/ablauf.html` (193 Prüfungen, alle bestanden), beides in Chrome ohne Bildschirm per `file://`
- **B** = Bildschirmfotos angesehen und Maße abgelesen (Handy 390×800, iPad 820×1180 und 1180×820 nachgebildet, Beamer 1920×1080) · **P** = 144 PDF erzeugt und Seiten gezählt · **S** = einmaliges Skript im Browser
- Kartenbilder waren gesperrt, die Erdbeben sind technische Testpunkte. Kein echtes iPad, kein Smartboard, kein Papierausdruck.

## Aufgaben

| Nr. | Status | Was geändert wurde | Prüfung |
|---|---|---|---|
| M1 | umgesetzt | `atlas/atlas.js`: Punkte starten versteckt, beim Verlassen erscheinen alle | A: vor der ersten Zahl 0 sichtbar; nach „Weiter“ nach 2 s, „Zurück“/„Weiter“ und „Überspringen“ → Station 2 sind 210 von 210 sichtbar. Gegenprobe in einer Kopie ohne die Korrektur: 3 Prüfungen rot |
| M2 | umgesetzt | `ladeFehler`, Schrittfeld `nurMit` | A und S (Dienst gesperrt): Hinweis nach 0,8 s, „Weiter“ führt zu Station 1. Antwortet der Dienst gar nicht, bleibt es bei höchstens 15 s |
| M3 | umgesetzt | `atlas/kern.js`: `lueckenPlan`, `wortKasten`, `pruefeLuecken`, `heft.luecken`, Lücken in Tabellen, drei Breiten | T: sechs Prüfungen je Heftseite für alle 48 Seiten |
| M4 | umgesetzt | alle `kapitel/*.js`, `themen/heftseiten.js` | T, P: 144 von 144 PDF genau eine A4-Seite |
| M5 | umgesetzt | Knopf „Heftseite zeigen“ in der festen Leiste; Zeichen ✓/✗ statt roter Sätze | A, B in vier Größen |
| M6 | umgesetzt | `atlas/atlas.css`: `--st-rand`, Raster für Aussagen; Knopf „–“ im Einstieg | A bei 390 und 820 px; B: Karte bei 1180×820 (Touch) 592 px hoch |
| M7 | umgesetzt | `test/ablauf.html`, `test/ablauf.js`, eine Zeile in `Geoatlas.html` | A. **Anders als im Bericht:** Chrome trennt lokale Dateien, der Test läuft deshalb im Rahmen selbst und meldet das Ergebnis zurück |
| M8 | umgesetzt | `pruefeEinstieg` mit Ebenenliste, Aufruf aus `pruefeKapitel` und `pruefeThema` | T: Beispiel aus B19 ergibt 6 Fehler; je Regel ein Test |
| M9 | umgesetzt | `loesung=aus` in Einstieg und Rückblick, `einstieg=aus`, Häkchen im Teilen-Dialog | T, A. Zusätzlich entfällt bei `loesung=aus` der Schritt „In Südamerika!“, weil er das Rätsel verrät |
| M10 | **teilweise** | Texte der drei Einstiege, zwei Quellen für Französisch-Guayana | Quellenangaben von der beauftragenden Sitzung recherchiert. „Hier zahlt man mit Euro“ ersetzt, weil `daten/eu.js` nur Frankreich nennt. **Offen: Stoppuhr-Probe** durch die Lehrperson |
| M11 | umgesetzt | README, `docs/ERWEITERN.md`, `AGENTS.md` | gelesen und abgeglichen |
| S1 | **teilweise** | Einstiege für die übrigen 8 Kapitel der 1. Klasse | T, A, B (9 von 18 Schritten angesehen, ohne Satellitenbild). Offen: 2. bis 4. Klasse, Dauer mit Stoppuhr, Blick auf die Satellitenbilder |
| S2 | umgesetzt | Themen-Karten mit Knöpfen, `einstiegVon` | A: 12 Karten, Zahl stimmt. `einstiegVon` ist getestet, wird aber noch von keinem Thema benutzt |
| S3 | umgesetzt | `schaetzen.ausEbene`, `kern.schaetzWert` | T und A: Anzeige gleich Daten (Energie 36, Lebenserwartung 82) |
| S4 | umgesetzt | Speicher `atlas2-einstieg-v1`, 14 Tage, „Abstimmung löschen“ | T, A (Neuladen), S (alter Eintrag wird entfernt) |
| S5 | umgesetzt | Kartenbreite folgt der Schrift, Startwert 1,3; Ebenen-Leiste öffnet sich | B: vier Aussagen ohne Rollen bei 23,8 px; A und S für die Leiste |
| S6, S7 | offen | nicht Teil von 3.0 | – |
| K1, K2, K4, K5 | offen | nicht Teil von 3.0 | – |
| K3 | umgesetzt | zweiter Tastendruck bei laufender Uhr, Quiz sperrt Blättern, Grundkarte kommt zurück, Kopfleiste im Rätsel gekürzt | A |
| K6 | umgesetzt | Zeile mit Stationszahl und Einstieg auf jeder Karte | A für alle 36 Kapitel. Gezählt wird mit „Ins Heft“, damit die Zahl zu „Station 1 von n“ passt |

## Befunde

| Nr. | Status | Erledigt mit / Anmerkung |
|---|---|---|
| B01, B02 | umgesetzt | M1 |
| B03 | umgesetzt | M2 |
| B04, B05, B06 | umgesetzt | M3, M4 |
| B07, B08 | umgesetzt | M5 |
| B09 | umgesetzt | M9 |
| B10, B11 | umgesetzt | M6. Die Variante „Text links, Knöpfe rechts ab 1000 px Kartenbreite“ entfällt: Die Karte wird in der Voreinstellung nie so breit |
| B12 | umgesetzt | S5 |
| B13 | umgesetzt | S4 |
| B14 | umgesetzt | M9 |
| B15 | teilweise | Texte und Art je Schritt geändert; Dauer „ca. 8 Minuten“ ist geschätzt |
| B16 | umgesetzt | Auswahl 5 / 50 / 500 |
| B17 | umgesetzt | Aussage eindeutig, zweite Quelle |
| B18 | umgesetzt | „Kinderzahl je Frau“ auf Heftseite, in der Station und als Name der Ebene. In Version 1 steht der Fehler weiterhin |
| B19 | umgesetzt | M8 |
| B20 | umgesetzt | M7 |
| B21 | umgesetzt | M11 |
| B22 | umgesetzt | S2 |
| B23 | umgesetzt | S5 |
| B24 | umgesetzt | M6 |
| B25, B26, B27 | umgesetzt | K3 |
| B28 | umgesetzt | M3 |
| B29 | umgesetzt | `kern.schaetzZahl`; falsche Eingabe wird markiert und überschrieben (T, S) |
| B30 | teilweise | nur `aria-pressed` an Abstimmung und Auswahl; der Rest ist K4 |
| B31 | umgesetzt | Lehrerhinweise nennen die Station, die kürzer werden kann |
| B32 | umgesetzt | M4 |
| B33 | umgesetzt | README, Abschnitt „Neu in 2.0“ |
| B34 | umgesetzt | K6 |

## Abweichungen von den Textvorschlägen

- **Erdbeben-Heftseite:** „Platten“ und „Naturgefahr“ stünden nach dem Vorschlag noch einmal auf dem Blatt. Neue Überschrift „Warum die Erde bebt“; Lücken sind Zentimeter, Spannung, vorbereitet, Feuerring, Naturgefahr.
- **Berufe, Standortfaktoren, Orientierung und weitere:** Wo ein Vorschlag die Tests aus M3 verletzt hätte, wurde der Satz umgestellt. Einzelne Begriffe stehen jetzt im Merktext statt in der Begriffsliste (z. B. Globalisierung).
- **17 Seiten** ohne Skizze und Aufgabe haben eine Aufgabe bekommen (bei der Geschäftsidee eine Skizze).
- **Schreiblinien:** Der Stern steht nicht in der Datei, der Atlas setzt ihn im Lückentext selbst (im Textformat bedeutet * kursiv).
- **Aufzählungen:** Bei gleichrangigen Wörtern (z. B. Geburten, Sterbefälle) ist die Reihenfolge offen.

## Zusätzlich gefunden und behoben

- Beim Drucken der Heftseite war der Seitenrand dunkel (schon in 2.0).
- Meldungen am unteren Rand verdeckten am Handy die Knöpfe der Karte; sie lassen Berührungen jetzt durch.
