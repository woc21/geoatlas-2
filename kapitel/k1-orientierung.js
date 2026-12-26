// 1. Klasse – Kapitel: Sich auf der Erde orientieren (Lehrplan GW 2023: 1.3). Texte selbst formuliert.
Geoatlas.kapitel({
  id: 'k1-orientierung',
  klasse: 1,
  nr: 2,
  titel: 'Sich orientieren: Gradnetz und Karten',
  untertitel: 'Wie man jeden Ort der Erde genau findet',
  lehrplan: ['1.3'],
  farbe: '#00897b',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Äquator, Nullmeridian, Wendekreise und Polarkreise zeigen.',
    'Ich kann sagen, ob ein Ort auf der Nord- oder Südhalbkugel liegt.',
    'Ich weiß, was ein Maßstab ist.',
    'Ich kann einen Ort vom Globus bis zur Straße „heranzoomen“.',
  ],

  ausThemen: { orientierung: ['gradnetz', 'gradnetz-besondere', 'hauptstaedte-at', 'kontinente'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** Schritt 1 in Partnerarbeit: Ein Kind ist das Schiff, das andere die Rettung. Nach der Uhr zwei oder drei Funksprüche vorlesen. In Schritt 2 zeigen einige Kinder am Globus, wo sie suchen würden.\n\n**Mögliche Antworten:** „Wir sind mitten im Meer“, „links von Afrika“, „Es gibt dort kein Schild“. In Schritt 2 liegt der Ort im Atlantik, wo sich die Linien 30° N und 30° W kreuzen.\n\n**Ohne Internet:** Schritt 2 geht trotzdem, die Linien sind im Atlas gespeichert.\n\n**Danach:** Station 1 erklärt die Linien. Die Station „Die Lage von Wien“ kann kürzer werden.',
    schritte: [
      { titel: 'Hilfe, wir sinken!', text: 'Ein erfundenes Beispiel: Ein Schiff ist mitten im Meer in Not. Die Mannschaft funkt um Hilfe.', raetsel: true, grundkarte: 'satellit', uhr: 60,
        frage: 'Wie erklärt ihr der Rettung, wo ihr seid? Schreibt einen Funkspruch.', ansicht: { lon: -30, lat: 30, hoehe: 5000000 } },
      { titel: 'Der Funkspruch', text: 'Die Mannschaft funkt nur: **„30 Grad Nord, 30 Grad West“**. Sucht das Schiff am Globus.', raetsel: true, ebenen: ['gradnetz'],
        frage: 'Wo kreuzen sich die zwei Linien? Was könnten diese Linien bedeuten?', ansicht: { lon: 0, lat: 20, hoehe: 20000000 } },
    ],
  },

  stationen: [
    { titel: 'Ein Netz um die Erde',
      text: 'Damit man jeden Ort genau beschreiben kann, denkt man sich ein **Netz aus Linien** um die Erde: das **Gradnetz**.\n- **Breitenkreise** laufen rund um die Erde, parallel zum Äquator.\n- **Längenkreise (Meridiane)** laufen vom Nordpol zum Südpol.',
      frage: 'Welche Linien sind alle gleich lang – die Breitenkreise oder die Längenkreise?',
      loesung: 'Die Längenkreise. Die Breitenkreise werden zu den Polen hin immer kürzer.',
      ebenen: ['gradnetz'], ansicht: { lon: 0, lat: 20, hoehe: 22000000 } },
    { titel: 'Äquator und Nullmeridian',
      text: 'Der **Äquator** (0°) teilt die Erde in eine **Nordhalbkugel** und eine **Südhalbkugel**.\n\nDer **Nullmeridian** (0°) läuft durch Greenwich in London. Er teilt die Erde in eine **Westhalbkugel** und eine **Osthalbkugel**.',
      frage: 'Auf welcher Halbkugel liegt Österreich – Nord oder Süd? West oder Ost?',
      loesung: 'Auf der Nordhalbkugel und auf der Osthalbkugel.',
      ebenen: ['gradnetz', 'gradnetz-besondere'], ansicht: { lon: 5, lat: 25, hoehe: 20000000 } },
    { titel: 'Wendekreise und Polarkreise',
      text: 'Zwischen den beiden **Wendekreisen** ist es das ganze Jahr warm (Tropen). Nördlich und südlich der **Polarkreise** gibt es **Polartag** (die Sonne geht nicht unter) und **Polarnacht** (die Sonne geht nicht auf).',
      frage: 'Welches Land in Europa reicht über den Polarkreis hinaus?',
      loesung: 'Zum Beispiel Norwegen, Schweden, Finnland und Russland.',
      ebenen: ['gradnetz-besondere', 'kontinente'], ansicht: { lon: 15, lat: 35, hoehe: 15000000 } },
    { titel: 'Die Lage von Wien',
      text: 'Wien liegt ungefähr bei **48° nördlicher Breite** und **16° östlicher Länge**. So eine Angabe nennt man **Koordinaten**.',
      aufgabe: 'Tippt auf den gelben Punkt Wien. Sucht danach einen Ort auf der Südhalbkugel und überlegt, wie seine Lage heißt (Süd statt Nord).',
      ebenen: ['gradnetz', 'gradnetz-besondere', 'hauptstaedte-at'], ansicht: { lon: 16, lat: 35, hoehe: 11000000 } },
    { titel: 'Vom Globus bis zur Schule',
      text: 'Ein **Maßstab** sagt, wie stark eine Karte verkleinert ist. Bei **1 : 100 000** ist 1 cm auf der Karte in Wirklichkeit 1 km.\n\nJe näher wir heranzoomen, desto **größer** wird der Maßstab und desto mehr Einzelheiten sehen wir: **Welt → Europa → Österreich → Bundesland → Gemeinde → Schule**.',
      aufgabe: 'Gebt oben im Suchfeld euren Schulort ein. Wechselt in der Ebenen-Leiste zwischen „Satellit“ und „Landkarte“.',
      frage: 'Was zeigt die Landkarte, was das Satellitenbild nicht zeigt?',
      loesung: 'Zum Beispiel Namen von Straßen und Orten, Grenzen und Zeichen für Gebäude. Das Satellitenbild zeigt dafür, wie es wirklich aussieht.',
      ebenen: [], ansicht: 'oesterreich' },
  ],

  heft: {
    ueberschrift: 'Das Gradnetz der Erde',
    merktext: 'Das **Gradnetz** hilft, jeden Ort der Erde genau zu finden.\n- **Breitenkreise** laufen rund um die Erde (0° bis 90° Nord oder Süd).\n- **Längenkreise** laufen von Pol zu Pol (0° bis 180° Ost oder West).\n\nDer **Äquator** teilt die Erde in Nord- und Südhalbkugel. Der **Nullmeridian** durch Greenwich teilt sie in West- und Osthalbkugel.\n\nÖsterreich liegt auf der Nordhalbkugel und auf der Osthalbkugel.',
    begriffe: [
      ['Maßstab', 'sagt, wie stark eine Karte verkleinert ist (1 : 100 000 → 1 cm = 1 km)'],
      ['Koordinaten', 'Breite und Länge eines Ortes, z. B. Wien: 48° N, 16° O'],
      ['Polartag', 'die Sonne geht 24 Stunden lang nicht unter'],
    ],
    skizze: 'Zeichne einen Kreis als Erde. Zeichne die wichtigsten Linien des Gradnetzes ein und beschrifte sie.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'zuordnen', text: 'Was gehört zusammen? Verbinde mit Linien.',
        paare: [['Äquator', 'teilt die Erde in Nord- und Südhalbkugel'], ['Nullmeridian', 'läuft durch Greenwich in London'], ['Breitenkreise', 'laufen rund um die Erde'], ['Längenkreise', 'laufen vom Nordpol zum Südpol'], ['Maßstab', 'sagt, wie stark eine Karte verkleinert ist']] },
      { art: 'rechnen', titel: 'Rechne mit dem Maßstab', text: 'Eine Wanderkarte hat den Maßstab 1 : 100 000. Dort ist 1 cm auf der Karte in Wirklichkeit 1 km. a) Zwei Orte sind auf der Karte 4 cm voneinander entfernt. Wie weit ist das wirklich? b) Ein See ist in Wirklichkeit 2 km lang. Wie lang ist er auf der Karte?', linien: 3,
        loesung: 'a) 4 km · b) 2 cm' },
      { art: 'atlas', text: 'Schalte im Kapitel die Linien des Gradnetzes ein. Suche diese drei Städte im Suchfeld und kreuze im Heft an: Liegt die Stadt auf der Nord- oder auf der Südhalbkugel? Sydney, Kairo, Buenos Aires.', linien: 2,
        loesung: 'Sydney: Südhalbkugel · Kairo: Nordhalbkugel · Buenos Aires: Südhalbkugel.' },
      { art: 'reihenfolge', titel: 'Immer näher heran', text: 'Du zoomst vom Weltall bis zu deiner Schule. Nummeriere von 1 (ganz weit weg) bis 6 (ganz nah).',
        schritte: ['Welt', 'Europa', 'Österreich', 'Bundesland', 'Gemeinde', 'Schule'] },
      { art: 'offen', titel: 'Schatzsuche', stern: true, text: 'Erfinde eine Schatzkarte für deine Sitznachbarin oder deinen Sitznachbarn: Nenne einen Ort nur mit Halbkugel und einem Hinweis, zum Beispiel „Nordhalbkugel, nahe am Polarkreis, Hauptstadt eines Landes“. Die andere Person sucht am Globus.', linien: 3,
        loesung: 'Eigene Lösung. Wichtig: Die Angabe nennt Nord oder Süd, Ost oder West und einen Hinweis, der sich am Globus prüfen lässt.' },
    ],
  },
});
