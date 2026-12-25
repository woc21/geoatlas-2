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

`Geoatlas.html#thema=ID&station=N` öffnet eine Station; `&schueler` blendet Lehrer-Werkzeuge aus, `&loesung=aus` die Lösungen; `#frei` = freies Erkunden.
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

## Einstieg für ein Kapitel (ab Version 2.0)

Feld `einstieg` in der Kapiteldatei, vor `stationen`. Fehlt es, startet das Kapitel wie bisher bei Station 1.

| Feld | Bedeutung |
|---|---|
| `art` | `Rätselbild`, `Schätzfrage`, `Schlagzeile`, `Behauptung` oder `Geschichte` |
| `dauer`, `lehrer` | Zeitangabe; Hinweis für die Lehrperson (in der Schüleransicht ausgeblendet) |
| `schritte` | Liste von Schritten mit `titel`, `text`, `frage`, `loesung`, `ebenen`, `ansicht`, `markiere`, `grundkarte` wie bei Stationen |

Zusätzlich je Schritt:

- `raetsel: true` – Namen, Tooltip und Steckbriefe gesperrt
- `dunkel: true` – Globus abgedunkelt · `uhr: 60` – Countdown in Sekunden
- `schaetzen: { wert: 36, einheit: '%', text: '…', quelle: '…' }` oder `{ live: 'ebenen-id', … }` (zählt die Punkte einer Live-Ebene)
- `aussagen: [{ text, stimmt: true, erklaerung }]` – Abstimmung, Auflösung bei „Ins Heft“
- `bild: { datei, alt, urheber, lizenz, quelle, ausschnitt: { x: 40, y: 60, zoom: 3 } }` – alle Angaben außer `ausschnitt` sind Pflicht
- `quelle: { name, url }` – Quelle zum Text

Beispiele: `kapitel/k1-erdbeben.js`, `kapitel/k2-energie.js`, `kapitel/k4-europa.js`.
