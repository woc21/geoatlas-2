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
    const p = pruefeThema(Object.assign({}, k, { stationen: [] }));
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
    if (k.einstieg) { const pe = pruefeEinstieg(k.einstieg); fehler.push(...pe.fehler); warnungen.push(...pe.warnungen); }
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
  // ---------- Einstieg (Unterrichtsbeginn, 3–5 Minuten, überspringbar) ----------
  const EINSTIEGSARTEN = ['Rätselbild', 'Schätzfrage', 'Schlagzeile', 'Behauptung', 'Geschichte'];
  /** Prüft einen Einstieg. Zahlen brauchen eine Quelle, Bilder Urheber und Lizenz, Aussagen eine Erklärung. */
  function pruefeEinstieg(e) {
    const fehler = [], warnungen = [];
    if (!e || !Array.isArray(e.schritte) || !e.schritte.length) return { fehler: ['einstieg.schritte fehlen'], warnungen };
    if (!EINSTIEGSARTEN.includes(e.art)) fehler.push('einstieg.art unbekannt (erlaubt: ' + EINSTIEGSARTEN.join(', ') + ')');
    if (!e.dauer) warnungen.push('einstieg.dauer fehlt');
    if (!e.lehrer) warnungen.push('einstieg.lehrer fehlt (Hinweis für die Lehrperson)');
    e.schritte.forEach((s, i) => {
      const wo = `Einstieg, Schritt ${i + 1}`;
      if (!s.titel) fehler.push(wo + ': titel fehlt');
      if (typeof s.ansicht === 'string' && !ANSICHTEN[s.ansicht]) warnungen.push(`${wo}: unbekannte ansicht „${s.ansicht}“`);
      if (s.schaetzen && !s.schaetzen.live && (typeof s.schaetzen.wert !== 'number' || !s.schaetzen.quelle)) fehler.push(wo + ': schaetzen braucht live (Ebenen-id) oder wert mit quelle');
      if (s.aussagen && !s.aussagen.every((a) => a.text && typeof a.stimmt === 'boolean' && a.erklaerung)) fehler.push(wo + ': jede Aussage braucht text, stimmt (true/false) und erklaerung');
      if (s.bild && !(s.bild.datei && s.bild.alt && s.bild.urheber && s.bild.lizenz && s.bild.quelle)) fehler.push(wo + ': bild braucht datei, alt, urheber, lizenz und quelle');
    });
    return { fehler, warnungen };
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
  /** Wörter, die im Lückentext fehlen: alles Fettgedruckte im Merktext und die Begriffe; alphabetisch, ohne Doppelte. */
  function lueckenWoerter(h) {
    const w = [...String((h && h.merktext) || '').matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1].trim()).concat(((h && h.begriffe) || []).map(([b]) => b));
    return [...new Set(w)].sort((a, b) => a.localeCompare(b, 'de'));
  }
  /** Macht aus fertigem Heft-HTML einen Lückentext bzw. das Lösungsblatt dazu. */
  function mitLuecken(html, tag, loesung) {
    return html.replace(new RegExp(`<${tag}>(.+?)</${tag}>`, 'g'), (_, w) => loesung ? `<span class="luecke voll">${w}</span>`
      : `<span class="luecke" style="min-width:${Math.max(4, Math.round(w.replace(/&[^;]+;/g, 'x').length * 0.85))}em"></span>`);
  }
  /** Heftseite als HTML. art: 'text' (Abschreib-Seite) | 'luecken' | 'loesung'. Alle Texte über textZuHtml/esc – kein eingeschleustes HTML. */
  function heftHtml(k, art) {
    const h = k.heft || {};
    if (art === 'luecken' || art === 'loesung') {
      const l = art === 'loesung', woerter = lueckenWoerter(h);
      return heftHtml(Object.assign({}, k, { heft: Object.assign({}, h, { ueberschrift: (h.ueberschrift || k.titel) + (l ? ' – Lösung' : '') }) }))
        .replace(/<div class="heft-merk">[\s\S]*?<\/div>/, (m) => (woerter.length ? `<div class="heft-woerter"><b>Setze ein:</b> ${woerter.map(esc).join(' · ')}</div>` : '') + mitLuecken(m, 'strong', l))
        .replace(/<ul class="heft-begriffe">[\s\S]*?<\/ul>/, (m) => mitLuecken(m, 'b', l))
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
  /** Liest den Teil hinter # : thema, station (1-basiert), schueler, loesungAus, frei. */
  function leseAdresse(hash) {
    const h = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    const st = parseInt(h.get('station'), 10);
    return { thema: h.get('thema') || null, station: st > 0 ? st : null, frei: h.has('frei'),
      schueler: h.has('schueler'), loesungAus: h.get('loesung') === 'aus' };
  }
  /** Baut den Teil hinter # (ohne Thema: Startseite bzw. „frei“). Reihenfolge fest, damit Links gleich aussehen. */
  function adressTeil(o) {
    const t = [];
    if (o.thema) { t.push('thema=' + encodeURIComponent(o.thema)); if (o.station > 0) t.push('station=' + o.station); }
    else if (o.frei) t.push('frei');
    if (o.schueler) t.push('schueler');
    if (o.loesungAus) t.push('loesung=aus');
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

  G.kern = { INHALTSTYPEN, EBENENARTEN, ANSICHTEN, FARBREIHE, KATEGORIEFARBEN, pruefeThema, pruefeKapitel, pruefeEinstieg, EINSTIEGSARTEN, besteTipps, kapitelAlsThema, themaMitHeft, heftHtml, lueckenWoerter, buchText, klasse, wertVon, legendeWerte, giltImJahr, zeitMeldung,
    imRing, imLand, landAn, hauptBox, distanzKm, weltbankEbene, bundeslandEbene, bezirkEbene, breitenkreis, meridian, esc, textZuHtml, formatZahl, normName, leseCSV, zahl, findeSpalte, findeLand, csvZuEbene, quantile, themaAusEigenen, leseAdresse, adressTeil, grundAdresse, teilLink };
})();
