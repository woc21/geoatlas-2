// 1. Klasse – Kapitel: Landwirtschaft und Ernährung (Lehrplan GW 2023: 1.8). Texte selbst formuliert, Daten: Weltbank über das Thema „Ernährung und Landwirtschaft“.
Geoatlas.kapitel({
  id: 'k1-landwirtschaft',
  klasse: 1,
  nr: 7,
  titel: 'Woher kommt unser Essen?',
  untertitel: 'Landwirtschaft in Österreich und auf der Welt',
  lehrplan: ['1.8'],
  farbe: '#7cb342',
  buch: { schulbuch: '', arbeitsbuch: '', lehrerband: '' },
  ziele: [
    'Ich kann Ackerbau und Viehhaltung unterscheiden.',
    'Ich kann erklären, warum im Osten Österreichs mehr Ackerbau betrieben wird als in den Alpen.',
    'Ich kann zeigen, wo auf der Welt viele Menschen in der Landwirtschaft arbeiten.',
  ],

  ausThemen: { ernaehrung: ['agrarflaeche', 'getreideertrag', 'agrarbeschaeftigte'] },

  // Qualitätsraster (docs/ERWEITERN.md): 1 Rätsel/Bezug ✓ · 2 alle tun etwas ✓ · 3 Globus nötig ✓ · 4 führt zu Station 1 ✓ · 5 Sprache ✓
  // 6 höchstens 4 Schritte ✓, Dauer nur geschätzt – mit Stoppuhr noch nicht erprobt · 7 Belege ✓ · 8 Technik ✓ · 9 Lehrerhinweis ✓ · 10 ohne Tastatur ✓
  einstieg: {
    art: 'Geschichte', dauer: 'ca. 5 Minuten',
    lehrer: '**Ablauf:** In Schritt 1 zeigen vier Kinder am Globus, woher Milch, Brot, Banane und Kakao kommen könnten. In Schritt 2 schreibt jedes Kind sein eigenes Frühstück auf.\n\n**Mögliche Antworten:** „Die Milch kommt von hier“, „Bananen wachsen, wo es warm ist“, „aus dem Supermarkt“. Bei der letzten Antwort nachfragen: Und vorher?\n\n**Zur Kontrolle:** Milch und Getreide gibt es aus Österreich. Bananen und Kakao kommen von weit her.\n\n**Ohne Internet:** Die Ländernamen und Grenzen sind trotzdem da, der Einstieg geht.\n\n**Danach:** In Station 1 gleich die Liste aus Schritt 2 ordnen.',
    schritte: [
      { titel: 'Die Frühstücks-Weltreise', text: 'Ein erfundenes Beispiel: Lea frühstückt ein Butterbrot, eine Banane und eine Tasse Kakao mit Milch.', ansicht: 'welt',
        frage: 'Was davon kommt aus Österreich, was von weit her? Zeigt es am Globus.' },
      { titel: 'Und euer Frühstück?', text: 'Schreibt alles auf, was ihr heute schon gegessen und getrunken habt. Wer nichts hatte, nimmt sein Lieblingsessen.', uhr: 60, ansicht: 'oesterreich',
        frage: 'Was davon ist auf einem Feld gewachsen? Was kommt von einem Tier?' },
    ],
  },

  stationen: [
    { titel: 'Vom Feld auf den Teller',
      text: 'Fast alles, was wir essen, kommt aus der **Landwirtschaft**:\n- **Ackerbau:** Getreide, Kartoffeln, Gemüse, Zuckerrüben\n- **Viehhaltung:** Milch, Fleisch, Eier\n- **Sonderkulturen:** Obst, Wein',
      aufgabe: 'Ordnet euer Frühstück: Was kommt vom Acker, was vom Tier?',
      ebenen: [], ansicht: 'oesterreich' },
    { titel: 'Landwirtschaft in Österreich',
      text: 'Im **flachen Osten** Österreichs (z. B. im Marchfeld und im Weinviertel) gibt es große Felder für Ackerbau. In den **Alpen** ist es steiler und kühler – dort gibt es vor allem **Wiesen und Almen** für Kühe.',
      aufgabe: 'Fliegt im Satellitenbild vom Marchfeld östlich von Wien nach Westen in die Alpen. Wie verändern sich die Flächen?',
      loesung: 'Im Osten große, bunte Rechtecke (Felder). In den Alpen Wald, grüne Wiesen und Almen, Felsen und Schnee.',
      ebenen: [], ansicht: { lon: 16.6, lat: 48.25, hoehe: 60000 }, grundkarte: 'satellit' },
    { titel: 'Wo wird auf der Welt Landwirtschaft betrieben?',
      text: 'Die Karte zeigt, wie viel Prozent der Fläche eines Landes für Landwirtschaft genutzt werden (Felder und Weiden).',
      frage: 'Wo gibt es kaum Landwirtschaft? Warum?',
      loesung: 'Zum Beispiel in Wüsten, im hohen Norden und in dichten Regenwäldern: zu trocken, zu kalt oder zu viel Wald.',
      ebenen: ['agrarflaeche'], ansicht: 'welt' },
    { titel: 'Wer arbeitet in der Landwirtschaft?',
      text: 'In manchen Ländern arbeiten **sehr viele** Menschen in der Landwirtschaft, oft mit wenigen Maschinen. In Österreich sind es **nur wenige** – Traktoren und Maschinen erledigen viel Arbeit.',
      frage: 'Vergleicht Österreich mit einem Land in Afrika. Was fällt auf?',
      ebenen: ['agrarbeschaeftigte'], ansicht: 'welt', markiere: ['AUT'] },
    { titel: 'Wie viel wächst auf einem Feld?',
      text: 'Der **Ertrag** sagt, wie viel Getreide auf einer bestimmten Fläche wächst. Er hängt vom **Klima**, vom **Boden**, vom **Wasser** und von **Dünger und Maschinen** ab.',
      frage: 'Warum kann der gleiche Acker in einem Jahr viel und im nächsten wenig Ertrag bringen?',
      loesung: 'Zum Beispiel wegen Trockenheit, Hagel, Überschwemmung oder Schädlingen.',
      ebenen: ['getreideertrag'], ansicht: 'welt' },
  ],

  heft: {
    ueberschrift: 'Landwirtschaft',
    merktext: 'Die **Landwirtschaft** erzeugt unsere Nahrungsmittel. Man unterscheidet **Ackerbau** (z. B. Getreide, Gemüse) und **Viehhaltung** (z. B. Milch, Fleisch, Eier).\n\nIm flachen **Osten** Österreichs gibt es große Felder. In den **Alpen** gibt es vor allem Wiesen für die Kühe.\n\nWas wo wächst, hängt von **Klima**, **Boden** und **Wasser** ab.',
    begriffe: [
      ['Ackerbau', 'Anbau von Pflanzen auf Feldern'],
      ['Viehhaltung', 'Halten von Tieren, z. B. Kühe, Schweine, Hühner'],
      ['Alm', 'Weide in den Bergen, auf der die Tiere im Sommer sind'],
    ],
    skizze: 'Zeichne einen einfachen Umriss von Österreich. Male das Gebiet mit den großen Feldern gelb an und das Gebiet mit den vielen Wiesen grün.',
  },
  arbeitsblatt: {
    aufgaben: [
      { art: 'tabelle', titel: 'Vom Acker oder vom Tier?', text: 'Ordne die Lebensmittel ein: Brot · Milch · Erdäpfel · Eier · Zucker · Käse · Haferflocken · Schinken.',
        kopf: ['Ackerbau', 'Viehhaltung'], zeilen: [['?Brot', '?Milch'], ['?Erdäpfel', '?Eier'], ['?Zucker', '?Käse'], ['?Haferflocken', '?Schinken']] },
      { art: 'atlas', titel: 'Flug über Österreich', text: 'Suche im Geoatlas das Marchfeld östlich von Wien (Grundkarte „Satellit“). Fliege dann nach Westen in die Alpen, zum Beispiel nach Tirol. Beschreibe in zwei Sätzen, wie sich die Flächen verändern.', linien: 3,
        loesung: 'Im Osten sieht man große, bunte Rechtecke: Felder für den Ackerbau. In den Alpen sieht man Wald, grüne Wiesen und Almen, Felsen und Schnee.' },
      { art: 'zuordnen', titel: 'Wovon hängt die Ernte ab?', text: 'Verbinde jede Ursache mit ihrer Folge.',
        paare: [['Es regnet wochenlang nicht.', 'Die Pflanzen vertrocknen.'], ['Ein Hagelsturm zieht über das Feld.', 'Die Pflanzen werden zerschlagen.'], ['Der Boden ist tief und fruchtbar.', 'Das Getreide wächst gut.'], ['Der Hang ist steil und es ist kühl.', 'Hier gibt es Wiesen und Almen statt Äckern.']] },
      { art: 'richtigfalsch', text: 'Kreuze an.',
        aussagen: [['In Österreich arbeiten die meisten Menschen in der Landwirtschaft.', false, 'In Österreich arbeiten nur wenige Menschen in der Landwirtschaft. Maschinen erledigen viel Arbeit.'], ['Auf Almen in den Alpen weiden im Sommer Kühe.', true], ['In Wüsten gibt es kaum Landwirtschaft, weil es zu trocken ist.', true], ['Wein und Obst wachsen auf Almen besonders gut.', false, 'Wein und Obst brauchen Wärme. Sie wachsen in tieferen, warmen Gebieten.']] },
      { art: 'offen', titel: 'Mein Frühstück auf der Landkarte', stern: true, text: 'Schreibe auf, was du heute gefrühstückt hast. Überlege zu zwei Lebensmitteln: Könnte das aus Österreich kommen? Woran könntest du es erkennen?', linien: 4,
        loesung: 'Eigene Antwort. Die Herkunft steht oft auf der Verpackung (z. B. „Hergestellt in …“, Herkunftszeichen).' },
    ],
  },
});
