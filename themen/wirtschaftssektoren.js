// Thema: Die drei Wirtschaftssektoren – Beschäftigte nach Sektoren weltweit (Weltbank/ILO).
(function () {
  const WB = Geoatlas.daten.weltbank;
  const I = WB.indikatoren;
  const gemeinsam = {
    quelle: { name: 'Weltbank (WDI), modellierte Schätzung der ILO', url: 'https://data.worldbank.org/indicator/SL.SRV.EMPL.ZS', lizenz: 'CC BY 4.0' },
    stand: WB.stand + `; Bezugsjahr meist ${I['SL.AGR.EMPL.ZS'].jahre[1]}`,
    genauigkeit: 'Landesdurchschnitt; modellierte Schätzung, keine Zählung', inhaltstyp: 'Datenwert',
    hinweis: WB.hinweis + ' Länderwerte gelten für das ganze Land, nicht für einzelne Regionen.',
    zeit: 'je Land der jüngste verfügbare Wert (Jahr steht beim Wert)',
  };
  const stufen = [10, 20, 40, 60];
  const sektor = (code, titel, kurz, farben) => ({ id: 'sektor-' + kurz.toLowerCase(), art: 'werte', titel, kurz, einheit: '%', werte: I[code].werte, stufen, farben, ...gemeinsam,
    quelle: { ...gemeinsam.quelle, url: I[code].url } });

  // Größter Sektor je Land – aus denselben drei Werten berechnet, nichts geschätzt
  const groesster = { primaer: [], sekundaer: [], tertiaer: [] };
  for (const iso of Object.keys(I['SL.AGR.EMPL.ZS'].werte)) {
    const a = I['SL.AGR.EMPL.ZS'].werte[iso], i = I['SL.IND.EMPL.ZS'].werte[iso], s = I['SL.SRV.EMPL.ZS'].werte[iso];
    if (!a || !i || !s) continue;
    const m = Math.max(a[0], i[0], s[0]);
    (m === a[0] ? groesster.primaer : m === i[0] ? groesster.sekundaer : groesster.tertiaer).push(iso);
  }
  const bip = I['NY.GDP.PCAP.PP.CD'];

  Geoatlas.thema({
    id: 'wirtschaftssektoren',
    titel: 'Die drei Wirtschaftssektoren',
    untertitel: 'Wo arbeiten die Menschen – Landwirtschaft, Industrie oder Dienstleistungen?',
    lehrplan: ['1.6', '2.4', '2.5'], farbe: '#ff9800',

    ebenen: [
      { id: 'sektor-groesster', art: 'gruppen', titel: 'In welchem Sektor arbeiten die meisten?', kurz: 'Größter Sektor',
        gruppen: [
          { text: 'Landwirtschaft (primär)', farbe: '#8bc34a', laender: groesster.primaer },
          { text: 'Industrie (sekundär)', farbe: '#ff9800', laender: groesster.sekundaer },
          { text: 'Dienstleistungen (tertiär)', farbe: '#42a5f5', laender: groesster.tertiaer },
        ], ...gemeinsam, hinweis: 'Berechnet aus den drei Beschäftigungsanteilen der Weltbank: Es zählt der größte der drei Werte. ' + gemeinsam.hinweis },
      sektor('SL.AGR.EMPL.ZS', 'Primärer Sektor: Landwirtschaft, Forst, Fischerei', 'Landwirtschaft', ['#f1f8e9', '#c5e1a5', '#9ccc65', '#689f38', '#33691e']),
      sektor('SL.IND.EMPL.ZS', 'Sekundärer Sektor: Industrie, Gewerbe, Bau', 'Industrie', ['#fff3e0', '#ffcc80', '#ffa726', '#ef6c00', '#a84300']),
      sektor('SL.SRV.EMPL.ZS', 'Tertiärer Sektor: Dienstleistungen', 'Dienstleistungen', ['#e3f2fd', '#90caf9', '#42a5f5', '#1e88e5', '#0d47a1']),
      { id: 'sektor-bip', art: 'werte', titel: 'Wohlstand: BIP pro Kopf (Kaufkraft)', kurz: 'BIP/Kopf', einheit: 'int. $', dezimalen: 0,
        werte: bip.werte, stufen: [5000, 15000, 30000, 50000], farben: ['#f3e5f5', '#ce93d8', '#ab47bc', '#7b1fa2', '#4a148c'],
        quelle: { name: 'Weltbank (WDI): GDP per capita, PPP (current international $)', url: bip.url, lizenz: 'CC BY 4.0' },
        stand: WB.stand + '; Bezugsjahr je Land verschieden', genauigkeit: 'Landesdurchschnitt', inhaltstyp: 'Datenwert', zeit: 'je Land jüngster verfügbarer Wert',
        hinweis: 'Kaufkraftbereinigt in „internationalen Dollar“. Ein Durchschnitt sagt nichts darüber, wie der Wohlstand verteilt ist.' },
    ],

    stationen: [
      { titel: 'Drei Wirtschaftssektoren',
        text: 'Alle Berufe lassen sich in drei große Bereiche einteilen – die **Wirtschaftssektoren**:\n- **Primärer Sektor:** Rohstoffe gewinnen – Landwirtschaft, Forstwirtschaft, Fischerei (in der Statistik der Weltbank zählt der Bergbau zur Industrie)\n- **Sekundärer Sektor:** Rohstoffe verarbeiten – Industrie, Handwerk, Bauwesen, Energie\n- **Tertiärer Sektor:** Dienstleistungen – Handel, Verkehr, Schule, Gesundheit, Tourismus, Banken',
        aufgabe: 'Sammelt Berufe aus euren Familien und ordnet sie einem Sektor zu.',
        ebenen: ['sektor-groesster'], ansicht: 'welt' },

      { titel: 'Wo arbeiten die meisten Menschen?',
        text: 'Die Karte zeigt für jedes Land, in welchem Sektor **die meisten Beschäftigten** arbeiten.\n\nKlickt auf ein Land: Im Infofeld seht ihr alle drei Anteile als Balken.',
        frage: 'Wo auf der Erde liegen die grünen Länder? Was fällt euch auf?',
        ebenen: ['sektor-groesster'], ansicht: { lon: 25, lat: 5, hoehe: 16000000 } },

      { titel: 'Primärer Sektor: Landwirtschaft',
        text: 'Je dunkler das Grün, desto mehr Menschen arbeiten in der **Landwirtschaft, Forstwirtschaft oder Fischerei**.\n\nIn Österreich sind es nur wenige Prozent. In manchen Ländern Afrikas und Asiens arbeitet mehr als die Hälfte aller Beschäftigten auf Feldern.',
        frage: 'Warum arbeiten in Österreich so wenige Menschen in der Landwirtschaft – und trotzdem gibt es genug zu essen?',
        loesung: 'Ein Grund: Maschinen, Dünger und Technik – ein Betrieb kann heute viel mehr Fläche bewirtschaften. Außerdem werden Lebensmittel importiert.',
        ebenen: ['sektor-landwirtschaft'], ansicht: { lon: 30, lat: 10, hoehe: 15000000 } },

      { titel: 'Sekundärer Sektor: Industrie und Gewerbe',
        text: 'In der **Industrie** werden Rohstoffe zu Produkten verarbeitet: Autos, Stahl, Kleidung, Handys, Häuser.\n\nViele Industriebetriebe gibt es heute in Asien – aber auch in Mitteleuropa, zum Beispiel in Tschechien, der Slowakei und Österreich.',
        frage: 'Welche Industriebetriebe kennt ihr in eurer Umgebung?',
        ebenen: ['sektor-industrie'], ansicht: { lon: 40, lat: 40, hoehe: 13000000 } },

      { titel: 'Tertiärer Sektor: Dienstleistungen',
        text: 'Im **Dienstleistungssektor** wird nichts hergestellt, sondern etwas für andere getan: unterrichten, pflegen, verkaufen, transportieren, beraten, Gäste bewirten.\n\nIn Österreich arbeiten heute rund **drei von vier Beschäftigten** in diesem Sektor.',
        frage: 'Der Tourismus ist für Österreich sehr wichtig. Zu welchem Sektor gehört er?',
        loesung: 'Zum tertiären Sektor (Dienstleistungen).',
        ebenen: ['sektor-dienstleistungen'], ansicht: 'europa' },

      { titel: 'Österreich im Vergleich',
        text: 'Klickt nacheinander auf **Österreich**, ein Nachbarland und ein Land in Afrika oder Asien. Vergleicht die Balken im Infofeld.',
        aufgabe: 'Zeichnet für zwei Länder ein Balkendiagramm in euer Heft und beschreibt den Unterschied in zwei Sätzen.',
        ebenen: ['sektor-groesster'], ansicht: 'mitteleuropa', markiere: ['AUT'] },

      { titel: 'Sektoren im Wandel',
        text: 'Ein bekanntes **Modell** (nach Jean Fourastié) beschreibt: Wenn ein Land sich entwickelt, arbeiten zuerst die meisten in der Landwirtschaft, dann wächst die Industrie, später die Dienstleistungen.\n\nAuch Österreich war früher ein Land, in dem sehr viele in der Landwirtschaft gearbeitet haben.\n\n*Achtung:* Das ist ein Modell – nicht jedes Land entwickelt sich gleich.',
        frage: 'Fragt eure Großeltern: Welche Berufe hatten eure Urgroßeltern?',
        ebenen: ['sektor-landwirtschaft'], ansicht: 'welt' },

      { titel: 'Sektoren und Wohlstand',
        text: 'Diese Karte zeigt das **BIP pro Kopf**: wie viel im Land durchschnittlich pro Person erwirtschaftet wird (kaufkraftbereinigt).\n\nVergleicht sie mit der Karte der Landwirtschaft (Ebenen-Leiste links ein- und ausschalten).\n\n*Wichtig:* Wenn zwei Karten ähnlich aussehen, beweist das noch nicht, dass das eine die Ursache des anderen ist.',
        frage: 'Welche Muster erkennt ihr? Welche anderen Gründe könnte es für Unterschiede im Wohlstand geben?',
        ebenen: ['sektor-bip'], ansicht: 'welt' },
    ],
  });
})();
