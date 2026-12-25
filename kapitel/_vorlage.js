// VORLAGE für ein Kapitel im Menü „Unterricht“. So geht's:
//   1. Datei kopieren, z. B. nach „k2-wasser.js“ (k + Klasse, keine Leerzeichen, keine Umlaute).
//   2. Felder unten ausfüllen.
//   3. Dateinamen in kapitel/liste.js eintragen, Geoatlas.html neu laden (⌘R).
//   4. test/tests.html öffnen: Das Kapitel wird auf Fehler geprüft.
//
// Regeln (AGENTS.md): Texte selbst formulieren – keine Buchtexte abschreiben (Urheberrecht, öbv-Nutzungsbedingungen).
// Keine erfundenen Zahlen. Eigene Ebenen brauchen Quelle, Stand, Genauigkeit wie in themen/_vorlage.js.
// Textformat: **fett**, *kursiv*, [Link](https://…), Aufzählung mit „- “, Leerzeile (\n\n) = neuer Absatz.

Geoatlas.kapitel({
  id: 'k1-beispiel',              // für Links: Geoatlas.html#thema=k1-beispiel
  klasse: 1,                      // 1–4
  nr: 99,                         // Kapitelnummer wie im Schulbuch – bestimmt die Reihenfolge
  titel: 'Beispielkapitel',
  untertitel: 'Worum es geht – ein Satz',
  lehrplan: ['1.3'],              // Codes aus themen/lehrplan.js
  farbe: '#26a69a',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },   // Seiten eintragen, z. B. '12–17'; leer = noch offen
  ziele: ['Ich kann …', 'Ich weiß, …'],

  // Ebenen aus vorhandenen Themen mitbenutzen (Quelle und Stand kommen mit): { themen-id: ['ebenen-id', …] }
  ausThemen: { orientierung: ['kontinente'] },
  // Eigene Ebenen wie in themen/_vorlage.js (optional)
  ebenen: [],

  // Einstieg (optional): 3–5 Minuten vor Station 1, überspringbar. Felder und Beispiele: docs/ERWEITERN.md
  einstieg: {
    art: 'Geschichte',            // Rätselbild | Schätzfrage | Schlagzeile | Behauptung | Geschichte
    dauer: 'ca. 3 Minuten',
    lehrer: '**Ablauf:** …\n\n**Mögliche Antworten:** …',
    schritte: [{ titel: 'Stellt euch vor …', text: 'Erfundenes Beispiel: …', frage: 'Was würdet ihr tun?' }],
  },

  stationen: [
    { titel: 'Erste Station', text: 'Text in **einfacher Sprache**.', frage: 'Frage an die Klasse?', loesung: 'Lösung.',
      ebenen: ['kontinente'], ansicht: 'welt' },
  ],

  // Heftseite: letzte Station „Ins Heft“ wird automatisch angehängt
  heft: {
    ueberschrift: 'Beispielkapitel',
    merktext: 'Zwei bis fünf kurze Sätze, die die Kinder abschreiben.\n\n- Aufzählung möglich',
    tabelle: { kopf: ['Spalte 1', 'Spalte 2'], zeilen: [['a', 'b']] },   // optional
    begriffe: [['Begriff', 'kurze Erklärung']],                            // optional
    skizze: 'Was gezeichnet werden soll (optional).',
    aufgabe: 'Kurze Aufgabe zum Kapitel (optional).',
  },
});
