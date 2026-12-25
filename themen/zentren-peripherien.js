// Thema: Zentren und Peripherien in Österreich – auf Ebene der politischen Bezirke (3. Klasse 3.15–3.17, auch 3.1, 3.5).
// Einwohner je Bezirk = Summe der Gemeinden (Eurostat/GISCO, Ursprung Statistik Austria). Wien zählt als ein Bezirk.
(function () {
  const K = Geoatlas.kern, OE = Geoatlas.daten.oesterreich;
  const BZ = OE.bezirke, BL = OE.bundeslaender;
  const W = OE.bezirkWerte;
  const wert = (name, schluessel) => { const b = BZ.find((x) => x.name === name); return b ? W[schluessel].werte[b.iso][0] : null; };
  const zahl = (v, d) => v.toLocaleString('de-AT', { maximumFractionDigits: d || 0 });
  const prozent = (v) => (v > 0 ? '+' : '') + zahl(v, 1) + ' %';
  const von = W.veraenderung.von, bis = W.veraenderung.jahr;

  Geoatlas.thema({
    id: 'zentren-peripherien',
    titel: 'Zentren und Peripherien in Österreich',
    untertitel: 'Wo es eng wird, wo es leerer wird – Österreichs 94 Bezirke im Vergleich',
    lehrplan: ['3.1', '3.5', '3.15', '3.16', '3.17'], farbe: '#00897b',

    ebenen: [
      K.bezirkEbene('dichte', { id: 'bez-dichte', kurz: 'Einwohner je km²', dezimalen: 0, stufen: [30, 60, 120, 300, 1000],
        farben: ['#f7fcf0', '#ccebc5', '#7bccc4', '#2b8cbe', '#0868ac', '#084081'],
        hinweis: 'Fläche = gesamte Bezirksfläche inkl. Wald, Gebirge und Gewässer. In Alpenbezirken leben die Menschen auf viel kleinerem Raum (Dauersiedlungsraum).' }),
      K.bezirkEbene('veraenderung', { id: 'bez-veraenderung', kurz: `Veränderung ${von}–${bis}`, stufen: [-2, 0, 2, 5, 8],
        farben: ['#8c510a', '#d8b365', '#f6e8c3', '#c7eae5', '#5ab4ac', '#01665e'],
        hinweis: 'Braun: weniger Einwohner als vorher, Grün: mehr. Enthält Geburten, Sterbefälle und Wanderungen. Es wird nicht zwischen den Jahren geschätzt.' }),
      K.bezirkEbene('einwohner', { id: 'bez-einwohner', kurz: 'Einwohner', dezimalen: 0, stufen: [30000, 60000, 100000, 200000],
        farben: ['#fee5d9', '#fcae91', '#fb6a4a', '#de2d26', '#a50f15'] }),
      { id: 'bez-typ', art: 'gruppen', gebiete: 'bezirke', titel: 'Städte mit eigenem Statut', kurz: 'Bezirkstyp',
        gruppen: [
          { text: 'Stadt mit eigenem Statut (Stadt = Bezirk)', farbe: '#e53935', laender: BZ.filter((b) => b.statutarstadt).map((b) => b.iso) },
          { text: 'Landbezirk (mehrere Gemeinden)', farbe: '#cfd8dc', laender: BZ.filter((b) => !b.statutarstadt).map((b) => b.iso) },
        ],
        info: (iso) => { const b = BZ.find((x) => x.iso === iso); return b ? (b.statutarstadt ? 'Stadt mit eigenem Statut' : `Landbezirk mit ${W.gemeinden.werte[iso][0]} Gemeinden`) : null; },
        quelle: OE.quelle, stand: 'Grenzen Stand 01.01.2021', genauigkeit: 'Bezirksgrenzen vereinfacht', inhaltstyp: 'Datenwert' },
      { id: 'bez-hauptstaedte', art: 'punkte', titel: 'Landeshauptstädte', farbe: '#ffd54f', groesse: 10, namenReichweite: 2500000, ersetztStaedte: true, legendeText: 'Landeshauptstadt',
        punkte: BL.map((b) => ({ name: b.hauptstadt, lon: b.hauptstadtLage[0], lat: b.hauptstadtLage[1], text: `Landeshauptstadt: ${b.name}.` })),
        quelle: { name: 'eigene Erfassung' }, stand: '2026', genauigkeit: 'Punkt von Hand gesetzt (Stadtzentrum, gerundet)', inhaltstyp: 'Unterrichtsmaterial' },
    ],

    stationen: [
      { titel: 'Zentrum oder Peripherie?',
        text: 'Ein **Zentrum** bietet vielen Menschen etwas: Arbeitsplätze, Schulen, Ärztinnen und Ärzte, Geschäfte, Kultur, gute Bus- und Bahnverbindungen. Eine **Peripherie** liegt „am Rand“: Wege sind länger, es gibt weniger Angebote – dafür oft mehr Platz und Natur.\n\nDie Karte zeigt die **Bevölkerungsdichte** in den 94 politischen Bezirken. Klickt auf euren Bezirk!',
        frage: 'Wo liegen die dunkelblauen Bezirke? Was haben sie gemeinsam?',
        loesung: 'Es sind vor allem die Städte (Wien, Graz, Linz, Salzburg, Innsbruck …) und Bezirke rund um sie.',
        ebenen: ['bez-dichte', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
      { titel: 'Große Unterschiede',
        text: `In **Wien** leben rund **${zahl(wert('Wien', 'dichte'))} Menschen pro km²**, im Bezirk **Murau** (Steiermark) sind es nur rund **${zahl(wert('Murau', 'dichte'))}**.\n\nAber Achtung: In Murau besteht ein großer Teil der Fläche aus Bergen und Wald. Dort, wo Menschen wohnen, ist es viel dichter, als die Zahl vermuten lässt.`,
        aufgabe: 'Sucht euren eigenen Bezirk. Wie dicht ist er besiedelt? Wo liegt er im Vergleich zu den Nachbarbezirken?',
        ebenen: ['bez-dichte'], ansicht: 'oesterreich' },
      { titel: 'Städte als Zentren',
        text: 'Österreich hat **15 Städte mit eigenem Statut** (Statutarstädte). Sie sind gleichzeitig Gemeinde und Bezirk – zum Beispiel Graz, Linz, Salzburg, Innsbruck, Klagenfurt, aber auch kleine wie **Rust** im Burgenland. Wien ist Stadt, Bezirk und Bundesland zugleich.',
        frage: 'Welche Landeshauptstadt ist keine eigene Statutarstadt?',
        loesung: 'Bregenz (Vorarlberg) – es gehört zum Bezirk Bregenz.',
        ebenen: ['bez-typ', 'bez-hauptstaedte'], ansicht: 'oesterreich' },
      { titel: 'Wo wächst Österreich, wo schrumpft es?',
        text: `Die Karte zeigt, wie sich die Einwohnerzahl von **${von} bis ${bis}** verändert hat.\n\n- **Grün**: Die Bevölkerung ist gewachsen – vor allem in und um die Städte.\n- **Braun**: Es leben weniger Menschen dort als ${von} – z. B. im Waldviertel und in Teilen der Obersteiermark.`,
        frage: 'Warum ziehen Menschen aus manchen Bezirken weg? Was zieht sie anderswohin?',
        loesung: 'Gründe können sein: Arbeitsplätze, Ausbildung und Studium, Freizeitangebote, Verkehrsanbindung. Dazu kommt, dass in Peripherien oft mehr ältere Menschen leben und weniger Kinder geboren werden.',
        ebenen: ['bez-veraenderung'], ansicht: 'oesterreich' },
      { titel: 'Der „Speckgürtel“ um Wien',
        text: `Rund um Wien wachsen die Bezirke besonders stark: **Bruck an der Leitha ${prozent(wert('Bruck an der Leitha', 'veraenderung'))}**, **Gänserndorf ${prozent(wert('Gänserndorf', 'veraenderung'))}**, **Tulln ${prozent(wert('Tulln', 'veraenderung'))}** (${von}–${bis}).\n\nViele Menschen wohnen im Umland und **pendeln** zur Arbeit oder Schule in die Stadt. Im Norden Niederösterreichs, im **Waldviertel**, geht die Bevölkerung dagegen zurück, etwa im Bezirk **Gmünd ${prozent(wert('Gmünd', 'veraenderung'))}**.`,
        frage: 'Welche Vor- und Nachteile hat das Wohnen im Umland einer großen Stadt? Was bedeutet das für den Verkehr?',
        ebenen: ['bez-veraenderung', 'bez-hauptstaedte'], ansicht: { lon: 15.9, lat: 47.9, hoehe: 420000 } },
      { titel: 'Zwei Lebensräume im Vergleich',
        text: 'Vergleicht ein **Zentrum** und eine **Peripherie** auf dem Satellitenbild: zum Beispiel die Stadt **Graz** und den Bezirk **Murau**.\n\nWorauf könnt ihr achten? Dichte der Häuser, Straßen und Bahnlinien, Felder und Wälder, große Gebäude (Fabriken, Einkaufszentren), Freizeitflächen.',
        aufgabe: 'Legt eine Tabelle an: Was spricht für das Leben im Zentrum, was für das Leben in der Peripherie? Wo würdet ihr selbst gern wohnen – und warum?',
        ebenen: ['bez-dichte'], ansicht: { lon: 14.6, lat: 46.95, hoehe: 260000 }, grundkarte: 'satellit' },
      { titel: 'Raumnutzung und Raumplanung',
        text: 'Am Stadtrand treffen viele Nutzungen aufeinander: **Wohnen**, **Arbeiten**, **Einkaufen**, **Verkehr** und **Freizeit**. Hier südlich von Wien liegen Wohnsiedlungen, Gewerbegebiete, ein großes Einkaufszentrum und Autobahnen dicht nebeneinander.\n\n**Raumplanung** legt fest, wo was gebaut werden darf – damit es nicht zu Konflikten kommt (Lärm, Verkehr, Verlust von Grünflächen).',
        aufgabe: 'Findet im Satellitenbild je ein Beispiel für Wohnen, Arbeiten, Einkaufen, Verkehr und Freizeit. Markiert sie mit „Werkzeuge → Marker setzen“. Wo könnte es Streit um die Nutzung geben?',
        ebenen: [], ansicht: { lon: 16.32, lat: 48.11, hoehe: 9000 }, grundkarte: 'satellit' },
      { titel: 'Wo genau ist die Grenze?',
        text: 'Ob ein Ort Zentrum oder Peripherie ist, hängt davon ab, **wie** man misst (Einwohner, Arbeitsplätze, Erreichbarkeit …) und **auf welcher Ebene** man schaut. Für Wien ist Gmünd Peripherie – für die Gemeinden rundherum ist die Stadt Gmünd ein Zentrum.\n\nTipp: Über „Ebenen kombinieren“ die Dichte der **Bundesländer** dazuschalten und vergleichen.',
        frage: 'Ist euer Schulort eher Zentrum oder Peripherie? Woran macht ihr das fest?',
        ebenen: ['bez-dichte'], ansicht: 'oesterreich' },
    ],
  });
})();
