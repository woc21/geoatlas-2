// 1. Klasse – Kapitel: Naturgefahr Erdbeben (Lehrplan GW 2023: 1.11, 1.12). Probelauf für das Menü „Unterricht“.
// Texte selbst formuliert nach dem Lehrplan; Ebenen aus den Themen „Naturgefahren“ (PB2002, USGS live) und „Arm und reich“ (Weltbank).
Geoatlas.kapitel({
  id: 'k1-erdbeben',
  klasse: 1,
  nr: 9,
  titel: 'Naturgefahr Erdbeben',
  untertitel: 'Warum die Erde bebt – und wie Menschen damit leben',
  lehrplan: ['1.11', '1.12'],
  farbe: '#e53935',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann erklären, warum es Erdbeben gibt.',
    'Ich kann am Globus zeigen, wo es besonders oft Erdbeben gibt.',
    'Ich weiß, warum ein Erdbeben nicht überall gleich schlimme Folgen hat.',
    'Ich kann Naturgefahren in Österreich nennen.',
  ],

  ausThemen: { naturgefahren: ['platten', 'erdbeben'], 'arm-reich': ['einkommen'] },

  einstieg: {
    art: 'Schätzfrage', dauer: 'ca. 4 Minuten',
    lehrer: '**Ablauf:** Die Klasse stellt sich zu drei Zahlen oder zeigt auf. Tippt die Zahl der Mehrheit an, dann „Auflösen“. Die Beben erscheinen nacheinander, vom ältesten zum neuesten. Erst schauen lassen, dann nach dem Muster fragen.\n\n**Mögliche Antworten:** „In einer Linie“, „rund um das Meer“, „bei uns fast keine“. Noch nicht erklären – die Erklärung kommt in Station 1.\n\n**Ohne Internet:** Die Live-Daten fehlen dann. Der Atlas meldet das nach wenigen Sekunden; mit „Überspringen“ geht es zu Station 1.\n\n**Danach:** Station 2 stellt die Frage nach dem Muster noch einmal, jetzt mit den Plattengrenzen. Dort nur noch vergleichen lassen.',
    schritte: [
      { titel: 'Bebt die Erde gerade?', text: 'Irgendwo auf der Welt bebt fast immer die Erde. Meist merken wir davon nichts.',
        frage: 'Wie viele stärkere Erdbeben gab es in den letzten 30 Tagen auf der ganzen Welt: eher 5, eher 50 oder eher 500?',
        schaetzen: { live: 'erdbeben', einheit: 'Erdbeben', auswahl: [5, 50, 500], text: 'ab Stärke 4,5 in den letzten 30 Tagen. Jeder Punkt ist ein Beben.', quelle: 'U.S. Geological Survey (USGS), live abgerufen' }, ansicht: { lon: 150, lat: 0, hoehe: 23000000 } },
      { titel: 'Fällt euch etwas auf?', text: 'Dreht den Globus langsam einmal herum. Merkt euch das Muster – gleich seht ihr, was dahintersteckt.', nurMit: 'erdbeben',
        frage: 'Wo liegen viele Punkte? Wo fast keine? Beschreibt das Muster.', ebenen: ['erdbeben'], ansicht: { lon: 150, lat: 0, hoehe: 23000000 } },
    ],
  },

  stationen: [
    { titel: 'Die Erde ist in Platten zerbrochen',
      text: 'Die äußere Schicht der Erde ist nicht aus einem Stück. Sie besteht aus großen **Platten** – wie eine zerbrochene Eierschale.\n\nDie Platten bewegen sich sehr langsam: nur wenige Zentimeter im Jahr, etwa so schnell, wie eure Fingernägel wachsen.',
      frage: 'Was könnte passieren, wenn zwei Platten aneinander hängen bleiben und sich dann plötzlich ruckartig bewegen?',
      loesung: 'Die Erde bebt. Die Spannung, die sich aufgebaut hat, löst sich auf einmal.',
      ebenen: ['platten'], ansicht: { lon: 20, lat: 15, hoehe: 22000000 } },
    { titel: 'Erdbeben – live',
      text: 'Jeder Punkt ist ein **echtes Erdbeben der letzten 30 Tage** (ab Stärke 4,5). Die Daten kommen direkt vom geologischen Dienst der USA.\n\nTippt auf einen Punkt: Ihr seht, wann und wie stark es gebebt hat.',
      frage: 'Wo liegen die meisten Erdbeben?',
      loesung: 'Meist an oder nahe den Grenzen der Platten.',
      ebenen: ['platten', 'erdbeben'], ansicht: { lon: 150, lat: 10, hoehe: 22000000 } },
    { titel: 'Der Ring rund um den Pazifik',
      text: 'Rund um den **Pazifik** gibt es besonders viele Erdbeben und auch viele Vulkane. Man nennt dieses Gebiet den **Pazifischen Feuerring**.\n\nDort leben viele Menschen, zum Beispiel in **Japan**, **Indonesien** und **Chile** (blau umrandet).',
      aufgabe: 'Fahrt mit dem Finger am Globus den Feuerring entlang. Durch welche Kontinente kommt ihr?',
      loesung: 'Asien, Australien und Ozeanien, Nordamerika und Südamerika.',
      ebenen: ['platten', 'erdbeben'], ansicht: { lon: -170, lat: 5, hoehe: 23000000 }, markiere: ['JPN', 'IDN', 'CHL'] },
    { titel: 'Wen trifft es am stärksten?',
      text: 'Ein gleich starkes Erdbeben kann ganz verschiedene Folgen haben. Wichtig ist, **wie gut Menschen vorbereitet sind**:\n- stabile Häuser\n- Warnsysteme und Übungen\n- Rettungsdienste und Krankenhäuser\n- Geld für den Wiederaufbau\n\nDie Karte zeigt die Erdbeben und dazu, wie reich oder arm die Länder im Durchschnitt sind.',
      frage: 'Warum richten Erdbeben in armen Ländern oft mehr Schaden an? Wie können andere helfen?',
      loesung: 'Häuser sind oft weniger stabil gebaut, und es fehlt Geld für Warnung, Rettung und Wiederaufbau. Helfen kann man z. B. mit Spenden, Hilfsorganisationen und Unterstützung beim sicheren Bauen. Achtung: Die Karte zeigt nur, wo Beben und Einkommensgruppen liegen – sie beweist allein noch keinen Zusammenhang.',
      ebenen: ['einkommen', 'erdbeben'], ansicht: 'welt' },
    { titel: 'Naturgefahren in Österreich',
      text: 'Starke Erdbeben sind in Österreich selten. Häufiger sind andere **Naturgefahren**:\n- Hochwasser\n- Muren (Schlamm- und Gerölllawinen)\n- Lawinen\n- Steinschlag und Felssturz\n- Sturm, Hagel, Hitze und Trockenheit',
      aufgabe: 'Welche Naturgefahr kann es bei eurer Schule oder bei euch zu Hause geben? Sucht euren Ort oben im Suchfeld.',
      ebenen: [], ansicht: 'oesterreich', grundkarte: 'satellit' },
  ],

  heft: {
    ueberschrift: 'Warum die Erde bebt',
    merktext: 'Die äußere Schicht der Erde besteht aus großen **Platten**. Sie bewegen sich langsam – nur wenige **Zentimeter** im Jahr.\n\nAn den Plattengrenzen baut sich **Spannung** auf. Löst sie sich plötzlich, bebt die Erde. Deshalb gibt es dort die meisten Erdbeben, zum Beispiel rund um den Pazifik.\n\nWie schlimm ein Erdbeben ist, hängt auch davon ab, wie gut die Menschen **vorbereitet** sind.',
    begriffe: [
      ['Platte', 'ein großes Stück der äußeren Erdschicht'],
      ['Plattengrenze', 'Stelle, an der zwei Platten zusammentreffen'],
      ['Feuerring', 'Gebiet rund um den Pazifik mit vielen Erdbeben und Vulkanen'],
      ['Naturgefahr', 'ein Ereignis in der Natur, das Menschen gefährden kann'],
    ],
    skizze: 'Zeichne zwei Platten, die aneinander reiben. Zeichne Pfeile für die Bewegung ein und schreibe „Erdbeben“ an die Stelle, wo sie zusammentreffen.',
    aufgabe: 'Schreibe zwei Gefahren aus der Natur auf, die es in Österreich gibt.',
  },
});
