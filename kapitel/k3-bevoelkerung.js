// 3. Klasse – Kapitel: Bevölkerung Österreichs (Lehrplan GW 2023: 3.1). Texte selbst formuliert, Daten: Eurostat/Statistik Austria und Weltbank über die Themen „Österreich“ und „Zentren und Peripherien“.
Geoatlas.kapitel({
  id: 'k3-bevoelkerung',
  klasse: 3,
  nr: 2,
  titel: 'Die Bevölkerung Österreichs',
  untertitel: 'Wo die Menschen leben – und wie sich die Bevölkerung verändert',
  lehrplan: ['3.1'],
  farbe: '#8e24aa',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, warum die Menschen in Österreich ungleich verteilt leben.',
    'Ich kann zeigen, welche Bezirke wachsen und welche schrumpfen.',
    'Ich kann erklären, was es heißt, dass die Gesellschaft älter wird.',
  ],

  ausThemen: { oesterreich: ['bl-dichte', 'eu-alter'], 'zentren-peripherien': ['bez-dichte', 'bez-veraenderung', 'bez-hauptstaedte'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Überraschung ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Zahl aus der Ebene ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Vorher ein Quadrat mit 1 km Seitenlänge anschaulich machen (z. B. „von der Schule bis zu … und wieder zurück im Viereck“). Die Klasse zeigt 1, 2 oder 3 Finger für eine der Zahlen. Mehrheit antippen, dann „Auflösen“. In Schritt 2 tippen Kinder helle und dunkle Bezirke an.\n\n**Mögliche Antworten:** „In den Bergen kann man nicht bauen“, „dort ist nur Wald und Fels“, „in der Stadt gibt es Hochhäuser“.\n\n**Bitte beachten:** Der Wert ist ein Durchschnitt für ganz Wien. In manchen Wiener Bezirken leben viel mehr Menschen auf einem Quadratkilometer.\n\n**Ohne Internet:** Alle Zahlen sind im Atlas gespeichert.\n\n**Danach:** Station 1 zeigt dieselbe Karte. Dort genügt die Frage nach dem Inntal.',
    schritte: [
      { titel: 'Ein Quadrat in Wien', text: 'Stellt euch ein Quadrat vor: einen Kilometer lang, einen Kilometer breit. So ein Quadrat liegt mitten in Wien.',
        frage: 'Wie viele Menschen wohnen durchschnittlich darin: eher 50, eher 500 oder eher 5 000?',
        schaetzen: { ausEbene: 'bez-dichte', land: '900', auswahl: [50, 500, 5000], einheit: 'Menschen', text: 'wohnen in Wien durchschnittlich auf einem Quadratkilometer ({jahr}).' }, ansicht: { lon: 16.37, lat: 48.1, hoehe: 90000 } },
      { titel: 'Und im Rest von Österreich?', text: 'Je dunkler ein Bezirk, desto mehr Menschen leben dort auf einem Quadratkilometer. Tippt helle und dunkle Bezirke an.', ebenen: ['bez-dichte'], ansicht: 'oesterreich',
        frage: 'Wo leben besonders wenige Menschen? Was könnte der Grund sein?' },
    ],
  },

  stationen: [
    { titel: 'Dicht und dünn besiedelt',
      text: 'Die **Bevölkerungsdichte** zeigt, wie viele Menschen auf einem Quadratkilometer leben.\n\nIn den **Alpen** ist viel Fläche Fels, Wald und Almen – dort leben wenige Menschen. In **Tälern, Becken** und im **Flachland** leben viele.',
      frage: 'Warum leben in Tirol die meisten Menschen im Inntal?',
      loesung: 'Weil es dort flach ist: Platz für Häuser, Straßen, Bahn und Betriebe. Die Hänge sind steil, die Gipfel unbewohnbar.',
      ebenen: ['bez-dichte', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Wo wächst Österreich?',
      text: 'Die Karte zeigt, wie sich die Einwohnerzahl der Bezirke **zwischen 2017 und 2024** verändert hat.',
      frage: 'Wo wächst die Bevölkerung, wo nimmt sie ab?',
      loesung: 'Sie wächst vor allem in und um die großen Städte. In manchen abgelegenen Gebieten nimmt sie ab, z. B. im Waldviertel, in Teilen der Obersteiermark und in Kärnten.',
      ebenen: ['bez-veraenderung', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
    { titel: 'Warum ändert sich die Einwohnerzahl?',
      text: 'Die Einwohnerzahl ändert sich durch:\n- **Geburten** und **Sterbefälle**\n- **Zuzug** und **Wegzug** – innerhalb Österreichs und aus dem Ausland\n\nJunge Menschen ziehen oft für Ausbildung und Arbeit in die Städte.',
      frage: 'Was bedeutet es für ein Dorf, wenn viele junge Menschen wegziehen?',
      loesung: 'Weniger Kinder in der Schule, Geschäfte und Wirtshäuser schließen, mehr ältere Menschen, die Wege zu Ärztinnen und Ärzten werden weiter.',
      ebenen: ['bez-veraenderung'], ansicht: 'oesterreich' },
    { titel: 'Eine älter werdende Gesellschaft',
      text: 'Die Menschen in Österreich werden **älter** als früher, und es werden weniger Kinder geboren. Der Anteil der Menschen ab 65 Jahren steigt. Die Karte vergleicht Europa.',
      frage: 'Was braucht eine Gesellschaft mit vielen älteren Menschen?',
      loesung: 'Zum Beispiel Pflege, Ärztinnen und Ärzte, barrierefreie Wohnungen und Verkehrsmittel, Pensionen.',
      ebenen: ['eu-alter'], ansicht: 'europa', markiere: ['AUT'] },
  ],

  heft: {
    ueberschrift: 'Bevölkerung Österreichs',
    merktext: 'Die Menschen in Österreich leben **ungleich** verteilt: viele in Städten, Tälern und im **Flachland**, wenige im **Hochgebirge**.\n\nDie Einwohnerzahl ändert sich durch **Geburten**, **Sterbefälle**, Zuzug und Wegzug. Rund um die großen Städte wächst die Bevölkerung, in manchen abgelegenen Gebieten nimmt sie ab.\n\nÖsterreichs Gesellschaft wird **älter**.',
    begriffe: [
      ['Bevölkerungsdichte', 'Einwohner pro Quadratkilometer'],
      ['Zuzug / Wegzug', 'Menschen ziehen in einen Ort / aus einem Ort weg'],
    ],
    aufgabe: 'Wächst oder schrumpft die Bevölkerung in deinem Bezirk? Schau auf der Karte nach und schreibe einen Satz dazu.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'atlas', titel: 'Mein Bezirk unter der Lupe', text: 'Öffne im Kapitel die Station „Wo wächst Österreich?“. Tippe deinen Bezirk und zwei Nachbarbezirke an. Schreibe auf, um wie viel Prozent sich die Einwohnerzahl verändert hat. Wer wächst am stärksten?', linien: 4,
        loesung: 'Eigene Lösung mit drei Bezirken und den Werten aus der Karte (Veränderung 2017 bis 2024).' },
      { art: 'rechnen', titel: 'Ein Dorf verändert sich', text: 'Ein erfundenes Beispiel: In einem Dorf leben am Jahresanfang 1 000 Menschen. Im Lauf des Jahres gibt es 8 Geburten und 12 Sterbefälle. 15 Menschen ziehen zu, 31 ziehen weg. Wie viele Menschen leben am Jahresende im Dorf?', linien: 3,
        loesung: '1 000 + 8 − 12 + 15 − 31 = 980 Menschen. Das Dorf schrumpft, vor allem durch den Wegzug.' },
      { art: 'zuordnen', titel: 'Wenn die Jungen wegziehen', text: 'Verbinde jede Ursache mit ihrer Folge.',
        paare: [['Es gibt immer weniger Kinder im Dorf.', 'Die Volksschule muss schließen.'], ['Das Geschäft hat zu wenig Kundschaft.', 'Man muss zum Einkaufen weit fahren.'], ['Im Ort leben vor allem ältere Menschen.', 'Es braucht mehr Pflege und Ärztinnen und Ärzte.'], ['Viele Häuser stehen leer.', 'Der Ortskern wirkt verlassen.']] },
      { art: 'fehlertext', text: 'Lies den Text genau.',
        satz: 'In den Alpen leben [viele|wenige] Menschen, weil viel Fläche Fels, Wald und Alm ist. Die meisten Menschen in Tirol wohnen im [Ötztal|Inntal]. Rund um die großen Städte [schrumpft|wächst] die Bevölkerung. Österreichs Gesellschaft wird [jünger|älter].' },
      { art: 'offen', titel: 'Bürgermeisterin, Bürgermeister für einen Tag', stern: true, text: 'Aus deiner Gemeinde ziehen viele junge Menschen weg. Was würdest du tun, damit sie bleiben oder zurückkommen? Nenne zwei Ideen und begründe eine davon.', linien: 4,
        loesung: 'Eigene Antwort, z. B. gute Bus- und Bahnverbindungen, schnelles Internet für Arbeit von zu Hause, leistbare Wohnungen, Lehrstellen und Treffpunkte für Jugendliche.' },
    ],
  },
});
