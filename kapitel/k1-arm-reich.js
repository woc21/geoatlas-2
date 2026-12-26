// 1. Klasse – Kapitel: Arm und reich, Lebensqualität (Lehrplan GW 2023: 1.5, 1.7). Texte selbst formuliert, Daten: Weltbank über das Thema „Arm und reich“.
Geoatlas.kapitel({
  id: 'k1-arm-reich',
  klasse: 1,
  nr: 5,
  titel: 'Arm und reich auf der Welt',
  untertitel: 'Woran man Armut und Reichtum erkennt – und was ein gutes Leben ausmacht',
  lehrplan: ['1.5', '1.7'],
  farbe: '#8e24aa',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Merkmale von Armut und Reichtum nennen.',
    'Ich kann auf der Karte arme und reiche Länder zeigen.',
    'Ich weiß, dass ein Durchschnittswert nicht für alle Menschen eines Landes gilt.',
    'Ich kann sagen, was für mich Lebensqualität bedeutet.',
  ],

  ausThemen: { 'arm-reich': ['einkommen', 'lebenserwartung', 'wasser', 'strom'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Die Klasse stellt sich zu einer der drei Zahlen oder zeigt auf. Tippt die Zahl der Mehrheit an, dann „Auflösen“. In Schritt 2 sucht jede Gruppe ein Land mit einer ganz anderen Farbe und tippt es an.\n\n**Mögliche Antworten:** „In Afrika ist die Farbe anders“, „Dort gibt es weniger Ärzte“, „Dort gibt es zu wenig Essen“. Gründe nur sammeln, noch nicht bewerten.\n\n**Bitte beachten:** Der Wert ist ein Durchschnitt. Manche Kinder haben Angehörige verloren, also behutsam fragen.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert, der Einstieg geht trotzdem.\n\n**Danach:** Station 3 zeigt dieselbe Karte. Dort genügt der Vergleich mit einem Land.',
    schritte: [
      { titel: 'Wie alt wird ein Baby von heute?', text: 'Stellt euch ein Baby vor, das heute in Österreich geboren wird.',
        frage: 'Wie viele Jahre wird es durchschnittlich leben: eher 40, eher 60 oder eher 80?',
        schaetzen: { ausEbene: 'lebenserwartung', land: 'AUT', auswahl: [40, 60, 80], text: 'beträgt die Lebenserwartung in Österreich ({jahr}).' }, ansicht: 'oesterreich', markiere: ['AUT'] },
      { titel: 'Und anderswo?', text: 'Jede Farbe zeigt, wie alt Menschen in einem Land durchschnittlich werden. Tippt auf Länder mit anderen Farben.', ebenen: ['lebenserwartung'], ansicht: 'welt', markiere: ['AUT'],
        frage: 'Wo ist es ganz anders als bei uns? Was brauchen Menschen, damit es ihnen lange gut geht?' },
    ],
  },

  stationen: [
    { titel: 'Was ist ein gutes Leben?',
      text: 'Zu einem guten Leben gehört mehr als Geld: **Gesundheit**, sauberes **Wasser**, genug **Essen**, eine **Schule**, **Sicherheit**, Freundinnen und Freunde. Das nennt man **Lebensqualität**.',
      aufgabe: 'Schreibt auf: Was brauche ich, damit es mir gut geht? Vergleicht mit eurer Sitznachbarin oder eurem Sitznachbarn.',
      ebenen: [], ansicht: 'welt' },
    { titel: 'Arme und reiche Länder',
      text: 'Die **Weltbank** teilt die Länder nach dem durchschnittlichen Einkommen in **vier Gruppen** ein – von niedrig bis hoch.\n\nTippt auf ein Land, um seine Gruppe zu sehen.',
      frage: 'Auf welchem Kontinent liegen besonders viele Länder mit niedrigem Einkommen?',
      loesung: 'In Afrika, vor allem südlich der Sahara.',
      ebenen: ['einkommen'], ansicht: 'welt' },
    { titel: 'Wie lange leben Menschen?',
      text: 'Die **Lebenserwartung** gibt an, wie viele Jahre ein neugeborenes Kind durchschnittlich leben wird. Sie hängt von Ernährung, sauberem Wasser und Ärztinnen und Ärzten ab.',
      frage: 'Vergleicht Österreich mit einem Land in Afrika. Was fällt euch auf?',
      ebenen: ['lebenserwartung'], ansicht: 'welt', markiere: ['AUT'] },
    { titel: 'Wasser und Strom',
      text: 'Für uns ist es selbstverständlich: Wasser kommt aus der Leitung, Licht geht mit dem Schalter an. Nicht überall auf der Welt ist das so.\n\nDie Karte zeigt, wie viele Menschen eines Landes **Zugang zu Strom** haben.',
      frage: 'Was würde sich in eurem Alltag ändern, wenn es keinen Strom gäbe?',
      ebenen: ['strom'], ansicht: 'afrika' },
    { titel: 'Vorsicht, Durchschnitt!',
      text: 'Die Karte zeigt **Durchschnittswerte für ein ganzes Land**. Auch in reichen Ländern gibt es arme Menschen – und in armen Ländern reiche.\n\nArmut gibt es auch in **Österreich**: zum Beispiel, wenn eine Familie sich keinen Urlaub, keine warme Wohnung oder keinen Schulausflug leisten kann.',
      frage: 'Warum sagt eine Landesfarbe nicht, wie es einem bestimmten Kind dort geht?',
      loesung: 'Weil sie nur den Durchschnitt zeigt. Einkommen sind innerhalb eines Landes sehr unterschiedlich verteilt.',
      ebenen: ['einkommen'], ansicht: 'europa' },
  ],

  heft: {
    ueberschrift: 'Arm und reich',
    merktext: '**Lebensqualität** bedeutet mehr als Geld: Gesundheit, Essen, Bildung, Sicherheit und Gemeinschaft.\n\nMerkmale von Armut sind zum Beispiel: wenig **Einkommen**, kein sauberes **Wasser**, kein **Strom** und eine kurze **Lebenserwartung**.\n\nKarten zeigen oft Durchschnittswerte. Auch in reichen Ländern wie Österreich gibt es Armut.',
    begriffe: [
      ['Lebensqualität', 'wie gut Menschen leben können'],
      ['Lebenserwartung', 'wie viele Jahre Menschen im Durchschnitt leben'],
      ['Durchschnitt', 'ein mittlerer Wert – er gilt nicht für jede einzelne Person'],
    ],
    aufgabe: 'Schreibe drei Dinge auf, die für dich zu einem guten Leben gehören.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'atlas', titel: 'Zwei Länder im Vergleich', text: 'Öffne „Frei erkunden“. Tippe Österreich an und klappe „Bevölkerung und Gesellschaft“ auf. Schreibe die Lebenserwartung auf. Suche dann ein Land in Afrika und schreibe auch dort die Lebenserwartung auf. Wie groß ist der Unterschied?', linien: 3,
        loesung: 'Eigene Lösung. Die Werte stehen im Steckbrief (mit Jahr). In vielen Ländern Afrikas südlich der Sahara ist die Lebenserwartung deutlich niedriger als in Österreich.' },
      { art: 'richtigfalsch', text: 'Was sagt eine Landkarte mit Durchschnittswerten wirklich? Kreuze an.',
        aussagen: [['In einem reichen Land sind alle Menschen reich.', false, 'Auch in reichen Ländern gibt es arme Menschen. Die Karte zeigt nur den Durchschnitt.'], ['Lebensqualität bedeutet mehr als Geld.', true], ['Besonders viele Länder mit niedrigem Einkommen liegen in Afrika südlich der Sahara.', true], ['In Österreich gibt es keine Armut.', false, 'Armut gibt es auch in Österreich, zum Beispiel wenn sich eine Familie keine warme Wohnung leisten kann.']] },
      { art: 'rechnen', titel: 'Was ist ein Durchschnitt?', text: 'Ein Beispiel: Vier Kinder haben Taschengeld: 2 Euro, 2 Euro, 2 Euro und 14 Euro. a) Wie viel haben sie zusammen? b) Wie viel ist das im Durchschnitt pro Kind? c) Passt der Durchschnitt gut zu den meisten Kindern?', linien: 3,
        loesung: 'a) 20 Euro · b) 20 : 4 = 5 Euro · c) Nein. Drei Kinder haben viel weniger. Der Durchschnitt sagt nicht, wie es jedem Einzelnen geht.' },
      { art: 'zuordnen', text: 'Was gehört zusammen? Verbinde.',
        paare: [['Lebenserwartung', 'wie viele Jahre Menschen durchschnittlich leben'], ['Lebensqualität', 'wie gut Menschen leben können'], ['Einkommen', 'Geld, das jemand verdient'], ['Durchschnitt', 'ein mittlerer Wert für eine ganze Gruppe']] },
      { art: 'offen', titel: 'Ein Tag ohne Strom', stern: true, text: 'Stell dir einen Schultag ohne Strom vor. Beschreibe drei Dinge, die anders wären – vom Aufstehen bis zum Schlafengehen.', linien: 4,
        loesung: 'Eigene Antwort, z. B. kein Licht am Morgen, kein warmes Wasser, kein Kühlschrank, kein Handy, kein Beamer in der Schule.' },
    ],
  },
});
