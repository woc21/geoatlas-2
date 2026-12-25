// Thema: Arm und reich – Kriterien und Vergleich (1. Klasse 1.7, 1.5; 4. Klasse 4.10).
(function () {
  const K = Geoatlas.kern, WB = Geoatlas.daten.weltbank;
  const EG = WB.einkommensgruppen;
  const farben = { LIC: '#d9574a', LMC: '#f2994a', UMC: '#f2c94c', HIC: '#4cb782' };

  Geoatlas.thema({
    id: 'arm-reich',
    titel: 'Arm und reich',
    untertitel: 'Woran erkennt man Armut und Reichtum – und was sagen Durchschnittswerte?',
    lehrplan: ['1.5', '1.7', '4.10'], farbe: '#f2994a',

    ebenen: [
      { id: 'einkommen', art: 'gruppen', titel: 'Einkommensgruppen der Weltbank', kurz: 'Einkommensgruppe',
        gruppen: ['LIC', 'LMC', 'UMC', 'HIC'].map((g) => ({ text: EG.namen[g], farbe: farben[g], laender: Object.keys(EG.laender).filter((i) => EG.laender[i] === g) })),
        quelle: { name: 'Weltbank: Einkommensgruppen (Bruttonationaleinkommen pro Kopf)', url: EG.url, lizenz: 'CC BY 4.0' },
        stand: WB.stand, genauigkeit: 'ganze Länder', inhaltstyp: 'Datenwert', zeit: 'aktuelle Einteilung der Weltbank (wird jährlich angepasst)',
        hinweis: 'Grundlage ist das durchschnittliche Einkommen pro Kopf. Innerhalb eines Landes können Arm und Reich sehr nah beieinander leben.' },
      K.weltbankEbene('NY.GDP.PCAP.PP.CD', { id: 'bip', kurz: 'BIP/Kopf', dezimalen: 0, einheit: 'int. $', stufen: [5000, 15000, 30000, 50000], farben: ['#fde0c5', '#f9b97a', '#ef8a3c', '#c75a1a', '#7a3010'],
        hinweis: 'Kaufkraftbereinigt: berücksichtigt, dass Waren in verschiedenen Ländern unterschiedlich viel kosten.' }),
      K.weltbankEbene('SP.DYN.LE00.IN', { id: 'lebenserwartung', kurz: 'Lebenserwartung', stufen: [60, 65, 70, 75, 80], farben: ['#d73027', '#fc8d59', '#fee08b', '#d9ef8b', '#91cf60', '#1a9850'] }),
      K.weltbankEbene('SP.DYN.IMRT.IN', { id: 'saeuglinge', kurz: 'Säuglingssterblichkeit', stufen: [5, 10, 25, 50], farben: ['#1a9850', '#91cf60', '#fee08b', '#fc8d59', '#d73027'] }),
      K.weltbankEbene('EG.ELC.ACCS.ZS', { id: 'strom', kurz: 'Zugang zu Strom', stufen: [25, 50, 75, 95], farben: ['#3b1d0f', '#8c4a1c', '#d98b2b', '#f6d365', '#fff6c7'] }),
      K.weltbankEbene('SH.H2O.BASW.ZS', { id: 'wasser', kurz: 'Trinkwasser', stufen: [50, 75, 90, 99], farben: ['#8c2d04', '#e6550d', '#fdae6b', '#9ecae1', '#3182bd'],
        hinweis: '„Grundlegend“ heißt: verbesserte Wasserquelle, höchstens 30 Minuten Weg (hin und zurück).' }),
    ],

    stationen: [
      { titel: 'Was heißt arm, was heißt reich?',
        text: 'Armut hat viele Seiten. Man kann sie zum Beispiel messen an:\n- **Einkommen**: Wie viel Geld haben die Menschen?\n- **Gesundheit**: Wie lange leben sie? Überleben die Babys?\n- **Versorgung**: Gibt es sauberes Wasser und Strom?\n- **Bildung**: Können alle zur Schule gehen?',
        frage: 'Was braucht ein Mensch eurer Meinung nach unbedingt zum Leben? Was ist schön, aber nicht nötig?',
        ebenen: ['einkommen'], ansicht: 'welt' },
      { titel: 'Einkommensgruppen',
        text: 'Die **Weltbank** teilt die Länder nach dem durchschnittlichen Einkommen pro Person in vier Gruppen. Österreich gehört zu den Ländern mit **hohem Einkommen**.\n\nKlickt auf verschiedene Länder und vergleicht im Infofeld auch das BIP pro Kopf.',
        frage: 'Auf welchem Kontinent liegen die meisten Länder mit niedrigem Einkommen?',
        loesung: 'In Afrika (südlich der Sahara).',
        ebenen: ['einkommen'], ansicht: { lon: 20, lat: 5, hoehe: 17000000 } },
      { titel: 'Wie lange leben Menschen?',
        text: 'Die **Lebenserwartung** gibt an, wie alt neugeborene Kinder im Durchschnitt werden, wenn die heutigen Bedingungen gleich bleiben. In Österreich sind es rund **82 Jahre**.',
        frage: 'Wovon hängt es ab, wie lange Menschen leben?',
        loesung: 'Zum Beispiel von Ernährung, sauberem Wasser, Ärztinnen und Ärzten, Impfungen, Arbeitsbedingungen, Frieden.',
        ebenen: ['lebenserwartung'], ansicht: 'welt' },
      { titel: 'Strom und Wasser',
        text: 'In Österreich haben praktisch alle Menschen **Strom** und **Trinkwasser** aus der Leitung. Weltweit ist das noch nicht überall so.\n\nSchaltet in der Ebenen-Leiste zwischen „Zugang zu Elektrizität“ und „Trinkwasser“ um.',
        aufgabe: 'Findet drei Länder, in denen weniger als die Hälfte der Menschen Strom hat. Auf welchem Kontinent liegen sie?',
        ebenen: ['strom'], ansicht: { lon: 20, lat: 0, hoehe: 12000000 } },
      { titel: 'Vorsicht, Durchschnitt!',
        text: 'Alle Karten zeigen **Durchschnittswerte für ganze Länder**. Auch in reichen Ländern gibt es Armut – und in armen Ländern gibt es sehr reiche Menschen.\n\nAuch zwischen Stadt und Land oder zwischen Regionen eines Landes gibt es große Unterschiede.',
        frage: 'Woran merkt man in Österreich, dass es auch hier Armut gibt?',
        ebenen: ['bip'], ansicht: 'europa' },
    ],
  });
})();
