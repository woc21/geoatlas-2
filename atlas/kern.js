// Geoatlas – Kernlogik ohne Globus (rein, testbar in test/tests.html).
// Enthält: Themen- und Kapitelprüfung, Heftseite, Klassen/Farben, Zeitlogik, Punkt-in-Land, CSV, Textformat, Export.
(function () {
  'use strict';
  const G = (window.Geoatlas = window.Geoatlas || {});

  const INHALTSTYPEN = ['Datenwert', 'Quellenbehauptung', 'eigene Notiz', 'Hypothese', 'modelliertes Szenario', 'Unterrichtsmaterial'];
  const EBENENARTEN = ['gruppen', 'werte', 'jahre', 'punkte', 'linien', 'geojson', 'live'];

  /** Vorgegebene Kamerapositionen für Stationen: ansicht: 'europa' usw. */
  const ANSICHTEN = {
    // Mittelpunkt etwas südlich, damit das Gebiet über der Stationskarte (unten) liegt
    welt: { lon: 12, lat: 18, hoehe: 21000000 },
    europa: { lon: 13, lat: 43.5, hoehe: 6200000 },
    mitteleuropa: { lon: 13.5, lat: 45.3, hoehe: 2300000 },
    oesterreich: { lon: 13.4, lat: 46.4, hoehe: 950000 },
    afrika: { lon: 20, lat: 2, hoehe: 12000000 },
    asien: { lon: 90, lat: 30, hoehe: 14000000 },
    amerika: { lon: -80, lat: 10, hoehe: 17000000 },
    ozeanien: { lon: 145, lat: -25, hoehe: 10000000 },
  };

  // ---------- Themen prüfen ----------
  /** Prüft eine Themendefinition. Fehler verhindern das Laden, Warnungen werden angezeigt (AGENTS.md Regel 2). */
  function pruefeThema(t) {
    const fehler = [], warnungen = [];
    if (!t || typeof t !== 'object') return { fehler: ['Thema ist kein Objekt'], warnungen };
    if (!t.id || !/^[a-z0-9-_]+$/i.test(t.id)) fehler.push('id fehlt oder enthält Sonderzeichen (erlaubt: Buchstaben, Ziffern, - und _)');
    if (!t.titel) fehler.push('titel fehlt');
    const ids = new Set();
    (t.ebenen || []).forEach((e, i) => {
      const wo = `Ebene ${i + 1}${e && e.titel ? ' „' + e.titel + '“' : ''}`;
      if (!e || !e.id) { fehler.push(wo + ': id fehlt'); return; }
      if (ids.has(e.id)) fehler.push(wo + ': id „' + e.id + '“ doppelt');
      ids.add(e.id);
      if (!EBENENARTEN.includes(e.art)) fehler.push(wo + ': unbekannte art „' + e.art + '“ (erlaubt: ' + EBENENARTEN.join(', ') + ')');
      if (!e.titel) warnungen.push(wo + ': titel fehlt');
      if (!e.quelle || !e.quelle.name) warnungen.push(wo + ': Quelle fehlt');
      if (!e.stand) warnungen.push(wo + ': Datenstand fehlt');
      if (!e.genauigkeit) warnungen.push(wo + ': Genauigkeit/Auflösung fehlt');
      if (e.inhaltstyp && !INHALTSTYPEN.includes(e.inhaltstyp)) warnungen.push(wo + ': unbekannter inhaltstyp „' + e.inhaltstyp + '“');
      if (e.art === 'gruppen' && !Array.isArray(e.gruppen)) fehler.push(wo + ': gruppen fehlt');
      if (e.art === 'werte' && (!e.werte || typeof e.werte !== 'object')) fehler.push(wo + ': werte fehlt');
      if (e.art === 'werte' && (!Array.isArray(e.stufen) || !Array.isArray(e.farben) || e.farben.length !== e.stufen.length + 1))
        fehler.push(wo + ': stufen/farben passen nicht (farben braucht genau eine Farbe mehr als stufen)');
      if (e.art === 'jahre' && (!e.laender || !e.bereich)) fehler.push(wo + ': laender oder bereich fehlt');
      if (e.art === 'punkte' && !Array.isArray(e.punkte)) fehler.push(wo + ': punkte fehlt');
      if (e.art === 'linien' && !Array.isArray(e.linien)) fehler.push(wo + ': linien fehlt');
      if (e.art === 'live' && (!/^https:\/\//.test(e.url || '') || typeof e.umwandeln !== 'function')) fehler.push(wo + ': live braucht url (https) und umwandeln(json)');
      if (e.gebiete && !['laender', 'bundeslaender', 'bezirke'].includes(e.gebiete)) fehler.push(wo + ': unbekannte gebiete „' + e.gebiete + '“ (erlaubt: laender, bundeslaender, bezirke)');
    });
    if (t.einstieg) { const pe = pruefeEinstieg(t.einstieg, [...ids], ebenenArten(t.ebenen)); fehler.push(...pe.fehler); warnungen.push(...pe.warnungen); }
    const lp = G.lehrplan;
    if (lp && t.lehrplan) {
      const alle = new Set(lp.klassen.flatMap((k) => k.bereiche.flatMap((b) => b.kompetenzen.map((x) => x.code))));
      t.lehrplan.forEach((c) => { if (!alle.has(String(c))) warnungen.push(`Lehrplan-Code „${c}“ gibt es nicht`); });
    }
    (t.stationen || []).forEach((s, i) => {
      if (!s.titel) warnungen.push(`Station ${i + 1}: titel fehlt`);
      (s.ebenen || []).forEach((id) => { if (!ids.has(id)) warnungen.push(`Station ${i + 1}: Ebene „${id}“ gibt es in diesem Thema nicht`); });
      if (typeof s.ansicht === 'string' && !ANSICHTEN[s.ansicht]) warnungen.push(`Station ${i + 1}: unbekannte ansicht „${s.ansicht}“`);
    });
    return { fehler, warnungen };
  }

  // ---------- Kapitel (Menü „Unterricht“: Klasse → Kapitel → Stationen → Heftseite) ----------
  /** Seitenverweise ins Buch, z. B. { schulbuch: '12–17', arbeitsbuch: '4–5' } → „Schulbuch S. 12–17 · Arbeitsbuch S. 4–5“. Leer → ''. */
  const BUCHTEILE = [['schulbuch', 'Schulbuch'], ['arbeitsbuch', 'Arbeitsbuch'], ['lehrerband', 'Lehrerband']];
  function buchText(buch) {
    if (!buch) return '';
    return BUCHTEILE.filter(([k]) => buch[k] && String(buch[k]).trim()).map(([k, name]) => `${name} S. ${String(buch[k]).trim()}`).join(' · ');
  }
  /** Geliehene Ebenen: { orientierung: ['kontinente'] } → [['orientierung', 'kontinente']] */
  function geliehene(k) {
    return Object.entries((k && k.ausThemen) || {}).flatMap(([t, ids]) => (Array.isArray(ids) ? ids : []).map((id) => [t, id]));
  }
  /**
   * Prüft ein Kapitel. Wie bei Themen: Fehler verhindern das Laden, Warnungen werden angezeigt.
   * themen (optional): geladene Themendefinitionen – dann wird auch geprüft, ob geliehene Ebenen existieren.
   */
  function pruefeKapitel(k, themen) {
    if (!k || typeof k !== 'object') return { fehler: ['Kapitel ist kein Objekt'], warnungen: [] };
    const p = pruefeThema(Object.assign({}, k, { stationen: [], einstieg: undefined })); // Einstieg folgt unten (mit geliehenen Ebenen)
    const fehler = p.fehler, warnungen = p.warnungen;
    if (![1, 2, 3, 4].includes(k.klasse)) fehler.push('klasse muss 1, 2, 3 oder 4 sein');
    if (!(k.nr > 0)) fehler.push('nr (Kapitelnummer) fehlt');
    if (!Array.isArray(k.lehrplan) || !k.lehrplan.length) warnungen.push('lehrplan fehlt (Kompetenzcodes aus themen/lehrplan.js)');
    if (!Array.isArray(k.ziele) || !k.ziele.length) warnungen.push('ziele fehlen („Ich kann …“)');
    if (!Array.isArray(k.stationen) || !k.stationen.length) fehler.push('stationen fehlen');
    const h = k.heft;
    if (!h || !h.merktext) fehler.push('heft.merktext fehlt (Abschlussseite zum Abschreiben)');
    if (h && h.begriffe && !h.begriffe.every((b) => Array.isArray(b) && b.length === 2 && b[0] && b[1])) fehler.push('heft.begriffe: jeder Eintrag braucht [Begriff, Erklärung]');
    if (h && h.tabelle && (!Array.isArray(h.tabelle.kopf) || !Array.isArray(h.tabelle.zeilen) || h.tabelle.zeilen.some((z) => z.length !== h.tabelle.kopf.length)))
      fehler.push('heft.tabelle: kopf und jede Zeile brauchen gleich viele Spalten');
    const eigene = new Set((k.ebenen || []).map((e) => e && e.id));
    const ids = new Set(eigene);
    for (const [t, id] of geliehene(k)) {
      if (eigene.has(id)) fehler.push(`Ebene „${id}“ gibt es im Kapitel und in „${t}“ – bitte eigene Ebene umbenennen`);
      ids.add(id);
      if (themen) {
        const th = themen.find((x) => x.id === t);
        if (!th) warnungen.push(`Thema „${t}“ (für geliehene Ebenen) nicht gefunden`);
        else if (!(th.ebenen || []).some((e) => e.id === id)) warnungen.push(`Ebene „${id}“ gibt es im Thema „${t}“ nicht`);
      }
    }
    if (k.einstieg) {
      const arten = ebenenArten(k.ebenen);
      for (const [t, id] of geliehene(k)) { const e = ((themen || []).find((x) => x.id === t) || { ebenen: [] }).ebenen.find((x) => x.id === id); if (e) arten[id] = e.art; }
      const pe = pruefeEinstieg(k.einstieg, [...ids], arten); fehler.push(...pe.fehler); warnungen.push(...pe.warnungen);
    }
    if (k.arbeitsblatt) for (const mangel of pruefeArbeitsblatt(k.arbeitsblatt)) warnungen.push('Arbeitsblatt: ' + mangel);
    (k.stationen || []).forEach((s, i) => {
      if (!s.titel) warnungen.push(`Station ${i + 1}: titel fehlt`);
      (s.ebenen || []).forEach((id) => { if (!ids.has(id)) warnungen.push(`Station ${i + 1}: Ebene „${id}“ gibt es weder im Kapitel noch bei ausThemen`); });
      if (typeof s.ansicht === 'string' && !ANSICHTEN[s.ansicht]) warnungen.push(`Station ${i + 1}: unbekannte ansicht „${s.ansicht}“`);
    });
    return { fehler, warnungen };
  }
  /**
   * Macht aus einem Kapitel ein Thema, das der Atlas wie jedes andere öffnet:
   * eigene + geliehene Ebenen (Kopien, Quelle bleibt erhalten), Stationen + Abschluss-Station „Ins Heft“.
   * Fehlende geliehene Ebenen werden weggelassen (nichts ergänzt).
   */
  function kapitelAlsThema(k, themen) {
    const ebenen = (k.ebenen || []).slice();
    for (const [t, id] of geliehene(k)) {
      const th = (themen || []).find((x) => x.id === t);
      const def = th && (th.ebenen || []).find((e) => e.id === id);
      if (def && !ebenen.some((e) => e.id === id)) ebenen.push(Object.assign({}, def, { geliehenVon: th.titel }));
    }
    const da = new Set(ebenen.map((e) => e.id));
    const stationen = k.stationen.map((s) => Object.assign({}, s, { ebenen: s.ebenen && s.ebenen.filter((id) => da.has(id)) }));
    const letzte = k.stationen[k.stationen.length - 1] || {};
    stationen.push({ titel: 'Ins Heft', heft: true, ebenen: letzte.ebenen ? stationen[stationen.length - 1].ebenen : [],
      text: 'Zum Abschluss: Die **Heftseite** fasst das Kapitel zusammen. Zeigt sie groß und schreibt sie ins Heft ab.' });
    return Object.assign({}, k, { ebenen, stationen, kapitel: true });
  }
  // ---------- Einstieg (Unterrichtsbeginn, einige Minuten, überspringbar) ----------
  const EINSTIEGSARTEN = ['Rätselbild', 'Schätzfrage', 'Schlagzeile', 'Behauptung', 'Geschichte'];
  /** { id: art } für eine Ebenenliste. */
  function ebenenArten(ebenen) { return Object.fromEntries((ebenen || []).filter((e) => e && e.id).map((e) => [e.id, e.art])); }
  /** Quellen eines Schritts als Liste (erlaubt sind ein Eintrag oder mehrere). */
  function quellenListe(q) { return !q ? [] : Array.isArray(q) ? q : [q]; }
  /**
   * Prüft einen Einstieg (Qualitätsraster Punkte 6 bis 9, siehe AGENTS.md).
   * ebenenIds: alle Ebenen des Kapitels bzw. Themas; arten: { id: art }. Ist die Art einer Ebene nicht bekannt
   * (Themen noch nicht geladen), wird nur geprüft, ob es die Ebene gibt.
   */
  function pruefeEinstieg(e, ebenenIds, arten) {
    const fehler = [], warnungen = [];
    if (!e || !Array.isArray(e.schritte) || !e.schritte.length) return { fehler: ['einstieg.schritte fehlen'], warnungen };
    const ids = new Set(ebenenIds || []), art = (id) => (arten || {})[id];
    const https = (u) => /^https:\/\//.test(u || '');
    const laender = G.daten && G.daten.laender, oe = G.daten && G.daten.oesterreich;
    const gebiete = laender && new Set([].concat(laender.laender, (oe && oe.bundeslaender) || [], (oe && oe.bezirke) || []).map((l) => l.iso));
    if (!EINSTIEGSARTEN.includes(e.art)) fehler.push('einstieg.art unbekannt (erlaubt: ' + EINSTIEGSARTEN.join(', ') + ')');
    if (!/\d/.test(e.dauer || '')) fehler.push('einstieg.dauer fehlt (z. B. „ca. 5 Minuten“)');
    if (String(e.lehrer || '').trim().length < 80) fehler.push('einstieg.lehrer fehlt oder ist zu kurz (Ablauf, erwartbare Antworten, ohne Internet, was danach kürzer geht)');
    if (e.schritte.length > 4) fehler.push('einstieg.schritte: höchstens 4 Schritte');
    if (e.art === 'Geschichte' && !e.schritte.some((s) => /Beispiel/.test([s.titel, s.text, s.frage].join(' ')))) warnungen.push('Einstieg: Eine erfundene Geschichte muss das Wort „Beispiel“ tragen');
    e.schritte.forEach((s, i) => {
      const wo = `Einstieg, Schritt ${i + 1}`;
      const kennt = (id, feld) => { if (!ids.has(id)) { fehler.push(`${wo}: ${feld} „${id}“ gibt es nicht als Ebene`); return false; } return true; };
      const live = (id, feld) => { if (kennt(id, feld) && art(id) && art(id) !== 'live') fehler.push(`${wo}: ${feld} „${id}“ ist keine Live-Ebene`); };
      if (!s.titel) fehler.push(wo + ': titel fehlt');
      if (s.art && !EINSTIEGSARTEN.includes(s.art)) fehler.push(`${wo}: unbekannte art „${s.art}“`);
      if (typeof s.ansicht === 'string' && !ANSICHTEN[s.ansicht]) warnungen.push(`${wo}: unbekannte ansicht „${s.ansicht}“`);
      (s.ebenen || []).forEach((id) => {
        if (kennt(id, 'ebenen') && art(id) === 'live' && s.nurMit !== id) fehler.push(`${wo}: Live-Ebene „${id}“ braucht nurMit: '${id}' (Schritt entfällt, wenn die Daten fehlen)`);
      });
      if (s.nurMit) live(s.nurMit, 'nurMit');
      if (gebiete) (s.markiere || []).forEach((iso) => { if (!gebiete.has(iso)) fehler.push(`${wo}: markiere „${iso}“ gibt es nicht`); });
      if (s.uhr != null && !(typeof s.uhr === 'number' && s.uhr >= 10 && s.uhr <= 180)) fehler.push(wo + ': uhr braucht eine Zahl von 10 bis 180 (Sekunden)');
      quellenListe(s.quelle).forEach((q) => { if (!q.name || !https(q.url)) fehler.push(wo + ': quelle braucht name und url (https)'); });
      const z = s.schaetzen;
      if (z) {
        if (z.live) live(z.live, 'schaetzen.live');
        else if (z.ausEbene) {
          if (kennt(z.ausEbene, 'schaetzen.ausEbene') && art(z.ausEbene) && art(z.ausEbene) !== 'werte') fehler.push(`${wo}: schaetzen.ausEbene „${z.ausEbene}“ ist keine Werte-Ebene`);
          if (!z.land) fehler.push(wo + ': schaetzen.ausEbene braucht land (z. B. „AUT“)');
        } else if (typeof z.wert !== 'number' || !z.quelle) fehler.push(wo + ': schaetzen braucht live oder ausEbene (Ebenen-id) oder wert mit quelle');
        if (z.auswahl && !(Array.isArray(z.auswahl) && z.auswahl.length >= 2 && z.auswahl.length <= 4 && z.auswahl.every(Number.isFinite))) fehler.push(wo + ': schaetzen.auswahl braucht 2 bis 4 Zahlen');
      }
      if (s.aussagen) {
        if (!Array.isArray(s.aussagen) || s.aussagen.length < 3 || s.aussagen.length > 5) fehler.push(wo + ': aussagen braucht 3 bis 5 Einträge');
        if (Array.isArray(s.aussagen) && !s.aussagen.every((a) => a.text && typeof a.stimmt === 'boolean' && a.erklaerung)) fehler.push(wo + ': jede Aussage braucht text, stimmt (true/false) und erklaerung');
      }
      if (s.bild && !(s.bild.datei && s.bild.alt && s.bild.urheber && s.bild.lizenz && https(s.bild.quelle))) fehler.push(wo + ': bild braucht datei, alt, urheber, lizenz und quelle (https)');
    });
    return { fehler, warnungen };
  }
  /**
   * Wert einer Schätzfrage. ausEbene liest Zahl, Jahr, Einheit und Quelle aus der Werte-Ebene (nichts von Hand getippt);
   * {jahr} im Text wird durch das Bezugsjahr ersetzt. Fehlt der Wert, ist das Ergebnis null.
   */
  function schaetzWert(def, ebenen) {
    if (!def.ausEbene) return typeof def.wert === 'number' ? { wert: def.wert, jahr: null, einheit: def.einheit || '', text: def.text || '', quelle: def.quelle || '' } : null;
    const e = (ebenen || []).find((x) => x.id === def.ausEbene), v = e && e.werte && wertVon(e.werte[def.land]);
    if (!v || v.wert == null) return null;
    return { wert: v.wert, jahr: v.jahr || null, dezimalen: e.dezimalen, einheit: def.einheit != null ? def.einheit : e.einheit || '',
      text: String(def.text || '').replace(/\{jahr\}/g, v.jahr || 'zuletzt'), quelle: e.quelle.name + (v.jahr ? `, Wert für ${v.jahr}` : '') };
  }
  /** Getippte Schätzung lesen: „ca. 500“, „500 Beben“ und „1.200“ sind erlaubt; ohne Ziffer → null. */
  function schaetzZahl(text) {
    const t = String(text || '').replace(/[^\d,.\s-]/g, '').replace(/^[.,\s]+|[.,\s-]+$/g, '');
    return /\d/.test(t) ? zahl(t) : null;
  }
  /** Rückblick zählen: richtig von abgegebenen Vermutungen; unbeantwortete Aussagen zählen nicht als falsch. */
  function rueckblickZaehlung(aussagen, vermutet) {
    const da = aussagen.map((a, i) => [a, vermutet && vermutet[i]]).filter(([, v]) => v === true || v === false);
    const abgegeben = da.length, ohne = aussagen.length - abgegeben;
    return { richtig: da.filter(([a, v]) => v === a.stimmt).length, abgegeben, ohne };
  }
  /** Gemerkte Abstimmungen und Tipps (Speicher atlas2-einstieg-v1): Einträge ohne Datum oder älter als 14 Tage fallen weg. */
  function einstiegAufraeumen(stand, jetzt) {
    const grenze = jetzt - 14 * 86400000;
    return Object.fromEntries(Object.entries(stand && typeof stand === 'object' ? stand : {}).filter(([, e]) => e && Date.parse(e.datum) >= grenze));
  }
  /** Bester Tipp: Einträge mit dem kleinsten Abstand zum Wert (bei Gleichstand mehrere). */
  function besteTipps(tipps, wert) {
    const g = tipps.filter((t) => Number.isFinite(t.zahl));
    const min = Math.min(...g.map((t) => Math.abs(t.zahl - wert)));
    return g.filter((t) => Math.abs(t.zahl - wert) === min);
  }

  /** Thema mit Heftseite: Kopie mit Abschluss-Station „Ins Heft“. Ohne Heftseite bleibt das Thema unverändert. */
  function themaMitHeft(t, heft) {
    const h = t.heft || heft;
    if (!h || t.kapitel || !(t.stationen || []).length) return t;
    const letzte = t.stationen[t.stationen.length - 1];
    return Object.assign({}, t, { heft: h, stationen: t.stationen.concat([{ titel: 'Ins Heft', heft: true, ebenen: letzte.ebenen || [],
      text: 'Zum Abschluss: Die **Heftseite** fasst das Thema zusammen. Zeigt sie groß und schreibt sie ins Heft ab.' }]) });
  }

  // ---------- Heftseite: Text · Lückentext · Lösungsblatt ----------
  const LINIE = /_{3,}/g; // Schreiblinie im Merktext: füllt jedes Kind selbst aus
  /** Lückenwort ohne Klammerzusatz und Doppelpunkt: „Europäische Union (EU)“ → „Europäische Union“. */
  function lueckenWort(w) { return String(w).replace(/\s*\([^)]*\)/g, '').replace(/\s*:\s*$/, '').trim(); }
  /** Kleinschreibung ohne Umlautpunkte, damit „Städte“ und „Stadt“ als verwandt erkannt werden. */
  function flach(s) { return String(s || '').toLowerCase().replace(/ß/g, 'ss').replace(/₂/g, '2').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  /** Wortstamm für den Vergleich: bei mehr als 6 Zeichen ohne die letzten 2. */
  function wortStamm(w) { const t = flach(lueckenWort(w)); return t.length > 6 ? t.slice(0, -2) : t; }
  /** Steht der Wortstamm im Text? Kurze Wörter und Zahlen (bis 3 Zeichen, z. B. „EU“, „16“) zählen nur als ganzes Wort. */
  function verraet(text, wort) {
    const s = wortStamm(wort), t = flach(text);
    return s.length > 3 ? t.includes(s) : t.split(/[^\p{L}\p{N}]+/u).includes(s);
  }
  /** Alles, was Lücke werden kann: Fettes im Merktext (m), Fettes in Tabellenzellen (t), Begriffe (b) – in der Reihenfolge des Blattes. */
  function lueckenKandidaten(h) {
    const fett = (text, ort) => [...String(text || '').matchAll(/\*\*(.+?)\*\*/g)].map((m, i) => ({ ort, nr: i, wort: lueckenWort(m[1]) }));
    const zellen = ((h.tabelle && h.tabelle.zeilen) || []).flat().join('\n');
    return fett(h.merktext, 'm').concat(fett(zellen, 't'), (h.begriffe || []).map(([b], i) => ({ ort: 'b', nr: i, wort: lueckenWort(b) })));
  }
  /** Text, der im Lückentext lesbar bleibt (ohne die Lücken) – Überschrift, Merktext, Tabelle, Erklärungen, Skizze, Aufgabe. */
  function sichtbarerText(h, titel, luecken) {
    const weg = new Set(luecken.map((l) => l.ort + l.nr));
    const ohne = (text, ort) => { let i = 0; return String(text || '').replace(/\*\*(.+?)\*\*/g, (_, w) => (weg.has(ort + i++) ? ' … ' : w)); };
    const tab = h.tabelle || {};
    return [h.ueberschrift || titel, ohne(h.merktext, 'm'), (tab.kopf || []).join('\n'), ohne((tab.zeilen || []).flat().join('\n'), 't'),
      ...(h.begriffe || []).map(([b, e], i) => (weg.has('b' + i) ? '' : b) + ' – ' + e), h.skizze, h.aufgabe].filter(Boolean).join('\n');
  }
  /**
   * Welche Wörter werden zu Lücken? Mit heft.luecken genau diese Wörter (sie müssen fett oder ein Begriff sein).
   * Sonst automatisch: höchstens 2 Wörter und 20 Zeichen, und das Wort darf nirgends sonst auf dem Blatt stehen.
   */
  function lueckenPlan(h, titel) {
    h = h || {};
    const alle = lueckenKandidaten(h);
    if (Array.isArray(h.luecken)) { const w = new Set(h.luecken.map(lueckenWort)); return alle.filter((l) => w.has(l.wort)); }
    let plan = alle.filter((l) => l.wort && l.wort.length <= 20 && l.wort.split(/\s+/).length <= 2);
    for (let vorher = -1; vorher !== plan.length;) { // was sichtbar bleibt, kann weitere Wörter verraten → wiederholen
      vorher = plan.length;
      const text = sichtbarerText(h, titel, plan);
      plan = plan.filter((l) => !verraet(text, l.wort));
    }
    return plan;
  }
  /** Wortkasten: [{ wort, anzahl }], alphabetisch; gleiche Wörter zusammengefasst. */
  function wortKasten(plan) {
    const n = new Map();
    for (const l of plan) n.set(l.wort, (n.get(l.wort) || 0) + 1);
    return [...n].map(([wort, anzahl]) => ({ wort, anzahl })).sort((a, b) => a.wort.localeCompare(b.wort, 'de'));
  }
  /** Wörter, die im Lückentext fehlen; alphabetisch, ohne Doppelte. */
  function lueckenWoerter(h, titel) { return wortKasten(lueckenPlan(h, titel)).map((w) => w.wort); }
  /** Prüft den Lückentext einer Heftseite nach dem Qualitätsraster (AGENTS.md). Ergebnis: Liste der Mängel, leer = in Ordnung. */
  function pruefeLuecken(h, titel) {
    const plan = lueckenPlan(h, titel), kasten = wortKasten(plan), text = sichtbarerText(h, titel, plan), m = [];
    if (plan.length < 5 || plan.length > 12) m.push(`${plan.length} Lücken (erlaubt: 5 bis 12)`);
    for (const { wort } of kasten) {
      if (wort.length > 20 || wort.split(/\s+/).length > 2) m.push(`„${wort}“ ist zu lang (höchstens 2 Wörter und 20 Zeichen)`);
      if (verraet(text, wort)) m.push(`„${wort}“ steht noch einmal auf dem Blatt`);
      for (const b of kasten) if (b.wort > wort && (wortStamm(b.wort) === wortStamm(wort) || (wortStamm(wort).length > 3 && flach(b.wort).includes(wortStamm(wort))) || (wortStamm(b.wort).length > 3 && flach(wort).includes(wortStamm(b.wort))))) m.push(`„${wort}“ und „${b.wort}“ sind im Wortkasten kaum zu unterscheiden`);
    }
    for (const w of h.luecken || []) if (!plan.some((l) => l.wort === lueckenWort(w))) m.push(`heft.luecken: „${w}“ ist auf dem Blatt weder fett noch ein Begriff`);
    return m;
  }
  /** Ersetzt in fertigem Heft-HTML die geplanten Stellen durch Lücken bzw. durch das Lösungswort (drei feste Breiten: verraten die Wortlänge nicht). */
  function mitLuecken(html, tag, ort, plan, loesung) {
    const nach = new Map(plan.filter((l) => l.ort === ort).map((l) => [l.nr, l.wort])); let i = 0;
    return html.replace(new RegExp(`<${tag}>(.+?)</${tag}>`, 'g'), (ganz, inhalt) => {
      const wort = nach.get(i++);
      if (wort === undefined) return ganz;
      const lang = wort.length <= 6 ? 1 : wort.length <= 12 ? 2 : 3;
      const zusatz = inhalt.slice(inhalt.startsWith(esc(wort)) ? esc(wort).length : inhalt.length); // Klammerzusatz oder Doppelpunkt bleibt stehen
      return (loesung ? `<span class="luecke voll">${esc(wort)}</span>` : `<span class="luecke" data-lang="${lang}"></span>`) + zusatz;
    });
  }
  /** Heftseite als HTML. art: 'text' (Abschreib-Seite) | 'luecken' | 'loesung'. Alle Texte über textZuHtml/esc – kein eingeschleustes HTML. */
  function heftHtml(k, art) {
    const h = k.heft || {};
    if (art === 'luecken' || art === 'loesung') {
      const l = art === 'loesung', plan = lueckenPlan(h, k.titel), kasten = wortKasten(plan), linien = (String(h.merktext || '').match(LINIE) || []).length;
      const kopf = (kasten.length ? `<div class="heft-woerter"><b>Setze ein:</b> ${kasten.map((w) => esc(w.wort) + (w.anzahl > 1 ? ` (${w.anzahl}×)` : '')).join(' · ')}</div>` : '')
        + (linien && !l ? '<p class="heft-selbst">Linien mit * füllst du selbst aus.</p>' : '');
      return heftHtml(Object.assign({}, k, { heft: Object.assign({}, h, { ueberschrift: (h.ueberschrift || k.titel) + (l ? ' – Lösung' : '') }) }))
        .replace(/<div class="heft-merk">[\s\S]*?<\/div>/, (m) => kopf + mitLuecken(m, 'strong', 'm', plan, l).replace(LINIE, (z) => (l ? '<em class="heft-eigene">(eigene Antwort)</em>' : '*' + z)))
        .replace(/<tbody>[\s\S]*?<\/tbody>/, (m) => mitLuecken(m, 'strong', 't', plan, l))
        .replace(/<ul class="heft-begriffe">[\s\S]*?<\/ul>/, (m) => mitLuecken(m, 'b', 'b', plan, l))
        .replace('<span class="heft-datum">', (l ? '' : '<span>Name: ______________________</span>') + '<span class="heft-datum">');
    }
    const begriffe = (h.begriffe || []).map(([w, e]) => `<li><b>${esc(w)}</b> – ${inlineText(e)}</li>`).join('');
    const tab = h.tabelle ? `<table class="heft-tabelle"><thead><tr>${h.tabelle.kopf.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead>
      <tbody>${h.tabelle.zeilen.map((z) => `<tr>${z.map((x) => `<td>${inlineText(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    return `<div class="heft-kopf"><span>${k.klasse ? `${esc(k.klasse)}. Klasse · Kapitel ${esc(k.nr)}` : 'Geographie und wirtschaftliche Bildung'}</span><span class="heft-datum">Datum: ____________</span></div>
      <h1 class="heft-titel">${esc(h.ueberschrift || k.titel)}</h1>
      <div class="heft-merk">${textZuHtml(h.merktext)}</div>
      ${tab}
      ${begriffe ? `<h2>Wichtige Begriffe</h2><ul class="heft-begriffe">${begriffe}</ul>` : ''}
      ${h.skizze ? `<div class="heft-skizze"><b>Skizze:</b> ${inlineText(h.skizze)}</div>` : ''}
      ${h.aufgabe ? `<div class="heft-aufgabe"><b>Aufgabe:</b> ${inlineText(h.aufgabe)}</div>` : ''}`;
  }
  /** Eine Zeile im Textformat ohne Absatz-Hülle. */
  function inlineText(s) { return textZuHtml(String(s || '').replace(/\n/g, ' ')).replace(/^<p>|<\/p>$/g, ''); }

  // ---------- Werte und Klassen ----------
  /** Index der Klasse für einen Wert: stufen [10, 20] → <10: 0, 10–<20: 1, ≥20: 2. */
  function klasse(wert, stufen) {
    if (wert == null || Number.isNaN(wert)) return -1;
    let i = 0;
    while (i < stufen.length && wert >= stufen[i]) i++;
    return i;
  }
  /** Wert einer Werte-Ebene lesen; erlaubt Zahl oder [Wert, Jahr]. */
  function wertVon(eintrag) {
    if (eintrag == null) return null;
    if (Array.isArray(eintrag)) return { wert: eintrag[0], jahr: eintrag[1] };
    if (typeof eintrag === 'object') return { wert: eintrag.wert, jahr: eintrag.jahr };
    return { wert: eintrag, jahr: null };
  }
  function legendeWerte(e) {
    const z = (v) => formatZahl(v, e.dezimalen);
    return e.farben.map((f, i) => ({
      farbe: f,
      text: i === 0 ? `unter ${z(e.stufen[0])}` : i === e.stufen.length ? `${z(e.stufen[i - 1])} und mehr` : `${z(e.stufen[i - 1])} bis unter ${z(e.stufen[i])}`,
    }));
  }

  // ---------- Zeit ----------
  /** Gehört ein Land in Jahr j dazu? eintrag {von, bis}: bis = Austrittsjahr (ab diesem Jahr nicht mehr). */
  function giltImJahr(eintrag, j) {
    if (!eintrag || eintrag.von == null) return false;
    return eintrag.von <= j && (eintrag.bis == null || j < eintrag.bis);
  }
  /** Meldung, falls ein Jahr außerhalb der Datenabdeckung liegt (keine stillschweigende Übernahme). */
  function zeitMeldung(bereich, j) {
    if (!bereich) return null;
    if (j < bereich[0] || j > bereich[1]) return 'Keine Daten für diesen Zeitraum';
    return null;
  }

  // ---------- Geometrie ----------
  function imRing(x, y, ring) {
    let drin = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) drin = !drin;
    }
    return drin;
  }
  /** land.geo = MultiPolygon-Koordinaten; Löcher werden berücksichtigt. */
  function imLand(lon, lat, land) {
    const b = land.bbox;
    if (b && (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3])) return false;
    for (const poly of land.geo) {
      if (imRing(lon, lat, poly[0]) && !poly.slice(1).some((loch) => imRing(lon, lat, loch))) return true;
    }
    return false;
  }
  function landAn(lon, lat, laender) {
    // kleinere Länder zuerst (Enklaven wie San Marino, Vatikan, Lesotho)
    let treffer = null;
    for (const l of laender) if (imLand(lon, lat, l) && (!treffer || l.flaeche < treffer.flaeche)) treffer = l;
    return treffer;
  }
  /** Ausdehnung des größten Teilgebiets (damit Frankreich nicht bis Französisch-Guayana reicht). */
  function hauptBox(land) {
    let best = null, bf = -1;
    for (const poly of land.geo) {
      const r = poly[0];
      let a = 0;
      for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1];
      if (Math.abs(a) > bf) { bf = Math.abs(a); best = r; }
    }
    const xs = best.map((p) => p[0]), ys = best.map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }
  /** Luftlinie in km (Kugel, R = 6371 km). */
  function distanzKm(a, b) {
    const r = Math.PI / 180, dLat = (b[1] - a[1]) * r, dLon = (b[0] - a[0]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // ---------- Text ----------
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  /** Kleines, sicheres Textformat: **fett**, *kursiv*, [Text](https://…), Listen mit „- “, Leerzeile = Absatz. */
  function textZuHtml(text) {
    if (!text) return '';
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const liste = (z) => /^\s*[-•]\s+/.test(z);
    return String(text).trim().split(/\n\s*\n/).map((block) => {
      // Zeilen eines Absatzes in Gruppen teilen: Text-Zeilen → <p>, aufeinanderfolgende „- “-Zeilen → <ul>
      const gruppen = [];
      for (const z of block.split('\n')) {
        const l = liste(z), letzte = gruppen[gruppen.length - 1];
        if (letzte && letzte.liste === l) letzte.zeilen.push(z); else gruppen.push({ liste: l, zeilen: [z] });
      }
      return gruppen.map((g) => g.liste
        ? '<ul>' + g.zeilen.map((z) => '<li>' + inline(z.replace(/^\s*[-•]\s+/, '')) + '</li>').join('') + '</ul>'
        : '<p>' + g.zeilen.map(inline).join('<br>') + '</p>').join('');
    }).join('');
  }
  function formatZahl(v, dez) {
    if (v == null || Number.isNaN(v)) return '–';
    const d = dez != null ? dez : Math.abs(v) >= 100 ? 0 : 1;
    return Number(v).toLocaleString('de-AT', { minimumFractionDigits: 0, maximumFractionDigits: d });
  }
  function normName(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
  }

  // ---------- CSV ----------
  /** CSV lesen; Trennzeichen ; , oder Tab wird erkannt, Anführungszeichen werden beachtet. */
  function leseCSV(text) {
    text = String(text).replace(/^﻿/, '');
    const erste = text.split(/\r?\n/)[0] || '';
    const trenn = [';', '\t', ','].sort((a, b) => erste.split(b).length - erste.split(a).length)[0];
    const zeilen = []; let feld = '', zeile = [], inQ = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQ) {
        if (c === '"' && text[i + 1] === '"') { feld += '"'; i++; } else if (c === '"') inQ = false; else feld += c;
      } else if (c === '"') inQ = true;
      else if (c === trenn) { zeile.push(feld); feld = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; zeile.push(feld); zeilen.push(zeile); zeile = []; feld = ''; }
      else feld += c;
    }
    if (feld !== '' || zeile.length) { zeile.push(feld); zeilen.push(zeile); }
    const nichtLeer = zeilen.filter((z) => z.some((f) => f.trim() !== ''));
    const kopf = (nichtLeer.shift() || []).map((k) => k.trim());
    return { kopf, zeilen: nichtLeer.map((z) => Object.fromEntries(kopf.map((k, i) => [k, (z[i] ?? '').trim()]))), trenn };
  }
  /** Zahl aus Text, auch mit Dezimalkomma („12,5“) und Tausenderpunkten („1.234,5“). */
  function zahl(s) {
    if (s == null) return null;
    let t = String(s).trim().replace(/\s|%/g, '');
    if (t === '') return null;
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '').replace(',', '.');
    else t = t.replace(',', '.');
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }
  const SPALTEN = {
    lat: ['lat', 'latitude', 'breite', 'breitengrad', 'y'],
    lon: ['lon', 'lng', 'long', 'longitude', 'laenge', 'länge', 'laengengrad', 'längengrad', 'x'],
    name: ['name', 'titel', 'ort', 'bezeichnung', 'title'],
    text: ['text', 'beschreibung', 'notiz', 'hinweis', 'info', 'description'],
    land: ['iso', 'iso3', 'iso_a3', 'code', 'land', 'staat', 'country', 'laendercode', 'ländercode'],
    link: ['link', 'url', 'quelle_url'],
    datum: ['datum', 'date', 'jahr'],
  };
  function findeSpalte(kopf, art) {
    const n = kopf.map((k) => k.toLowerCase().trim());
    for (const kand of SPALTEN[art]) { const i = n.indexOf(kand); if (i >= 0) return kopf[i]; }
    return null;
  }
  /** Ordnet einen Ländernamen oder ISO-Code einem Land zu. */
  function findeLand(wert, laender) {
    const w = String(wert || '').trim();
    if (!w) return null;
    const gross = w.toUpperCase();
    const n = normName(w);
    return laender.find((l) => l.iso === gross) || laender.find((l) => normName(l.name) === n || normName(l.name_en) === n) || null;
  }
  /**
   * CSV → Ebenendefinition. Koordinatenspalten ergeben Punkte; Länderspalte + Zahl ergibt Werte;
   * Länderspalte + Text ergibt Gruppen. Fehlerhafte Zeilen werden gemeldet, nichts wird ergänzt.
   */
  function csvZuEbene(csv, laender, meta) {
    const { kopf, zeilen } = csv;
    const fehler = [];
    const sLat = findeSpalte(kopf, 'lat'), sLon = findeSpalte(kopf, 'lon'), sName = findeSpalte(kopf, 'name'),
      sText = findeSpalte(kopf, 'text'), sLand = findeSpalte(kopf, 'land'), sLink = findeSpalte(kopf, 'link'), sDatum = findeSpalte(kopf, 'datum');
    const basis = { id: meta.id, titel: meta.titel, quelle: meta.quelle, stand: meta.stand, genauigkeit: meta.genauigkeit, inhaltstyp: meta.inhaltstyp, importiert: true };
    if (sLat && sLon) {
      const punkte = [];
      zeilen.forEach((z, i) => {
        const lat = zahl(z[sLat]), lon = zahl(z[sLon]);
        if (lat == null || lon == null || Math.abs(lat) > 90 || Math.abs(lon) > 180) { fehler.push(`Zeile ${i + 2}: Koordinate fehlt oder ungültig`); return; }
        const extra = Object.entries(z).filter(([k]) => ![sLat, sLon, sName, sText, sLink].includes(k) && z[k] !== '');
        punkte.push({ name: z[sName] || `Punkt ${i + 1}`, lon, lat, text: [z[sText], ...extra.map(([k, v]) => `${k}: ${v}`)].filter(Boolean).join('\n'), link: sLink ? z[sLink] : undefined, datum: sDatum ? z[sDatum] : undefined });
      });
      return { ebene: { ...basis, art: 'punkte', farbe: meta.farbe || '#ffb74d', punkte }, fehler, anzahl: punkte.length };
    }
    if (sLand) {
      const wertSpalte = meta.spalte || kopf.find((k) => k !== sLand && zeilen.some((z) => zahl(z[k]) != null));
      const werte = {}, texte = {};
      zeilen.forEach((z, i) => {
        const l = findeLand(z[sLand], laender);
        if (!l) { fehler.push(`Zeile ${i + 2}: Land „${z[sLand]}“ nicht gefunden`); return; }
        if (wertSpalte) {
          const v = zahl(z[wertSpalte]);
          if (v == null) { fehler.push(`Zeile ${i + 2}: kein Zahlenwert in „${wertSpalte}“ – bleibt leer`); return; }
          werte[l.iso] = v;
        } else {
          const g = Object.entries(z).find(([k, v]) => k !== sLand && v);
          if (g) texte[l.iso] = g[1];
        }
      });
      if (wertSpalte) {
        const alle = Object.values(werte).sort((a, b) => a - b);
        const stufen = quantile(alle, 5);
        return { ebene: { ...basis, art: 'werte', einheit: meta.einheit || wertSpalte, werte, stufen, farben: FARBREIHE.slice(0, stufen.length + 1) }, fehler, anzahl: alle.length };
      }
      const namen = [...new Set(Object.values(texte))];
      const gruppen = namen.map((n, i) => ({ text: n, farbe: KATEGORIEFARBEN[i % KATEGORIEFARBEN.length], laender: Object.keys(texte).filter((k) => texte[k] === n) }));
      return { ebene: { ...basis, art: 'gruppen', gruppen }, fehler, anzahl: Object.keys(texte).length };
    }
    return { ebene: null, fehler: ['Keine passenden Spalten gefunden. Nötig: „lat“ und „lon“ (Punkte) oder „land“ bzw. „iso“ (Länderwerte).'], anzahl: 0 };
  }
  const FARBREIHE = ['#fff3c4', '#fdd27a', '#f9a64a', '#ec6f35', '#c73b2b', '#8a1c25'];
  const KATEGORIEFARBEN = ['#4e8fe0', '#f2b134', '#4cb782', '#d9574a', '#9b6fd6', '#3bb6c4', '#e07fb3', '#8c9aa8'];
  /** Rundet Klassengrenzen auf „schöne“ Zahlen (n Klassen → n-1 Grenzen). */
  function quantile(sortiert, n) {
    if (sortiert.length < 2) return [sortiert[0] ?? 0];
    const st = [];
    for (let i = 1; i < n; i++) {
      const v = sortiert[Math.floor((i * sortiert.length) / n)];
      const mag = Math.pow(10, Math.floor(Math.log10(Math.abs(v) || 1)));
      const r = Math.round(v / mag * 2) / 2 * mag;
      if (!st.includes(r)) st.push(r);
    }
    return st.sort((a, b) => a - b);
  }

  // ---------- Arbeitsblatt: Aufgaben zum Üben und Vertiefen (etwas anderes als die Heftseite) ----------
  // Die Heftseite hält den Stoff fest. Das Arbeitsblatt lässt die Kinder damit arbeiten: zuordnen, ordnen, prüfen, rechnen, am Atlas nachschauen, zeichnen.
  const BLATTARTEN = {
    zuordnen: 'Verbinde', richtigfalsch: 'Richtig oder falsch?', reihenfolge: 'Bringe in die richtige Reihenfolge', tabelle: 'Ergänze die Tabelle', atlas: 'Forsche im Geoatlas',
    offen: 'Denke nach und schreibe', rechnen: 'Rechne', raetsel: 'Buchstabensalat', fehlertext: 'Fehlersuche', zeichnen: 'Zeichne', auswahl: 'Kreuze an',
  };
  /** Feste „Zufalls“-Reihenfolge aus einem Text: Jeder Ausdruck sieht gleich aus, die Lösung passt immer dazu. */
  function mischFolge(n, saat) {
    let h = 2166136261; for (const c of String(saat)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const zufall = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
    const f = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [f[i], f[j]] = [f[j], f[i]]; }
    if (n > 1 && f.every((v, i) => v === i)) f.push(f.shift()); // nie die Ausgangsreihenfolge
    return f;
  }
  /** Buchstaben eines Wortes mischen (Großbuchstaben, ohne Leerzeichen). */
  function mischWort(wort) {
    const b = [...String(wort).toUpperCase().replace(/[^\p{L}]/gu, '')];
    return mischFolge(b.length, wort).map((i) => b[i]).join(' ');
  }
  /** Fehlertext: „Wien liegt an der [Mur|Donau].“ → falsche und richtige Fassung. */
  function fehlerTeile(satz) { return [...String(satz || '').matchAll(/\[([^\]|]+)\|([^\]]+)\]/g)].map((m) => ({ falsch: m[1], richtig: m[2] })); }
  /** Prüft ein Arbeitsblatt. Ergebnis: Liste der Mängel, leer = in Ordnung. */
  function pruefeArbeitsblatt(ab) {
    const m = [], a = (ab && ab.aufgaben) || [];
    if (a.length < 4 || a.length > 7) m.push(`${a.length} Aufgaben (erlaubt: 4 bis 7)`);
    if (new Set(a.map((x) => x && x.art)).size < 3) m.push('mindestens 3 verschiedene Aufgabenarten');
    if (!a.some((x) => x && x.art === 'atlas')) m.push('mindestens eine Aufgabe mit dem Geoatlas (art: atlas)');
    a.forEach((x, i) => {
      const nr = `Aufgabe ${i + 1}`, liste = (l, min) => Array.isArray(l) && l.length >= min;
      if (!x || !BLATTARTEN[x.art]) { m.push(`${nr}: unbekannte art „${x && x.art}“`); return; }
      if (!x.text || String(x.text).length < 8) m.push(`${nr}: text (Arbeitsauftrag) fehlt`);
      if (x.art === 'zuordnen' && !(liste(x.paare, 3) && x.paare.every((p) => liste(p, 2) && p[0] && p[1]) && new Set(x.paare.map((p) => p[1])).size === x.paare.length)) m.push(`${nr}: paare braucht mindestens 3 Einträge [links, rechts], rechts jeweils verschieden`);
      if (x.art === 'richtigfalsch') {
        if (!(liste(x.aussagen, 3) && x.aussagen.every((s) => liste(s, 2) && typeof s[1] === 'boolean'))) m.push(`${nr}: aussagen braucht mindestens 3 Einträge [Text, true/false, Berichtigung]`);
        else { if (x.aussagen.some((s) => !s[1] && !s[2])) m.push(`${nr}: jede falsche Aussage braucht eine Berichtigung`); if (x.aussagen.every((s) => s[1]) || x.aussagen.every((s) => !s[1])) m.push(`${nr}: richtige und falsche Aussagen mischen`); }
      }
      if (x.art === 'reihenfolge' && !liste(x.schritte, 3)) m.push(`${nr}: schritte braucht mindestens 3 Einträge (in der richtigen Reihenfolge)`);
      if (x.art === 'tabelle' && !(liste(x.kopf, 2) && liste(x.zeilen, 2) && x.zeilen.every((z) => z.length === x.kopf.length) && x.zeilen.flat().some((z) => /^\?/.test(z)))) m.push(`${nr}: tabelle braucht kopf, gleich lange zeilen und Felder zum Ausfüllen („?Lösung“)`);
      if (x.art === 'raetsel' && !(liste(x.woerter, 3) && x.woerter.every((w) => liste(w, 2) && String(w[0]).length >= 4))) m.push(`${nr}: woerter braucht mindestens 3 Einträge [Wort, Hinweis]`);
      if (x.art === 'fehlertext' && fehlerTeile(x.satz).length < 2) m.push(`${nr}: satz braucht mindestens 2 Fehler in der Form [falsch|richtig]`);
      if (x.art === 'auswahl' && !(liste(x.fragen, 2) && x.fragen.every((f) => liste(f, 3) && liste(f[1], 3) && f[1][f[2]] !== undefined))) m.push(`${nr}: fragen braucht mindestens 2 Einträge [Frage, [3 Antworten], Nummer der richtigen ab 0]`);
      if (['atlas', 'offen', 'rechnen', 'zeichnen'].includes(x.art) && !x.loesung) m.push(`${nr}: loesung fehlt (bei eigenen Antworten einen Erwartungshorizont angeben)`);
    });
    return m;
  }
  /** Arbeitsblatt als HTML. loesung = true: Lösungsblatt für die Lehrperson. Alle Texte über esc/inlineText. */
  function arbeitsblattHtml(k, loesung) {
    const ab = k.arbeitsblatt || {}, titel = (k.heft && k.heft.ueberschrift) || k.titel;
    const linien = (n) => Array.from({ length: n || 2 }, () => '<div class="ab-linie"></div>').join('');
    const antwort = (x, n) => (loesung ? `<div class="ab-loesung">${inlineText(x.loesung)}</div>` : linien(n));
    const aufgaben = (ab.aufgaben || []).map((x, nr) => {
      const saat = `${k.id || titel}/${nr}`;
      let inhalt = '';
      if (x.art === 'zuordnen') {
        const f = mischFolge(x.paare.length, saat), buchstabe = (i) => String.fromCharCode(65 + i);
        const zeilen = x.paare.map((p, i) => `<tr><td class="ab-nr">${i + 1}</td><td>${inlineText(p[0])}</td><td class="ab-punkt">${loesung ? '' : '●'}</td><td class="ab-luft"></td><td class="ab-punkt">${loesung ? '' : '●'}</td><td class="ab-nr">${buchstabe(i)}</td><td>${inlineText(x.paare[f[i]][1])}</td></tr>`).join('');
        inhalt = `<table class="ab-zuordnen"><tbody>${zeilen}</tbody></table>` + (loesung ? `<div class="ab-loesung">${x.paare.map((_, i) => `${i + 1} – ${buchstabe(f.indexOf(i))}`).join(' · ')}</div>` : '');
      } else if (x.art === 'richtigfalsch') {
        inhalt = `<table class="ab-rf"><thead><tr><th></th><th>richtig</th><th>falsch</th></tr></thead><tbody>${x.aussagen.map((s) => `<tr><td>${inlineText(s[0])}${loesung && !s[1] ? `<div class="ab-loesung">${inlineText(s[2])}</div>` : ''}</td><td class="ab-kreuz">${loesung && s[1] ? '✗' : '☐'}</td><td class="ab-kreuz">${loesung && !s[1] ? '✗' : '☐'}</td></tr>`).join('')}</tbody></table>`
          + (loesung ? '' : '<p class="ab-zusatz">Stelle die falschen Aussagen auf der Rückseite oder im Heft richtig.</p>');
      } else if (x.art === 'reihenfolge') {
        const f = mischFolge(x.schritte.length, saat);
        inhalt = `<ul class="ab-reihe">${f.map((i) => `<li><span class="ab-feld">${loesung ? i + 1 : ''}</span>${inlineText(x.schritte[i])}</li>`).join('')}</ul>`;
      } else if (x.art === 'tabelle') {
        const zelle = (z) => (/^\?/.test(z) ? (loesung ? `<td class="ab-loesung">${inlineText(z.slice(1))}</td>` : '<td class="ab-leer"></td>') : `<td>${inlineText(z)}</td>`);
        inhalt = `<table class="heft-tabelle ab-tabelle"><thead><tr>${x.kopf.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.zeilen.map((z) => `<tr>${z.map(zelle).join('')}</tr>`).join('')}</tbody></table>`;
      } else if (x.art === 'raetsel') {
        inhalt = `<table class="ab-raetsel"><tbody>${x.woerter.map((w) => `<tr><td class="ab-salat">${esc(mischWort(w[0]))}</td><td>${inlineText(w[1])}</td><td class="${loesung ? 'ab-loesung' : 'ab-leer'}">${loesung ? esc(w[0]) : ''}</td></tr>`).join('')}</tbody></table>`;
      } else if (x.art === 'fehlertext') {
        const text = esc(x.satz).replace(/\[([^\]|]+)\|([^\]]+)\]/g, (_, falsch, richtig) => (loesung ? `<s>${falsch}</s> <span class="ab-loesung">${richtig}</span>` : falsch));
        inhalt = `<p class="ab-fehlertext">${text.replace(/\n/g, '<br>')}</p>` + (loesung ? '' : `<p class="ab-zusatz">Im Text stecken ${fehlerTeile(x.satz).length} Fehler. Streiche sie durch und schreibe das richtige Wort darüber.</p>`);
      } else if (x.art === 'auswahl') {
        inhalt = `<ol class="ab-auswahl">${x.fragen.map((f) => `<li>${inlineText(f[0])}<div>${f[1].map((a, i) => `<span class="${loesung && i === f[2] ? 'ab-loesung' : ''}">${loesung && i === f[2] ? '✗' : '☐'} ${inlineText(a)}</span>`).join('')}</div></li>`).join('')}</ol>`;
      } else if (x.art === 'zeichnen') {
        inhalt = loesung ? `<div class="ab-loesung">${inlineText(x.loesung)}</div>` : `<div class="ab-zeichnen" style="height:${Math.max(3, Math.min(12, x.hoehe || 6))}em"></div>`;
      } else inhalt = antwort(x, x.linien || (x.art === 'rechnen' ? 3 : 2));
      return `<section class="ab-aufgabe ab-${esc(x.art)}"><h2><span class="ab-zahl">${nr + 1}</span>${esc(x.titel || BLATTARTEN[x.art] || 'Aufgabe')}${x.art === 'atlas' ? '<span class="ab-marke">Geoatlas</span>' : ''}${x.stern ? '<span class="ab-marke ab-stern">★ für Schnelle</span>' : ''}</h2>
        <p class="ab-text">${inlineText(x.text)}</p>${inhalt}</section>`;
    }).join('');
    return `<div class="heft-kopf"><span>${k.klasse ? `${esc(k.klasse)}. Klasse · Kapitel ${esc(k.nr)}` : 'Geographie und wirtschaftliche Bildung'}</span>${loesung ? '' : '<span>Name: ______________________</span>'}<span class="heft-datum">Datum: ____________</span></div>
      <h1 class="heft-titel">Arbeitsblatt: ${esc(titel)}${loesung ? ' – Lösung' : ''}</h1>
      ${aufgaben || '<p>Für diese Seite gibt es noch kein Arbeitsblatt.</p>'}`;
  }

  // ---------- Bausteine für Themendateien ----------
  /**
   * Werte-Ebene aus den mitgelieferten Weltbank-Daten. Quelle, Stand, Einheit kommen aus daten/weltbank.js.
   * opt: { id, titel, stufen, farben, kurz, dezimalen, hinweis, einheit }
   */
  function weltbankEbene(code, opt) {
    const wb = G.daten && G.daten.weltbank, ind = wb && wb.indikatoren[code];
    if (!ind) throw new Error('Weltbank-Indikator ' + code + ' fehlt in daten/weltbank.js (werkzeuge/daten_aufbereiten.py ergänzen)');
    return Object.assign({ art: 'werte', titel: ind.titel, einheit: ind.einheit, werte: ind.werte,
      quelle: { name: 'Weltbank (WDI): ' + ind.original, url: ind.url, lizenz: 'CC BY 4.0' },
      stand: wb.stand + (ind.jahre ? `; Bezugsjahre ${ind.jahre[0] === ind.jahre[1] ? ind.jahre[0] : ind.jahre[0] + '–' + ind.jahre[1]} (je Land beim Wert)` : ''),
      genauigkeit: 'Landesdurchschnitt', inhaltstyp: 'Datenwert', zeit: 'je Land der jüngste verfügbare Wert' }, opt);
  }
  /** Werte-Ebene für Österreichs Bundesländer aus daten/oesterreich.js (Eurostat). */
  function bundeslandEbene(schluessel, opt) {
    const oe = G.daten && G.daten.oesterreich, w = oe && oe.werte[schluessel];
    if (!w) throw new Error('Bundesland-Wert ' + schluessel + ' fehlt in daten/oesterreich.js');
    return Object.assign({ art: 'werte', gebiete: 'bundeslaender', titel: w.titel, einheit: w.einheit, werte: w.werte, keineDaten: false,
      quelle: { name: 'Eurostat (NUTS 2 = Bundesländer)', url: w.url, lizenz: 'Wiederverwendung mit Quellenangabe' },
      stand: `Bezugsjahr ${w.jahr}; ${oe.stand}`, genauigkeit: 'Bundesland-Durchschnitt; ' + oe.genauigkeit, inhaltstyp: 'Datenwert', zeit: 'Jahr ' + w.jahr }, opt);
  }
  /** Werte-Ebene für Österreichs politische Bezirke (Einwohner aus Eurostat/GISCO-Gemeindedaten, summiert). */
  function bezirkEbene(schluessel, opt) {
    const oe = G.daten && G.daten.oesterreich, w = oe && oe.bezirkWerte && oe.bezirkWerte[schluessel];
    if (!w) throw new Error('Bezirks-Wert ' + schluessel + ' fehlt in daten/oesterreich.js');
    // Bei Veränderungen steht der Zeitraum im Titel – kein einzelnes Jahr hinter dem Wert anzeigen
    const werte = w.von ? Object.fromEntries(Object.entries(w.werte).map(([k, v]) => [k, v[0]])) : w.werte;
    return Object.assign({ art: 'werte', gebiete: 'bezirke', titel: w.titel, einheit: w.einheit, werte, keineDaten: false,
      quelle: oe.quelleBezirke, stand: `Gemeindedaten ${w.von ? w.von + ' und ' : ''}${w.jahr}; Grenzen Statistik Austria 2021; ${oe.stand}`,
      genauigkeit: 'Bezirks-Summe der Gemeinden; Wien als ein Bezirk; Grenzen vereinfacht', inhaltstyp: 'Datenwert', zeit: w.von ? `${w.von} bis ${w.jahr}` : 'Jahr ' + w.jahr }, opt);
  }
  /** Breitenkreis als Linienpunkte (für ebene.rhumb = true). */
  function breitenkreis(lat, schritt) {
    const p = []; for (let lon = -180; lon <= 180; lon += schritt || 5) p.push([lon, lat]); return p;
  }
  /** Meridian von Pol zu Pol. */
  function meridian(lon) { const p = []; for (let lat = -89; lat <= 89; lat += 4) p.push([lon, lat]); p.push([lon, 89]); return p; }

  // ---------- Länderfakten für den Steckbrief: vier Blickwinkel der Geographie ----------
  // Zeilen: { wb: Weltbank-Code } · { fb: Schlüssel aus daten/laenderfakten.js } · { st: Stichwortliste } · { balken: [Schlüssel …] } · { art: 'lage' | 'nachbarn' | 'punkt' | 'einkommen' | 'partner' }
  const FAKTENFARBEN = ['#eef4c9', '#b5dcb9', '#6cc0c0', '#3b93b8', '#2c5f9e', '#252f73'];
  const FAKTEN = [
    { id: 'natur', titel: 'Naturraum', fach: 'Physische Geographie', frage: 'Wie groß ist das Land, wo liegt es, wie hoch ist es, welches Klima hat es?', zeilen: [
      { fb: 'flaeche' }, { art: 'lage' }, { fb: 'landgrenze' }, { art: 'nachbarn' },
      { art: 'punkt', schl: 'hoechster', titel: 'Höchster Punkt' }, { art: 'punkt', schl: 'tiefster', titel: 'Tiefster Punkt' }, { fb: 'mittlereHoehe' },
      { st: 'klima', titel: 'Klima' }, { st: 'gefahren', titel: 'Naturgefahren' }, { st: 'rohstoffe', titel: 'Bodenschätze und Naturgüter' },
      { balken: ['acker', 'dauerkultur', 'weide', 'wald', 'sonstig'], farben: ['#e9c46a', '#e76f51', '#a7c957', '#2d6a4f', '#9aa5b1'], titel: 'So wird die Landfläche genutzt' },
    ] },
    { id: 'mensch', titel: 'Bevölkerung und Gesellschaft', fach: 'Humangeographie', frage: 'Wie viele Menschen leben hier, wie alt sind sie, wo und wie leben sie?', zeilen: [
      { wb: 'EN.POP.DNST' }, { wb: 'SP.POP.GROW' }, { fb: 'medianalter' }, { wb: 'SP.DYN.TFRT.IN', titel: 'Kinder je Frau' }, { fb: 'geburten' }, { fb: 'sterbefaelle' }, { fb: 'wanderung' },
      { wb: 'SP.POP.0014.TO.ZS', titel: 'Kinder und Jugendliche (0–14 Jahre)' }, { wb: 'SP.POP.65UP.TO.ZS', titel: 'Menschen ab 65 Jahren' }, { wb: 'SP.URB.TOTL.IN.ZS', titel: 'Menschen in Städten' },
      { wb: 'SP.DYN.LE00.IN', titel: 'Lebenserwartung' }, { wb: 'SP.DYN.IMRT.IN' }, { fb: 'aerzte' }, { fb: 'schuljahre' }, { wb: 'IT.NET.USER.ZS' },
    ] },
    { id: 'wirtschaft', titel: 'Wirtschaft', fach: 'Wirtschaftsgeographie', frage: 'Wovon leben die Menschen, wie reich ist das Land, mit wem handelt es?', zeilen: [
      { art: 'einkommen' }, { wb: 'NY.GDP.MKTP.KD.ZG', titel: 'Wirtschaftswachstum' }, { wb: 'FP.CPI.TOTL.ZG', titel: 'Inflation (Preisanstieg)' }, { wb: 'SL.UEM.TOTL.ZS', titel: 'Arbeitslosigkeit' }, { fb: 'jugendarbeitslos' },
      { balken: ['bipLandw', 'bipIndustrie', 'bipDienst'], farben: ['#a6e3a1', '#f9c74f', '#74a8e8'], titel: 'So entsteht die Wirtschaftsleistung (BIP)' },
      { wb: 'NE.EXP.GNFS.ZS', titel: 'Exporte' }, { art: 'partner', schl: 'exportpartner', titel: 'Wichtigste Abnehmer der Exporte' }, { art: 'partner', schl: 'importpartner', titel: 'Wichtigste Lieferländer' },
      { fb: 'gini' }, { fb: 'armut' }, { fb: 'schulden' },
    ] },
    { id: 'umwelt', titel: 'Mensch und Umwelt', fach: 'Integrative Geographie', frage: 'Wie nutzen und verändern die Menschen die Natur? Wie prägt die Natur ihr Leben?', zeilen: [
      { wb: 'EN.GHG.CO2.PC.CE.AR5', titel: 'CO₂-Ausstoß pro Kopf' }, { fb: 'energie' }, { wb: 'EG.FEC.RNEW.ZS', titel: 'Erneuerbare Energie am Verbrauch' },
      { balken: ['stromFossil', 'stromKern', 'stromWasser', 'stromWind', 'stromSonne', 'stromBio', 'stromErde'], farben: ['#6b7280', '#c77dff', '#4ea1ff', '#8ecae6', '#ffd166', '#80b918', '#e76f51'], titel: 'Kraftwerke: Anteile an der Leistung',
        hinweis: 'Anteile an der eingebauten Kraftwerksleistung, nicht am erzeugten Strom.' },
      { wb: 'EG.ELC.ACCS.ZS', titel: 'Menschen mit Strom' }, { wb: 'SH.H2O.BASW.ZS', titel: 'Menschen mit Trinkwasser in der Nähe' }, { wb: 'SN.ITK.DEFC.ZS', titel: 'Unterernährte Menschen' }, { wb: 'AG.YLD.CREL.KG' },
      { fb: 'feinstaub' }, { fb: 'recycling' }, { st: 'umwelt', titel: 'Umweltprobleme' }, { fb: 'welterbe' },
    ] },
  ];
  /** Farbstufen für beliebige Zahlen: höchstens 5 Klassen mit „schönen“ Grenzen. */
  function faktStufen(werte) {
    const z = Object.values(werte).map((e) => wertVon(e)).filter((v) => v && v.wert != null).map((v) => v.wert).sort((a, b) => a - b);
    const stufen = quantile(z, 5).map((s) => +s.toPrecision(6)).filter((s) => s > z[0] && s <= z[z.length - 1]);
    const st = stufen.length ? stufen : [z[z.length - 1] || 1];
    const n = st.length + 1;
    return { stufen: st, farben: Array.from({ length: n }, (_, i) => FAKTENFARBEN[n === 1 ? 0 : Math.round((i * (FAKTENFARBEN.length - 1)) / (n - 1))]) };
  }
  /** Rang eines Landes (1 = höchster Wert) und Lage zwischen 0 (kleinster) und 1 (größter Wert). */
  function faktRang(werte, iso) {
    const v = wertVon(werte[iso]); if (!v || v.wert == null) return null;
    const alle = Object.values(werte).map((e) => wertVon(e)).filter((x) => x && x.wert != null).map((x) => x.wert);
    const groesser = alle.filter((x) => x > v.wert).length, kleiner = alle.filter((x) => x < v.wert).length;
    const gleich = alle.length - groesser - kleiner; // Länder mit demselben Wert teilen sich die Mitte ihres Bereichs
    return { rang: groesser + 1, von: alle.length, lage: alle.length > 1 ? (kleiner + (gleich - 1) / 2) / (alle.length - 1) : 0.5 };
  }
  function faktQuelle(schluessel, D) {
    const [art, a] = String(schluessel).split(':'), wb = D.weltbank, fb = D.laenderfakten;
    if (art === 'wb' && wb && wb.indikatoren[a]) return { titel: wb.indikatoren[a].titel, einheit: wb.indikatoren[a].einheit, werte: wb.indikatoren[a].werte, dezimalen: undefined, von: 'wb' };
    if (art === 'fb' && fb && fb.felder[a]) return Object.assign({ von: 'fb' }, fb.felder[a]);
    return null;
  }
  /**
   * Steckbrief-Fakten eines Landes in vier Gruppen. D = Geoatlas.daten. Fehlt ein Wert, fehlt die Zeile – nichts wird geschätzt.
   * Ergebnis: [{ id, titel, fach, frage, zeilen: [{ art: 'zahl' | 'text' | 'chips' | 'laender' | 'balken', … }] }]
   */
  function landFakten(iso, D) {
    const fb = D.laenderfakten, t = (fb && fb.texte[iso]) || {}, namen = new Map(((D.laender && D.laender.laender) || []).map((l) => [l.iso, l.name]));
    const zahlZeile = (schluessel, titel) => {
      const q = faktQuelle(schluessel, D); if (!q) return null;
      const v = wertVon(q.werte[iso]); if (!v || v.wert == null) return null;
      return Object.assign({ art: 'zahl', schluessel, titel: titel || q.titel, wert: v.wert, jahr: v.jahr || null, einheit: q.einheit,
        text: `${formatZahl(v.wert, q.dezimalen)} ${kurzEinheit(q.einheit)}`.trim() }, faktRang(q.werte, iso));
    };
    return FAKTEN.map((g) => ({ id: g.id, titel: g.titel, fach: g.fach, frage: g.frage, zeilen: g.zeilen.map((z) => {
      if (z.wb) return zahlZeile('wb:' + z.wb, z.titel);
      if (z.fb) return zahlZeile('fb:' + z.fb, z.titel);
      if (z.st) return t[z.st] && t[z.st].length ? { art: 'chips', titel: z.titel, stichworte: true, chips: t[z.st].map((w) => ({ text: w, schluessel: `st:${z.st}:${w}` })) } : null;
      if (z.balken) {
        const teile = z.balken.map((k, i) => { const r = zahlZeile('fb:' + k); return r && { schluessel: r.schluessel, titel: r.titel, wert: r.wert, jahr: r.jahr, farbe: z.farben[i] }; }).filter(Boolean);
        return teile.length >= 2 ? { art: 'balken', titel: z.titel, teile, jahr: teile[0].jahr, hinweis: z.hinweis || '' } : null;
      }
      if (z.art === 'lage') {
        const k = zahlZeile('fb:kueste'); if (!k) return null;
        return t.binnenstaat || k.wert === 0 ? { art: 'text', titel: 'Lage am Meer', text: 'Binnenstaat (keine Küste)', schluessel: 'fb:kueste' } : Object.assign(k, { titel: 'Küstenlänge' });
      }
      if (z.art === 'nachbarn') return t.nachbarn ? { art: 'laender', titel: `Nachbarländer (${t.nachbarn.length})`, schluessel: 'nb:' + iso, laender: t.nachbarn.map(([i, km]) => ({ iso: i, name: namen.get(i) || i, zusatz: formatZahl(km, 0) + ' km' })) } : null;
      if (z.art === 'punkt') return t[z.schl] ? { art: 'text', titel: z.titel, text: `${t[z.schl][0]}, ${formatZahl(t[z.schl][1], 0)} m`, schluessel: z.schl === 'hoechster' ? 'fb:hoechster' : null } : null;
      if (z.art === 'einkommen') {
        const eg = D.weltbank && D.weltbank.einkommensgruppen, c = eg && eg.laender[iso];
        return c ? { art: 'text', titel: 'Einkommensgruppe (Weltbank)', text: eg.namen[c], schluessel: 'eg' } : null;
      }
      if (z.art === 'partner') {
        const p = t[z.schl]; if (!p) return null;
        const jahr = typeof p[p.length - 1] === 'number' ? p[p.length - 1] : null;
        return { art: 'laender', titel: z.titel + (jahr ? ` (${jahr})` : ''), schluessel: `hp:${z.schl}:${iso}`, laender: p.filter(Array.isArray).map(([i, pr]) => ({ iso: i, name: namen.get(i) || i, zusatz: pr + ' %' })) };
      }
      return null;
    }).filter(Boolean) })).filter((g) => g.zeilen.length);
  }
  /** Kurze Einheit für die Wertspalte: „% der Bevölkerung“ → „%“. Die volle Einheit steht in der Kartenlegende. */
  function kurzEinheit(e) {
    const s = String(e || '');
    return /^%/.test(s) ? '%' : s.replace(/^internationale \$.*/, 'int. $').replace(/^Punkte.*/, 'Punkte').replace(/ je Person und Jahr$/, ' je Person');
  }
  /**
   * Kartenebene zu einem Fakt aus dem Steckbrief (immer mit Quelle, Stand, Genauigkeit).
   * schluessel: 'wb:CODE' · 'fb:feld' · 'st:liste:Stichwort' · 'eg' (Einkommensgruppen) · 'hp:exportpartner:AUT' · 'nb:AUT' (Nachbarländer)
   */
  function faktEbene(schluessel, D) {
    const teile = String(schluessel).split(':'), art = teile[0], fb = D.laenderfakten, wb = D.weltbank;
    const namen = new Map(((D.laender && D.laender.laender) || []).map((l) => [l.iso, l.name]));
    const fbKopf = fb && { quelle: fb.quelle, stand: fb.stand, genauigkeit: fb.genauigkeit };
    if (art === 'wb') {
      const ind = wb && wb.indikatoren[teile[1]]; if (!ind) return null;
      return weltbankEbene(teile[1], Object.assign({ id: 'fakt', fakt: schluessel }, faktStufen(ind.werte)));
    }
    if (art === 'fb') {
      const f = fb && fb.felder[teile[1]]; if (!f) return null;
      return Object.assign({ id: 'fakt', fakt: schluessel, art: 'werte', titel: f.titel, einheit: f.einheit, dezimalen: f.dezimalen, werte: f.werte, inhaltstyp: 'Datenwert',
        zeit: 'je Land der Wert der Quelle (Jahr beim Wert, wenn angegeben)', hinweis: fb.hinweis }, fbKopf, faktStufen(f.werte));
    }
    if (art === 'st' && fb) {
      const liste = teile[1], wort = teile.slice(2).join(':'), titel = { klima: 'Klima', gefahren: 'Naturgefahr', rohstoffe: 'Bodenschatz oder Naturgut', umwelt: 'Umweltproblem' }[liste];
      const laender = Object.keys(fb.texte).filter((i) => (fb.texte[i][liste] || []).includes(wort));
      if (!titel || !laender.length) return null;
      return Object.assign({ id: 'fakt', fakt: schluessel, art: 'gruppen', titel: `${titel}: ${wort}`, kurz: titel, gruppen: [{ text: `„${wort}“ wird für dieses Land genannt (${laender.length} Länder)`, farbe: '#3b93b8', laender }],
        inhaltstyp: 'Quellenbehauptung', zeit: 'Archivstand der Quelle', hinweis: 'Stichwort aus dem englischen Text der Quelle. Ein Land ohne Farbe kann trotzdem betroffen sein: Dort nennt die Quelle das Stichwort nur nicht. ' + fb.hinweis }, fbKopf);
    }
    if (art === 'eg' && wb && wb.einkommensgruppen) {
      const eg = wb.einkommensgruppen, farben = { LIC: '#c73b2b', LMC: '#f9a64a', UMC: '#b5dcb9', HIC: '#2c5f9e' };
      return { id: 'fakt', fakt: schluessel, art: 'gruppen', titel: eg.titel, kurz: 'Einkommensgruppe', gruppen: Object.keys(eg.namen).map((c) => ({ text: eg.namen[c], farbe: farben[c], laender: Object.keys(eg.laender).filter((i) => eg.laender[i] === c) })),
        quelle: { name: 'Weltbank: Einkommensgruppen (Bruttonationaleinkommen pro Kopf)', url: eg.url, lizenz: 'CC BY 4.0' }, stand: wb.stand, genauigkeit: 'Einteilung ganzer Länder', inhaltstyp: 'Datenwert', zeit: 'laufendes Geschäftsjahr der Weltbank' };
    }
    if ((art === 'hp' || art === 'nb') && fb) {
      const iso = art === 'hp' ? teile[2] : teile[1], t = fb.texte[iso] || {}, liste = (art === 'hp' ? t[teile[1]] : t.nachbarn) || [];
      const eintraege = liste.filter(Array.isArray); if (!eintraege.length) return null;
      const jahr = art === 'hp' && typeof liste[liste.length - 1] === 'number' ? liste[liste.length - 1] : null, name = namen.get(iso) || iso;
      const was = art === 'nb' ? 'Nachbarländer' : teile[1] === 'exportpartner' ? 'Wichtigste Abnehmer der Exporte' : 'Wichtigste Lieferländer';
      const zusatz = new Map(eintraege.map(([i, v]) => [i, art === 'nb' ? `gemeinsame Grenze ${formatZahl(v, 0)} km` : `${v} % der ${teile[1] === 'exportpartner' ? 'Exporte' : 'Importe'}`]));
      return Object.assign({ id: 'fakt', fakt: schluessel, art: 'gruppen', titel: `${was}: ${name}${jahr ? ` (${jahr})` : ''}`, kurz: was,
        gruppen: [{ text: name, farbe: '#ffd54f', laender: [iso] }, { text: was, farbe: '#3b93b8', laender: eintraege.map(([i]) => i) }],
        info: (i) => zusatz.get(i) || (i === iso ? name : null), inhaltstyp: 'Datenwert', zeit: jahr ? 'Jahr ' + jahr : 'Archivstand der Quelle',
        hinweis: art === 'hp' ? 'Die Quelle nennt nur die fünf wichtigsten Länder. Die Karte zeigt keine Warenmengen und keine Wege.' : 'Nur Landgrenzen. Gebiete, die im Atlas kein eigenes Land sind, fehlen.' }, fbKopf);
    }
    return null;
  }

  // ---------- Export als Themendatei ----------
  /** Baut aus eigenen Einträgen eine Themendatei (JS), die in themen/ gelegt werden kann. */
  function themaAusEigenen(eintraege, meta) {
    const punkte = eintraege.filter((e) => e.art === 'punkt');
    const linien = eintraege.filter((e) => e.art === 'linie');
    const id = (meta.id || normName(meta.titel) || 'mein-thema').slice(0, 40);
    const ebenen = [];
    const gemeinsam = { quelle: { name: meta.quelle || 'eigene Einträge (Quellen je Eintrag)' }, stand: meta.stand, genauigkeit: 'von Hand gesetzt (ungefähre Lage)', inhaltstyp: 'eigene Notiz' };
    if (punkte.length) ebenen.push({ id: id + '-orte', art: 'punkte', titel: 'Orte', farbe: '#ffb74d', ...gemeinsam,
      punkte: punkte.map((p) => ({ name: p.titel, lon: p.punkte[0][0], lat: p.punkte[0][1], text: p.text || '', link: p.link || undefined, datum: p.datum || undefined, inhaltstyp: p.inhaltstyp, quelle: p.quelle || undefined })) });
    if (linien.length) ebenen.push({ id: id + '-linien', art: 'linien', titel: 'Linien und Wege', farbe: '#ff8a65', ...gemeinsam,
      linien: linien.map((l) => ({ name: l.titel, punkte: l.punkte, text: l.text || '', schematisch: true })) });
    const alleIds = ebenen.map((e) => e.id);
    const stationen = [{ titel: meta.titel, text: meta.beschreibung || '', ebenen: alleIds, ansicht: meta.ansicht }]
      .concat(punkte.map((p) => ({ titel: p.titel, text: p.text || '', ebenen: alleIds, ansicht: { lon: p.punkte[0][0], lat: p.punkte[0][1], hoehe: 150000 } })));
    const thema = { id, titel: meta.titel, untertitel: meta.untertitel || '', fach: meta.fach || 'GW', farbe: '#ffb74d', beschreibung: meta.beschreibung || '', ebenen, stationen };
    return `// Themendatei „${meta.titel}“ – erstellt im Geoatlas am ${meta.stand}.\n` +
      `// So wird sie fest eingebunden: Datei in den Ordner „themen“ legen und den Dateinamen in themen/liste.js eintragen.\n` +
      `Geoatlas.thema(${JSON.stringify(thema, (k, v) => (v === undefined ? undefined : v), 2)});\n`;
  }

  // ---------- Adressen zum Teilen (Link / QR-Code) ----------
  /** Liest den Teil hinter # : thema, station (1-basiert), schueler, loesungAus, einstiegAus (nur wenn „einstieg=aus“ dasteht), frei. */
  function leseAdresse(hash) {
    const h = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    const st = parseInt(h.get('station'), 10);
    const a = { thema: h.get('thema') || null, station: st > 0 ? st : null, frei: h.has('frei'),
      schueler: h.has('schueler'), loesungAus: h.get('loesung') === 'aus' };
    if (h.get('einstieg') === 'aus') a.einstiegAus = true;
    return a;
  }
  /** Baut den Teil hinter # (ohne Thema: Startseite bzw. „frei“). Reihenfolge fest, damit Links gleich aussehen. */
  function adressTeil(o) {
    const t = [];
    if (o.thema) { t.push('thema=' + encodeURIComponent(o.thema)); if (o.station > 0) t.push('station=' + o.station); }
    else if (o.frei) t.push('frei');
    if (o.schueler) t.push('schueler');
    if (o.loesungAus) t.push('loesung=aus');
    if (o.einstiegAus) t.push('einstieg=aus');
    return t.length ? '#' + t.join('&') : '';
  }
  /** Öffentliche Grundadresse aus der aktuellen Seite: „…/Geoatlas.html“ und „…/index.html“ werden zum Ordner gekürzt. */
  function grundAdresse(href) {
    let u; try { u = new URL(href); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    return u.origin + u.pathname.replace(/(Geoatlas|index)\.html$/i, '');
  }
  /** Teilbarer Link: Grundadresse (http/https) + Adressteil. null, wenn die Grundadresse fehlt oder ungültig ist. */
  function teilLink(basis, o) {
    const g = basis && grundAdresse(String(basis).trim().replace(/#.*$/, ''));
    return g ? g + adressTeil(o) : null;
  }

  G.kern = { INHALTSTYPEN, EBENENARTEN, ANSICHTEN, FARBREIHE, KATEGORIEFARBEN, pruefeThema, pruefeKapitel, pruefeEinstieg, EINSTIEGSARTEN, ebenenArten, quellenListe, besteTipps, schaetzWert, schaetzZahl, rueckblickZaehlung, einstiegAufraeumen, kapitelAlsThema, themaMitHeft, heftHtml, BLATTARTEN, arbeitsblattHtml, pruefeArbeitsblatt, mischFolge, mischWort, lueckenPlan, lueckenWoerter, wortKasten, wortStamm, verraet, sichtbarerText, pruefeLuecken, buchText, klasse, wertVon, legendeWerte, giltImJahr, zeitMeldung,
    imRing, imLand, landAn, hauptBox, distanzKm, weltbankEbene, bundeslandEbene, bezirkEbene, FAKTEN, landFakten, faktEbene, faktRang, faktStufen, breitenkreis, meridian, esc, textZuHtml, formatZahl, normName, leseCSV, zahl, findeSpalte, findeLand, csvZuEbene, quantile, themaAusEigenen, leseAdresse, adressTeil, grundAdresse, teilLink };
})();
