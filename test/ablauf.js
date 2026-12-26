// Ablauftests im Atlas selbst. Wird nur geladen, wenn die Adresse „?ablauftest=…“ enthält (siehe Geoatlas.html), gestartet von test/ablauf.html.
// Der Browser trennt lokale Dateien voneinander; deshalb läuft der Test hier im Rahmen und meldet Ergebnisse per postMessage.
(function () {
  'use strict';
  const suche = new URLSearchParams(location.search), teil = suche.get('ablauftest'), phase = +(suche.get('phase') || 1);
  const TEST = 'atlas2-ablauftest:';

  // ---------- Umgebung: eigener Speicher, feste Erdbeben, Fehlersammler ----------
  // Der Speicher liegt in window.name und übersteht so das Neuladen im Rahmen. Der echte Speicher wird nie angefasst.
  const inhalt = window.name.startsWith(TEST) ? JSON.parse(window.name.slice(TEST.length)) : {};
  if (teil === 'einstiegaus') inhalt['atlas2-einstellungen-v1'] = JSON.stringify({ einstiege: false });
  if (teil === 'uhr' || (teil === 'grundkarte' && phase === 1)) inhalt['atlas2-einstellungen-v1'] = JSON.stringify({ basis: 'karte' });
  const sichere = () => { window.name = TEST + JSON.stringify(inhalt); };
  Object.defineProperty(window, 'localStorage', { configurable: true, value: {
    getItem: (k) => (k in inhalt ? inhalt[k] : null), setItem: (k, v) => { inhalt[k] = String(v); sichere(); }, removeItem: (k) => { delete inhalt[k]; sichere(); } } });

  const ANZAHL = 210; // technische Testpunkte, keine echten Beben
  const G = (window.Geoatlas = window.Geoatlas || {});
  const bebenTest = () => Array.from({ length: ANZAHL }, (_, i) => ({ name: 'TESTPUNKT ' + i, lon: ((i * 37) % 360) - 180, lat: ((i * 13) % 120) - 60, text: 'Technischer Testpunkt, kein echtes Erdbeben.' }));
  G.testDaten = { erdbeben: teil === 'ausfall' ? () => { throw new Error('Test: Dienst gesperrt'); } : bebenTest };

  const konsole = [];
  addEventListener('error', (e) => { if (e.message) konsole.push(e.message); });
  addEventListener('unhandledrejection', (e) => konsole.push('Promise: ' + (e.reason && e.reason.message || e.reason)));
  const alt = console.error; console.error = (...a) => { konsole.push(a.map(String).join(' ').slice(0, 200)); alt.apply(console, a); };

  // ---------- Hilfen ----------
  const ergebnisse = [];
  const pruefe = (name, ist, soll) => { const a = JSON.stringify(ist), b = JSON.stringify(soll === undefined ? true : soll); ergebnisse.push({ name, fehler: a === b ? null : `${a} statt ${b}` }); };
  const warte = (ms) => new Promise((r) => setTimeout(r, ms));
  const bis = async (f, ms) => { const ende = Date.now() + (ms || 10000); while (!f()) { if (Date.now() > ende) return false; await warte(30); } return true; };
  const q = (s) => document.querySelector(s), alle = (s) => [...document.querySelectorAll(s)];
  const kopf = () => (q('#station .st-nr') || {}).textContent || '';
  const titel = () => (q('#station h2') || {}).textContent || '';
  const tippe = (s) => { const el = q(s); if (!el) throw new Error('Element fehlt: ' + s); el.click(); };
  const taste = (key) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  const sichtbar = (el) => { if (!el) return false; const r = el.getBoundingClientRect(), k = q('#station').getBoundingClientRect(); return r.height > 0 && r.top >= k.top - 1 && r.bottom <= k.bottom + 1 && r.bottom <= innerHeight && q('#station').contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); };
  /** [gerade sichtbare, gespeicherte] Grundkarte */
  const karten = () => [(q('[data-basis].aktiv') || { dataset: {} }).dataset.basis, JSON.parse(inhalt['atlas2-einstellungen-v1']).basis];
  const punkte = () => { const z = G.ebenen.get('erdbeben'); if (!z || !z.quelle) return null; const l = z.quelle.entities.values; return [l.filter((e) => e.show).length, l.length]; };
  const mitEinstieg = () => G.kapitelListe.filter((k) => k.einstieg);
  const LOESEN = '.es-loesen, .es-auf, .es-ganz, #station .st-loesung';
  /** Seite neu laden (nächste Phase) – vorher die bisherigen Ergebnisse melden. */
  const neuLaden = (hash) => { melde(false); location.href = `?ablauftest=${teil}&phase=${phase + 1}${hash || ''}`; return new Promise(() => {}); };
  function melde(fertig) { parent.postMessage({ ablauf: true, ergebnisse: ergebnisse.splice(0), fertig }, '*'); }

  const TEILE = {
    async erdbeben() {
      G.oeffneThema('k1-erdbeben');
      pruefe('Schätzen geht ohne Tastatur: drei Zahlen zum Antippen', alle('.es-auswahl button').map((b) => b.dataset.z), ['5', '50', '500']);
      tippe('[data-z="500"]');
      let zuFrueh = 0, lauf = true;
      const zahlDa = () => /^\d+/.test(q('.es-ergebnis').textContent.trim());
      const jedesBild = () => { if (!lauf) return; const p = punkte(); if (p && p[0] && !zahlDa()) zuFrueh = Math.max(zuFrueh, p[0]); requestAnimationFrame(jedesBild); };
      const dazu = G.viewer.dataSources.dataSourceAdded.addEventListener((_, ds) => { if (ds.name === 'erdbeben') zuFrueh = Math.max(zuFrueh, ds.entities.values.filter((e) => e.show).length); });
      jedesBild(); tippe('.es-loesen');
      pruefe('Die Zählung beginnt', await bis(zahlDa, 5000));
      lauf = false; dazu();
      pruefe('Vor der ersten Zahl ist kein Punkt sichtbar', zuFrueh, 0);
      await warte(2000);
      pruefe('Nach 2 Sekunden läuft die Animation noch', punkte()[0] < ANZAHL);
      tippe('.st-weiter');
      pruefe('„Weiter“ mitten in der Animation: Schritt 2 zeigt alle Punkte', [titel(), punkte()], ['Fällt euch etwas auf?', [ANZAHL, ANZAHL]]);
      tippe('.st-zurueck'); tippe('.st-weiter');
      await bis(() => punkte(), 3000);
      pruefe('„Zurück“ und wieder „Weiter“: alle Punkte', punkte(), [ANZAHL, ANZAHL]);
      G.zeigeEinstieg(0); tippe('.es-loesen'); await bis(() => punkte() && zahlDa()); await warte(500); tippe('.es-ueber');
      pruefe('„Überspringen“ mitten in der Animation führt zu Station 1', /^Station 1 /.test(kopf()));
      G.zeigeStation(1); await bis(() => punkte(), 3000);
      pruefe('Station 2 zeigt danach alle Punkte', punkte(), [ANZAHL, ANZAHL]);
      G.zeigeEinstieg(0); tippe('.es-loesen');
      await bis(() => /Am nächsten/.test(q('.es-ergebnis').textContent), 60000);
      pruefe('Am Ende steht die Zahl der Punkte, alle sind sichtbar', [q('.es-ergebnis strong').textContent, punkte()], [ANZAHL + ' Erdbeben', [ANZAHL, ANZAHL]]);
    },
    async ausfall() {
      G.oeffneThema('k1-erdbeben'); const beginn = Date.now(); tippe('.es-loesen');
      await bis(() => /nicht erreichbar/.test(q('.es-ergebnis').textContent), 20000);
      pruefe('Hinweis nach höchstens 3 Sekunden', Date.now() - beginn <= 3000);
      tippe('.st-weiter');
      pruefe('„Weiter“ überspringt den Schritt ohne Daten und führt zu Station 1', /^Station 1 /.test(kopf()));
      G.oeffneThema('k1-erdbeben'); tippe('.st-weiter'); await bis(() => !q('.es-ausfall').hidden, 3000);
      pruefe('Ohne „Auflösen“ weitergegangen: Schritt 2 sagt, dass die Daten fehlen', [titel(), q('.es-ausfall').hidden], ['Fällt euch etwas auf?', false]);
      tippe('.st-weiter'); pruefe('Danach folgt Station 1', /^Station 1 /.test(kopf()));
    },
    async abstimmung() {
      const letzte = () => { G.zeigeStation(99); return titel(); };
      if (phase === 1) {
        G.oeffneThema('k4-europa'); G.zeigeEinstieg(2);
        pruefe('Vor der Abstimmung gibt es nichts zu löschen', q('.es-loeschen').hidden);
        tippe('.es-aussage[data-i="0"] [data-w="1"]'); tippe('.es-aussage[data-i="1"] [data-w="0"]'); // beide falsch vermutet
        pruefe('Gewählte Antwort ist gekennzeichnet', alle('.es-aussage [aria-pressed="true"]').length, 2);
        pruefe('„Ins Heft“: zuerst die Auflösung, die Heftseite geht nicht von selbst auf', [letzte(), q('#heft').hidden], ['Ins Heft', true]);
        pruefe('Knopf zur Heftseite ist ohne Rollen sichtbar', sichtbar(q('.st-heft')));
        tippe('.es-auf');
        pruefe('… auch nach dem Auflösen', sichtbar(q('.st-heft')));
        pruefe('Gezählt werden nur abgegebene Antworten', q('.es-treffer').textContent, '0 von 2 Vermutungen richtig (2 Aussagen ohne Vermutung).');
        const farbe = (el) => getComputedStyle(el).color, normal = farbe(q('#station h2'));
        pruefe('Kein „Stimmt“-Satz ist gefärbt', alle('.es-erklaerung').every((p) => farbe(p) === normal && farbe(p.querySelector('b')) === normal));
        pruefe('Zeichen nur bei beantworteten Aussagen', alle('.es-zeichen').map((x) => x.textContent), ['✗ anders vermutet', '✗ anders vermutet']);
        tippe('.st-heft'); pruefe('Heftseite öffnet sich', q('#heft').hidden, false);
        return neuLaden('#thema=k4-europa');
      }
      G.zeigeEinstieg(2);
      pruefe('Nach dem Neuladen ist die Abstimmung noch da', alle('.es-aussage [aria-pressed="true"]').map((b) => b.dataset.w), ['1', '0']);
      letzte(); pruefe('… und bei „Ins Heft“ aufgelöst', !!q('.es-treffer'));
      G.zeigeEinstieg(2); tippe('.es-loeschen');
      pruefe('„Abstimmung löschen“ entfernt sie', [alle('.es-aussage [aria-pressed="true"]').length, inhalt['atlas2-einstieg-v1']], [0, '{}']);
      pruefe('Nur Speichernamen mit atlas2-', Object.keys(inhalt).filter((k) => !k.startsWith('atlas2-')), []);
    },
    async loesungaus() {
      pruefe('Schüleransicht ist an', document.body.classList.contains('schueler'));
      for (const k of mitEinstieg()) {
        G.oeffneThema(k.id); let gefunden = [], schritte = 0;
        while (/^Einstieg/.test(kopf()) && schritte++ < 6) { gefunden.push(...alle(LOESEN).map((x) => titel() + ': ' + x.className)); tippe('.st-weiter'); }
        const aussagen = k.einstieg.schritte.findIndex((s) => s.aussagen);
        if (aussagen >= 0) { G.zeigeEinstieg(aussagen); tippe('.es-aussage button'); }
        G.zeigeStation(99); gefunden.push(...alle(LOESEN).map((x) => 'Rückblick: ' + x.className));
        pruefe(`„${k.titel}“: keine Auflösung in Einstieg und Rückblick`, gefunden, []);
        if (aussagen >= 0) pruefe(`„${k.titel}“: Rückblick verweist auf die Lehrperson`, /Lehrerin oder deinem Lehrer/.test(q('.es-rueck').textContent) && !q('.es-erklaerung'));
      }
      G.oeffneThema('k4-europa');
      pruefe('Das Rätsel wird auch durch „Weiter“ nicht verraten', (tippe('.st-weiter'), titel()), 'Stimmt das?');
    },
    async links() {
      const erwartet = [['Ohne station und ohne einstieg=aus: Einstieg', /^Einstieg/, '#thema=k4-europa&station=2'], ['Mit station=2: genau Station 2', /^Station 2 /, '#thema=k4-europa&schueler&loesung=aus&einstieg=aus'],
        ['Schüler-Link mit einstieg=aus: Station 1', /^Station 1 /, '#thema=naturgefahren&station=2'], ['Thema mit station=2', /^Station 2 /, '']][phase - 1];
      pruefe(erwartet[0], erwartet[1].test(kopf()));
      if (phase === 1) {
        pruefe('Station aus dem Link: gleiche Überschrift wie im Kapitel', (G.oeffneThema('k4-europa', 2), titel()), G.kapitelListe.find((k) => k.id === 'k4-europa').stationen[2].titel);
        tippe('#btn-teilen'); const f = q('.dialog.teilen').elements; f.adresse.value = 'https://example.org/atlas/'; f.ziel.value = 'thema'; f.ziel.dispatchEvent(new Event('input', { bubbles: true }));
        pruefe('Teilen: voreingestellter Schüler-Link beginnt ohne Einstieg', f.link.value, 'https://example.org/atlas/#thema=k4-europa&schueler&loesung=aus&einstieg=aus');
        f.einstieg.click(); pruefe('Teilen: mit Häkchen enthält der Link den Einstieg', f.link.value, 'https://example.org/atlas/#thema=k4-europa&schueler&loesung=aus');
      }
      if (phase === 3) pruefe('„Zurück“ führt dort nicht in den Einstieg', q('.st-zurueck').disabled);
      if (erwartet[2]) return neuLaden(erwartet[2]);
    },
    async einstiegaus() {
      for (const k of mitEinstieg()) { G.oeffneThema(k.id); pruefe(`„${k.titel}“ beginnt mit Station 1, „Zurück“ ist aus`, [/^Station 1 /.test(kopf()), q('.st-zurueck').disabled], [true, true]); }
    },
    async uhr() {
      G.oeffneThema('k2-energie'); tippe('.es-start'); const vorher = titel(), rest = () => +q('.es-uhr b').textContent; await warte(1300); const stand = rest(); taste(' '); const nachEinem = titel(); await warte(1500);
      pruefe('Ein Druck auf die Leertaste lässt die Uhr weiterlaufen', [nachEinem === vorher, rest() < stand], [true, true]);
      await warte(1000); taste(' '); taste(' '); pruefe('Zwei Drücke kurz nacheinander gehen weiter', titel(), 'Was seht ihr hier?');
      G.starteQuiz({ titel: 'Test', laender: ['AUT', 'DEU'] }); taste('ArrowRight'); taste(' ');
      pruefe('Im Quiz blättern die Tasten nicht', [titel(), q('#quizleiste').hidden, q('#station').hidden], ['Was seht ihr hier?', false, true]);
      taste('Escape');
      G.oeffneThema('k4-europa'); const k = G.kapitelListe.find((x) => x.id === 'k4-europa');
      pruefe('Im Rätsel steht der Kapiteltitel nicht in der Kopfleiste; Satellit sichtbar, eigene Wahl gespeichert', [q('#thema-titel').textContent, ...karten()], ['4. Kl. · Kap. 4', 'satellit', 'karte']);
      while (/^Einstieg/.test(kopf())) tippe('.st-weiter');
      G.zeigeStation(1);
      pruefe('Danach gelten wieder Titel und eigene Grundkarte', [q('#thema-titel').textContent.includes(k.titel), ...karten()], [true, 'karte', 'karte']);
    },
    async quiz() {
      const def = { titel: 'Test', laender: ['AUT', 'DEU', 'ITA', 'FRA'] }, info = () => (q('.qz-info') || {}).textContent || '', frage = () => +(/Frage (\d+)/.exec(info()) || [])[1];
      const karte = () => [q('#quizleiste').hidden, q('#station').hidden, q('#station-zeigen').hidden];
      G.oeffneThema('k3-bundeslaender', 1);
      G.starteQuiz(def); tippe('.qz-weiter'); tippe('.qz-weiter'); await warte(3000);
      pruefe('Zweimal „Auflösen“ überspringt keine Frage', frage(), 2);
      tippe('.qz-weiter'); tippe('.qz-ende'); G.starteQuiz(def); await warte(3000);
      pruefe('Nach Beenden und Neustart bleibt Frage 1 stehen', frage(), 1);
      tippe('.qz-ende'); pruefe('Offene Karte ist nach dem Quiz wieder da', karte(), [true, false, true]);
      tippe('.st-zu'); G.starteQuiz(def); pruefe('Im Quiz ist die Karte frei', karte(), [false, true, true]);
      tippe('.qz-ende'); pruefe('Ausgeblendete Karte: Knopf „Station zeigen“ ist nach dem Quiz wieder da', karte(), [true, true, false]);
      tippe('#station-zeigen'); pruefe('Der Knopf holt die Station zurück', [karte(), titel()], [[true, false, true], 'Neun Bundesländer']);
    },
    async grundkarte() {
      if (phase === 2) { pruefe('Nach dem Neuladen gilt die eigene Grundkarte', karten(), ['relief', 'relief']); return; }
      pruefe('Eigene Wahl: Landkarte', karten(), ['karte', 'karte']);
      G.oeffneThema('k4-staedte'); const nr = G.kapitelListe.find((k) => k.id === 'k4-staedte').stationen.findIndex((s) => s.grundkarte);
      G.zeigeStation(nr); pruefe('Station zeigt Satellit, gespeichert bleibt die eigene Wahl', karten(), ['satellit', 'karte']);
      G.zeigeStation(nr + 1); pruefe('Nächste Station: wieder die eigene Wahl', karten(), ['karte', 'karte']);
      G.zeigeStation(nr); tippe('[data-basis="relief"]'); G.zeigeStation(nr + 1); pruefe('Auf der Station selbst gewählt: bleibt', karten(), ['relief', 'relief']);
      G.oeffneThema('k3-staat-unternehmen', 2); pruefe('Station zeigt Landkarte', karten(), ['karte', 'relief']);
      G.starteQuiz({ titel: 'Test', laender: ['AUT', 'DEU'] }); pruefe('Quiz auf dieser Station: Satellit', karten(), ['satellit', 'relief']);
      tippe('.qz-ende'); pruefe('Nach dem Quiz: Landkarte der Station', karten(), ['karte', 'relief']);
      G.starteQuiz({ titel: 'Test', laender: ['AUT', 'DEU'] }); G.oeffneThema('k3-vielfalt', 0); pruefe('Anderes Kapitel aus dem Quiz heraus: eigene Wahl', karten(), ['relief', 'relief']);
      G.oeffneThema('k3-staat-unternehmen', 2); return neuLaden();
    },
    async einstiege() {
      for (const k of mitEinstieg()) {
        const n = k.einstieg.schritte.length, t = k.einstieg.schritte.map((s) => s.titel);
        G.oeffneThema(k.id); const hin = [titel()]; for (let i = 1; i < n; i++) { tippe('.st-weiter'); hin.push(titel()); }
        const her = [titel()]; for (let i = 1; i < n; i++) { tippe('.st-zurueck'); her.push(titel()); }
        pruefe(`„${k.titel}“: vor und zurück`, [hin, her.reverse()], [t, t]);
        for (let i = 0; i < n; i++) tippe('.st-weiter');
        const zuEnde = kopf(); tippe('.st-zurueck'); const letzter = titel(); G.zeigeEinstieg(0); tippe('.es-ueber');
        pruefe(`„${k.titel}“: „Zum Kapitel“, „Zurück“ und „Überspringen“`, [/^Station 1 /.test(zuEnde), letzter, /^Station 1 /.test(kopf())], [true, t[n - 1], true]);
        pruefe(`„${k.titel}“: Ebenen-Leiste ist danach offen`, q('#seite').classList.contains('offen'));
      }
      G.oeffneThema(mitEinstieg()[0].id); tippe('.st-zu'); const weg = q('#station').hidden; tippe('#station-zeigen');
      pruefe('Einstiegskarte lässt sich aus- und einblenden', [weg, q('#station').hidden, /^Einstieg/.test(kopf())], [true, false, true]);
      const wert = async (id) => { G.oeffneThema(id); const i = G.kapitelListe.find((k) => k.id === id).einstieg.schritte.findIndex((s) => s.schaetzen && s.schaetzen.ausEbene); G.zeigeEinstieg(i); tippe('.es-loesen'); return q('.es-ergebnis strong').textContent; };
      for (const k of mitEinstieg().filter((x) => x.einstieg.schritte.some((s) => s.schaetzen && s.schaetzen.ausEbene))) {
        const s = k.einstieg.schritte.find((x) => x.schaetzen && x.schaetzen.ausEbene).schaetzen, text = await wert(k.id), e = G.ebenen.get(s.ausEbene).def;
        pruefe(`„${k.titel}“: Anzeige stimmt mit der Ebene überein`, text, G.kern.formatZahl(G.kern.wertVon(e.werte[s.land]).wert, e.dezimalen) + ' ' + (s.einheit || e.einheit));
      }
    },
    async karten() {
      tippe('#btn-start'); if (q('#start').hidden) tippe('#btn-start');
      tippe('[data-reiter="alle"]');
      const karten = () => alle('.tk.karte'); pruefe('12 Themen-Karten mit „Heftseite“', karten().filter((k) => k.querySelector('[data-heft]')).length, 12);
      for (let i = 0; i < 12; i++) {
        const k = karten()[i], name = k.querySelector('b').textContent, zahl = +k.querySelector('.tk-fuss').textContent.match(/\d+/)[0];
        k.querySelector('[data-heft]').click(); const offen = !q('#heft').hidden, n = +kopf().match(/von (\d+)/)[1];
        pruefe(`„${name}“: Heftseite mit einem Tipp, Stationszahl stimmt`, [offen, zahl], [true, n]);
        q('.heft-zu').click(); tippe('#btn-start');
      }
      tippe('[data-reiter="unterricht"]');
      for (const kl of [1, 2, 3, 4]) {
        tippe(`[data-klasse="${kl}"]`);
        const falsch = alle('.kk').filter((k) => { const t = G.kapitelListe.find((x) => x.id === k.querySelector('[data-heft]').dataset.heft); return +(k.querySelector('.kk-umfang').textContent.match(/\d+/) || [])[0] !== t.stationen.length + 1; });
        pruefe(`${kl}. Klasse: jede Kapitel-Karte nennt die Zahl der Stationen`, falsch.length, 0);
      }
      // Thema benutzt den Einstieg eines Kapitels mit
      const vorlage = G.themen.find((t) => t.id === 'naturgefahren'); vorlage.einstiegVon = 'k1-erdbeben'; G.oeffneThema('naturgefahren');
      pruefe('einstiegVon: Thema öffnet den Einstieg des Kapitels', titel(), 'Bebt die Erde gerade?');
      G.oeffneThema('naturgefahren', 1); pruefe('… Stationsnummern bleiben gleich', titel(), vorlage.stationen[1].titel); delete vorlage.einstiegVon;
    },
    async breite() {
      const breit = [], el = q('#station'), miss = (wo) => { if (el.scrollWidth > el.clientWidth) breit.push(`${wo}: ${el.scrollWidth} > ${el.clientWidth}`); };
      const uneben = [];
      for (const k of mitEinstieg()) {
        G.oeffneThema(k.id); k.einstieg.schritte.forEach((s, i) => { G.zeigeEinstieg(i); miss(`${k.id} Einstieg ${i + 1}`); alle('.es-aussage').forEach((a) => { const [x, y] = [...a.querySelectorAll('button')].map((b) => b.getBoundingClientRect()); if (Math.abs(x.top - y.top) > 1) uneben.push(k.id); }); });
      }
      for (const k of G.kapitelListe.filter((x) => x.klasse === 1 || x.klasse === 4)) { G.oeffneThema(k.id, 0); for (let i = 0; i <= k.stationen.length; i++) { G.zeigeStation(i); miss(`${k.id} Station ${i + 1}`); } }
      pruefe('Einstiege und Stationen passen in die Breite', breit, []);
      pruefe('Abstimmungsknöpfe stehen nebeneinander', uneben, []);
      G.oeffneThema('k4-europa'); G.zeigeEinstieg(2); tippe('.es-aussage button'); G.zeigeStation(99);
      const vorher = sichtbar(q('.st-heft')); tippe('.es-auf'); pruefe('„Ins Heft“: Knopf zur Heftseite sichtbar, vor und nach „Auflösen“', [vorher, sichtbar(q('.st-heft'))], [true, true]);
    },
    async steckbrief() {
      if (!G._geoeffnet) G.oeffneThema(G.themen[0].id, 0);
      const gruppe = (g) => q(`.ik-gruppe[data-g="${g}"]`), fakt = () => (G.ebenen.get('fakt') || { def: {} }).def.fakt || null;
      G.zeigeLandInfo('BRA');
      pruefe('Steckbrief Brasilien: vier Aufklappbereiche unter den Grunddaten', alle('.ik-gruppe summary b').map((b) => b.textContent), ['Naturraum', 'Bevölkerung und Gesellschaft', 'Wirtschaft', 'Mensch und Umwelt']);
      pruefe('Die Bereiche sind zuerst zugeklappt', alle('.ik-gruppe[open]').length, 0);
      gruppe('natur').open = true; await warte(100);
      pruefe('Aufgeklappt: mindestens 8 Angaben, jede Zahl mit Rang', [alle('.ik-gruppe[data-g="natur"] .fk-zeile').length >= 8, alle('.ik-gruppe[data-g="natur"] .fk-lage').length > 2], [true, true]);
      tippe('[data-fakt="fb:wald"]'); await warte(200);
      pruefe('„Karte“ bei Wald: Ebene liegt am Globus, Knopf ist gedrückt, Bereich bleibt offen', [fakt(), q('[data-fakt="fb:wald"]').getAttribute('aria-pressed'), gruppe('natur').open], ['fb:wald', 'true', true]);
      pruefe('Die Karte nennt Quelle, Stand und Genauigkeit', ['quelle', 'stand', 'genauigkeit'].filter((k) => !G.ebenen.get('fakt').def[k]), []);
      G.zeigeLandInfo('AUT');
      pruefe('Anderes Land antippen: Karte bleibt zum Vergleichen, Bereich bleibt offen', [fakt(), gruppe('natur').open, q('#info').dataset.iso], ['fb:wald', true, 'AUT']);
      tippe('[data-fakt="nb:AUT"]'); await warte(200);
      pruefe('Eine zweite Karte ersetzt die erste (Nachbarländer)', [fakt(), alle('[data-fakt][aria-pressed="true"]').length], ['nb:AUT', 1]);
      tippe('.ik-gruppe[data-g="natur"] .fk-land[data-land="CHE"]'); await warte(100);
      pruefe('Tipp auf ein Nachbarland öffnet dessen Steckbrief', q('#info').dataset.iso, 'CHE');
      G.zeigeLandInfo('AUT'); tippe('[data-fakt="nb:AUT"]'); await warte(100);
      pruefe('Zweiter Tipp auf denselben Knopf blendet die Karte wieder aus', [fakt(), G.ebenen.has('fakt')], [null, false]);
      const stichwort = q('.ik-gruppe[data-g="natur"] .fk-chips [data-fakt^="st:"]'); stichwort.click(); await warte(200);
      pruefe('Stichwort antippen: Karte aller Länder mit diesem Stichwort', (fakt() || '').startsWith('st:'), true);
      const alleKnoepfe = [...new Set(alle('[data-fakt]').map((b) => b.dataset.fakt))], ohne = [];
      for (const k of alleKnoepfe) { G.zeigeFakt(k); if (fakt() !== k) ohne.push(k); }
      pruefe(`Jeder Karten-Knopf im Steckbrief Österreich zeichnet eine Karte (${alleKnoepfe.length})`, [alleKnoepfe.length > 50, ohne], [true, []]);
      G.zeigeFakt(fakt()); G.zeigeLandInfo('XXX');
      pruefe('Unbekanntes Kürzel: kein Fehler, Steckbrief bleibt', q('#info').dataset.iso, 'AUT');
    },
    async blatt() {
      tippe('#btn-start'); if (q('#start').hidden) tippe('#btn-start');
      for (const [reiter, soll] of [['alle', 12]]) { tippe(`[data-reiter="${reiter}"]`); pruefe(`${soll} Themen-Karten mit „Arbeitsblatt“`, alle('.tk.karte [data-blatt]').length, soll); }
      tippe('.tk.karte [data-blatt]');
      pruefe('Ein Tipp auf „Arbeitsblatt“ öffnet das Blatt, nicht die Heftseite', [q('#heft').hidden, alle('.ab-aufgabe').length >= 4, !!q('.luecke')], [false, true, false]);
      pruefe('Arbeitsblatt hat Kopf mit Name und Datum', /Name/.test(q('#heft').textContent) && /Datum/.test(q('#heft').textContent));
      tippe('.heft-zu');
      G.oeffneThema('k3-bundeslaender', 99); tippe('.st-heft'); tippe('[data-art="blatt"]');
      pruefe('Buchstabensalat: fünf gemischte Wörter, keines lesbar, keine Lösung am Blatt', [alle('.ab-salat').length, alle('.ab-salat').filter((z) => ['BREGENZ', 'INNSBRUCK', 'EISENSTADT', 'LINZ', 'GRAZ'].includes(z.textContent.replace(/\s/g, ''))).length, !!q('.ab-loesung')], [5, 0, false]);
      tippe('[data-art="loesung"]');
      pruefe('Lösung zum Arbeitsblatt nennt die Wörter', alle('.ab-raetsel .ab-loesung').map((z) => z.textContent), ['Bregenz', 'Innsbruck', 'Eisenstadt', 'Linz', 'Graz']);
      tippe('.heft-zu');
    },
    async alle() {
      const von = +suche.get('von'), liste = [...G.kapitelListe, ...G.themen].slice(von, von + 12); let stationen = 0, schritte = 0;
      pruefe('48 Kapitel und Themen geladen', G.kapitelListe.length + G.themen.length, 48);
      for (const t of liste) {
        const mangel = [], n = t.stationen.length + 1; G.oeffneThema(t.id, 0);
        for (let i = 0; i < n; i++) {
          G.zeigeStation(i); stationen++; await warte(20);
          if (!kopf().startsWith(`Station ${i + 1} von ${n}`)) mangel.push(`Station ${i + 1}: „${kopf()}“`);
          if (titel() !== (t.stationen[i] || { titel: 'Ins Heft' }).titel) mangel.push(`Station ${i + 1}: Titel „${titel()}“`);
        }
        if (q('#heft').hidden) mangel.push('Heftseite geht nicht auf');
        else {
          tippe('[data-art="luecken"]'); const l = alle('.luecke').length; if (l < 5 || l > 12) mangel.push(l + ' Lücken');
          tippe('[data-art="loesung"]'); if (alle('.luecke.voll').length !== l) mangel.push('Lösungsblatt unvollständig');
          tippe('[data-art="text"]'); if (q('.luecke')) mangel.push('Lücken in der Fassung „Text“'); tippe('.heft-zu');
        }
        G.zeigeStation(n - 1); tippe('.st-heft');
        if (!q('[data-art="blatt"]')) mangel.push('Knopf „Arbeitsblatt“ fehlt');
        else {
          tippe('[data-art="blatt"]'); const auf = alle('.ab-aufgabe').length; if (auf < 4 || auf > 7) mangel.push(auf + ' Aufgaben am Arbeitsblatt');
          if (q('.ab-loesung')) mangel.push('Arbeitsblatt zeigt Lösungen');
          tippe('[data-art="loesung"]'); if (!q('.ab-loesung') || alle('.ab-aufgabe').length !== auf) mangel.push('Lösungsblatt zum Arbeitsblatt unvollständig');
          tippe('[data-art="text"]'); if (q('.ab-aufgabe')) mangel.push('Heftseite zeigt Aufgaben des Arbeitsblatts'); tippe('.heft-zu');
        }
        if (t.einstieg) t.einstieg.schritte.forEach((s, i) => { G.zeigeEinstieg(i); schritte++; if (titel() !== s.titel) mangel.push('Einstieg ' + (i + 1)); });
        pruefe(`„${t.titel}“: ${n} Stationen, Heftseite in drei Fassungen, Arbeitsblatt mit Lösung${t.einstieg ? ', ' + t.einstieg.schritte.length + ' Einstiegsschritte' : ''}`, mangel, []);
      }
      console.log(`Durchlauf ab ${von}: ${liste.length} Kapitel/Themen, ${stationen} Stationen, ${schritte} Einstiegsschritte`);
    },
  };

  (async () => {
    try {
      if (!(await bis(() => G._bereit || (document.readyState === 'complete' && !window.Cesium), 60000)) || !window.Cesium) throw new Error('Der Atlas startet nicht (Internet für die Globus-Bibliothek nötig)');
      await warte(300);
      if (!TEILE[teil]) throw new Error('Unbekannter Teil „' + teil + '“');
      await TEILE[teil]();
    } catch (e) { ergebnisse.push({ name: 'Ablauf läuft durch', fehler: e.message }); }
    await warte(200);
    pruefe('Konsole ohne Fehler', konsole, []);
    melde(true);
  })();
})();
