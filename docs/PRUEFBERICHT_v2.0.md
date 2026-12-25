# Prüfbericht Geoatlas 2.0

- **Datum:** 25.12.2026
- **Prüfung durch:** Claude Fable 5.2 (unabhängige Prüfung, kein Programmcode geändert)
- **Geprüfter Stand:** Commit `115f351` („Geoatlas 2.0.0: Einstiege, Heftseiten für alle Themen, Lückentext“), verglichen mit Version 1 (`woc21/geoatlas`, 0.5.0)

## Kurzurteil

Version 2.0 hält das wichtigste Versprechen: Aus Version 1 ist nichts weggefallen. Alle 36 Kapitel, 12 Themen, Stationen, Quiz, Teilen, Schüleransicht, Präsentationsmodus und Links mit `station=…` funktionieren, die Speicher sind sauber von Version 1 getrennt, und jede der 48 Heftseiten passt in allen drei Fassungen auf eine A4-Seite.
Nicht unterrichtsreif sind zwei neue Teile. Der Erdbeben-Einstieg verrät die Lösung vor dem Auflösen, zeigt nach einem zu frühen „Weiter“ nur einen Teil der Beben und hängt ohne Internet 17 Sekunden. Der Lückentext entsteht rein mechanisch: Auf 40 von 48 Seiten steht mindestens ein Lösungswort offen auf demselben Blatt, 6 Seiten haben weniger als 5 Lücken.
Die drei Einstiege sind didaktisch brauchbar, aber einer dauert deutlich länger als angegeben und zwei Formulierungen passen nicht zur Schulstufe.
Für Version 3.0 braucht es vor weiteren 45 Einstiegen zuerst feste Regeln (Qualitätsraster, strengere Prüfung im Code) und automatische Ablauftests im Repo.

## So wurde geprüft

**Im Browser nachgestellt** (Chrome ohne Bildschirm, `file:///…/Geoatlas.html`, CesiumJS 1.147 lokal eingespielt):

- `test/tests.html`: 277 Tests bestanden.
- Alle 36 Kapitel und 12 Themen in vier Gruppen durchgeschaltet (Stationen, Heftseite, Lückentext, Lösung, Einstiegsschritte), Konsole ohne Fehler.
- Einstiege: Überspringen, Zurück, Weiter mitten in der Erdbeben-Animation, Themenwechsel mitten in der Animation, Uhr doppelt gestartet, Tasten ← → Leertaste H S Esc P, Quiz während des Einstiegs, Einstiege abgeschaltet, Link ohne und mit `station=…`, Schüleransicht mit `loesung=aus`, Erdbebendienst nicht erreichbar.
- Darstellung mit Bildschirmfotos und Messwerten: Handy 390×800 (Touch), iPad 820×1180 und 1180×820 (Touch), Beamer 1920×1080 im Präsentationsmodus. Gemessen: Größe und Lage der Karte, Rollbalken, Tippflächen unter 40 px, Kontraste.
- Druck: 144 PDF-Ausgaben (48 Heftseiten × Text, Lückentext, Lösung) erzeugt und Seiten gezählt; drei davon angesehen.

**Per Skript ausgewertet** (Node, ohne Browser): Lückentexte aller 48 Heftseiten (Anzahl Lücken, Wortkasten, längste Lücke, ähnliche Wörter, Lösungswörter, die anderswo auf dem Blatt offen stehen). Aussagen der 12 Themen-Heftseiten gegen die Stationstexte in `themen/*.js` abgeglichen. `kern.pruefeEinstieg` mit absichtlich fehlerhaften Einstiegen gefüttert.

**Nur im Code gelesen:** Offline-Zwischenspeicher (`zwischenspeicher.js`), Trennung der Speichernamen, Grundkartenwechsel beim Rätselbild.

**Nicht prüfbar:** siehe Abschnitt „Nicht geprüft“ am Ende.

Die Erdbeben stammen in allen Läufen aus 486 technischen Testpunkten, nicht vom echten USGS-Dienst. Kartenbilder (Satellit, Landkarte) waren gesperrt; der Globus erschien ohne Satellitenbild.

## Befunde im Überblick

P1 = Fehler oder Risiko im Unterricht · P2 = deutliche Verbesserung · P3 = Feinschliff.
BELEGT = nachgestellt oder per Skript gemessen · VERMUTUNG = nur aus dem Code gelesen.

| Nr. | Prio | Bereich | Befund | Status |
|---|---|---|---|---|
| B01 | P1 | Code | Erdbeben-Einstieg: Alle Punkte sind sichtbar, bevor aufgelöst wird | BELEGT |
| B02 | P1 | Code | „Weiter“ während der Animation: Schritt 2 zeigt nur einen Teil der Beben | BELEGT |
| B03 | P1 | Code | Ohne Erdbebendaten: 17 Sekunden Wartezeit, falscher Knopfname, leerer Schritt 2 | BELEGT |
| B04 | P1 | Inhalt | Lückentext: Lösungswörter stehen auf 40 von 48 Seiten offen auf dem Blatt | BELEGT |
| B05 | P1 | Inhalt | Lückentext: Wortkasten mit Fast-Dubletten, zu wenig Wörtern und Wortgruppen | BELEGT |
| B06 | P2 | Inhalt | Lückentext: 6 Seiten mit weniger als 5 Lücken, 2 Seiten mit zwei Arten von Lücken | BELEGT |
| B07 | P2 | Bedienung | „Ins Heft“: Knopf „Heftseite groß zeigen“ liegt unter der Navigationsleiste | BELEGT |
| B08 | P2 | Bedienung | Rückblick: Richtige Aussage erscheint rot; Unbeantwortetes zählt als falsch | BELEGT |
| B09 | P2 | Code | „Lösungen ausblenden“ gilt nicht für Rückblick und Schätzfrage | BELEGT |
| B10 | P2 | Bedienung | Handy 390 px: Stationskarte lässt sich seitlich verschieben | BELEGT |
| B11 | P2 | Bedienung | iPad quer und Handy: Abstimmungsknöpfe brechen uneinheitlich um, Karte verdeckt den Globus | BELEGT |
| B12 | P2 | Code | Ebenen-Leiste samt Legende bleibt nach dem Einstieg geschlossen | BELEGT |
| B13 | P2 | Code | Abstimmung und Tipps gehen verloren (Neuladen, Zurück und Weiter) | BELEGT |
| B14 | P2 | Bedienung | Geteilter Link „Thema von Anfang an“ startet auf Schülergeräten den Einstieg | BELEGT |
| B15 | P2 | Inhalt | Energie-Einstieg: Dauer zu knapp angegeben, Fachwort und Prozent zu schwer | BELEGT |
| B16 | P2 | Inhalt | Erdbeben-Einstieg: Schätzfrage ohne Bezugsrahmen für 10-Jährige | BELEGT |
| B17 | P2 | Inhalt | Europa-Einstieg: eine Aussage mehrdeutig, eine Quelle deckt den Satz womöglich nicht | BELEGT / unklar |
| B18 | P2 | Inhalt | „Geburtenrate“ falsch erklärt (aus Version 1 übernommen) | BELEGT |
| B19 | P2 | Code | `pruefeEinstieg` übersieht fehlende Ebenen; Themen-Einstiege werden nicht geprüft | BELEGT |
| B20 | P2 | Test | Keine Ablauftests im Repo; Aussagen im README sind nicht wiederholbar | BELEGT |
| B21 | P2 | Doku | README widerspricht sich (Lückentext, Doppelklick); Anleitung nur für Kapitel | BELEGT |
| B22 | P2 | Bedienung | Themen: keine Einstiegs-Anzeige, kein Heftseiten-Knopf, falsche Stationszahl | BELEGT |
| B23 | P2 | Bedienung | Beamer: Einstiegskarte bleibt 560 px schmal, auch bei größter Schrift | BELEGT |
| B24 | P3 | Bedienung | Einstiegskarte hat keinen Knopf zum Ausblenden (nur Taste S) | BELEGT |
| B25 | P3 | Code | Leertaste und → springen während Uhr oder Quiz weiter | BELEGT |
| B26 | P3 | Code | Rätselbild stellt die Grundkarte dauerhaft auf Satellit | VERMUTUNG |
| B27 | P3 | Bedienung | Rätselbild: Kapitelname in der Kopfleiste verrät einen Teil | BELEGT |
| B28 | P3 | Druck | Lösungsblatt: Leerzeichen vor Satzzeichen; Lückenlänge verrät Wortlänge | BELEGT |
| B29 | P3 | Bedienung | Schätzfrage: ungültige Eingabe bleibt stehen, „ca. 500“ wird abgelehnt | BELEGT |
| B30 | P3 | Bedienung | Barrierefreiheit: Zustand der Knöpfe, Fokus, Kontrast, Uhr | BELEGT |
| B31 | P3 | Inhalt | Station 1 wiederholt bei Energie und Erdbeben die Frage aus dem Einstieg | BELEGT |
| B32 | P3 | Inhalt | Themen-Heftseiten: zwei sprachliche Schwächen | BELEGT |
| B33 | P3 | Doku | Eigene Marker und Einstellungen aus Version 1 kommen nicht mit | BELEGT |
| B34 | P3 | Bedienung | Startseite: Stationszahl am Knopf „Starten“ entfallen | BELEGT |

## Befunde im Einzelnen

### P1 – Fehler oder Risiko im Unterricht

**B01 · Code · Alle Erdbeben sind sichtbar, bevor aufgelöst wird**
- Beleg: `atlas/atlas.js:484–497` schaltet die Ebene ein, `zeichnePunkte` (Zeile 338) zeichnet alle Punkte sichtbar, erst der nächste 100-ms-Takt blendet sie aus. Messung bei 1280×800: im ersten Bild mit Daten 486 von 486 Punkten sichtbar, während im Ergebnisfeld noch „Daten werden geladen …“ steht.
- Auswirkung: Die Klasse sieht für einen Augenblick das ganze Muster. Der Aufbau „ein Beben nach dem anderen“ verliert seine Wirkung.
- Änderung: Vor `zeichneEbene(z)` in `bindeSchaetzen` `z.versteckt = true` setzen. In `zeichnePunkte` nach `viewer.dataSources.add(ds)`: `if (z.versteckt) ds.entities.values.forEach((e) => (e.show = false));`. Die Animation blendet dann nur noch ein.
- Abnahme: Ein Zähler pro Bild (wie in der Prüfung) meldet zwischen Klick auf „Auflösen“ und der ersten Zahl im Ergebnisfeld nie mehr als 0 sichtbare Punkte.

**B02 · Code · „Weiter“ während der Animation lässt Punkte verschwinden**
- Beleg: „Naturgefahr Erdbeben“ starten → „Auflösen“ → nach 2 Sekunden „Weiter“. Schritt 2 „Fällt euch etwas auf?“ zeigt 63 von 486 Punkten (gemessen über `Geoatlas.ebenen.get('erdbeben').quelle.entities`). Ursache: `raeumeEinstieg` (Zeile 410) hält die Uhr an, die Ebene bleibt eingeschaltet, `setzeStationsEbenen` zeichnet sie deshalb nicht neu.
- Auswirkung: Die Frage nach dem Muster wird mit einem Bruchteil der Daten gestellt, ohne dass es jemand merkt. Ungeduldiges Weiterklicken ist im Unterricht der Normalfall.
- Änderung: In `raeumeEinstieg` für jede Ebene mit `z.versteckt`: `z.versteckt = false; if (z.quelle) z.quelle.entities.values.forEach((e) => (e.show = true)); neu();`. Am Ende der Animation ebenfalls `z.versteckt = false`.
- Abnahme: Nach „Auflösen“ und „Weiter“ zu jedem Zeitpunkt der Animation sind in Schritt 2 alle Punkte sichtbar (sichtbar = gesamt). Gleiches nach „Zurück“ und erneutem „Weiter“.

**B03 · Code · Ohne Erdbebendaten hängt der Einstieg**
- Beleg: Dienst gesperrt → „Auflösen“: Die Meldung „Live-Daten nicht erreichbar“ erscheint sofort oben, das Ergebnisfeld zeigt aber 17 Sekunden lang „Daten werden geladen …“ (`atlas.js:488`, feste Wartezeit 15000 ms). Dann steht „Macht mit „Zum Kapitel“ weiter“, der Knopf heißt in diesem Schritt aber „Weiter ›“. Er führt zu Schritt 2 „Wo liegen viele Punkte?“ – ohne einen einzigen Punkt.
- Auswirkung: Im Schulnetz mit Filter steht die Lehrperson 17 Sekunden vor der Klasse und landet dann in einem Schritt, der nicht funktioniert.
- Änderung: (1) In `zeichneEbene`, Zweig `live`: am Anfang `z.ladeFehler = null`, im `catch` `z.ladeFehler = err.message`. Die Abfrage in `bindeSchaetzen` bricht bei `z.ladeFehler` sofort ab; die 15 Sekunden bleiben nur als Obergrenze. (2) Text: „Die Live-Daten sind gerade nicht erreichbar. Mit „Überspringen“ geht es direkt zum Kapitel.“ (3) Neues Schrittfeld `nurMit: 'erdbeben'`: `zeigeEinstieg` überspringt einen Schritt, wenn die genannte Live-Ebene `ladeFehler` hat. Schritt 2 im Erdbeben-Einstieg bekommt dieses Feld.
- Abnahme: Mit gesperrtem Dienst erscheint der Hinweis nach höchstens 3 Sekunden, und „Weiter“ führt zu Station 1.

**B04 · Inhalt · Lückentext: Lösungswörter stehen offen auf dem Blatt**
- Beleg (Skript über alle 48 Heftseiten): Auf 40 Seiten kommt mindestens ein Lückenwort an anderer Stelle desselben Blattes vor. 31-mal in der Überschrift, 61-mal im übrigen Text, in einer Begriffserklärung, der Tabelle, der Skizze oder der Aufgabe. Beispiele: „Die drei Wirtschaftssektoren“ mit der Lücke „drei“; „Landwirtschaft“, „Standortfaktoren“, „Der Markt“ und „Nachhaltigkeit“ jeweils mit dem Titelwort als Lücke; in „Europa und die EU“ fehlt „27 Mitgliedstaaten“, zwei Zeilen darunter steht „Zusammenschluss von 27 europäischen Staaten“; in „Österreich und seine Bundesländer“ steht die Lösung „neun Bundesländern“ als vollständige Tabelle darunter. Liste je Seite: Anhang A.
- Auswirkung: Die Kinder schreiben ab, statt nachzudenken. Als Wiederholung oder kleine Überprüfung ist das Blatt so nicht verwendbar.
- Änderung in `atlas/kern.js`: Neue Funktion `lueckenPlan(h, titel)` liefert die Liste der Lücken. Ein fettgedrucktes Wort oder ein Begriff wird **nicht** zur Lücke (bleibt fett sichtbar), wenn sein Wortstamm in der Überschrift, in einer Tabellenzelle, in Skizze oder Aufgabe, im nicht fetten Merktext oder in einer Begriffserklärung vorkommt. Wortstamm: klein geschrieben, ohne Klammerzusatz und Doppelpunkt, bei mehr als 6 Zeichen ohne die letzten 2. Zusätzlich neues Feld `heft.luecken: ['Wort', …]`: Ist es gesetzt, gelten genau diese Wörter und keine anderen. Inhaltlich je Seite nachbessern, bis Kriterium 3 im Qualitätsraster erfüllt ist; Textvorschläge im Abschnitt „Inhaltliche Korrekturen“.
- Abnahme: Neuer Test in `test/tests.html` für alle 48 Seiten: kein Lückenwort kommt mit seinem Wortstamm sonst auf dem Blatt vor. Der Test ist grün.

**B05 · Inhalt · Wortkasten mit Fast-Dubletten, zu wenig Wörtern und Wortgruppen**
- Beleg (Skript): (a) 15 Seiten haben mehr Lücken als Wörter im Kasten, weil ein Wort zweimal fehlt, ohne dass das dasteht (z. B. „Wasser, Boden und Luft“: 9 Lücken, 7 Wörter). (b) Fast gleiche Einträge nebeneinander: „Europäische Union“ und „Europäische Union (EU)“; „Platte“, „Platten“, „Plattengrenze“, „Plattengrenzen“; „Kontinent“ und „Kontinente“; „Export“, „Import“ und „Export / Import“; „Einkommen“, „Bruttoeinkommen“, „Nettoeinkommen“. (c) Ganze Wortgruppen als eine Lücke: „Geburten, Sterbefälle, Zuzug und Wegzug“ (39 Zeichen), „17 Ziele für nachhaltige Entwicklung“ (36), „Lkw, Zug, Schiff und Flugzeug“ (29), „bebt die Erde“. (d) „Harte Standortfaktoren:“ steht mit Doppelpunkt im Kasten.
- Auswirkung: Die Kinder können nicht entscheiden, welche Form wohin gehört, und lange Lücken sind reines Abschreiben aus dem Kasten.
- Änderung in `kern.js`: Wortkasten aus `lueckenPlan` bauen. Gleiche Wörter zusammenfassen und die Anzahl angeben („Boden (2×)“). Klammerzusatz und Doppelpunkt für den Vergleich entfernen. Fettgedrucktes mit mehr als 2 Wörtern oder mehr als 20 Zeichen wird nie automatisch zur Lücke. Zwei Lücken mit gleichem Wortstamm auf einer Seite sind nicht erlaubt: Die Prüfung meldet sie, die Autorin oder der Autor wählt über `heft.luecken` eine aus.
- Abnahme: Test für alle 48 Seiten: Summe der Anzahlen im Wortkasten = Anzahl der Lücken; keine zwei Einträge mit gleichem Wortstamm; keine Lücke über 2 Wörter oder 20 Zeichen.

### P2 – deutliche Verbesserung

**B06 · Inhalt · Zu wenige Lücken, zwei Arten von Lücken**
- Beleg: Weniger als 5 Lücken haben „Industrie, Tourismus und Landwirtschaft“ (1), „Berufe und die drei Wirtschaftssektoren“ (3), „Die EU: Chancen und Herausforderungen“ (3), Thema „Die drei Wirtschaftssektoren“ (3), „Leben in der Stadt und auf dem Land“ (4), „Energie“ (4). Dort steckt der Inhalt in der Tabelle, die nie Lücken bekommt. „Mein Wohnort, mein Schulweg“ und „Unsere eigene Geschäftsidee“ enthalten schon im Merktext Schreiblinien („Meine Schule liegt in ______“). Im Lückentext stehen sie neben den erzeugten Lücken, im Wortkasten gibt es dafür kein Wort, im Lösungsblatt bleiben sie leer (PDF angesehen).
- Auswirkung: Für diese 8 Seiten bringt der Knopf „Lückentext“ kein brauchbares Arbeitsblatt.
- Änderung: (1) `mitLuecken` auch auf die Tabelle anwenden: Tabellenzellen mit `**…**` werden zu Lücken. (2) In den genannten Kapiteln Zellen fett setzen (Vorschläge unten). (3) Schreiblinien im Merktext als eigene Art behandeln: Im Lückentext einen Satz ergänzen „Linien mit * füllst du selbst aus“, die Linien mit * kennzeichnen, im Lösungsblatt „eigene Antwort“ einsetzen.
- Abnahme: Test: Jede Heftseite hat nach den Regeln aus B04 und B05 mindestens 5 und höchstens 12 Lücken. Lösungsblatt von „Mein Wohnort“ zeigt keine leere Linie.

**B07 · Bedienung · „Heftseite groß zeigen“ liegt unter der Navigationsleiste**
- Beleg: 1920×1080, Präsentationsmodus, „Europa und die EU“ mit Abstimmung → Station „Ins Heft“ → „Auflösen“. Der Hauptknopf „Heftseite groß zeigen (H)“ ist nur als angeschnittener Streifen unter dem Verlauf der klebenden Leiste sichtbar (`atlas/atlas.css:447`, `.st-nav { position: sticky … }`). Nach einer Abstimmung öffnet sich die Heftseite absichtlich nicht von selbst (`atlas.js:565`). Am Handy verdeckt dieselbe Leiste „Lösung zeigen“ in Station 1.
- Auswirkung: Genau am Stundenende, wenn die Heftseite gebraucht wird, ist der Weg dorthin versteckt.
- Änderung: Den Knopf `st-heft` in die Leiste `.st-nav` setzen, an die Stelle des dort abgeschalteten „Weiter ›“ (letzte Station). Verlauf der Leiste auf 12 px Höhe begrenzen (`padding-top: 12px`, Hintergrund ab 12 px deckend), damit kein Inhalt halb verdeckt wird.
- Abnahme: Bildschirmfotos 1920×1080 (Präsentation), 1180×820 und 390×800: Bei „Ins Heft“ ist der Knopf zur Heftseite ohne Rollen vollständig sichtbar, vor und nach „Auflösen“.

**B08 · Bedienung · Rückblick: Farben und Zählung führen in die Irre**
- Beleg: Bildschirmfoto Beamer nach „Auflösen“: „Stimmt. Der Bosporus trennt …“ steht in Rot, weil die Klasse falsch geraten hat (`atlas.js:509`, Klasse `schlecht`). Wer nur die Farbe liest, hält die Aussage für falsch. Mit 2 von 4 Antworten steht „0 von 4 richtig vermutet“ (Zeile 506).
- Auswirkung: Missverständnis bei der Auflösung, also im Moment der Ergebnissicherung.
- Änderung: Erklärung immer in neutraler Schrift. Davor ein eigenes Zeichen für die Vermutung: „✓ richtig vermutet“ (grün) oder „✗ anders vermutet“ (rot), bei fehlender Antwort nichts. Zählung: „2 von 2 Vermutungen richtig“ (Nenner = abgegebene Antworten); wurden nicht alle beantwortet, Zusatz „(2 Aussagen ohne Vermutung)“.
- Abnahme: Kein Satz, der mit „Stimmt.“ beginnt, ist rot. Bei 2 Antworten von 4 lautet der Nenner 2.

**B09 · Code · „Lösungen ausblenden“ gilt nicht überall**
- Beleg: Link `#thema=k4-europa&schueler&loesung=aus` → abstimmen → „Ins Heft“: Der Knopf „Auflösen“ ist da und zeigt alle Erklärungen. In „Energie“, Schritt 3, löst „Auflösen“ die Schätzfrage auf. Das Rätselbild in Schritt 2 hat dagegen gar keine Auflösung mehr.
- Auswirkung: Die Lehrperson verlässt sich auf das Häkchen im Teilen-Dialog; die Kinder lösen trotzdem selbst auf.
- Änderung: Bei `modus.loesungAus` in `rueckblickHtml` keinen Knopf `es-auf` ausgeben, stattdessen „Die Auflösung kommt von deiner Lehrerin oder deinem Lehrer.“ In `zeigeEinstieg` den Knopf `es-loesen` weglassen und denselben Satz zeigen.
- Abnahme: Mit `loesung=aus` gibt es in allen drei Einstiegen und im Rückblick kein Bedienelement, das eine Lösung zeigt.

**B10 · Bedienung · Handy: Stationskarte lässt sich seitlich verschieben**
- Beleg: 390×800, jede Station und jeder Einstiegsschritt: `scrollWidth > clientWidth` an `#station`. Ursache: `.st-nav { margin: 10px -20px -14px }` (`atlas.css:447`) bei nur 14 px Innenabstand der Karte unter 900 px Breite. In Version 1 gab es das nicht.
- Auswirkung: Die Karte wackelt beim Wischen; Kinder verschieben sie versehentlich.
- Änderung: Innenabstand der Karte als Variable führen (`--st-rand: 20px`, im schmalen Layout `14px`) und in `.st-nav` `margin: 10px calc(-1 * var(--st-rand)) -14px; padding: 10px var(--st-rand) 14px`.
- Abnahme: Bei 390×800 und 820×1180 gilt für `#station` in allen Stationen `scrollWidth <= clientWidth`.

**B11 · Bedienung · Abstimmung auf iPad quer und Handy**
- Beleg: 1180×820: Die Einstiegskarte ist 430 px breit. „Stimmt“ steht rechts neben dem Text, „Stimmt nicht“ rutscht allein in die nächste Zeile. Die Karte ist 716 von 820 px hoch und hat einen Rollbalken. 390×800: Die Karte deckt 58 % des Bildschirms, die vierte Aussage liegt unter der Leiste.
- Auswirkung: Unruhiges Bild, vierte Aussage wird am Handy leicht übersehen.
- Änderung: `.es-aussage` als Raster: Text über die ganze Breite, darunter zwei gleich breite Knöpfe (`display: grid; grid-template-columns: 1fr 1fr; .es-aussage p { grid-column: 1 / -1 }`). Ab 1000 px Kartenbreite Text links und beide Knöpfe rechts in einer Zeile.
- Abnahme: Bildschirmfotos 390×800, 820×1180, 1180×820, 1920×1080: Beide Knöpfe stehen bei jeder Aussage nebeneinander. Bei 1180×820 ist die Karte höchstens 600 px hoch.

**B12 · Code · Ebenen-Leiste bleibt nach dem Einstieg geschlossen**
- Beleg: Neuer Browser, 1280×800, „Naturgefahr Erdbeben“ mit Einstieg bis Station 1: Die Leiste mit Ebenen und Legende ist zu. Version 1 öffnet sie ab 900 px Breite beim Start eines Themas. Ursache: `atlas.js:402` schließt sie für den Einstieg, `zeigeStation` öffnet sie nicht wieder.
- Auswirkung: Die Legende (Farben der Erdbebenstärke, Einkommensgruppen) fehlt, bis jemand „Ebenen“ antippt.
- Änderung: Beim Übergang vom Einstieg zu Station 1 (in `zeigeEinstieg` bei `nr >= e.schritte.length` und im Knopf „Überspringen“) dieselbe Regel wie in `oeffneThema` anwenden: `if (!einst.seiteZu && window.innerWidth > 900 && !document.body.classList.contains('praesentation')) zeigeSeite(true);`
- Abnahme: Neuer Browser, 1280×800: Nach „Zum Kapitel“ und nach „Überspringen“ ist die Leiste offen. Hat die Lehrperson sie vorher selbst geschlossen, bleibt sie zu.

**B13 · Code · Abstimmung und Tipps gehen verloren**
- Beleg: `VERMUTUNGEN` und `AUFGELOEST` (`atlas.js:407–408`) leben nur bis zum Neuladen. Die Tipps der Schätzfrage sind eine lokale Liste in `bindeSchaetzen`: „Weiter“ und „Zurück“ leeren Tipps und Ergebnis (nachgestellt).
- Auswirkung: Die Auflösung der Behauptungen ist für das Stundenende gedacht. Geht ein Kapitel über zwei Stunden oder wird das Smartboard dazwischen neu gestartet, ist die Abstimmung weg.
- Änderung: Vermutungen, Auflösungsstand und Tipps je Kapitel in `localStorage` unter `atlas2-einstieg-v1` ablegen, mit Datum; Einträge, die älter als 14 Tage sind, beim Start löschen. In der Einstiegskarte ein kleiner Knopf „Abstimmung löschen“ (nur Lehreransicht) für die nächste Klasse.
- Abnahme: Abstimmen → Seite neu laden → „Ins Heft“: Die Vermutungen sind da. Nach „Abstimmung löschen“ sind sie weg. Kein Speichername außerhalb von `atlas2-`.

**B14 · Bedienung · Geteilter Link startet auf Schülergeräten den Einstieg**
- Beleg: Teilen-Dialog, Ziel „Thema von Anfang an“, ergibt einen Link ohne `station=`. Seit 2.0 öffnet dieser den Einstieg (`atlas.js:393`). Die Kinder sehen das Rätselbild, können hinauszoomen und selbst „Auflösen“ drücken.
- Auswirkung: Der Einstieg ist für die gemeinsame Arbeit am Beamer gebaut. Auf 25 Einzelgeräten verpufft er, und jede Auflösung lädt die Erdbebendaten neu.
- Änderung: Neuer Adressteil `einstieg=aus` (`kern.leseAdresse`, `kern.adressTeil`). Im Teilen-Dialog bei Kapiteln mit Einstieg ein drittes Häkchen „Einstieg auf Schülergeräten zeigen“, Voreinstellung aus. Ohne Häkchen enthält der Link `einstieg=aus` und öffnet Station 1.
- Abnahme: Test in `tests.html` für Lesen und Schreiben von `einstieg=aus`. Der voreingestellte Schüler-Link öffnet Station 1; ohne Stationsangabe und ohne `einstieg=aus` öffnet er weiterhin den Einstieg.

**B15 · Inhalt · Energie-Einstieg: Dauer, Fachwort, Prozent**
- Beleg: `kapitel/k2-energie.js`: drei Schritte mit 60-Sekunden-Uhr, Rätselbild und Schätzfrage, angegeben mit „ca. 5 Minuten“. Schon die Uhr braucht 1 Minute, dazu Sammeln, Raten und Tippeingabe. Ergebnistext: „des Endenergieverbrauchs in Österreich waren 2021 erneuerbar“. Die Frage verlangt eine Prozentschätzung in der 2. Klasse. Die Kopfzeile nennt alle drei Schritte „Rätselbild“.
- Auswirkung: Der Einstieg frisst 8 bis 10 Minuten statt 5; ein Teil der Klasse kann mit „Prozent“ und „Endenergieverbrauch“ nichts anfangen. Ob Prozentrechnen zu diesem Zeitpunkt in Mathematik schon behandelt ist: unklar – bitte prüfen.
- Änderung: Dauer „ca. 8 Minuten“ oder Schritt 3 streichen und als Frage in Station 3 legen. Texte siehe „Inhaltliche Korrekturen“. Art je Schritt anzeigen statt für den ganzen Einstieg (neues Schrittfeld `art`, sonst die Art des Einstiegs).
- Abnahme: Probelauf mit Stoppuhr durch die Lehrperson: Die angegebene Dauer wird um höchstens 1 Minute überschritten. Kein Wort im Einstieg, das im Kapitel nicht erklärt wird.

**B16 · Inhalt · Erdbeben-Einstieg: Schätzfrage ohne Bezugsrahmen**
- Beleg: `kapitel/k1-erdbeben.js`: „Wie viele Erdbeben ab Stärke 4,5 gab es in den letzten 30 Tagen?“ für die 1. Klasse. „Stärke 4,5“ wird nirgends erklärt. Jede Gruppe tippt Zahl und Namen in zwei Felder am Smartboard.
- Auswirkung: Die Tipps sind geraten, nicht geschätzt, und die Eingabe kostet Zeit. Der Reiz liegt in der Auflösung, nicht in der Frage.
- Änderung: Schätzen als Auswahl anbieten (neues Feld `schaetzen.auswahl: [5, 50, 500]`): Die Klasse stellt sich in drei Ecken oder zeigt auf, die Lehrperson tippt eine Zahl an. „Am nächsten dran“ funktioniert unverändert. Freie Eingabe bleibt möglich. Text siehe unten.
- Abnahme: Der Schritt lässt sich ohne Tastatur bedienen (ein Tipp auf eine von drei Zahlen, dann „Auflösen“).

**B17 · Inhalt · Europa-Einstieg: mehrdeutige Aussage, Quelle prüfen**
- Beleg: `kapitel/k4-europa.js`: Aussage 3 „Österreich war von Anfang an dabei.“ nennt nicht, wobei. Schritt 2 behauptet „Hier steht auch der Weltraumbahnhof, von dem europäische Raketen starten“ und nennt als Quelle eine Seite der Europäischen Kommission über Gebiete in äußerster Randlage.
- Auswirkung: Aussage 3 wird ohne den Zusammenhang falsch verstanden. Ob die verlinkte Seite den Weltraumbahnhof nennt: unklar – bitte prüfen (ohne Internet nicht nachsehbar). Regel 1 in `AGENTS.md` verlangt einen Beleg.
- Änderung: Text siehe unten. Zweite Quelle für den Weltraumbahnhof ergänzen oder den Satz streichen; dafür `quelle` als Liste erlauben.
- Abnahme: Jede Tatsachenaussage in Schritt 2 ist durch eine genannte Quelle gedeckt (von der Lehrperson am Bildschirm nachgesehen).

**B18 · Inhalt · „Geburtenrate“ falsch erklärt (aus Version 1)**
- Beleg: `kapitel/k4-bevoelkerung.js:31` und `:45`: „Geburtenrate – durchschnittliche Zahl der Kinder pro Frau“. Das beschreibt die Fruchtbarkeitsrate (Kinder je Frau). Die Geburtenrate zählt Geburten je 1 000 Einwohnerinnen und Einwohner in einem Jahr. Welche der beiden Größen die Ebene `geburten` im Thema „Bevölkerung und Städte“ zeigt, bitte dort nachsehen und den Begriff daran ausrichten.
- Auswirkung: Die Kinder schreiben eine falsche Begriffserklärung ins Heft.
- Änderung: Siehe „Inhaltliche Korrekturen“. Die Datei ist gegenüber Version 1 unverändert; die Korrektur gehört auch dort hinein, sobald Version 1 wieder angefasst wird.
- Abnahme: Begriff und Erklärung auf der Heftseite passen zur Einheit, die die Legende der Ebene nennt.

**B19 · Code · `pruefeEinstieg` übersieht Fehler; Themen werden nicht geprüft**
- Beleg: `kern.pruefeEinstieg({ art: 'Schätzfrage', dauer: 'x', lehrer: 'x', schritte: [{ titel: 'x', ebenen: ['gibtsnicht'], markiere: ['XXX'], schaetzen: { live: 'gibtsnicht' }, aussagen: [] }] })` liefert keine Fehler und keine Warnungen. `pruefeThema` ruft `pruefeEinstieg` nicht auf, obwohl `oeffneThema` einen Einstieg auch bei Themen startet.
- Auswirkung: Bei 45 weiteren Einstiegen bleiben Tippfehler in Ebenen-Namen unbemerkt, bis der Einstieg im Unterricht leer bleibt.
- Änderung: `pruefeEinstieg(e, ebenenIds, ebenenArten)` erweitern: jede Ebene in `ebenen` muss es geben; `schaetzen.live` muss eine Ebene der Art `live` sein; `aussagen` 3 bis 5 Einträge; `uhr` Zahl zwischen 10 und 180; `quelle.url` und `bild.quelle` beginnen mit `https://`; `dauer` Pflicht; `lehrer` Pflicht mit mindestens 80 Zeichen; höchstens 4 Schritte. Aufruf aus `pruefeKapitel` (mit eigenen und geliehenen Ebenen) und aus `pruefeThema`.
- Abnahme: Das Beispiel oben liefert mindestens 3 Fehler. Die drei vorhandenen Einstiege bleiben fehlerfrei. Je ein Test pro neuer Regel.

**B20 · Test · Keine Ablauftests im Repo**
- Beleg: `test/tests.html` prüft nur `kern.js`. Alles, was das README unter „Geprüft“ für 2.0 nennt (Durchschalten, Einstiege, Abstimmung, PDF), lief über Skripte außerhalb des Repos. B01, B02, B03, B07 und B10 sind dabei nicht aufgefallen.
- Auswirkung: Die nächste Version kann dieselben Fehler wieder einbauen, ohne dass ein Test rot wird.
- Änderung: Neue Datei `test/ablauf.html`: lädt `../Geoatlas.html` in einem Rahmen (`iframe`, funktioniert auch über `file://`, weil gleiche Herkunft) und spielt feste Abläufe über `Geoatlas.oeffneThema`, `zeigeEinstieg`, `zeigeStation` und Klicks durch. Erdbebendaten kommen aus einer Testdatei: neuer Schalter `Geoatlas.testDaten = { erdbeben: [...] }`, den `zeichneEbene` vor dem Abruf prüft. Mindestumfang: siehe Auftrag M7.
- Abnahme: `test/ablauf.html` per Doppelklick zeigt „Alle Abläufe bestanden“; mit zurückgenommener Korrektur von B02 wird ein Ablauf rot.

**B21 · Doku · README widerspricht sich**
- Beleg: `README.md:207` „Die Heftseite ist für das Abschreiben gedacht, nicht als Arbeitsblatt mit Lücken.“ – seit 2.0 gibt es den Lückentext. `README.md:193` führt „Diese Fassung per Doppelklick“ unter „Nicht geprüft“, zwei Absätze darüber steht die Prüfung von 2.0. `docs/ERWEITERN.md:90` beschreibt den Einstieg nur für Kapitel. Die Themen-Karte nennt „7 Stationen“, geöffnet sind es 8.
- Auswirkung: Die Lehrperson weiß nicht, welche Aussage gilt.
- Änderung: Zeile 207 ersetzen durch „Der Lückentext entsteht automatisch aus dem Fettgedruckten. Vor dem Ausdrucken ansehen.“ Abschnitt „Geprüft und nicht geprüft“ in zwei klar getrennte Teile gliedern: „Version 2“ und „Übernommen aus Version 1 (dort geprüft)“. In ERWEITERN.md Themen-Einstiege und `heft.luecken` ergänzen.
- Abnahme: Kein Satz im README widerspricht einem anderen; jede Funktion aus „Neu in 2.0“ kommt in „Geprüft“ oder „Nicht geprüft“ vor.

**B22 · Bedienung · Themen sind schlechter gestellt als Kapitel**
- Beleg: Reiter „Alle Themen“: Die Karte (`themenKarte`, `atlas.js:1478`) ist ein einziger Knopf, ohne „Heftseite“, ohne Einstiegs-Hinweis, ohne „Ohne Einstieg“. Stationszahl ohne „Ins Heft“ (Karte „7 Stationen“, Anzeige „Station 1 von 8“). Kein Thema hat einen Einstieg.
- Auswirkung: Der Wunsch „Heftseite überall erreichbar“ ist bei Themen nur über die Station oder die Taste H erfüllt.
- Änderung: Themen-Karte wie die Kapitel-Karte aufbauen (Knöpfe „Starten“, bei Einstieg „Ohne Einstieg“, „Heftseite“); Stationszahl aus `K.themaMitHeft(...)` nehmen. Themen dürfen einen Kapitel-Einstieg mitbenutzen: neues Feld `einstiegVon: 'k1-erdbeben'` im Thema, damit kein Text doppelt gepflegt wird.
- Abnahme: Auf jeder der 12 Themen-Karten öffnet „Heftseite“ die Heftseite mit einem Tipp. Die Zahl auf der Karte stimmt mit „Station 1 von n“ überein.

**B23 · Bedienung · Beamer: Einstiegskarte bleibt schmal**
- Beleg: 1920×1080, Präsentationsmodus: Karte 560 px breit (`atlas.css:451`), Schrift 18,3 px. Mit „A+“ bis zum Anschlag: Schrift 32,9 px, Karte weiterhin 560 px breit und 540 px hoch, mit Rollbalken; die vier Aussagen passen nicht mehr auf einmal.
- Auswirkung: 18 px ist am Beamer für die hinteren Reihen knapp. Wer vergrößert, muss rollen.
- Änderung: Breite an die Schrift koppeln: `width: min(calc(560px * var(--st-groesse, 1)), 62vw)`, `max-height: calc(100dvh - var(--oben) - 28px)`. Im Präsentationsmodus Startwert `--st-groesse` 1,3, solange die Lehrperson nichts eingestellt hat.
- Abnahme: 1920×1080, Präsentation, Schrift 1,3: alle vier Aussagen von „Stimmt das?“ ohne Rollen sichtbar, Schrift mindestens 23 px.

### P3 – Feinschliff

**B24 · Bedienung · Einstiegskarte lässt sich nur mit Taste S ausblenden**
- Beleg: Stationen haben den Knopf „–“, der Einstieg nicht (`atlas.js:428`). Am Handy deckt die Karte 46 bis 58 % des Globus.
- Änderung: Knopf `st-zu` auch im Einstieg ausgeben und binden.
- Abnahme: Am Touch-Gerät lässt sich die Einstiegskarte aus- und über „Station zeigen“ wieder einblenden.

**B25 · Code · Leertaste und → springen während Uhr oder Quiz weiter**
- Beleg: „60 Sekunden starten“ anklicken, Leertaste drücken: nächster Schritt, die Uhr ist weg. Quiz im Einstieg starten, →: Station 1 erscheint über der Quizleiste (im Quiz schon in Version 1 so).
- Änderung: In der Tastenbehandlung (`atlas.js:1592`): Solange eine Uhr läuft, verlangt Weiter einen zweiten Druck innerhalb von 2 Sekunden (Meldung „Uhr läuft – noch einmal drücken zum Weitergehen“). Bei laufendem Quiz ← → und Leertaste nicht ausführen.
- Abnahme: Ein einzelner Druck auf die Leertaste lässt die laufende Uhr stehen; im Quiz ändert → die Station nicht.

**B26 · Code · Rätselbild stellt die Grundkarte dauerhaft um** (VERMUTUNG)
- Beleg: `atlas.js:425` ruft bei „Landkarte“ oder „Relief“ `setzeGrundkarte('satellit')` auf; anders als beim Quiz (`basisVorher`) wird nichts zurückgestellt. Nicht nachgestellt, weil Kartenbilder gesperrt waren.
- Änderung: Vorherige Grundkarte merken und in `raeumeEinstieg` zurückstellen, wenn der nächste Schritt kein Rätsel ist und selbst keine `grundkarte` setzt.
- Abnahme: Grundkarte „Landkarte“ wählen → Europa-Einstieg durchlaufen → in Station 2 ist wieder „Landkarte“ eingestellt.

**B27 · Bedienung · Kopfleiste verrät einen Teil des Rätsels**
- Beleg: Bildschirmfoto 1180×820: Während „Hier zahlt man mit Euro. Wo sind wir?“ steht oben „4. Kl. · Kap. 4 Europa und die EU i…“.
- Änderung: Bei `raetsel` in der Kopfleiste nur Klasse und Kapitelnummer zeigen.
- Abnahme: Im Rätselschritt enthält die Kopfleiste den Kapiteltitel nicht.

**B28 · Druck · Lösungsblatt und Lückenlänge**
- Beleg: PDF „Österreich und seine Bundesländer – Lösung“: „Mitteleuropa , hat“ und „Bundesländern .“ (Innenabstand der Lücke, `atlas.css:402`). Die Lückenbreite folgt der Wortlänge (`kern.js:176`, 0,85 em je Zeichen); in „Europa und die EU“ zeigt die schmalste Lücke, wo „1995“ hingehört.
- Änderung: Im Lösungsblatt `padding: 0`. Lücken in drei festen Breiten: bis 6 Zeichen 5 em, bis 12 Zeichen 8 em, sonst 11 em.
- Abnahme: Im Lösungs-PDF steht kein Leerzeichen vor Komma oder Punkt; es gibt höchstens drei verschiedene Lückenbreiten.

**B29 · Bedienung · Schätzfrage: Eingabe**
- Beleg: „abc“ → Meldung, das Feld bleibt gefüllt, die nächste Eingabe hängt sich an. `kern.zahl('ca. 500')` und `kern.zahl('500 Beben')` ergeben keine Zahl.
- Änderung: Bei ungültiger Eingabe das Feld markieren und den Inhalt auswählen. Vor `K.zahl` alles außer Ziffern, Komma, Punkt, Minus und Leerzeichen entfernen.
- Abnahme: „ca. 500“ wird als 500 übernommen; nach „abc“ überschreibt die nächste Eingabe den alten Inhalt.

**B30 · Bedienung · Barrierefreiheit**
- Beleg: Die Abstimmungsknöpfe und die Auswahl Text/Lückentext/Lösung zeigen den gewählten Zustand nur über Farbe (kein `aria-pressed`). Nach jedem Schrittwechsel liegt der Fokus auf `body`. Die Uhr hat kein `aria-live`. Heller Text auf dem blauen Hauptknopf: Kontrast 3,7 : 1 bei 15 px (gefordert 4,5 : 1; Farbe aus Version 1). Lücken sind leere `span` ohne Text für Vorlesehilfen. Tippflächen unter 40 px am Touch-Gerät: nur die aufklappbaren Zeilen „Lösung zeigen“ (20 px) und „Lernziele“ (32 px).
- Änderung: `aria-pressed` an den Knöpfen; nach Schrittwechsel Fokus auf die Überschrift der Karte (`tabindex="-1"`); `aria-live="polite"` an der Uhr für 10, 5 und 0 Sekunden; Hauptknopf `#1f6fd6` oder dunkler; in Lücken `<span class="nur-vorlesen">Lücke</span>`; `summary` mit `min-height: 44px` bei `pointer: coarse`.
- Abnahme: Kontrast Hauptknopf ≥ 4,5 : 1; Tabulator-Reihenfolge beginnt nach „Weiter“ in der neuen Karte; keine Tippfläche unter 44 px in Stationskarte, Heftseite und Startseite (Touch).

**B31 · Inhalt · Station 1 wiederholt den Einstieg**
- Beleg: „Energie“, Station 1, Aufgabe „Sammelt: Wo habt ihr heute schon Energie verbraucht?“ direkt nach der Stromausfall-Sammlung. „Erdbeben“, Station 2, Frage „Wo liegen die meisten Erdbeben?“ nach „Wo liegen viele Punkte?“ im Einstieg.
- Änderung: Stationstexte nicht ändern (Gleichstand mit Version 1). Im Lehrerhinweis ergänzen, siehe unten.
- Abnahme: Lehrerhinweis nennt die Station, die nach dem Einstieg gekürzt werden kann.

**B32 · Inhalt · Themen-Heftseiten: sprachliche Schwächen**
- Beleg: `themen/heftseiten.js`, Thema `eu`: „1958 begannen sechs Staaten.“ (Satz unvollständig). Thema `orientierung`: Begriffserklärungen beginnen mit „dazwischen …“ und „jenseits davon …“; als Lückentext („______ – dazwischen steht die Sonne …“) ohne Oberbegriff schwer lösbar. Fachlich stimmen alle zwölf Seiten mit den Stationstexten überein.
- Änderung: Siehe „Inhaltliche Korrekturen“.

**B33 · Doku · Eigene Inhalte aus Version 1 kommen nicht mit**
- Beleg: Speichernamen `atlas2-…` statt `geoatlas-…` (`atlas.js:10`). Eigene Marker, die gemerkte Online-Adresse und Einstellungen aus Version 1 erscheinen in Version 2 nicht. Die Trennung selbst ist richtig und gewollt.
- Änderung: Im README einen Satz ergänzen: Übertragen über „Sicherung speichern“ in Version 1 und „Sicherung laden“ in Version 2. Kein automatisches Lesen der Speicher von Version 1.
- Abnahme: Der Weg steht im README unter „Neu in 2.0“.

**B34 · Bedienung · Stationszahl am Knopf „Starten“ entfallen**
- Beleg: Version 1: „Starten · 5 Stationen“. Version 2: „Starten“ (`atlas.js:1548`). Die Zahl half bei der Zeitplanung.
- Änderung: Unter dem Titel der Karte eine Zeile „5 Stationen · Einstieg ca. 5 Minuten · Heftseite“.
- Abnahme: Jede Kapitel-Karte nennt die Zahl der Stationen.

## Inhaltliche Korrekturen

Alle Vorschläge verwenden nur Aussagen, die schon im Repo stehen. Wo ein Beleg fehlt, steht das dabei.

### Einstiege

**`kapitel/k1-erdbeben.js`**

| Stelle | alt | neu |
|---|---|---|
| Schritt 1, `frage` | Wie viele Erdbeben ab Stärke 4,5 gab es in den letzten 30 Tagen? Schätzt! | Wie viele stärkere Erdbeben gab es in den letzten 30 Tagen auf der ganzen Welt: eher 5, eher 50 oder eher 500? |
| Schritt 1, `schaetzen` | (freie Eingabe) | zusätzlich `auswahl: [5, 50, 500]` |
| Schritt 1, `schaetzen.text` | ab Stärke 4,5 in den letzten 30 Tagen. | ab Stärke 4,5 in den letzten 30 Tagen. Jeder Punkt ist ein Beben. |
| Schritt 2, `text` | Dreht den Globus langsam einmal herum. | Dreht den Globus langsam einmal herum. Merkt euch das Muster – gleich seht ihr, was dahintersteckt. |
| `lehrer`, letzter Absatz | **Ohne Internet:** Die Live-Daten fehlen dann. In diesem Fall „Überspringen“. | **Ohne Internet:** Die Live-Daten fehlen dann. Der Atlas meldet das nach wenigen Sekunden; mit „Überspringen“ geht es zu Station 1.\n\n**Danach:** Station 2 stellt die Frage nach dem Muster noch einmal, jetzt mit den Plattengrenzen. Dort nur noch vergleichen lassen. |

**`kapitel/k2-energie.js`**

| Stelle | alt | neu |
|---|---|---|
| `dauer` | ca. 5 Minuten | ca. 8 Minuten |
| Schritt 3, `frage` | Wie viel Prozent der gesamten Energie, die Österreich verbraucht, kommen aus erneuerbaren Quellen? | Stellt euch die ganze Energie, die Österreich in einem Jahr verbraucht, als 100 gleich große Teile vor. Wie viele davon kommen aus erneuerbaren Quellen? |
| Schritt 3, `schaetzen.einheit` | % | von 100 Teilen |
| Schritt 3, `schaetzen.text` | des Endenergieverbrauchs in Österreich waren 2021 erneuerbar. | der Energie, die Österreich 2021 verbraucht hat, waren erneuerbar. Das ist etwas mehr als ein Drittel. |
| `lehrer`, anhängen | – | **Danach:** Station 1 sammelt noch einmal, wofür wir Energie brauchen. Nach diesem Einstieg genügt dort ein kurzer Blick. **Kürzer:** Schritt 3 mit „Weiter“ übergehen, dann dauert der Einstieg etwa 5 Minuten. |

Der Zahlenwert 36 bleibt; der Test „Energie-Einstieg: Zahl stimmt mit den Weltbank-Daten überein“ sichert ihn ab.

**`kapitel/k4-europa.js`**

| Stelle | alt | neu |
|---|---|---|
| Aussage 3, `text` | Österreich war von Anfang an dabei. | Österreich war von Anfang an Mitglied der europäischen Gemeinschaft. |
| Aussage 2, `erklaerung` | Der Bosporus trennt den europäischen vom asiatischen Teil. | Der Bosporus trennt den kleinen europäischen Teil vom großen asiatischen Teil. *(„klein“ und „groß“ nur übernehmen, wenn die Lehrperson das am Globus zeigt; im Repo steht dazu keine Zahl.)* |
| Schritt 2, Satz zum Weltraumbahnhof | Hier steht auch der Weltraumbahnhof, von dem europäische Raketen starten. | unverändert lassen und eine zweite Quelle ergänzen – oder streichen. Unklar – bitte prüfen, ob die verlinkte Seite den Weltraumbahnhof nennt. |

### Heftseiten der Kapitel

**`kapitel/k4-bevoelkerung.js`** (aus Version 1 übernommen)

| Stelle | alt | neu |
|---|---|---|
| Begriff (Zeile 45) | ['Geburtenrate', 'durchschnittliche Zahl der Kinder pro Frau'] | ['Kinderzahl je Frau', 'wie viele Kinder eine Frau im Durchschnitt bekommt'] |
| Station (Zeile 31) | Die **Geburtenrate** gibt an, wie viele Kinder eine Frau durchschnittlich bekommt. | Die **Kinderzahl je Frau** gibt an, wie viele Kinder eine Frau durchschnittlich bekommt. |

Vorher die Einheit der Ebene `geburten` nachsehen. Zeigt sie Geburten je 1 000 Einwohnerinnen und Einwohner, bleibt „Geburtenrate“ und die Erklärung lautet „Zahl der Geburten in einem Jahr je 1 000 Einwohnerinnen und Einwohner“.

**`kapitel/k4-europa.js`, `heft`** (weniger verratene Lücken, keine Wortgruppen)

- `merktext` neu: „Die Grenze zwischen Europa und **Asien** verläuft meist entlang von Ural, Uralfluss, Kaspischem Meer, **Kaukasus** und **Bosporus**. Österreich liegt in **Mitteleuropa**.\n\nDie Europäische Union hat heute 27 Mitgliedstaaten. Sie begann **1958** mit **sechs** Staaten. Österreich ist seit **1995** dabei.\n\nEuropa und EU sind nicht dasselbe: Die **Schweiz** oder **Norwegen** liegen in Europa, sind aber nicht in der EU.“
- `begriffe` neu: `[['Mitgliedstaat', 'ein Staat, der zur EU gehört']]`
- `aufgabe` neu: „Nenne zwei Nachbarländer Österreichs, die nicht in der EU sind.“ (Lösung steht in Station 3.)

**`kapitel/k1-erdbeben.js`, `heft`**

- `merktext`: „**bebt die Erde**“ → „bebt die **Erde**“ streichen und stattdessen „baut sich **Spannung** auf“ fett setzen. „**Platten**“ bleibt, „**Plattengrenzen**“ nicht mehr fett (steht im selben Absatz zweimal).
- `begriffe`: `['Platte', …]` und `['Plattengrenze', …]` bleiben als Erklärung, werden aber über `heft.luecken` nicht zu Lücken. Lücken gesamt: Platten, Spannung, Pazifischer Feuerring, Naturgefahr, Zentimeter (dafür „nur wenige **Zentimeter** im Jahr“ fett setzen).

**`kapitel/k3-wirtschaftsregionen.js`, `heft.tabelle`** (bisher 1 Lücke): Zellen der ersten Spalte fett: `**Agrarregion**`, `**Tourismusregion**`, `**Industrieregion**`; in der dritten Spalte je ein Wort: „flach, **fruchtbar**, warm“, „Berge, **Schnee**, Seen, Landschaft“, „**Verkehrswege**, Arbeitskräfte“.

**`kapitel/k2-berufe.js`, `heft.tabelle`** (bisher 3 Lücken): erste Spalte `**primär**`, `**sekundär**`, `**tertiär**`; im Merktext „**tertiären Sektor**“ nicht mehr fett, dafür „(**Dienstleistungen**)“; Begriff „Dienstleistung“ über `heft.luecken` ausnehmen.

**`kapitel/k4-eu-zukunft.js`, `heft`** (bisher 3 Lücken): im Merktext fett setzen: „das Europäische **Parlament**, die **Kommission**, der **Rat**, der **Gerichtshof** und die **Zentralbank**“; „**EU-Einrichtungen**“ nicht mehr fett.

**`kapitel/k3-standort.js`**: „**Harte Standortfaktoren:**“ → „**Harte** Standortfaktoren:“; „**Weiche Standortfaktoren:**“ → „**Weiche** Standortfaktoren:“; „**Standortfaktoren**“ im ersten Satz nicht fett (steht in der Überschrift).

**`kapitel/k1-umfeld.js` und `kapitel/k2-projektidee.js`**: Schreiblinien mit Stern kennzeichnen, z. B. „Meine Schule liegt in *______________________ (Gemeinde)“; Umsetzung siehe B06.

Für die übrigen Seiten gilt Anhang A als Arbeitsliste: je Seite die genannten Wörter über `heft.luecken` ausnehmen oder andere Wörter fett setzen, bis die Tests aus B04 bis B06 grün sind.

### Heftseiten der Themen (`themen/heftseiten.js`)

| Thema | alt | neu |
|---|---|---|
| `eu`, Merktext | 1958 begannen **sechs** Staaten. | Sie begann 1958 mit **sechs** Staaten. |
| `eu`, Merktext | Mit dem **Euro** bezahlt man in 21 EU-Ländern. | Mit dem Euro bezahlt man in **21** EU-Ländern. *(„Euro“ steht in „Europäische Union“; Zahl aus `daten/eu.js`, Test „Euro (21)“)* |
| `eu`, Begriff | ['Brexit', 'Austritt des Vereinigten Königreichs aus der EU'] | ['Brexit', 'Austritt eines Landes aus der EU im Jahr 2020'] *(sonst verrät die Erklärung die Lücke „Vereinigte Königreich“)* |
| `orientierung`, Begriff | ['Wendekreise', 'dazwischen steht die Sonne mittags manchmal genau senkrecht'] | ['Wendekreise', 'zwei Breitenkreise; zwischen ihnen steht die Sonne mittags manchmal genau senkrecht'] |
| `orientierung`, Begriff | ['Polarkreise', 'jenseits davon gibt es Polartag und Polarnacht'] | ['Polarkreise', 'zwei Breitenkreise; zwischen ihnen und den Polen gibt es Polartag und Polarnacht'] |
| `orientierung`, Skizze | Trage Äquator, Wendekreise, Polarkreise und die Pole ein … | Trage den Äquator, die vier besonderen Breitenkreise und die Pole ein und beschrifte sie. *(sonst stehen drei Lückenwörter in der Skizze)* |
| `wirtschaftssektoren`, Merktext | Alle Berufe lassen sich in **drei** Wirtschaftssektoren einteilen. | Alle Berufe lassen sich in drei **Wirtschaftssektoren** einteilen. *(„drei“ steht in der Überschrift; Überschrift neu: „Wirtschaft in Sektoren“)* und Tabellenzellen `**primär**`, `**sekundär**`, `**tertiär**` |
| `klima-energie` | Überschrift „Klimawandel und Energie“, Lücke „Klimawandel“ | „Klimawandel“ über `heft.luecken` ausnehmen; dafür „**Lufthülle**“ fett setzen |

Abgleich mit den Stationstexten: Alle Zahlen und Tatsachen der zwölf Themen-Heftseiten stehen so in `themen/*.js` (zwei Drittel Meer, 48° N und 16° O, vier Einkommensgruppen, wenige Zentimeter pro Jahr, Uran als nicht erneuerbar, fast die Hälfte Wald, drei von vier Beschäftigten, Suezkanal, Donauhäfen, 9,2 Millionen, jede fünfte Person, Waldviertel und Obersteiermark, 27, sechs, 1995, 2020, 21 Euro-Länder, über 8 Milliarden, mehr als 10 Millionen). Keine Abweichung gefunden.

## Auftrag für Version 3.0

Reihenfolge: zuerst alle Muss-Punkte, dann Soll, dann Kann. Kein Punkt darf eine Funktion aus 2.0 oder Version 1 entfernen; Stationsnummern in Links bleiben gleich.

### Muss

| Nr. | Aufgabe | Befunde | Abnahme |
|---|---|---|---|
| M1 | Erdbeben-Einstieg reparieren: Punkte erst bei der Animation zeigen, beim Verlassen alle einblenden | B01, B02 | Abläufe „Auflösen → Weiter nach 2 s“ und „Auflösen → Überspringen → Station 2“: sichtbar = gesamt; vor der ersten Zahl 0 sichtbar |
| M2 | Ausfall der Live-Daten sofort melden, abhängigen Schritt überspringen | B03 | Dienst gesperrt: Hinweis nach ≤ 3 s, „Weiter“ führt zu Station 1 |
| M3 | Lückentext neu bauen: `lueckenPlan`, `heft.luecken`, Wortkasten mit Anzahl, Lücken in Tabellen, feste Lückenbreiten | B04, B05, B06, B28 | Vier neue Tests über alle 48 Seiten grün (nichts verraten, Kasten = Lücken, 5 bis 12 Lücken, keine Lücke über 2 Wörter) |
| M4 | Heftseiten nach Anhang A und den Textvorschlägen überarbeiten | B04–B06, B18, B32 | Tests aus M3 grün; 144 PDF weiterhin je 1 Seite |
| M5 | „Ins Heft“ und Rückblick: Knopf zur Heftseite immer sichtbar, Farben und Zählung richtig | B07, B08 | Bildschirmfotos in vier Größen; kein roter „Stimmt.“-Satz |
| M6 | Darstellung Handy und iPad: kein seitliches Verschieben, Abstimmungsknöpfe im Raster, Knopf „–“ im Einstieg | B10, B11, B24 | `scrollWidth <= clientWidth` bei 390 und 820 px; Knöpfe nebeneinander |
| M7 | `test/ablauf.html` mit festen Testdaten für Erdbeben. Abläufe: alle 48 durchschalten; je Einstieg vor, zurück, überspringen; Weiter mitten in der Animation; Dienst gesperrt; Abstimmung → Ins Heft → Auflösen; `loesung=aus`; Einstiege aus; Link mit und ohne `station`; Leertaste bei laufender Uhr | B20 | Datei per Doppelklick grün; in „Vor jedem Abschluss“ in `AGENTS.md` aufgenommen |
| M8 | `pruefeEinstieg` verschärfen und für Themen aufrufen | B19 | Fehlerbeispiel aus B19 liefert ≥ 3 Fehler; je Regel ein Test |
| M9 | „Lösungen ausblenden“ durchgängig; Schüler-Link ohne Einstieg als Voreinstellung | B09, B14 | Mit `loesung=aus` kein Auflösen-Knopf; Test für `einstieg=aus` |
| M10 | Texte der drei Einstiege nach den Vorschlägen ändern; Quelle zum Weltraumbahnhof klären | B15, B16, B17, B31 | Stoppuhr-Probe; jede Tatsache mit Quelle |
| M11 | README und ERWEITERN.md richtigstellen; Prüfbericht verlinken | B21, B33 | Kein Widerspruch; „Geprüft“ nennt nur, was `test/ablauf.html` oder eine genannte Handprüfung deckt |

### Soll

| Nr. | Aufgabe | Befunde | Abnahme |
|---|---|---|---|
| S1 | Einstiege für die übrigen 33 Kapitel nach dem Qualitätsraster, in Paketen zu 6 (zuerst 1. Klasse) | Wunsch 3 | Je Einstieg Raster vollständig erfüllt und im Kapitel als Kommentar abgehakt; Test „jedes Kapitel hat einen Einstieg“ |
| S2 | Themen: Karte mit „Heftseite“ und „Ohne Einstieg“, `einstiegVon` | B22 | 12 Themen-Karten mit Heftseiten-Knopf; Stationszahl stimmt |
| S3 | Schätzfrage aus einer Ebene: `schaetzen: { ausEbene: 'lebenserwartung', land: 'AUT' }` liest Wert, Jahr und Quelle aus den Daten | Wunsch 6 | Keine von Hand getippte Zahl in neuen Einstiegen; Test vergleicht Anzeige und Daten |
| S4 | Abstimmung und Tipps merken, Knopf „Abstimmung löschen“ | B13 | Neuladen erhält die Abstimmung; nur `atlas2-`-Speicher |
| S5 | Beamer: Kartenbreite folgt der Schrift, Startwert 1,3 im Präsentationsmodus; Ebenen-Leiste nach dem Einstieg öffnen | B12, B23 | 1920×1080: vier Aussagen ohne Rollen bei ≥ 23 px |
| S6 | Punkte und Abzeichen nach dem Konzept unten, zuerst für das Quiz und den Lückentext am Gerät | Wunsch 5 | Siehe Konzept, Abschnitt „Abnahme“ |
| S7 | Lückentext am Gerät lösen: Wörter aus dem Kasten antippen und in die Lücke setzen, sofortige Rückmeldung; in der Schüleransicht ist die Fassung „Text“ bis zum Lösen ausgeblendet, wenn der Link `heft=luecken` enthält | Wunsch 2, 5 | iPad 820×1180: alle Lücken mit dem Finger lösbar; Lösung nicht vorab sichtbar |

### Kann

| Nr. | Aufgabe | Abnahme |
|---|---|---|
| K1 | Befehlsfeld für spontane Eingaben: „zeige Japan“, „Ebene Einkommen“, „Station 3“, „Heft“, „Quiz Europa“ – feste Befehle, kein Sprachmodell | Liste der Befehle im README; unbekannter Befehl zeigt die Liste |
| K2 | Klimazonen-Ebene (GloH2O), vorher Lizenz und Dateigröße nach Regel 10 prüfen | Quelle, Stand, Genauigkeit eingetragen; Doppelklick-Start weiterhin ohne Fehler |
| K3 | Tasten und Uhr: zweiter Druck bei laufender Uhr, keine Pfeiltasten im Quiz; Grundkarte nach dem Rätsel zurückstellen; Kopfleiste im Rätsel kürzen | B25, B26, B27 nachgestellt |
| K4 | Barrierefreiheit laut B30 | Kontrast ≥ 4,5 : 1, Fokus folgt dem Schritt |
| K5 | Heftseite mit kleiner Fußzeile „Geoatlas · Kapitel · Datum des Ausdrucks“ und wahlweise zwei Lückentexte je A4 quer (spart Papier) | PDF angesehen |
| K6 | Stationszahl und Einstiegsdauer als Zeile auf der Kapitel-Karte | B34 |

### Qualitätsraster für Einstiege

Ein Einstieg ist fertig, wenn alle zehn Punkte erfüllt sind. Punkte 6 bis 9 prüft `pruefeEinstieg`, die übrigen die Lehrperson oder das prüfende Modell.

1. **Ein Rätsel, eine Überraschung oder ein Bezug zum eigenen Leben** steht im ersten Schritt, in höchstens zwei Sätzen.
2. **Alle Kinder tun etwas**: schätzen, abstimmen, aufschreiben, zeigen. Kein reiner Lehrervortrag.
3. **Der Globus wird gebraucht**: Der Einstieg geht ohne den Atlas nicht genauso gut.
4. **Er führt zu Station 1**: Der letzte Schritt endet mit einer offenen Frage, die Station 1 beantwortet. Keine Erklärung vorwegnehmen.
5. **Sprache der Schulstufe**: Sätze bis 15 Wörter; kein Fachwort, das im Kapitel nicht erklärt wird; österreichisches Deutsch.
6. **Zeit**: höchstens 4 Schritte; die angegebene Dauer ist mit Stoppuhr erprobt (Uhr-Schritte zählen voll).
7. **Belege**: Jede Zahl kommt aus einer Ebene des Atlas (S3) oder trägt Quelle und Jahr. Erfundene Geschichten tragen das Wort „Beispiel“.
8. **Technik**: Jede genannte Ebene gibt es im Kapitel; Live-Ebenen haben `nurMit` für abhängige Schritte.
9. **Lehrerhinweis** mit Ablauf, zwei bis drei erwartbaren Antworten, Vorgehen ohne Internet und Hinweis auf Stationen, die sich danach kürzen lassen.
10. **Ohne Tastatur bedienbar** am Smartboard (Tippen genügt), lesbar bei 1920×1080 aus der letzten Reihe (Schrift ≥ 23 px im Präsentationsmodus).

### Qualitätsraster für Heftseite und Lückentext

1. Merktext 30 bis 70 Wörter (1. und 2. Klasse eher 30 bis 50), höchstens 3 Absätze.
2. 5 bis 12 Lücken; jede Lücke ist ein Fachwort oder eine Kernzahl des Kapitels, kein Füllwort.
3. Kein Lückenwort steht sonst auf dem Blatt (Überschrift, Tabelle, Erklärung, Skizze, Aufgabe).
4. Jede Lücke ist aus dem Satz eindeutig lösbar; zwei Zahlen oder zwei Wortformen derselben Familie nur, wenn der Satz sie unterscheidet.
5. Jede Lücke höchstens 2 Wörter und 20 Zeichen.
6. Wortkasten: so viele Einträge wie Lücken (mit Angabe „2×“), alphabetisch.
7. Mindestens eine Skizze oder eine Aufgabe (derzeit fehlt beides auf 17 Seiten, siehe Anhang A).
8. Eine A4-Seite in allen drei Fassungen bei 13 pt.

### Einstiegs-Ideen für die übrigen Kapitel und Themen

Nur mit Ebenen, Ansichten und Aussagen, die es im Atlas schon gibt. Zahlen sind hier bewusst nicht genannt: Sie werden beim Bauen aus der genannten Ebene gelesen (S3).

**1. Klasse**

| Kapitel | Art | Kernidee | Ebene oder Ansicht |
|---|---|---|---|
| Kontinente und Ozeane | Rätselbild | Globus so drehen, dass fast nur Wasser zu sehen ist (Namen aus): „Ist das wirklich unsere Erde?“, dann abstimmen, ob es mehr Land oder mehr Meer gibt. | Ansicht Pazifik, `ozeane` |
| Gradnetz und Karten | Rätselbild | „Schatzkarte“: An der Tafel stehen nur 48° N und 16° O; die Kinder zeigen am Globus mit Gradnetz, wo das sein könnte (Wien, steht in Station 6 des Themas). | `gradnetz` |
| Mein Wohnort, mein Schulweg | Rätselbild | Satellitenbild des eigenen Schulorts aus großer Nähe: „Erkennt ihr das?“ Braucht einmalig die Ortsansicht der Lehrperson (Feld `ansicht` selbst setzen). | Satellit |
| Bedürfnisse, Einkaufen und Geld | Behauptung | Vier Sätze „Das braucht jeder Mensch zum Leben“ (z. B. Handy, Wasser, Markenschuhe, Wohnung) abstimmen; Auflösung mit der Liste der Grundbedürfnisse von der Heftseite. | keine |
| Arm und reich auf der Welt | Schätzfrage | „Wie alt wird ein Kind, das heute in Österreich geboren wird, im Durchschnitt?“ Danach die Weltkarte einblenden und staunen lassen. | `lebenserwartung` |
| Stadt und Land | Rätselbild | Nah an einen Ballungsraum aus der Ebene heranfliegen: „Stadt oder Land? Wo hört das auf?“ Dann langsam hinauszoomen. | `grossstaedte`, Satellit |
| Woher kommt unser Essen? | Geschichte (Beispiel) | „Frühstücks-Weltreise“: Banane, Kakao, Milch (im Stationstext genannt) – die Kinder zeigen am Globus, woher das kommen könnte; 60-Sekunden-Uhr für eigene Beispiele. | Uhr, danach `agrarflaeche` |
| Das Klima verändert sich | Behauptung | „Wetter oder Klima?“ Vier Alltagssätze zuordnen („Heute regnet es“, „Im Winter ist es bei uns kalt“); Auflösung in Station 1. | keine |

**2. Klasse**

| Kapitel | Art | Kernidee | Ebene oder Ansicht |
|---|---|---|---|
| Ressourcen der Erde | Schätzfrage | „Wie viel von Österreich ist Wald?“ Schätzen als Teile von 100, Auflösung aus der Ebene, dann Weltkarte. | `waldanteil` |
| Wasser, Boden und Luft schützen | Gedankenspiel mit Uhr | „Stellt euch vor: Einen Tag lang kommt kein Wasser aus der Leitung.“ 60 Sekunden sammeln, was nicht mehr geht. | Uhr, `dunkel` nicht nötig |
| Berufe und Wirtschaftssektoren | Behauptung | Abstimmen: „Die meisten Menschen in Österreich arbeiten am Bauernhof / in der Fabrik / für andere Menschen.“ Auflösung mit der Karte. | `sektor-groesster` |
| Arbeitsteilung | Geschichte (eigene Daten der Klasse) | Jedes Kind liest das Etikett im eigenen Pullover vor („Made in …“); die Lehrperson setzt Marker am Globus. „Warum so weit weg?“ | Marker-Werkzeug, danach `seewege` |
| Verkehr, Handel und Internet | Rätselbild | Suezkanal aus der Nähe, Namen aus: „Fluss oder nicht? Wer hat das gebaut, und wozu?“ | `engstellen`, Satellit |
| Märkte: Angebot und Nachfrage | Geschichte (Beispiel) | „Am heißesten Tag gibt es am Kiosk noch 5 Eis, 30 Kinder wollen eines.“ Abstimmen, was mit dem Preis passiert. Als Beispiel kennzeichnen. | keine |
| Unsere eigene Geschäftsidee | Gedankenspiel mit Uhr | Satellitenbild des Schulorts, 60 Sekunden: „Was fehlt in unserem Ort?“ | Satellit, Uhr |

**3. Klasse**

| Kapitel | Art | Kernidee | Ebene oder Ansicht |
|---|---|---|---|
| Österreich und seine Bundesländer | Rätselbild | Ein Bundesland ist blau umrandet, Namen aus: „Welches ist das?“ Drei Runden, danach das vorhandene Bundesländer-Quiz. | `bundeslaender`, `markiere` |
| Die Bevölkerung Österreichs | Schätzfrage | „Wie viele Menschen leben in Österreich?“ Auflösung aus der Summe der Ebene, dann die Dichte-Karte: „Warum ist der Westen so hell?“ | `bl-einwohner`, `bl-dichte` |
| Vielfalt in Österreich | Gedankenspiel mit Uhr | 60 Sekunden: „Schreibt drei Dinge auf, die euch ausmachen und die man euch nicht ansieht.“ Führt zu Selbstbild und Fremdbild. | Uhr |
| Bildungswege, Arbeit, Einkommen | Schätzfrage | „Von 100 Menschen, die arbeiten wollen: Wie viele suchen in unserem Bundesland gerade Arbeit?“ | `bl-arbeitslos` |
| Wo siedelt sich ein Betrieb an? | Rätselbild | Stadtrand mit Gewerbegebiet und Autobahn (Ansicht aus dem Thema „Zentren und Peripherien“, Station „Raumnutzung“): „Warum steht das genau hier?“ | Satellit |
| Industrie, Tourismus, Landwirtschaft | Rätselbild | Drei Ansichten nacheinander (Marchfeld, Stahlwerk Linz, ein Tourismusort – die ersten beiden gibt es als Ansicht): „Womit verdient man hier Geld?“ | Satellit |
| Preise und Marktwirtschaft | Schätzfrage | „Ein Einkauf kostet heuer 100 Euro. Was kostet derselbe Einkauf ein Jahr später?“ Auflösung aus der Inflationsebene für Österreich. | `eu-inflation` |
| Steuern, Unternehmen, neue Ideen | Gedankenspiel mit Uhr | „Ein Tag ohne Steuergeld: Was gäbe es heute nicht?“ 60 Sekunden; Auflösung mit der Liste von der Heftseite. | Uhr |
| Österreichs Wirtschaft in Zahlen | Behauptung | Drei bis vier Sätze, die sich an den Ebenen prüfen lassen (z. B. Reihenfolge der Bundesländer beim BIP pro Kopf); Wortlaut erst nach Blick in die Daten festlegen. | `bl-bip`, `eu-export` |
| Zentren und Peripherien | Behauptung | Abstimmen: „Unser Bezirk hat heute mehr Einwohnerinnen und Einwohner als 2017.“ Auflösung mit der Karte. | `bez-veraenderung` |

**4. Klasse**

| Kapitel | Art | Kernidee | Ebene oder Ansicht |
|---|---|---|---|
| Der Mensch verändert die Natur | Rätselbild | Rodungsmuster in Rondônia (Ansicht vorhanden), Namen aus: „Was sind diese Streifen?“ | Satellit |
| Grenzen der Erde | Rätselbild und Schätzfrage | Pasterze im Satellitenbild (Ansicht vorhanden): „Was ist das Graue?“ Danach CO₂ pro Kopf in Österreich schätzen. | Satellit, `co2` |
| Nachhaltig leben | Gedankenspiel mit Uhr | „Was soll es in unserem Ort in 30 Jahren noch geben?“ 60 Sekunden; führt zu „künftige Generationen“. | Uhr |
| Werte, Binnenmarkt und Euro | Behauptung | „In jedem EU-Land zahlt man mit Euro.“ / „Die Schweiz gehört zum Schengen-Raum.“ / „Wer in der EU lebt, darf in jedem EU-Land arbeiten.“ – alle drei aus den Stationstexten belegt. | `eu-euro`, `eu-schengen` |
| Die EU: Chancen und Herausforderungen | Schätzfrage als Tipp | „Welche Länder möchten als Nächste in die EU?“ Tipps sammeln, dann die Ebene einblenden. | `eu-kandidaten` |
| Die Weltbevölkerung | Schätzfrage | „Wie viele Menschen leben auf der Erde?“ (Auswahl mit drei Größenordnungen), dann die Dichte-Karte: „Wo ist fast niemand?“ | `dichte` |
| Städte und Ballungsräume | Rätselbild | Eine Megastadt aus der Ebene von nah, dann hinauszoomen, bis der Rand sichtbar wird: „Wie viele Menschen passen in dieses Bild?“ | `grossstaedte`, Satellit |
| Eine vernetzte Welt | Geschichte (Beispiel) | Ein Schiff fährt von Asien nach Europa; die Kinder tippen den Weg. „Der Suezkanal ist gesperrt. Was jetzt?“ (Umweg um Afrika steht im Thema.) | `seewege`, `engstellen` |

**Themen** (über `einstiegVon` den passenden Kapitel-Einstieg mitbenutzen): Orientierung → Kontinente und Ozeane · Arm und reich → gleichnamiges Kapitel · Ernährung → Woher kommt unser Essen? · Naturgefahren → Erdbeben · Klimawandel und Energie → Energie · Wasser, Boden, Wald → Ressourcen · Wirtschaftssektoren → Berufe · Welthandel → Verkehr und Handel · Österreich → Bundesländer · Zentren und Peripherien → gleichnamiges Kapitel · EU → Europa · Bevölkerung und Städte → Weltbevölkerung.

### Konzept für Punkte und Abzeichen

**Grundsätze**

- Nur auf dem eigenen Gerät: ein Eintrag `atlas2-fortschritt-v1` in `localStorage`. Kein Name, keine Klasse, kein Konto, keine Übertragung, keine Rangliste.
- Belohnt wird Lernen, nicht Tempo: keine Zeitpunkte, kein Punktabzug. Zweiter Versuch zählt halb.
- Abschaltbar: Einstellung „Punkte zeigen“ (Lehrperson) und Adressteil `punkte=aus` für geteilte Links. „Fortschritt löschen“ in den Werkzeugen, mit Rückfrage.
- Am Beamer zählt die Klasse gemeinsam (Lehrergerät); auf Schülergeräten jedes Kind für sich. Dieselbe Logik, kein Abgleich zwischen Geräten.

**Was zählt**

| Tätigkeit | Belohnung |
|---|---|
| Alle Stationen eines Kapitels angesehen | 1. Stern des Kapitels |
| Quiz oder Lernspiel des Kapitels mit mindestens 8 von 10 richtig | 2. Stern |
| Lückentext am Gerät vollständig richtig gelöst (S7) | 3. Stern |
| Schätzfrage: Tipp höchstens ein Fünftel vom Wert entfernt | Abzeichen „Gut geschätzt“ (einmal je Kapitel) |
| Alle Kapitel einer Klasse mit mindestens 1 Stern | Abzeichen „Weltreise 1. Klasse“ … „4. Klasse“ |
| Fünf Quiz ohne Fehlversuch | Abzeichen „Kartenprofi“ |
| Zehn Länder im Steckbrief geöffnet | Abzeichen „Entdeckerin / Entdecker“ |

**Anzeige:** Sterne auf der Kapitel-Karte; eine Zeile „12 von 108 Sternen“ auf der Startseite; neues Abzeichen als kurze Meldung, ohne Ton. Kein Einblenden während einer laufenden Aufgabe.

**Daten:** `{ v: 1, kapitel: { 'k1-erdbeben': { stationen: [0, 1, 2], quiz: { beste: 8, von: 10 }, luecken: true, schaetzen: true } }, abzeichen: ['weltreise-1'], laender: 7 }`

**Code:** Reine Logik in `kern.js` mit Tests: `sterneFuer(eintrag, kapitel)`, `abzeichenFuer(fortschritt, kapitelListe)`, `fortschrittMit(fortschritt, ereignis)`. Oberfläche in `atlas.js`.

**Lernspiele, die mit vorhandenen Daten gehen:** Länder-Quiz (vorhanden) · „Welches Land ist größer / hat mehr …?“ aus einer Werte-Ebene · Hauptstädte zuordnen (`landeshauptstaedte`, `hauptstaedte-at`) · Begriffe und Erklärungen der Heftseite zuordnen · Stimmt-das-Runde aus den `aussagen`.

**Abnahme:** Kein Netzwerkabruf durch Punkte (Netzwerkprotokoll leer). Kein Speichername außerhalb von `atlas2-`. Mit `punkte=aus` ist nichts von Sternen zu sehen. „Fortschritt löschen“ entfernt den Eintrag. Tests für die drei Funktionen. Version 1 auf derselben Adresse bleibt unberührt.

## Was gut ist und bleiben soll

- **Nichts fehlt gegenüber Version 1.** `diff` zeigt Änderungen nur an 3 Kapiteln (zusätzliches Feld `einstieg`), dazu neue Dateien. Themen, Daten und die übrigen 33 Kapitel sind Byte für Byte gleich.
- **Der Einstieg zählt nicht als Station.** Links mit `station=…` führen genau dorthin; „Ohne Einstieg“ und die Einstellung zum Abschalten funktionieren.
- **Speichertrennung.** Nur `atlas2-…` in `localStorage`, ein Eintrag von Version 1 blieb im Test unberührt. Der Offline-Speicher löscht nur eigene Bestände.
- **Druck.** 144 von 144 PDF-Ausgaben haben genau eine A4-Seite; die Bildschirm-Schriftgröße wirkt nicht auf den Ausdruck.
- **Die drei Einstiegsideen selbst**: Stromausfall mit Uhr, Euro im Regenwald, Erdbeben nacheinander. Sie tragen, sobald B01 bis B03 behoben sind.
- **Abstimmung mit Auflösung am Stundenende** als Klammer über die Stunde.
- **Lehrerhinweis** je Einstieg, in der Schüleransicht ausgeblendet.
- **Uhr** rechnet mit der Systemzeit und bleibt richtig, auch wenn das Fenster kurz im Hintergrund ist.
- **Kapitelsuche**, „Weiter, wo du warst“, Schriftgröße an der Karte, Tippflächen ab 44 px.
- **Tests** für die Zahl im Energie-Einstieg gegen die Weltbank-Daten: genau so sollen Zahlen abgesichert sein.

## Nicht geprüft

- Die Satellitenausschnitte der Rätselbilder (Kaprun, Kourou): Kartenbilder waren gesperrt. Ob die Stauseen und Kourou im Ausschnitt gut erkennbar sind, bitte am echten Gerät ansehen.
- Der echte USGS-Dienst (Anzahl, Ladezeit im Schulnetz).
- Echtes iPad mit Safari, Smartboard mit Fingerbedienung, Ausdruck auf Papier, Scannen des QR-Codes.
- Die Online-Fassung auf GitHub Pages samt Offline-Speicher und „Zum Home-Bildschirm“; hier nur der Code gelesen.
- Der Inhalt der verlinkten Quelle im Europa-Einstieg (kein Internetzugriff).
- Firefox und Edge.

## Anhang A: Lückentexte aller 48 Heftseiten

Spalten: Lücken gesamt · Wörter im Kasten · Lückenwörter, die in der Überschrift stehen · Lückenwörter, die sonst auf dem Blatt stehen · weitere Auffälligkeiten (D = Fast-Dubletten im Kasten, W = Wortgruppe als Lücke, – = weder Skizze noch Aufgabe).

| Heftseite | Lücken | Kasten | in Überschrift | sonst auf dem Blatt | weiteres |
|---|---|---|---|---|---|
| k1-kontinente-ozeane | 7 | 7 | Kontinente, Ozeane, Kontinent, Ozean | Wasser, Europa | D |
| k1-orientierung | 10 | 10 | Gradnetz | Äquator, Nullmeridian, Nord-, Osthalbkugel | |
| k1-umfeld | 5 | 4 | | Legende | Schreiblinien |
| k1-beduerfnisse | 6 | 6 | | Grundbedürfnisse, Wünsche | |
| k1-arm-reich | 5 | 4 | | Lebenserwartung, Durchschnitt | D |
| k1-stadt-land | 4 | 4 | | Städten | D, – |
| k1-landwirtschaft | 11 | 9 | Landwirtschaft | Ackerbau, Viehhaltung, Osten, Alpen | |
| k1-klimawandel | 9 | 6 | Klima, Klimawandel | Wetter | D |
| k1-erdbeben | 7 | 7 | Naturgefahr | Platten, Plattengrenzen, Platte, Plattengrenze | D, W |
| k2-energie | 4 | 4 | Energieträger | Nicht erneuerbare, Erneuerbare | D |
| k2-ressourcen | 6 | 6 | Natürliche Ressourcen | Rohstoffe, Rohstoff | D, – |
| k2-wasser-boden-luft | 9 | 7 | Wasser, Boden, Luft | Grundwasser | |
| k2-berufe | 3 | 3 | Wirtschaftssektoren | Dienstleistung | |
| k2-arbeitsteilung | 7 | 6 | Arbeitsteilung | | D |
| k2-verkehr-handel | 8 | 8 | | Internet, Container | D, W |
| k2-maerkte | 6 | 6 | Markt | Angebot, Nachfrage, sinkt, steigt, Preis | – |
| k2-projektidee | 6 | 4 | | Standort | Schreiblinien, – |
| k3-bundeslaender | 7 | 6 | | Wien, neun Bundesländern (Tabelle) | |
| k3-bevoelkerung | 5 | 5 | | | W (39 Zeichen), – |
| k3-vielfalt | 7 | 7 | | | D, W, – |
| k3-bildung-arbeit | 11 | 10 | Einkommen | Arbeitslos | D |
| k3-standort | 5 | 5 | Standortfaktoren, Standort | Betriebsansiedlung | D, Doppelpunkt, – |
| k3-wirtschaftsregionen | 1 | 1 | | | |
| k3-preise-marktwirtschaft | 7 | 6 | Preis | | W, – |
| k3-staat-unternehmen | 7 | 6 | Unternehmen | | D |
| k3-wirtschaft-kennzahlen | 7 | 6 | | Export | D, – |
| k3-zentren-peripherien | 7 | 7 | Zentrum, Peripherie | | – |
| k4-mensch-natur | 8 | 6 | | Erosion | – |
| k4-klimawandel | 6 | 6 | | Artenvielfalt, Gletscher | W, – |
| k4-nachhaltigkeit | 5 | 5 | Nachhaltig | | D, W (36 Zeichen) |
| k4-europa | 8 | 8 | | Österreich, 27 (Erklärung) | D, W |
| k4-eu-binnenmarkt | 12 | 10 | | Waren, Personen | |
| k4-eu-zukunft | 3 | 3 | | | – |
| k4-bevoelkerung | 7 | 7 | | | W (35 Zeichen), – |
| k4-staedte | 5 | 5 | Städten | informelle Siedlung | D |
| k4-globale-welt | 9 | 8 | | Lieferkette | D, – |
| orientierung | 9 | 9 | | Äquator, Wendekreise, Polarkreise | |
| arm-reich | 7 | 7 | | Einkommen | |
| ernaehrung | 9 | 9 | | | |
| naturgefahren | 7 | 7 | | Platten | D |
| klima-energie | 7 | 7 | Klimawandel | Kohle, Erdöl, Erdgas (Tabelle) | |
| ressourcen | 8 | 8 | | | – |
| wirtschaftssektoren | 3 | 3 | drei | tertiären, Landwirtschaft (Tabelle) | |
| welthandel | 9 | 9 | | Schiffen, Suezkanal, Hafen | |
| oesterreich | 9 | 9 | | neun | |
| zentren-peripherien | 8 | 8 | Zentrum, Peripherie | | |
| eu | 11 | 11 | Euro | Vereinigte Königreich (Erklärung) | |
| bevoelkerung | 10 | 10 | | | – |

Kennzahlen: Lücken je Seite mindestens 1, im Mittel 7, höchstens 12. Der Wortvergleich arbeitet mit Wortstämmen; einzelne Treffer (z. B. „Europa“ in „Mitteleuropa“) sind beim Überarbeiten mit Augenmaß zu bewerten.
