# Arbeitsregeln für Codex, Claude und andere KI-Assistenten

Lies zuerst `README.md` und `docs/ERWEITERN.md`. Dies ist **Version 2**. Version 1 (`woc21/geoatlas`) wird im Unterricht verwendet und darf nicht verändert werden.

## Zweck

Geoatlas ist ein Unterrichtswerkzeug für GW (Geographie und wirtschaftliche Bildung, Österreich).
Die Lehrperson öffnet `Geoatlas.html` per **Doppelklick** und zeigt Themen am Beamer/Smartboard.
Daraus folgt: **kein Build-Schritt, kein Server, kein npm** für die Hauptfassung. Alles muss über `file://` laufen.

## Verbindliche Regeln

1. Keine erfundenen realen Daten. Rein technische Beispieldaten eindeutig als solche kennzeichnen.
2. Jede Ebene hält fest: `quelle`, `stand`, `genauigkeit`, bei Zeitbezug `zeit`, und ihre Legende ergibt sich aus der Definition. `kern.pruefeThema` warnt sonst.
3. Zeit: außerhalb der Abdeckung „Keine Daten für diesen Zeitraum“. Keine Interpolation von Klassen, Gebieten oder fehlenden Zahlen. Unbekannte Zeit bleibt unbekannt. Historisches auf heutigen Grenzen sichtbar kennzeichnen.
4. Ereignispunkte nie als Flächen, Frontlinien oder Gebietskontrolle darstellen. Schematische Geometrie sichtbar kennzeichnen (`schematisch: true`).
5. Inhaltstypen trennen: Datenwert, Quellenbehauptung, eigene Notiz, Hypothese, modelliertes Szenario, Unterrichtsmaterial.
6. Räumliche Nähe oder ähnliche Kartenmuster nie als Ursache ausgeben.
7. Zugangsschlüssel nie in Quellcode, HTML oder Export. Nur lokale Browser-Einstellung.
8. Ein Fehler in einer Ebene oder Themendatei darf den Globus nicht blockieren.
9. Oberfläche, Meldungen und Bezeichner im Code auf Deutsch. Unterrichtstexte in einfacher Sprache für die jeweilige Schulstufe; österreichisches Deutsch (Jänner).
10. Vor neuen Bibliotheken oder Datenanbietern aktuelle offizielle Bedingungen, Lizenz, Kosten und Schlüsselpflicht prüfen und in der README festhalten. Externe Bibliotheken nur mit fester Version.
11. Nicht veröffentlichen oder deployen ohne ausdrücklichen Auftrag.

## Technische Leitplanken

- Daten für den Doppelklick-Betrieb als `.js` ablegen (`Geoatlas.daten.xyz = …`), nicht als `.json` (fetch auf `file://` ist gesperrt).
- `atlas/dateimodus.js` muss vor `Cesium.js` geladen werden (Worker-Umgehung für `file://`). Nicht entfernen.
- Cesium-Bildebenen: `imageryLayers.add()` gibt nichts zurück – Ebene vorher in eine Variable legen.
- `requestRenderMode` ist an: nach Änderungen `neu()` aufrufen.
- Reine Logik gehört nach `atlas/kern.js` und bekommt Tests in `test/tests.html`.
- Kapitel (`kapitel/`, Menü „Unterricht“) über `kern.pruefeKapitel` prüfen; Texte selbst formulieren, **keine Schulbuchinhalte** (öbv-Bedingungen 4.2 und 13), nur Seitenverweise im Feld `buch`. Jede Kapitel-Datei endet mit einer Heftseite (`heft.merktext`).
- Jedes Thema nennt seine Lehrplan-Kompetenzen (`lehrplan: ['…']`, Codes aus `themen/lehrplan.js`, Lehrplan GW 2023). Texte für die jeweilige Schulstufe.
- Weltbank-/Eurostat-Ebenen über `kern.weltbankEbene` / `kern.bundeslandEbene` bauen (Quelle und Stand kommen automatisch mit).
- Quiz darf keine Lösung verraten (Beschriftungen und Legende werden ausgeblendet).
- Online-Fassung (Anleitung `docs/VEROEFFENTLICHEN.md`): `atlas/online.js` bindet Manifest und `zwischenspeicher.js` nur bei http(s) ein – beim Doppelklick darf nichts davon laden (keine Konsolenfehler).
  `zwischenspeicher.js` lädt eigene Dateien immer zuerst aus dem Netz; nur Bibliotheken mit fester Version kommen aus dem Speicher. Bei neuer Cesium-Version dort nichts ändern (Muster erkennt jede feste Version).
- Links: `#thema=…&station=…&schueler&loesung=aus` (`kern.leseAdresse`/`kern.adressTeil`). Lehrer-Werkzeuge mit Klasse `nur-lehrer` kennzeichnen.
- iPad/Touch: kein Hover voraussetzen; Eingabefelder mindestens 16 px Schrift (sonst zoomt iOS); Texte mit „Klicke“ über `tippe()` führen.

## Zusätzlich ab Version 2

- **Nichts entfernen:** Funktionen, Kapitel, Themen und Ebenen aus 0.5.0 bleiben erhalten oder lassen sich einschalten. Stationsnummern in Links dürfen sich nicht verschieben.
- **Speichernamen** beginnen mit `atlas2-` (localStorage und Offline-Speicher). Nie `geoatlas-` verwenden, das gehört Version 1 auf derselben Domain.
- **Einstiege** (`einstieg` im Kapitel, Prüfung `kern.pruefeEinstieg`): Zahlen nur mit Quelle, Fotos nur mit freier Lizenz samt Urheber und Quelle, erfundene Geschichten als Beispiel kennzeichnen, fremde Artikel nur verlinken.
  Fertig ist ein Einstieg erst, wenn alle zehn Punkte des **Qualitätsrasters** erfüllt sind (`docs/ERWEITERN.md`); im Kapitel als Kommentar abhaken. Ungeprüftes (z. B. Dauer ohne Stoppuhr) dort ehrlich vermerken.
  Zahlen nicht von Hand tippen, sondern mit `schaetzen: { ausEbene, land }` aus der Ebene lesen. Schritte mit Live-Ebenen brauchen `nurMit`; Schritte, die ein Rätsel verraten, brauchen `aufloesung: true`.
- **Lückentext:** Fettes in Merktext und Tabelle sowie Begriffe werden zu Lücken (`kern.lueckenPlan`). Kein Lückenwort darf sonst auf dem Blatt stehen, 5 bis 12 Lücken, je höchstens 2 Wörter und 20 Zeichen. `heft.luecken` legt die Wörter bei Bedarf fest. Tests nicht lockern, sondern die Seite anpassen.
- **Lösungen ausblenden** (`loesung=aus`) gilt überall: Neue Bedienelemente, die etwas auflösen, müssen `modus.loesungAus` beachten.
- **Heftseite** ist für jedes Kapitel und jedes Thema Pflicht (`heft` bzw. `themen/heftseiten.js`).
- **Einstieg** ist seit 3.1 für jedes Kapitel Pflicht.
- **Arbeitsblatt** ist seit 3.1 für jedes Kapitel und jedes Thema Pflicht (`arbeitsblatt` bzw. `themen/arbeitsblaetter.js`, Prüfung `kern.pruefeArbeitsblatt`). Es ist kein zweiter Lückentext: Die Heftseite hält den Stoff fest, das Arbeitsblatt lässt ihn anwenden, wiederholen und vertiefen. 4 bis 7 Aufgaben, mindestens 3 Aufgabenarten, mindestens eine Forschungsaufgabe im Geoatlas (`art: 'atlas'`), eine Sternaufgabe. Echte Zahlen nicht eintippen, sondern im Atlas ablesen lassen; Rechenbeispiele als erfunden kennzeichnen. Aufgaben desselben Blatts sollen einander die Lösung nicht verraten. Regeln: `docs/ERWEITERN.md`.
- **Länder-Steckbrief** (`kern.FAKTEN`, `kern.landFakten`, `kern.faktEbene`): Neue Angaben brauchen eine Quelle mit Lizenz in `daten/*.js` und einen Eintrag in einem der vier Bereiche. Jede Angabe mit Schlüssel muss eine gültige Karte ergeben (Test). Stichworte aus fremdsprachigen Quelltexten nur über eine feste Wortliste im Werkzeug, nie frei übersetzen.
- Punkte oder Abzeichen nur lokal speichern, ohne Namen von Schülerinnen und Schülern.

## Vor jedem Abschluss

`test/tests.html` öffnen: alle Tests grün. `test/ablauf.html` öffnen (dauert einige Minuten, Fenster sichtbar lassen): „Alle Abläufe bestanden“. Neue Abläufe in `test/ablauf.js` ergänzen.
`Geoatlas.html` per Doppelklick öffnen und die geänderte Funktion ausprobieren (Konsole ohne Fehler).
README-Abschnitte „Daten und Quellen“, „Geprüft und nicht geprüft“ und „Bekannte Grenzen“ aktuell halten.

## Mögliche nächste Ausbaustufen

Offline-Paket (Cesium lokal) · Klimazonen (GloH2O) · Gemeinden Österreichs · Wiener Gemeindebezirke ·
EU-Regionen NUTS 2 (Regionalentwicklung 4.5) · Tourismus und Alpen (3.6, 3.17) · Internationale Organisationen (4.9) · Vergleichsansicht zweier Ebenen ·
Arbeitsblatt-/Screenshot-Export · KI-Chat über lokalen Serverteil.
