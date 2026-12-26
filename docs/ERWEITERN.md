# Geoatlas erweitern

## Neues Unterrichtsthema

1. `themen/_vorlage.js` kopieren, z. B. nach `themen/alpen.js`.
2. `id`, `titel`, Ebenen und Stationen anpassen (die Vorlage erklärt jedes Feld).
3. Dateinamen in `themen/liste.js` eintragen. `Geoatlas.html` neu laden.
4. `test/tests.html` öffnen: Das neue Thema wird automatisch auf Fehler und fehlende Quellenangaben geprüft.

Ein Thema ohne Programmierung: Im Atlas Marker setzen, dann Werkzeuge → „Als Themendatei speichern“.

**Lehrplan-Zuordnung:** Feld `lehrplan: ['1.7', '4.10']` mit Codes aus `themen/lehrplan.js`. Daraus ergibt sich,
unter welcher Klasse und welchem Kompetenzbereich das Thema am Startbildschirm erscheint. Unbekannte Codes werden als Hinweis gemeldet.
Neue Ideen zu Kompetenzen ohne Thema: in `themen/lehrplan.js` das Feld `idee` ergänzen.

### Bausteine (sparen Schreibarbeit)

- `Geoatlas.kern.weltbankEbene('SP.DYN.LE00.IN', { id, stufen, farben, kurz })` – Werte-Ebene mit Quelle, Stand, Einheit aus den Weltbank-Daten.
- `Geoatlas.kern.bundeslandEbene('dichte', { id, stufen, farben })` – Bundesländer-Ebene (Eurostat). Schlüssel: bevoelkerung, flaeche, dichte, bip_kks, arbeitslos.
- `Geoatlas.kern.bezirkEbene('veraenderung', { id, stufen, farben })` – Bezirks-Ebene. Schlüssel: einwohner, flaeche, dichte, veraenderung, gemeinden.
- `Geoatlas.kern.breitenkreis(23.44)`, `Geoatlas.kern.meridian(0)` – Punkte für Gradnetz-Linien (Ebene mit `rhumb: true`).

### Ebenenarten

| `art` | wofür | Pflichtfelder (zusätzlich zu id, titel, quelle, stand, genauigkeit) |
|---|---|---|
| `gruppen` | Länder in Kategorien einfärben | `gruppen: [{ text, farbe, laender: ['AUT', …] }]` |
| `werte` | Zahlen je Land in Farbstufen | `werte: { AUT: 12.3 }` oder `{ AUT: [12.3, 2025] }`, `stufen`, `farben` (eine mehr als stufen), `einheit` |
| `jahre` | Zeitleiste: wer gehört wann dazu | `laender: { AUT: { von: 1995, bis: optional } }`, `bereich: [von, bis]`, `farbe`, optional `farbeNeu`, `start` |
| `punkte` | Orte mit Infotext | `punkte: [{ name, lon, lat, text, link, datum }]`, `farbe` |
| `linien` | Wege, Routen | `linien: [{ name, punkte: [[lon, lat], …], schematisch }]`, `farbe` |
| `geojson` | beliebige GeoJSON-Daten | `daten` (FeatureCollection) |
| `live` | Punkte, die beim Einschalten aus dem Netz geladen werden | `url` (https, CORS erlaubt), `umwandeln: (json) => [{ name, lon, lat, text, datum, link, groesse, farbe }]` |

`gebiete: 'bundeslaender'` bei `gruppen`/`werte`: färbt Österreichs Bundesländer statt Staaten (Codes AT11 … AT34).
`gebiete: 'bezirke'`: färbt die 94 politischen Bezirke (Codes = erste drei Stellen der Gemeindekennziffer, z. B. 601 Graz, 900 Wien).

Optional je Ebene: `kurz` (Kurzname im Steckbrief), `hinweis`, `inhaltstyp`, `zeit`, `deckkraft`, `legende` (eigene Legende),
`ersetztStaedte` (blendet die allgemeinen Städtenamen aus, solange die Ebene sichtbar ist),
`info: (iso, jahr) => 'Text'` (eigener Text im Länder-Steckbrief), `legendeText`, `namenReichweite` (m).

### Stationen

`{ titel, text, frage, aufgabe, loesung, ebenen: [...], ansicht, markiere: ['AUT'], jahr, grundkarte, quiz: { titel, laender, ansicht, runden, gebiete } }`

`ansicht`: `'welt' | 'europa' | 'mitteleuropa' | 'oesterreich' | 'afrika' | 'asien' | 'amerika' | 'ozeanien'`,
`{ land: 'ITA' }`, `{ laender: ['AUT', 'DEU'] }` oder `{ lon, lat, hoehe, kurs, neigung }` (Werkzeuge → „Aktuelle Ansicht kopieren“).

## Neues Kapitel (Menü „Unterricht“)

1. `kapitel/_vorlage.js` kopieren, z. B. nach `kapitel/k2-wasser.js`.
2. `klasse` (1–4), `nr` (Kapitelnummer wie im Schulbuch), `titel`, `ziele`, `lehrplan`, `buch` (Seiten), `stationen` und `heft` ausfüllen.
3. Ebenen aus Themen mitbenutzen: `ausThemen: { 'arm-reich': ['einkommen'] }` – die Stationen nennen sie dann wie eigene Ebenen.
4. Dateinamen in `kapitel/liste.js` eintragen, `Geoatlas.html` neu laden, `test/tests.html` öffnen.

Die Station „Ins Heft“ wird automatisch als letzte angehängt. Heftseite: `heft: { ueberschrift, merktext, tabelle: { kopf, zeilen }, begriffe: [[Begriff, Erklärung]], skizze, aufgabe }`.
Texte selbst formulieren – keine Schulbuchtexte übernehmen, nur auf Seiten verweisen.

## Links zu Themen

`Geoatlas.html#thema=ID&station=N` öffnet eine Station; `&schueler` blendet Lehrer-Werkzeuge aus, `&loesung=aus` die Lösungen; `&einstieg=aus` beginnt bei Station 1 statt mit dem Einstieg; `#frei` = freies Erkunden.
Online heißt die Adresse z. B. `https://name.github.io/geoatlas/#thema=eu&station=3`. Der Teilen-Knopf baut solche Links samt QR-Code (`docs/VEROEFFENTLICHEN.md`).
Neue Knöpfe, die nur für Lehrpersonen gedacht sind, bekommen die Klasse `nur-lehrer`.

## Mitgelieferte Daten nutzen

In Themendateien stehen zur Verfügung:
- `Geoatlas.daten.laender.laender` – alle Länder (`iso`, `name`, `hauptstadt`, `kontinent`, …)
- `Geoatlas.daten.weltbank.indikatoren['CODE'].werte` – Weltbank-Werte `{ ISO: [Wert, Jahr] }`
- `Geoatlas.daten.eu` – EU-Mitglieder, Euro, Schengen, Kandidaten, Institutionen
- `Geoatlas.daten.orte`, `Geoatlas.daten.haefen`, `Geoatlas.daten.platten`
- `Geoatlas.daten.oesterreich` – Bundesländer (Grenzen, Landeshauptstädte mit Lage) und Eurostat-Werte; `bezirke` (mit `bundesland`, `statutarstadt`) und `bezirkWerte`
- `Geoatlas.daten.weltbank.einkommensgruppen` – Einkommensgruppen der Weltbank

## Weitere Weltbank-Indikatoren

In `werkzeuge/daten_aufbereiten.py` die Liste `WB_INDIKATOREN` ergänzen (Code von https://data.worldbank.org/indicator),
dann `python3 werkzeuge/daten_aufbereiten.py` ausführen. Lizenz: CC BY 4.0.

## Neue Grundkarte

Eintrag in `GRUNDKARTEN` in `atlas/atlas.js`. Vorher Nutzungsbedingungen, Schlüsselpflicht und Namensnennung prüfen (AGENTS.md Regel 10).
Der Kachelserver muss CORS erlauben (`access-control-allow-origin`), sonst bleibt die Karte leer.

## Neues Importformat

Reine Umwandlung in `atlas/kern.js` (Ergebnis: Ebenendefinition + Fehlerliste), Test in `test/tests.html`,
Aufruf in `importiere()` in `atlas/atlas.js`. Fehlerhafte Zeilen überspringen und melden, nichts ergänzen.

## Einstieg (Kapitel und Themen)

Feld `einstieg` in der Kapiteldatei, vor `stationen`. Fehlt es, startet das Kapitel bei Station 1. Der Einstieg zählt nicht als Station.

| Feld | Bedeutung |
|---|---|
| `art` | `Rätselbild`, `Schätzfrage`, `Schlagzeile`, `Behauptung` oder `Geschichte` |
| `dauer` | Pflicht, z. B. `'ca. 5 Minuten'` |
| `lehrer` | Pflicht, mindestens 80 Zeichen: Ablauf, mögliche Antworten, ohne Internet, was danach kürzer geht (in der Schüleransicht ausgeblendet) |
| `schritte` | 1 bis 4 Schritte mit `titel`, `text`, `frage`, `loesung`, `ebenen`, `ansicht`, `markiere`, `grundkarte` wie bei Stationen |

Zusätzlich je Schritt:

- `art` – andere Art als der ganze Einstieg (steht in der Kopfzeile)
- `raetsel: true` – Namen, Tooltip, Steckbriefe und Kapiteltitel gesperrt; beschriftete Grundkarten wechseln vorübergehend auf Satellit
- `aufloesung: true` – der Schritt verrät das Rätsel davor; er entfällt bei `loesung=aus`
- `nurMit: 'erdbeben'` – der Schritt entfällt, wenn diese Live-Ebene nicht geladen werden kann (Pflicht bei Live-Ebenen in `ebenen`)
- `dunkel: true` – Globus abgedunkelt · `uhr: 60` – Countdown, 10 bis 180 Sekunden
- `schaetzen` – eine von drei Formen:
  - `{ ausEbene: 'lebenserwartung', land: 'AUT', text: 'beträgt die Lebenserwartung ({jahr}).' }` liest Wert, Jahr, Einheit und Quelle aus einer Werte-Ebene – **bevorzugt**
  - `{ live: 'ebenen-id', text, quelle }` zählt die Punkte einer Live-Ebene
  - `{ wert: 36, einheit: '%', text, quelle }` nur, wenn es keine Ebene gibt
  - dazu optional `auswahl: [5, 50, 500]` (2 bis 4 Zahlen zum Antippen) und `einheit`
- `aussagen: [{ text, stimmt: true, erklaerung }]` – 3 bis 5 Behauptungen; Auflösung bei „Ins Heft“
- `bild: { datei, alt, urheber, lizenz, quelle, ausschnitt: { x: 40, y: 60, zoom: 3 } }` – alle Angaben außer `ausschnitt` sind Pflicht
- `quelle: { name, url }` oder eine Liste davon; nur https

**Themen** können ein eigenes Feld `einstieg` haben oder mit `einstiegVon: 'k1-erdbeben'` den Einstieg eines Kapitels mitbenutzen. Die Ebenen des Einstiegs muss es im Thema unter derselben id geben. Noch benutzt kein Thema dieses Feld.
Fehler zeigt der Startbildschirm; ein Kapitel mit fehlerhaftem Einstieg wird nicht geladen. Beispiele: alle `kapitel/k1-*.js`, `kapitel/k2-energie.js`, `kapitel/k4-europa.js`.

### Qualitätsraster für Einstiege

1. Rätsel, Überraschung oder Bezug zum eigenen Leben im ersten Schritt, höchstens zwei Sätze.
2. Alle Kinder tun etwas: schätzen, abstimmen, aufschreiben, zeigen.
3. Der Globus wird gebraucht.
4. Der letzte Schritt endet mit einer offenen Frage, die Station 1 beantwortet. Nichts vorwegnehmen.
5. Sätze bis 15 Wörter, kein unerklärtes Fachwort, österreichisches Deutsch.
6. Höchstens 4 Schritte; Dauer mit der Stoppuhr erprobt.
7. Jede Zahl aus einer Ebene oder mit Quelle und Jahr. Erfundenes trägt das Wort „Beispiel“.
8. Jede Ebene gibt es im Kapitel; Live-Ebenen haben `nurMit`.
9. Lehrerhinweis mit Ablauf, zwei bis drei Antworten, Vorgehen ohne Internet, was danach kürzer geht.
10. Ohne Tastatur bedienbar; am Beamer gut lesbar.

## Heftseite und Lückentext

Zu Lücken werden: Fettes im Merktext, Fettes in Tabellenzellen und die Begriffe. Ein Wort bleibt stehen, wenn es sonst auf dem Blatt vorkommt, mehr als 2 Wörter oder mehr als 20 Zeichen hat.
`luecken: ['Wort', …]` im Feld `heft` legt die Auswahl fest: Dann werden genau diese Wörter zu Lücken (sie müssen fett oder ein Begriff sein).
Schreiblinien (`______`) im Merktext füllen die Kinder selbst aus; im Lückentext bekommen sie einen Stern.

Qualitätsraster (1 bis 3 und 5 bis 7 prüft `test/tests.html`):

1. Merktext 30 bis 70 Wörter, höchstens 3 Absätze.
2. 5 bis 12 Lücken, jede ein Fachwort oder eine Kernzahl.
3. Kein Lückenwort steht sonst auf dem Blatt.
4. Jede Lücke ist aus dem Satz lösbar. In Aufzählungen darf die Reihenfolge offen sein.
5. Höchstens 2 Wörter und 20 Zeichen.
6. Wortkasten passt zu den Lücken („2×“), keine fast gleichen Wörter.
7. Mindestens eine Skizze oder Aufgabe.
8. Eine A4-Seite in allen drei Fassungen (Druckvorschau ansehen).

## Arbeitsblatt

Feld `arbeitsblatt: { aufgaben: [ … ] }` im Kapitel, für Themen in `themen/arbeitsblaetter.js`. Die Heftseite hält den Stoff fest; das Arbeitsblatt lässt ihn anwenden, wiederholen und vertiefen. Es darf keinen Absatz der Heftseite wiederholen.

Jede Aufgabe hat `art` und `text` (Arbeitsauftrag), wahlweise `titel` und `stern: true` (zum Weiterdenken).

| `art` | zusätzliche Felder | Lösungsblatt |
|---|---|---|
| `zuordnen` | `paare: [[links, rechts], …]` (mind. 3, rechts verschieden) | Paare in richtiger Zuordnung |
| `richtigfalsch` | `aussagen: [[Text, true/false, Berichtigung], …]` (mind. 3, gemischt) | Kreuze und Berichtigungen |
| `reihenfolge` | `schritte: […]` in der richtigen Reihenfolge (mind. 3); gedruckt wird gemischt | Nummern |
| `tabelle` | `kopf`, `zeilen`; Zellen mit `?` am Anfang füllen die Kinder aus (`'?Lösung'`) | ausgefüllte Zellen |
| `fehlertext` | `satz` mit mindestens 2 Stellen `[falsch|richtig]` | berichtigter Text |
| `raetsel` | `woerter: [[Wort, Hinweis], …]` (mind. 3); gedruckt als Buchstabensalat | Wörter |
| `auswahl` | `fragen: [[Frage, [Antworten], Nummer der richtigen ab 0], …]` | richtige Antworten |
| `atlas` | `linien`, `loesung` (Pflicht) | `loesung` |
| `offen`, `rechnen` | `linien`, `loesung` (Pflicht) | `loesung` |
| `zeichnen` | `hoehe` (Zeilen), `loesung` (Pflicht) | `loesung` |

Qualitätsraster (1 bis 5 prüft `test/tests.html`):

1. 4 bis 7 Aufgaben, mindestens 3 verschiedene Arten.
2. Mindestens eine Forschungsaufgabe im Geoatlas (`atlas`) mit genauem Weg: welche Station oder welcher Bereich im Steckbrief, was antippen, was aufschreiben.
3. Kein Absatz der Heftseite steht wortgleich in einer Aufgabe.
4. Eine Sternaufgabe, die eine eigene Meinung, einen Transfer oder eine Zeichnung verlangt.
5. Schülerfassung verrät keine Lösung; jede Aufgabe hat eine Lösung am Lösungsblatt.
6. Echte Zahlen werden im Atlas abgelesen, nicht vorgegeben. Rechenbeispiele sind als erfunden gekennzeichnet.
7. Aufgaben desselben Blatts verraten einander die Lösung nicht (z. B. kein Rätselwort als Hinweis in der nächsten Aufgabe).
8. Höchstens zwei A4-Seiten (Druckvorschau ansehen).

## Länder-Steckbrief erweitern

Die vier Bereiche stehen in `kern.FAKTEN`. Eine Zeile verweist mit einem Schlüssel auf ihre Daten: `wb:CODE` (Weltbank-Indikator aus `daten/weltbank.js`), `fb:feld` (Zahlenfeld aus `daten/laenderfakten.js`), `st:liste:Wort` (Stichwort), `nb:ISO` (Nachbarn), `hp:exportpartner:ISO` (Handelspartner), `eg` (Einkommensgruppe). `kern.faktEbene(schluessel, D)` macht daraus eine Ebene; der Knopf „Karte“ im Steckbrief zeigt sie. Neue Felder im Werkzeug `werkzeuge/laenderfakten_aufbereiten.py` ergänzen, Datei neu erzeugen, Zeile in `FAKTEN` eintragen, Tests laufen lassen.

## Ablauftests

`test/ablauf.html` öffnet den Atlas in einem Rahmen mit `?ablauftest=…`; dann lädt `Geoatlas.html` zusätzlich `test/ablauf.js`. Eigene Marker und Einstellungen bleiben unberührt.
Nur einzelne Teile: `test/ablauf.html?nur=erdbeben,links`. Testdaten für Live-Ebenen: `Geoatlas.testDaten = { 'ebenen-id': () => [punkte] }`.
