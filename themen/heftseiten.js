// Heftseiten für die Themen (Reiter „Alle Themen“). Kapitel haben ihre Heftseite in der eigenen Datei (kapitel/*.js, Feld „heft“).
// Selbst formuliert; alle Aussagen stammen aus den Stationen des jeweiligen Themas (Quellen dort).
// **Fettgedrucktes** (Merktext, Tabelle) und die Begriffe werden im Lückentext zu Lücken – außer das Wort steht noch einmal auf dem Blatt.
// Mit „luecken: ['Wort', …]“ lässt sich die Auswahl festlegen. Regeln: docs/ERWEITERN.md, geprüft in test/tests.html.
(window.Geoatlas = window.Geoatlas || {}).themenHefte = {
  orientierung: {
    ueberschrift: 'Orientierung auf der Erde',
    merktext: 'Die Erde hat **sieben** Kontinente und **fünf** Ozeane. Etwa zwei Drittel der Erdoberfläche sind von **Meer** bedeckt.\n\nMit dem **Gradnetz** kann man jeden Ort genau angeben. **Breitenkreise** laufen rund um die Erde, **Längenkreise** von Pol zu Pol.\n\nDer **Äquator** teilt die Erde in Nord- und Südhalbkugel. Wien liegt ungefähr bei 48° Nord und 16° Ost.',
    begriffe: [['Wendekreise', 'zwei Linien um die Erde; zwischen ihnen steht die Sonne mittags manchmal genau senkrecht'], ['Polarkreise', 'zwei Linien um die Erde; zwischen ihnen und den Polen gibt es Polartag und Polarnacht']],
    skizze: 'Zeichne einen Kreis als Erde. Trage die besonderen Linien und die Pole ein und beschrifte sie.',
  },
  'arm-reich': {
    ueberschrift: 'Arm und reich',
    merktext: 'Armut und Reichtum kann man an vielem erkennen: an **Einkommen**, **Gesundheit**, Versorgung und **Bildung**.\n\nDie **Weltbank** teilt die Länder in **vier** Einkommensgruppen. Österreich gehört zu den Ländern mit hohem Einkommen.\n\nKarten zeigen **Durchschnittswerte**. Auch in reichen Ländern gibt es Armut, und in armen Ländern gibt es sehr reiche Menschen.',
    begriffe: [['Lebenserwartung', 'wie viele Jahre neugeborene Kinder im Mittel leben, wenn die Bedingungen gleich bleiben']],
    aufgabe: 'Nenne drei Dinge, die für dich zu einem guten Leben gehören.',
  },
  ernaehrung: {
    ueberschrift: 'Ernährung und Landwirtschaft',
    merktext: 'Viele Lebensmittel wachsen in Österreich, andere kommen von weit her, zum Beispiel **Bananen** und **Kakao**.\n\nWie viel auf einem Feld wächst, hängt ab von **Klima**, **Boden**, Bewässerung, Dünger und Maschinen.\n\nWeltweit wird genug Nahrung erzeugt. Trotzdem **hungern** Menschen, zum Beispiel wegen **Armut**, **Krieg** oder **Dürre**.',
    begriffe: [['Getreideertrag', 'wie viel Getreide auf einem Hektar Feld geerntet wird']],
    aufgabe: 'Schreibe zwei Lebensmittel aus Österreich und zwei aus fernen Ländern auf.',
  },
  naturgefahren: {
    ueberschrift: 'Erdbeben und andere Naturgefahren',
    merktext: 'Die äußere Hülle der Erde besteht aus großen **Platten**. Sie bewegen sich nur einige **Zentimeter** pro Jahr.\n\nDie meisten Erdbeben gibt es an den **Plattengrenzen**, zum Beispiel rund um den **Pazifik**.\n\nWie schlimm die Folgen sind, hängt von **Bauweise**, Warnung und Rettung ab. In Österreich sind Hochwasser, Muren und **Lawinen** häufiger als starke Erdbeben.',
    begriffe: [['Plattengrenzen', 'Stellen, an denen zwei Erdplatten aneinandertreffen']],
    aufgabe: 'Welche Naturgefahr kann es in deinem Wohnort geben?',
  },
  'klima-energie': {
    ueberschrift: 'Klimawandel und Energie',
    merktext: 'Gase wie **CO₂** halten Wärme in der **Lufthülle** zurück. Das ist der **Treibhauseffekt**.\n\nWeil Menschen viel Kohle, Erdöl und Erdgas verbrennen, wird es auf der Erde wärmer. Das nennt man **Klimawandel**.\n\n**Wälder** nehmen **CO₂** auf und speichern es.',
    tabelle: { kopf: ['erneuerbar', 'nicht erneuerbar'], zeilen: [['**Wasserkraft**', 'Kohle'], ['Wind', 'Erdöl'], ['Sonne', 'Erdgas'], ['Holz, Erdwärme', '**Uran**']] },
    aufgabe: 'Schreibe drei Maßnahmen gegen den Klimawandel auf.',
  },
  ressourcen: {
    ueberschrift: 'Wasser, Boden, Wald',
    merktext: 'Was Menschen aus der Natur nutzen, nennt man **Ressourcen**: Wasser, Boden, Luft, Wald und Rohstoffe.\n\nManche **erneuern** sich, wenn man nicht zu viel nimmt, zum Beispiel **Holz**. Andere nicht, zum Beispiel **Erdöl**.\n\nFast die **Hälfte** Österreichs ist bewaldet. Fruchtbarer Boden ist **begrenzt**: Wo Straßen und Häuser stehen, wächst keine Nahrung mehr.',
    begriffe: [['Schutzwald', 'hält Lawinen, Muren und Steinschlag von Siedlungen ab'], ['Versiegelung', 'Boden wird verbaut und kann kaum noch Wasser aufnehmen']],
    aufgabe: 'Wofür wird der Boden in deiner Gemeinde genutzt? Nenne drei Beispiele.',
  },
  wirtschaftssektoren: {
    ueberschrift: 'Wirtschaft in Sektoren',
    merktext: 'Alle Berufe lassen sich in drei **Wirtschaftssektoren** einteilen.\n\nIn Österreich arbeiten rund drei von vier Beschäftigten im Bereich **Dienstleistungen**. In manchen Ländern **Afrikas** und Asiens arbeitet mehr als die **Hälfte** in der Landwirtschaft.',
    tabelle: { kopf: ['Sektor', 'Aufgabe', 'Beispiele'], zeilen: [['**primär**', 'Rohstoffe gewinnen', 'Landwirtschaft, Forstwirtschaft, Fischerei'], ['**sekundär**', 'Rohstoffe verarbeiten', 'Industrie, Handwerk, Bau'], ['**tertiär**', '**Dienstleistungen**', 'Handel, Schule, Tourismus']] },
    aufgabe: 'Ordne die Berufe von drei Erwachsenen, die du kennst, einem Sektor zu.',
  },
  welthandel: {
    ueberschrift: 'Welthandel und Seewege',
    merktext: 'Ein großer Teil aller Waren wird mit **Schiffen** transportiert.\n\nAn **Meerengen** und Kanälen müssen viele Schiffe durch einen schmalen Weg. Ist er blockiert, müssen sie große **Umwege** fahren.\n\nDer **Suezkanal** in Ägypten verbindet das **Mittelmeer** mit dem **Roten Meer**. Österreich hat keinen Meerhafen, aber Häfen an der **Donau**.',
    begriffe: [['Hafen', 'Ort, an dem Waren vom Schiff auf Bahn oder Lkw umgeladen werden']],
    skizze: 'Zeichne den kürzesten Weg eines Schiffes von Asien nach Europa.',
  },
  oesterreich: {
    ueberschrift: 'Leben und Wirtschaften in Österreich',
    merktext: 'Österreich ist ein **Bundesstaat** mit **neun** Bundesländern. Rund **9,2 Millionen** Menschen leben hier.\n\nEin großer Teil des Landes ist **Gebirge** und Wald. Dort kann man kaum wohnen.\n\nÖsterreich verkauft viele Waren ins Ausland. Der wichtigste Handelspartner ist **Deutschland**. Etwa jede **fünfte** Person ist 65 Jahre oder älter.',
    begriffe: [['BIP pro Kopf', 'was pro Einwohnerin und Einwohner erwirtschaftet wird'], ['Export', 'Verkauf ins Ausland'], ['Inflation', 'wie stark die Preise steigen']],
    aufgabe: 'Schreibe alle Bundesländer mit ihren Landeshauptstädten auf.',
  },
  'zentren-peripherien': {
    ueberschrift: 'Zentren und Peripherien',
    merktext: 'Ein **Zentrum** bietet viel: **Arbeitsplätze**, Schulen, Geschäfte und gute Verbindungen. Eine **Peripherie** liegt am Rand. Dort sind die Wege länger, aber es gibt oft mehr Platz und **Natur**.\n\nRund um **Wien** wächst die Bevölkerung stark. Im **Waldviertel** und in Teilen der Obersteiermark geht sie zurück.\n\nOb ein Ort Zentrum oder Peripherie ist, hängt davon ab, wie man misst und auf welcher Ebene man schaut.',
    begriffe: [['Pendeln', 'regelmäßig zur Arbeit oder Schule in einen anderen Ort fahren'], ['Raumplanung', 'legt fest, wo was gebaut werden darf']],
    aufgabe: 'Ist dein Wohnort eher Zentrum oder Peripherie? Begründe.',
  },
  eu: {
    ueberschrift: 'Die Europäische Union',
    merktext: 'Die EU ist ein Zusammenschluss von **27** Staaten. Sie begann 1958 mit **sechs** Staaten. Österreich ist seit **1995** Mitglied. Das Vereinigte Königreich trat 2020 aus.\n\nIm Binnenmarkt gelten vier Grundfreiheiten: für **Waren**, **Personen**, **Dienstleistungen** und **Kapital**.\n\nMit dem Euro bezahlt man in **21** EU-Ländern.',
    begriffe: [['Schengen-Raum', 'Gebiet, in dem es normalerweise keine Passkontrollen an den Grenzen zwischen den Ländern gibt'], ['Brexit', 'Austritt eines Landes aus der EU im Jahr 2020']],
    aufgabe: 'Nenne zu jeder Grundfreiheit ein Beispiel aus dem Alltag.',
  },
  bevoelkerung: {
    ueberschrift: 'Bevölkerung und Städte',
    merktext: 'Auf der Erde leben über **8 Milliarden** Menschen. Sie sind sehr **ungleich** verteilt.\n\nOb eine Bevölkerung wächst, hängt von **Geburten**, **Sterbefällen** und **Wanderung** ab. Am stärksten wächst sie in **Afrika** südlich der Sahara.\n\nMehr als die **Hälfte** der Menschen lebt in Städten.',
    begriffe: [['Bevölkerungsdichte', 'wie viele Menschen durchschnittlich auf einem Quadratkilometer leben'], ['Verstädterung', 'immer mehr Menschen leben in Städten'], ['Megastadt', 'Ballungsraum mit mehr als 10 Millionen Menschen']],
    aufgabe: 'Nenne drei Gründe, warum Menschen vom Land in die Stadt ziehen.',
  },
};
