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

  // Einstieg (optional): 3–8 Minuten vor Station 1, überspringbar. Felder, Qualitätsraster und Beispiele: docs/ERWEITERN.md
  einstieg: {
    art: 'Geschichte',            // Rätselbild | Schätzfrage | Schlagzeile | Behauptung | Geschichte
    dauer: 'ca. 3 Minuten',
    lehrer: '**Ablauf:** Was die Kinder tun …\n\n**Mögliche Antworten:** zwei bis drei …\n\n**Ohne Internet:** …\n\n**Danach:** welche Station kürzer wird …',
    schritte: [{ titel: 'Stellt euch vor …', text: 'Erfundenes Beispiel: …', frage: 'Was würdet ihr tun?' }],
  },

  stationen: [
    { titel: 'Erste Station', text: 'Text in **einfacher Sprache**.', frage: 'Frage an die Klasse?', loesung: 'Lösung.',
      ebenen: ['kontinente'], ansicht: 'welt' },
  ],

  // Heftseite: letzte Station „Ins Heft“ wird automatisch angehängt.
  // Lückentext: Fettgedrucktes (Merktext, Tabelle) und die Begriffe werden zu Lücken, wenn das Wort sonst nirgends auf dem Blatt steht.
  // Ziel: 5 bis 12 Lücken. test/tests.html zeigt, was noch nicht passt.
  heft: {
    ueberschrift: 'Beispielkapitel',
    merktext: 'Zwei bis fünf kurze Sätze, die die Kinder abschreiben.\n\n- Aufzählung möglich',
    tabelle: { kopf: ['Spalte 1', 'Spalte 2'], zeilen: [['a', 'b']] },   // optional
    begriffe: [['Begriff', 'kurze Erklärung']],                            // optional
    skizze: 'Was gezeichnet werden soll (optional).',
    aufgabe: 'Kurze Aufgabe zum Kapitel (optional).',
    // luecken: ['Wort', 'Wort'],                                         // optional: genau diese Wörter werden zu Lücken
  },

  // Arbeitsblatt (Pflicht): wiederholt und vertieft, ist aber kein zweiter Lückentext. Regeln und alle Aufgabenarten: docs/ERWEITERN.md.
  // 4 bis 7 Aufgaben, mindestens 3 Arten, mindestens eine Forschungsaufgabe im Geoatlas (art: 'atlas'), eine Sternaufgabe.
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', titel: 'Was gehört zusammen?', text: 'Verbinde.', paare: [['links 1', 'rechts 1'], ['links 2', 'rechts 2'], ['links 3', 'rechts 3']] },
      { art: 'atlas', text: 'Öffne im Kapitel die Station „…“. Tippe … an und schreibe auf, was du siehst.', linien: 3, loesung: 'Erwartete Antwort oder Weg zur Lösung.' },
      { art: 'richtigfalsch', text: 'Kreuze an.', aussagen: [['Eine richtige Aussage.', true], ['Eine falsche Aussage.', false, 'So ist es richtig.'], ['Noch eine richtige Aussage.', true]] },
      { art: 'offen', titel: 'Zum Weiterdenken', stern: true, text: 'Eine Frage, die eine eigene Meinung oder einen Transfer verlangt.', linien: 4, loesung: 'Eigene Antwort; worauf es ankommt.' },
    ],
  },
});
