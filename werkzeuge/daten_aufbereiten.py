#!/usr/bin/env python3
"""Lädt die mitgelieferten Grunddaten neu und schreibt sie als JS-Dateien nach daten/.

Aufruf (im Ordner Geoatlas, Internet nötig):   python3 werkzeuge/daten_aufbereiten.py

Warum JS statt JSON? Geoatlas.html wird per Doppelklick (file://) geöffnet. Browser erlauben dort
kein fetch() auf lokale Dateien, wohl aber <script src="...">. Jede Datei hängt ihre Daten an
window.Geoatlas.daten an.

Quellen:
  Natural Earth (Public Domain)  https://www.naturalearthdata.com/  (GitHub: nvkelso/natural-earth-vector)
  Weltbank, World Development Indicators (CC BY 4.0)  https://data.worldbank.org/  (API v2)
"""
import json, math, os, sys, urllib.request, datetime

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten')
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/'
HEUTE = datetime.date.today().isoformat()
WB_INDIKATOREN = {
    'SL.AGR.EMPL.ZS': ('Beschäftigte in der Landwirtschaft (primärer Sektor)', '% aller Beschäftigten'),
    'SL.IND.EMPL.ZS': ('Beschäftigte in der Industrie (sekundärer Sektor)', '% aller Beschäftigten'),
    'SL.SRV.EMPL.ZS': ('Beschäftigte im Dienstleistungsbereich (tertiärer Sektor)', '% aller Beschäftigten'),
    'NY.GDP.PCAP.PP.CD': ('BIP pro Kopf (Kaufkraftparität)', 'internationale $ (KKP, laufende Preise)'),
    'SP.POP.TOTL': ('Bevölkerung', 'Personen'),
    # Arm und reich, Lebensqualität
    'SP.DYN.LE00.IN': ('Lebenserwartung bei Geburt', 'Jahre'),
    'SP.DYN.IMRT.IN': ('Säuglingssterblichkeit', 'je 1.000 Lebendgeburten'),
    'EG.ELC.ACCS.ZS': ('Zugang zu Elektrizität', '% der Bevölkerung'),
    'SH.H2O.BASW.ZS': ('Zugang zu (mindestens) grundlegender Trinkwasserversorgung', '% der Bevölkerung'),
    # Ernährung, Landwirtschaft
    'AG.LND.AGRI.ZS': ('Landwirtschaftliche Fläche', '% der Landfläche'),
    'AG.YLD.CREL.KG': ('Getreideertrag', 'kg je Hektar'),
    'SN.ITK.DEFC.ZS': ('Unterernährung (Anteil der Bevölkerung)', '% der Bevölkerung'),
    # Klima, Energie, Ressourcen
    'EN.GHG.CO2.PC.CE.AR5': ('CO₂-Ausstoß pro Kopf (ohne Landnutzung)', 't CO₂ je Person'),
    'EG.FEC.RNEW.ZS': ('Erneuerbare Energie am Endenergieverbrauch', '%'),
    'AG.LND.FRST.ZS': ('Waldfläche', '% der Landfläche'),
    'IT.NET.USER.ZS': ('Internetnutzung', '% der Bevölkerung'),
    # Bevölkerung, Städte
    'EN.POP.DNST': ('Bevölkerungsdichte', 'Einwohner je km²'),
    'SP.POP.GROW': ('Bevölkerungswachstum', '% pro Jahr'),
    'SP.DYN.TFRT.IN': ('Geburtenrate (Kinder je Frau)', 'Kinder je Frau'),
    'SP.URB.TOTL.IN.ZS': ('Anteil der Stadtbevölkerung', '% der Bevölkerung'),
    'SP.POP.0014.TO.ZS': ('Anteil Kinder und Jugendliche (0–14 Jahre)', '% der Bevölkerung'),
    'SP.POP.65UP.TO.ZS': ('Anteil ab 65 Jahren', '% der Bevölkerung'),
    # Wirtschaft (Österreich im Vergleich)
    'NY.GDP.MKTP.KD.ZG': ('Wirtschaftswachstum (BIP, real)', '% gegenüber Vorjahr'),
    'FP.CPI.TOTL.ZG': ('Inflation (Verbraucherpreise)', '% gegenüber Vorjahr'),
    'SL.UEM.TOTL.ZS': ('Arbeitslosenquote (ILO-Schätzung)', '% der Erwerbspersonen'),
    'NE.EXP.GNFS.ZS': ('Exporte von Waren und Dienstleistungen', '% des BIP'),
}
EINKOMMENSGRUPPEN = {'LIC': 'niedriges Einkommen', 'LMC': 'niedriges mittleres Einkommen', 'UMC': 'höheres mittleres Einkommen', 'HIC': 'hohes Einkommen'}
EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'
NUTS2_AT = {'Burgenland': 'AT11', 'Niederösterreich': 'AT12', 'Wien': 'AT13', 'Kärnten': 'AT21', 'Steiermark': 'AT22',
            'Oberösterreich': 'AT31', 'Salzburg': 'AT32', 'Tirol': 'AT33', 'Vorarlberg': 'AT34'}
# Stadtzentren, von Hand gesetzt (gerundet)
HAUPTSTADT_LAGE = {'Burgenland': [16.525, 47.846], 'Niederösterreich': [15.626, 48.204], 'Wien': [16.372, 48.208], 'Kärnten': [14.306, 46.624], 'Steiermark': [15.439, 47.071],
                   'Oberösterreich': [14.286, 48.306], 'Salzburg': [13.055, 47.809], 'Tirol': [11.393, 47.269], 'Vorarlberg': [9.748, 47.503]}
LANDESHAUPTSTADT = {'Burgenland': 'Eisenstadt', 'Niederösterreich': 'St. Pölten', 'Wien': 'Wien', 'Kärnten': 'Klagenfurt am Wörthersee', 'Steiermark': 'Graz',
                    'Oberösterreich': 'Linz', 'Salzburg': 'Salzburg', 'Tirol': 'Innsbruck', 'Vorarlberg': 'Bregenz'}


def holen(url):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Geoatlas-Datenaufbereitung'})
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.read()
    except urllib.error.URLError:
        # macOS-Python ohne Zertifikatspaket: auf das System-curl ausweichen
        import subprocess
        return subprocess.run(['curl', '-sSfL', '--max-time', '180', url], check=True, capture_output=True).stdout


def rund(c):
    return [round(c[0], 3), round(c[1], 3)] if isinstance(c[0], (int, float)) else [rund(x) for x in c]


def flaeche(ring):
    return 0.5 * sum(ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1] for i in range(len(ring) - 1))


def innen(x, y, ring):
    drin = False
    j = len(ring) - 1
    for i in range(len(ring)):
        xi, yi = ring[i]; xj, yj = ring[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            drin = not drin
        j = i
    return drin


def beschriftungspunkt(polygone):
    """Ungefährer „Pol der Unzugänglichkeit“ des größten Teilpolygons (Name liegt sicher im Land)."""
    groesstes = max(polygone, key=lambda p: abs(flaeche(p[0])))
    ring = groesstes[0]
    xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
    w, e, s, n = min(xs), max(xs), min(ys), max(ys)
    probe = ring[:: max(1, len(ring) // 400)]
    k = math.cos(math.radians((s + n) / 2))
    best, bd = None, -1
    for i in range(1, 30):
        for j in range(1, 30):
            x = w + (e - w) * i / 30; y = s + (n - s) * j / 30
            if not innen(x, y, ring):
                continue
            d = min(((x - px) * k) ** 2 + (y - py) ** 2 for px, py in probe)
            if d > bd:
                best, bd = (x, y), d
    if not best:
        best = (sum(xs) / len(xs), sum(ys) / len(ys))
    return [round(best[0], 2), round(best[1], 2)]


def schreibe(name, kopf, obj):
    pfad = os.path.join(ZIEL, name)
    with open(pfad, 'w', encoding='utf-8') as f:
        f.write(kopf + '\n(window.Geoatlas = window.Geoatlas || {}).daten = window.Geoatlas.daten || {};\n')
        f.write('Geoatlas.daten.%s = ' % name[:-3] + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('geschrieben', pfad, os.path.getsize(pfad) // 1024, 'KB')


def main():
    os.makedirs(ZIEL, exist_ok=True)
    version = holen(NE + 'VERSION').decode().strip()
    laender = json.loads(holen(NE + 'geojson/ne_50m_admin_0_countries.geojson'))
    orte = json.loads(holen(NE + 'geojson/ne_50m_populated_places.geojson'))

    # ISO-3-Schlüssel: Natural Earth führt einige Länder mit ISO_A3 = -99 (z. B. Frankreich, Norwegen).
    def iso(p):
        a = p.get('ISO_A3')
        if a and a != '-99':
            return a
        return {'KOS': 'XKX'}.get(p['ADM0_A3'], p['ADM0_A3'])

    hauptstaedte = {}
    staedte = []
    for f in orte['features']:
        p = f['properties']
        name = p.get('NAME_DE') or p.get('NAME')
        lon, lat = f['geometry']['coordinates'][:2]
        if p.get('ADM0CAP') == 1:
            hauptstaedte.setdefault(p['ADM0_A3'], []).append(name)
        staedte.append({'n': name, 'lon': round(lon, 3), 'lat': round(lat, 3), 'a3': p['ADM0_A3'],
                        'bev': p.get('POP_MAX'), 'hs': 1 if p.get('ADM0CAP') == 1 else 0})

    a3_zu_iso = {}
    out = []
    for f in laender['features']:
        p = f['properties']; g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        polys = rund(polys)
        alle = [pt for poly in polys for pt in poly[0]]
        i = iso(p)
        a3_zu_iso[p['ADM0_A3']] = i
        out.append({
            'iso': i, 'name': p.get('NAME_DE') or p['NAME'], 'name_en': p['NAME'], 'typ': p.get('TYPE'),
            'souveraen': p.get('SOVEREIGNT'), 'kontinent': p.get('CONTINENT'), 'region': p.get('SUBREGION'),
            'hauptstadt': ' / '.join(hauptstaedte.get(p['ADM0_A3'], [])) or None,
            'label': beschriftungspunkt(polys),
            'bbox': [min(x for x, _ in alle), min(y for _, y in alle), max(x for x, _ in alle), max(y for _, y in alle)],
            'flaeche': round(sum(abs(flaeche(pl[0])) for pl in polys), 2),
            'geo': polys,
        })
    for s in staedte:
        s['land'] = a3_zu_iso.get(s.pop('a3'))
    schreibe('laender.js', '// Ländergrenzen: Natural Earth Admin 0 – Countries 1:50 Mio. (Public Domain). Erzeugt mit werkzeuge/daten_aufbereiten.py',
             {'quelle': {'name': 'Natural Earth: Admin 0 – Countries, 1:50 Mio.', 'url': 'https://www.naturalearthdata.com/', 'lizenz': 'Public Domain'},
              'stand': 'Natural Earth Version %s, abgerufen %s' % (version, HEUTE),
              'genauigkeit': '1:50 Mio., generalisiert (Weltübersicht, nicht für Stadtgrenzen)',
              'hinweis': 'De-facto-Grenzen aus Sicht von Natural Earth; Hauptstädte laut Natural Earth Populated Places.',
              'laender': out})
    schreibe('orte.js', '// Städte: Natural Earth Populated Places 1:50 Mio. (Public Domain), deutsche Namen laut Natural Earth.',
             {'quelle': {'name': 'Natural Earth: Populated Places, 1:50 Mio.', 'url': 'https://www.naturalearthdata.com/', 'lizenz': 'Public Domain'},
              'stand': 'Natural Earth Version %s, abgerufen %s' % (version, HEUTE),
              'hinweis': 'Einwohnerzahl = POP_MAX laut Natural Earth (Ballungsraum-Schätzung, Bezugsjahr uneinheitlich).',
              'orte': staedte})

    haefen = json.loads(holen(NE + 'geojson/ne_10m_ports.geojson'))
    schreibe('haefen.js', '// Häfen: Natural Earth Ports 1:10 Mio. (Public Domain). Keine Umschlagsmengen enthalten.',
             {'quelle': {'name': 'Natural Earth: Ports, 1:10 Mio.', 'url': 'https://www.naturalearthdata.com/', 'lizenz': 'Public Domain'},
              'stand': 'Natural Earth Version %s, abgerufen %s' % (version, HEUTE),
              'hinweis': 'Auswahl laut Quelle; keine Angaben zu Umschlag oder Bedeutung. scalerank: kleiner = bedeutender laut Natural Earth.',
              'haefen': [{'n': f['properties'].get('name'), 'lon': round(f['geometry']['coordinates'][0], 3), 'lat': round(f['geometry']['coordinates'][1], 3),
                          'rang': f['properties'].get('scalerank')} for f in haefen['features'] if f['properties'].get('name')]})

    isos = {l['iso'] for l in out}
    indik = {}
    for code, (titel, einheit) in WB_INDIKATOREN.items():
        roh = json.loads(holen('https://api.worldbank.org/v2/country/all/indicator/%s?format=json&mrnev=1&per_page=400' % code))
        meta, zeilen = roh[0], roh[1]
        werte = {}
        for z in zeilen:
            if z['countryiso3code'] in isos and z['value'] is not None:
                v = z['value']
                werte[z['countryiso3code']] = [round(v, 1) if v < 1e6 else round(v), int(z['date'])]
        # Sehr alte Werte weglassen (sonst stehen z. B. Werte von 1960 unkommentiert neben 2025)
        if werte:
            neuestes = max(w[1] for w in werte.values())
            werte = {k: w for k, w in werte.items() if w[1] >= neuestes - 10}
        jahre = sorted({w[1] for w in werte.values()})
        indik[code] = {'titel': titel, 'einheit': einheit, 'original': zeilen[0]['indicator']['value'],
                       'url': 'https://data.worldbank.org/indicator/' + code, 'aktualisiert': meta.get('lastupdated'),
                       'jahre': [jahre[0], jahre[-1]] if jahre else None, 'werte': werte}
        print(code, len(werte), 'Länder, Jahre', jahre[:1], '…', jahre[-1:])
    schreibe('weltbank.js', '// Weltbank, World Development Indicators (CC BY 4.0). Je Land der jüngste verfügbare Wert [Wert, Jahr].',
             {'quelle': {'name': 'Weltbank: World Development Indicators', 'url': 'https://data.worldbank.org/', 'lizenz': 'CC BY 4.0'},
              'stand': 'abgerufen %s über api.worldbank.org (je Land jüngster verfügbarer Wert)' % HEUTE,
              'hinweis': 'Beschäftigungsanteile sind modellierte Schätzungen der ILO („modeled ILO estimate“), keine Zählungen. Werte, die mehr als 10 Jahre älter als der neueste Wert sind, wurden weggelassen.',
              'indikatoren': indik,
              'einkommensgruppen': einkommensgruppen(isos)})
    platten()
    oesterreich()


def einkommensgruppen(isos):
    """Weltbank-Ländergruppen nach Einkommen (Klassifikation für das laufende Geschäftsjahr)."""
    d = json.loads(holen('https://api.worldbank.org/v2/country?format=json&per_page=400'))[1]
    out = {}
    for c in d:
        if c['id'] in isos and c['incomeLevel']['id'] in EINKOMMENSGRUPPEN:
            out[c['id']] = c['incomeLevel']['id']
    print('Einkommensgruppen', len(out))
    return {'titel': 'Einkommensgruppen der Weltbank', 'url': 'https://datahelpdesk.worldbank.org/knowledgebase/articles/906519',
            'namen': EINKOMMENSGRUPPEN, 'laender': out}


def platten():
    url = 'https://raw.githubusercontent.com/fraxen/tectonicplates/master/GeoJSON/PB2002_boundaries.json'
    d = json.loads(holen(url))
    linien = [{'name': f['properties'].get('Name'), 'typ': f['properties'].get('Type') or '', 'punkte': rund(f['geometry']['coordinates'])}
              for f in d['features'] if f['geometry']['type'] == 'LineString']
    schreibe('platten.js', '// Plattengrenzen nach Bird (2003), PB2002, aufbereitet von H. Ahlenius (ODC-BY 1.0).',
             {'quelle': {'name': 'Bird (2003): An updated digital model of plate boundaries (PB2002), GeoJSON von H. Ahlenius/Nordpil', 'url': 'https://github.com/fraxen/tectonicplates', 'lizenz': 'ODC-BY 1.0'},
              'stand': 'Modell von 2003, abgerufen %s' % HEUTE, 'genauigkeit': 'globales Modell; Linien vereinfacht',
              'linien': linien})


def eurostat(datensatz, filter_):
    q = '&'.join('geo=' + c for c in NUTS2_AT.values()) + '&' + filter_ + '&lastTimePeriod=1'
    d = json.loads(holen(EUROSTAT + datensatz + '?' + q))
    geo = d['dimension']['geo']['category']['index']
    jahr = int(list(d['dimension']['time']['category']['index'])[0])
    werte = {code: [d['value'][str(i)], jahr] for code, i in geo.items() if str(i) in d['value']}
    return {'werte': werte, 'jahr': jahr, 'url': 'https://ec.europa.eu/eurostat/databrowser/view/%s/default/table' % datensatz, 'aktualisiert': d.get('updated')}


def oesterreich():
    gj = json.loads(holen('https://raw.githubusercontent.com/ginseng666/GeoJSON-TopoJSON-Austria/master/2021/simplified-99.5/laender_995_geo.json'))
    laender = []
    for f in gj['features']:
        name = f['properties']['name']
        g = f['geometry']
        polys = rund(g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']])
        alle = [pt for poly in polys for pt in poly[0]]
        laender.append({'iso': NUTS2_AT[name], 'name': name, 'hauptstadt': LANDESHAUPTSTADT[name], 'hauptstadtLage': HAUPTSTADT_LAGE[name], 'label': beschriftungspunkt(polys),
                        'bbox': [min(x for x, _ in alle), min(y for _, y in alle), max(x for x, _ in alle), max(y for _, y in alle)],
                        'flaeche': round(sum(abs(flaeche(pl[0])) for pl in polys), 4), 'geo': polys})
    bev = eurostat('demo_r_d2jan', 'sex=T&age=TOTAL&unit=NR')
    fl = eurostat('reg_area3', 'landuse=TOTAL&unit=KM2')
    dichte = {c: [round(bev['werte'][c][0] / fl['werte'][c][0], 1), bev['jahr']] for c in bev['werte']}
    werte = {
        'bevoelkerung': dict(bev, titel='Einwohnerinnen und Einwohner am 1. Jänner', einheit='Personen'),
        'flaeche': dict(fl, titel='Fläche', einheit='km²'),
        'dichte': {'werte': dichte, 'jahr': bev['jahr'], 'titel': 'Bevölkerungsdichte (berechnet: Einwohner ÷ Fläche)', 'einheit': 'Einwohner je km²', 'url': bev['url']},
        'bip_kks': dict(eurostat('nama_10r_2gdp', 'unit=PPS_EU27_2020_HAB'), titel='BIP pro Kopf in Kaufkraftstandards (KKS)', einheit='KKS je Einwohner'),
        'arbeitslos': dict(eurostat('lfst_r_lfu3rt', 'sex=T&age=Y15-74&isced11=TOTAL&unit=PC'), titel='Arbeitslosenquote (15–74 Jahre, Labour-Force-Konzept)', einheit='%'),
    }
    for k, v in werte.items():
        print('Eurostat', k, v['jahr'], len(v['werte']))
    bez, bez_werte = bezirke()
    schreibe('oesterreich.js', '// Österreichs Bundesländer: Grenzen Statistik Austria 2021 (CC BY 4.0, vereinfacht von F. Perlot), Werte Eurostat (NUTS 2).',
             {'quelle': {'name': 'Grenzen: Statistik Austria – data.statistik.gv.at (Stand 01.01.2021), vereinfacht von Flooh Perlot', 'url': 'https://github.com/ginseng666/GeoJSON-TopoJSON-Austria', 'lizenz': 'CC BY 4.0'},
              'quelleWerte': {'name': 'Eurostat (NUTS-2-Regionen = Bundesländer)', 'url': 'https://ec.europa.eu/eurostat', 'lizenz': 'Wiederverwendung mit Quellenangabe erlaubt'},
              'stand': 'abgerufen %s' % HEUTE, 'genauigkeit': 'Bundeslandgrenzen vereinfacht (99,5 %)',
              'bundeslaender': laender, 'werte': werte,
              'bezirke': bez, 'bezirkWerte': bez_werte,
              'quelleBezirke': {'name': 'Einwohner je Gemeinde: Eurostat/GISCO, Local Administrative Units (LAU), Ursprung Statistik Austria; zu politischen Bezirken summiert', 'url': 'https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/local-administrative-units', 'lizenz': 'Wiederverwendung mit Quellenangabe (Eurostat)'}})


BUNDESLAND_NACH_ZIFFER = {'1': 'Burgenland', '2': 'Kärnten', '3': 'Niederösterreich', '4': 'Oberösterreich', '5': 'Salzburg',
                          '6': 'Steiermark', '7': 'Tirol', '8': 'Vorarlberg', '9': 'Wien'}


def bezirksname(code, name):
    """Einheitliche Schreibweise: Städte mit eigenem Statut als „Name (Stadt)“."""
    import re
    if code == '900':
        return 'Wien'
    n = name.replace('(Stadt)', ' (Stadt)')
    n = re.sub(r'^Stadt (.+)$', r'\1 (Stadt)', n)
    n = re.sub(r'^(.+?)[- ]Stadt$', r'\1 (Stadt)', n)
    return re.sub(r'\s+', ' ', n).strip()


def lau_bezirke(jahr):
    """Einwohner und Fläche der Gemeinden (GISCO LAU) zu politischen Bezirken summieren (Gemeindekennziffer, erste 3 Stellen)."""
    import csv, io
    text = holen('https://gisco-services.ec.europa.eu/distribution/v2/lau/csv/LAU_RG_01M_%d_4326.csv' % jahr).decode('utf-8')
    pop, flaeche, anzahl = {}, {}, {}
    for r in csv.DictReader(io.StringIO(text)):
        if r['CNTR_CODE'] != 'AT':
            continue
        b = r['GISCO_ID'][3:6]
        pop[b] = pop.get(b, 0) + float(r['POP_%d' % jahr] or 0)
        flaeche[b] = flaeche.get(b, 0) + float(r['AREA_KM2'] or 0)
        anzahl[b] = anzahl.get(b, 0) + 1
    return pop, flaeche, anzahl


def bezirke():
    gj = json.loads(holen('https://raw.githubusercontent.com/ginseng666/GeoJSON-TopoJSON-Austria/master/2021/simplified-99.5/bezirke_995_geo.json'))
    jetzt, vorher = 2024, 2017
    pop, fl, anz = lau_bezirke(jetzt)
    pop_alt, _, _ = lau_bezirke(vorher)
    out, werte = [], {'einwohner': {}, 'flaeche': {}, 'dichte': {}, 'veraenderung': {}, 'gemeinden': {}}
    for f in gj['features']:
        code, name = f['properties']['iso'], f['properties']['name']
        if code.startswith('9') and code != '900':
            continue  # Wien als Ganzes (900); die 23 Gemeindebezirke liegen in der Datei zusätzlich darüber
        if code not in pop:
            raise Exception('Bezirk %s (%s) fehlt in den Einwohnerdaten' % (code, name))
        g = f['geometry']
        polys = rund(g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']])
        alle = [pt for poly in polys for pt in poly[0]]
        name = bezirksname(code, name)
        out.append({'iso': code, 'name': name, 'statutarstadt': name.endswith('(Stadt)') or code == '900', 'bundesland': BUNDESLAND_NACH_ZIFFER[code[0]],
                    'label': beschriftungspunkt(polys),
                    'bbox': [min(x for x, _ in alle), min(y for _, y in alle), max(x for x, _ in alle), max(y for _, y in alle)],
                    'flaeche': round(sum(abs(flaeche(pl[0])) for pl in polys), 5), 'geo': polys})
        werte['einwohner'][code] = [round(pop[code]), jetzt]
        werte['flaeche'][code] = [round(fl[code], 1), jetzt]
        werte['dichte'][code] = [round(pop[code] / fl[code], 1), jetzt]
        werte['gemeinden'][code] = [anz[code], jetzt]
        if pop_alt.get(code):
            werte['veraenderung'][code] = [round((pop[code] / pop_alt[code] - 1) * 100, 1), jetzt]
    meta = {
        'einwohner': {'titel': 'Einwohnerinnen und Einwohner', 'einheit': 'Personen', 'jahr': jetzt},
        'flaeche': {'titel': 'Fläche', 'einheit': 'km²', 'jahr': jetzt},
        'dichte': {'titel': 'Bevölkerungsdichte', 'einheit': 'Einwohner je km²', 'jahr': jetzt},
        'veraenderung': {'titel': 'Bevölkerungsveränderung %d–%d' % (vorher, jetzt), 'einheit': '%', 'jahr': jetzt, 'von': vorher},
        'gemeinden': {'titel': 'Anzahl der Gemeinden', 'einheit': 'Gemeinden', 'jahr': jetzt},
    }
    for k in meta:
        meta[k]['werte'] = werte[k]
    print('Bezirke', len(out), 'Einwohner gesamt', round(sum(v[0] for v in werte['einwohner'].values())))
    return out, meta


if __name__ == '__main__':
    try:
        main()
    except Exception as e:  # noqa
        print('Fehler:', e); sys.exit(1)
