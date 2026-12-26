#!/usr/bin/env python3
"""
Erzeugt daten/laenderfakten.js: zusätzliche Länderfakten für den Steckbrief (physische Geographie, Humangeographie,
Wirtschaft, Mensch und Umwelt).

Quelle: CIA – The World Factbook (Public Domain), letzter Archivstand vor der Einstellung im Februar 2026,
als JSON von https://github.com/factbook/factbook.json

Aufruf:  python3 werkzeuge/laenderfakten_aufbereiten.py            (lädt das Archiv von GitHub)
         python3 werkzeuge/laenderfakten_aufbereiten.py ORDNER     (benutzt ein schon entpacktes Archiv)

Regeln: Es wird nichts ergänzt oder geschätzt. Lässt sich eine Angabe nicht sicher lesen, fehlt sie.
Englische Freitexte (Klima, Naturgefahren, Umweltprobleme, Bodenschätze) werden nicht übersetzt, sondern nur nach
festen Stichwörtern durchsucht; im Atlas steht deshalb „Stichworte laut Quelle“.
"""
import html
import io
import json
import os
import re
import sys
import urllib.request
import zipfile
from datetime import date

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, '..', 'daten')
ARCHIV = 'https://codeload.github.com/factbook/factbook.json/zip/refs/heads/master'
HEUTE = date.today().isoformat()

# Ländernamen des Factbook, die anders heißen als in Natural Earth (name_en) → ISO-Code
NAMEN = {
    'United States': 'USA', 'US': 'USA', 'USA': 'USA', 'UK': 'GBR', 'United Kingdom': 'GBR', 'UAE': 'ARE', 'Czech Republic': 'CZE', 'Czechia': 'CZE',
    'Korea, South': 'KOR', 'South Korea': 'KOR', 'Korea, North': 'PRK', 'North Korea': 'PRK', 'Burma': 'MMR', 'Turkey (Turkiye)': 'TUR', 'Turkey': 'TUR', 'Turkiye': 'TUR',
    'Russia': 'RUS', 'China': 'CHN', 'Congo, Democratic Republic of the': 'COD', 'Democratic Republic of the Congo': 'COD', 'DRC': 'COD',
    'Congo, Republic of the': 'COG', 'Republic of the Congo': 'COG', "Cote d'Ivoire": 'CIV', 'Bahamas, The': 'BHS', 'Gambia, The': 'GMB', 'The Gambia': 'GMB', 'The Dominican': 'DOM', 'The Bahamas': 'BHS',
    'Cabo Verde': 'CPV', 'Timor-Leste': 'TLS', 'Eswatini': 'SWZ', 'Holy See (Vatican City)': 'VAT', 'Holy See': 'VAT', 'Micronesia, Federated States of': 'FSM',
    'Bosnia and Herzegovina': 'BIH', 'Dominican Republic': 'DOM', 'Central African Republic': 'CAF', 'Equatorial Guinea': 'GNQ', 'South Sudan': 'SSD',
    'Sao Tome and Principe': 'STP', 'Saint Kitts and Nevis': 'KNA', 'Saint Vincent and the Grenadines': 'VCT', 'Saint Lucia': 'LCA', 'Antigua and Barbuda': 'ATG',
    'Solomon Islands': 'SLB', 'Marshall Islands': 'MHL', 'North Macedonia': 'MKD', 'Brunei': 'BRN', 'Laos': 'LAO', 'Vietnam': 'VNM', 'Syria': 'SYR', 'Iran': 'IRN',
    'Tanzania': 'TZA', 'Moldova': 'MDA', 'Bolivia': 'BOL', 'Venezuela': 'VEN', 'Hong Kong': 'HKG', 'Macau': 'MAC', 'Taiwan': 'TWN', 'Kosovo': 'XKX',
    'West Bank': 'PSE', 'Curacao': 'CUW', 'Sint Maarten': 'SXM', 'Saint Martin': 'MAF', 'Faroe Islands': 'FRO', 'Western Sahara': 'ESH', 'Falkland Islands (Islas Malvinas)': 'FLK',
    'S. Korea': 'KOR', 'N. Korea': 'PRK', 'NZ': 'NZL', 'Antigua & Barbuda': 'ATG', 'Bosnia & Herzegovina': 'BIH', 'Trinidad & Tobago': 'TTO', 'St. Lucia': 'LCA',
    'St. Vincent & the Grenadines': 'VCT', 'St. Kitts & Nevis': 'KNA', 'Sao Tome & Principe': 'STP', "Côte d'Ivoire": 'CIV', 'Federated States of Micronesia': 'FSM', 'Macedonia': 'MKD',
    'Netherlands': 'NLD', 'Philippines': 'PHL', 'Serbia': 'SRB', 'Trinidad and Tobago': 'TTO', 'Papua New Guinea': 'PNG', 'New Zealand': 'NZL', 'Saudi Arabia': 'SAU',
}

# ---------- Stichwörter (englischer Quelltext → deutsche Bezeichnung) ----------
KLIMA = [
    ('tropisch', r'\btropical\b'), ('subtropisch', r'subtropical'), ('trocken (Wüste)', r'\barid\b|\bdesert\b'), ('halbtrocken (Steppe)', r'semi-?arid|steppe'),
    ('mediterran', r'mediterranean'), ('gemäßigt', r'\btemperate\b'), ('kontinental', r'continental'), ('ozeanisch (vom Meer geprägt)', r'\bmaritime\b|\bmarine\b|oceanic'),
    ('Monsun', r'monsoon'), ('Gebirgsklima', r'\balpine\b|in mountains|\bmountains?\b|highlands?'), ('subpolar', r'subarctic|subantarctic'), ('polar', r'\barctic\b|\bpolar\b|\btundra\b'),
]
GEFAHREN = [
    ('Erdbeben', r'earthquake'), ('Vulkane', r'volcan'), ('Tsunamis', r'tsunami'), ('Überschwemmungen', r'flood'), ('Dürren', r'drought'),
    ('tropische Wirbelstürme', r'hurricane|typhoon|cyclon'), ('Hangrutschungen und Muren', r'landslide|mudslide|rockslide'), ('Lawinen', r'avalanche'),
    ('Wald- und Buschbrände', r'forest fire|wildfire|bush ?fire|brush fire'), ('Staub- und Sandstürme', r'dust ?storm|sand ?storm|harmattan|sirocco'),
    ('Tornados', r'tornado'), ('Schneestürme und strenge Winter', r'blizzard|snowstorm|severe winter|zud|harsh winter'),
]
UMWELT = [
    ('Entwaldung', r'deforestation|illegal logging'), ('Wüstenbildung', r'desertification'), ('Bodenerosion', r'soil erosion|\berosion\b'),
    ('Luftverschmutzung', r'air pollution|smog|air quality'), ('Wasserverschmutzung', r'water pollution|pollution of (rivers|coastal)|polluted|sewage|contaminat'),
    ('Wassermangel', r'water shortage|water scarcity|limited (natural )?fresh ?water|inadequate supplies of potable water|lack of (potable|fresh) water|depletion of (underground|ground) ?water|freshwater resources'),
    ('Überweidung', r'overgrazing'), ('Überfischung', r'overfishing|over-fishing'), ('Verlust von Artenvielfalt', r'biodiversity|poaching|endangered|wildlife populations|habitat'),
    ('Versalzung der Böden', r'salini[sz]ation|salination|soil salinity'), ('Müll und Abfälle', r'waste|landfill|litter'), ('saurer Regen', r'acid rain'),
    ('Anstieg des Meeresspiegels', r'sea[- ]level rise|rising sea'), ('Ölverschmutzung', r'\boil (pollution|spill)'),
]
ROHSTOFFE = {
    'petroleum': 'Erdöl', 'oil': 'Erdöl', 'crude oil': 'Erdöl', 'natural gas': 'Erdgas', 'coal': 'Kohle', 'lignite': 'Braunkohle', 'brown coal': 'Braunkohle',
    'timber': 'Holz', 'forests': 'Holz', 'iron ore': 'Eisenerz', 'iron': 'Eisenerz', 'copper': 'Kupfer', 'zinc': 'Zink', 'lead': 'Blei', 'gold': 'Gold', 'silver': 'Silber',
    'tin': 'Zinn', 'nickel': 'Nickel', 'bauxite': 'Bauxit', 'uranium': 'Uran', 'diamonds': 'Diamanten', 'gem diamonds': 'Diamanten', 'phosphates': 'Phosphate', 'phosphate': 'Phosphate',
    'salt': 'Salz', 'hydropower': 'Wasserkraft', 'arable land': 'Ackerland', 'fish': 'Fisch', 'manganese': 'Mangan', 'manganese ore': 'Mangan', 'chromium': 'Chrom', 'chromite': 'Chrom', 'chrome': 'Chrom',
    'cobalt': 'Kobalt', 'tungsten': 'Wolfram', 'graphite': 'Graphit', 'magnesite': 'Magnesit', 'antimony': 'Antimon', 'potash': 'Kalisalz', 'limestone': 'Kalkstein', 'marble': 'Marmor',
    'gypsum': 'Gips', 'sulfur': 'Schwefel', 'platinum': 'Platin', 'lithium': 'Lithium', 'rare earth elements': 'Seltene Erden', 'rare earth oxides': 'Seltene Erden', 'titanium': 'Titan',
    'mercury': 'Quecksilber', 'molybdenum': 'Molybdän', 'gemstones': 'Edelsteine', 'precious stones': 'Edelsteine', 'kaolin': 'Kaolin', 'clay': 'Ton', 'sand and gravel': 'Sand und Kies',
    'sand': 'Sand', 'granite': 'Granit', 'asbestos': 'Asbest', 'peat': 'Torf', 'geothermal power': 'Erdwärme', 'geothermal': 'Erdwärme', 'rubber': 'Kautschuk', 'vanadium': 'Vanadium',
    'niobium': 'Niob', 'tantalum': 'Tantal', 'fluorspar': 'Flussspat', 'barite': 'Schwerspat', 'zircon': 'Zirkon', 'coltan': 'Coltan', 'emeralds': 'Smaragde', 'copper ore': 'Kupfer',
    'feldspar': 'Feldspat', 'gravel': 'Kies', 'pumice': 'Bimsstein', 'mica': 'Glimmer', 'gas': 'Erdgas', 'pyrites': 'Pyrit', 'talc': 'Talk', 'dolomite': 'Dolomit', 'amber': 'Bernstein',
    'arsenic': 'Arsen', 'quartz': 'Quarz', 'chalk': 'Kreide', 'chromium ore': 'Chrom', 'titanium ore': 'Titan', 'silica sand': 'Quarzsand', 'offshore oil': 'Erdöl',
    'magnesium': 'Magnesium', 'beryllium': 'Beryllium', 'bismuth': 'Bismut', 'cadmium': 'Cadmium', 'wildlife': 'Wildtiere', 'pasture': 'Weideland', 'pastures': 'Weideland',
}

# Meere als tiefster Punkt: deutsche Namen. Alle anderen Ortsnamen bleiben in der Schreibweise der Quelle.
MEERE = {
    'Atlantic Ocean': 'Atlantischer Ozean', 'Pacific Ocean': 'Pazifischer Ozean', 'Indian Ocean': 'Indischer Ozean', 'Arctic Ocean': 'Arktischer Ozean',
    'Mediterranean Sea': 'Mittelmeer', 'Caribbean Sea': 'Karibisches Meer', 'Baltic Sea': 'Ostsee', 'North Sea': 'Nordsee', 'Black Sea': 'Schwarzes Meer',
    'Red Sea': 'Rotes Meer', 'Persian Gulf': 'Persischer Golf', 'Caspian Sea': 'Kaspisches Meer', 'Adriatic Sea': 'Adria', 'Dead Sea': 'Totes Meer',
    'South China Sea': 'Südchinesisches Meer', 'Arabian Sea': 'Arabisches Meer', 'Gulf of Guinea': 'Golf von Guinea', 'Bay of Bengal': 'Golf von Bengalen',
    'Gulf of Thailand': 'Golf von Thailand', 'Sea of Japan': 'Japanisches Meer', 'Norwegian Sea': 'Europäisches Nordmeer', 'Gulf of Aden': 'Golf von Aden',
    'Gulf of Finland': 'Finnischer Meerbusen', 'Gulf of Oman': 'Golf von Oman', 'English Channel': 'Ärmelkanal', 'Tyrrhenian Sea': 'Tyrrhenisches Meer',
    'Ionian Sea': 'Ionisches Meer', 'Aegean Sea': 'Ägäis', 'Timor Sea': 'Timorsee', 'Java Sea': 'Javasee', 'Yellow Sea': 'Gelbes Meer', 'Bering Sea': 'Beringmeer',
}


def zahl(text):
    """Erste Zahl im Text, mit englischer Schreibweise (1,234.5) und „million“/„billion“/„trillion“. Sonst None."""
    m = re.search(r'(-?\$?-?\d[\d,]*\.?\d*)\s*(million|billion|trillion)?', text or '')
    if not m:
        return None
    v = float(m.group(1).replace('$', '').replace(',', ''))
    return v * {'million': 1e6, 'billion': 1e9, 'trillion': 1e12}.get(m.group(2), 1)


def jahr(text):
    m = re.search(r'\((?:[A-Za-z ]*)?((?:19|20)\d\d)(?:[-–/]\d+)?(?: est\.?)?\)', text or '')
    return int(m.group(1)) if m else None


def feld(d, *pfad):
    for p in pfad:
        if not isinstance(d, dict):
            return None
        d = d.get(p) if p in d else next((v for k, v in d.items() if k.strip() == p.strip()), None)
    if isinstance(d, dict):
        d = d.get('text')
    return html.unescape(re.sub(r'<[^>]+>', ' ', d)).replace('\xa0', ' ').strip() if isinstance(d, str) else None


def erste(d, *pfad):
    """Für Reihen wie „Unemployment rate / Unemployment rate 2024“: der erste (jüngste) Eintrag."""
    for p in pfad:
        d = d.get(p) if isinstance(d, dict) else None
    if isinstance(d, dict) and 'text' not in d:
        for k, v in d.items():
            if isinstance(v, dict) and 'text' in v and re.search(r'\d', v['text']):
                return v['text']
        return None
    return d.get('text') if isinstance(d, dict) else None


def stichworte(text, liste):
    t = (text or '').lower()
    return [name for name, muster in liste if re.search(muster, t)]


def runde(v, stellen=1):
    r = round(v, stellen)
    return int(r) if r == int(r) else r


def main():
    if len(sys.argv) > 1:
        dateien = []
        for wurzel, _, namen in os.walk(sys.argv[1]):
            for n in namen:
                if n.endswith('.json') and os.path.basename(wurzel) not in ('meta', 'oceans', 'world'):
                    dateien.append((os.path.join(os.path.basename(wurzel), n), open(os.path.join(wurzel, n), encoding='utf-8').read()))
    else:
        z = zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(urllib.request.Request(ARCHIV, headers={'User-Agent': 'Geoatlas-Datenaufbereitung'}), timeout=180).read()))
        dateien = [(n.split('/', 1)[1], z.read(n).decode('utf-8')) for n in z.namelist()
                   if n.endswith('.json') and n.count('/') == 2 and n.split('/')[1] not in ('meta', 'oceans', 'world')]

    quelltext = open(os.path.join(ZIEL, 'laender.js'), encoding='utf-8').read()
    laender = json.loads(quelltext[quelltext.index('Geoatlas.daten.laender = ') + 25:].rstrip().rstrip(';'))['laender']
    nach_name = {l['name_en']: l['iso'] for l in laender}
    nach_name.update(NAMEN)
    isos = {l['iso'] for l in laender}

    def iso_von(name):
        name = re.sub(r'\s+', ' ', name or '').strip()
        return nach_name.get(name) or nach_name.get(re.sub(r'\s*\(.*\)$', '', name))

    FELDER = {
        # schluessel: (Titel, Einheit, Dezimalen)
        'flaeche': ('Fläche', 'km²', 0), 'kueste': ('Küstenlänge', 'km', 0), 'landgrenze': ('Länge der Landgrenzen', 'km', 0),
        'hoechster': ('Höchster Punkt', 'm', 0), 'mittlereHoehe': ('Mittlere Höhe', 'm', 0),
        'acker': ('Ackerland', '% der Landfläche', 1), 'weide': ('Wiesen und Weiden', '% der Landfläche', 1), 'dauerkultur': ('Dauerkulturen (z. B. Obst, Wein)', '% der Landfläche', 1),
        'wald': ('Wald', '% der Landfläche', 1), 'sonstig': ('Sonstige Flächen', '% der Landfläche', 1),
        'medianalter': ('Medianalter', 'Jahre', 1), 'geburten': ('Geburten', 'je 1.000 Einwohner', 1), 'sterbefaelle': ('Sterbefälle', 'je 1.000 Einwohner', 1),
        'wanderung': ('Wanderungssaldo (Zuzug minus Wegzug)', 'je 1.000 Einwohner', 1), 'schuljahre': ('Erwartete Schul- und Ausbildungsjahre', 'Jahre', 0),
        'aerzte': ('Ärztinnen und Ärzte', 'je 1.000 Einwohner', 2),
        'bipLandw': ('Landwirtschaft', '% des BIP', 1), 'bipIndustrie': ('Industrie', '% des BIP', 1), 'bipDienst': ('Dienstleistungen', '% des BIP', 1),
        'jugendarbeitslos': ('Jugendarbeitslosigkeit (15–24 Jahre)', '%', 1), 'gini': ('Ungleichheit der Einkommen (Gini-Index)', 'Punkte (0 = gleich, 100 = ungleich)', 1),
        'schulden': ('Staatsschulden', '% des BIP', 1), 'armut': ('Unter der nationalen Armutsgrenze', '% der Bevölkerung', 1),
        'stromFossil': ('Fossile Energieträger', '% der Kraftwerksleistung', 1), 'stromKern': ('Kernenergie', '% der Kraftwerksleistung', 1), 'stromWasser': ('Wasserkraft', '% der Kraftwerksleistung', 1),
        'stromWind': ('Wind', '% der Kraftwerksleistung', 1), 'stromSonne': ('Sonne', '% der Kraftwerksleistung', 1), 'stromBio': ('Biomasse und Abfall', '% der Kraftwerksleistung', 1),
        'stromErde': ('Erdwärme', '% der Kraftwerksleistung', 1),
        'feinstaub': ('Feinstaub in der Luft', 'µg je m³', 1), 'recycling': ('Wiederverwerteter Hausmüll', '%', 1),
        'energie': ('Energieverbrauch pro Kopf', 'kWh je Person und Jahr', 0), 'welterbe': ('UNESCO-Welterbestätten', 'Stätten', 0),
    }
    werte = {k: {} for k in FELDER}
    texte = {}
    unbekannt = set()
    rohstoff_offen = {}

    def setze(schl, iso, text, faktor=1.0, stellen=1, nur_wenn=None):
        v = zahl(text)
        if v is None or (nur_wenn and not re.search(nur_wenn, text)):
            return None
        if FELDER[schl][1].startswith('%') and schl != 'schulden' and not ('%' in text and 0 <= v <= 100):
            return None  # Anteile müssen als Prozentwert zwischen 0 und 100 in der Quelle stehen
        j = jahr(text)
        werte[schl][iso] = [runde(v * faktor, stellen)] + ([j] if j else [])
        return v

    for pfad, roh in sorted(dateien):
        d = json.loads(roh)
        name = feld(d, 'Government', 'Country name', 'conventional short form')
        if not name or name == 'none':
            name = feld(d, 'Government', 'Country name', 'conventional long form')
        iso = iso_von(name)
        if not iso or iso not in isos:
            unbekannt.add('%s (%s)' % (name, pfad))
            continue
        geo, volk, umw, wirt, ener = (d.get(k) or {} for k in ('Geography', 'People and Society', 'Environment', 'Economy', 'Energy'))
        t = {}

        # --- Physische Geographie ---
        setze('flaeche', iso, feld(geo, 'Area', 'total'), stellen=0, nur_wenn=r'sq km')
        kueste = feld(geo, 'Coastline')
        if kueste and re.match(r'\s*[\d,.]+\s*km', kueste):
            setze('kueste', iso, kueste, stellen=0)
            if re.search(r'landlocked', kueste):
                t['binnenstaat'] = True
        grenze = feld(geo, 'Land boundaries', 'total')
        if grenze and re.match(r'\s*[\d,.]+\s*km', grenze):
            setze('landgrenze', iso, grenze, stellen=0)
        nachbarn = feld(geo, 'Land boundaries', 'border countries') or ''
        m = re.match(r'\s*\((\d+)\):?\s*(.*)', nachbarn)
        nachbarn = m.group(2) if m else nachbarn
        liste = []
        for teil in re.split(r';\s*', re.sub(r'note[: -].*$', '', nachbarn, flags=re.S)):
            m = re.match(r'\s*(.+?)\s+([\d,.]+)\s*km', teil)
            if m:
                n_iso = iso_von(re.sub(r'\s*\(.*?\)', '', m.group(1)))
                if n_iso and n_iso in isos:
                    liste.append([n_iso, runde(float(m.group(2).replace(',', '')), 0)])
                else:
                    unbekannt.add('Nachbar „%s“ bei %s' % (m.group(1), iso))
        if liste:
            t['nachbarn'] = sorted(liste, key=lambda x: -x[1])
        for schl, quelle in (('hoechster', 'highest point'), ('tiefster', 'lowest point')):
            txt = feld(geo, 'Elevation', quelle)
            m = re.match(r'\s*(.+?)\s+(-?[\d,]+)\s*m\b', txt or '')
            if m:
                ort = re.sub(r'\s*\(.*$', '', m.group(1)).strip()
                t[schl] = [MEERE.get(ort, ort), int(m.group(2).replace(',', ''))]
                if schl == 'hoechster':
                    werte['hoechster'][iso] = [t[schl][1]]
        setze('mittlereHoehe', iso, feld(geo, 'Elevation', 'mean elevation'), stellen=0)
        for schl, quelle in (('acker', 'agricultural land: arable land'), ('dauerkultur', 'agricultural land: permanent crops'), ('weide', 'agricultural land: permanent pasture'), ('wald', 'forest'), ('sonstig', 'other')):
            setze(schl, iso, re.sub(r'^[a-z ]+:\s*', '', feld(geo, 'Land use', quelle) or ''))
        klima = stichworte(feld(geo, 'Climate'), KLIMA)
        if klima:
            t['klima'] = klima
        gefahren = stichworte(feld(geo, 'Natural hazards'), GEFAHREN)
        if gefahren:
            t['gefahren'] = gefahren
        roh_txt = re.sub(r'note[: -].*$', '', feld(geo, 'Natural resources') or '', flags=re.S)
        rohstoffe = []
        for teil in re.split(r',|;| and ', roh_txt):
            w = re.sub(r'\(.*?\)|\b(small|large|some|minor|significant|deposits of|reserves of|potential|unexploited|high-grade|modest|limited|probably|largely)\b', '', teil.lower()).strip(' .')
            if w in ROHSTOFFE:
                if ROHSTOFFE[w] not in rohstoffe:
                    rohstoffe.append(ROHSTOFFE[w])
            elif w and w not in ('none', 'negligible', 'na'):
                rohstoff_offen[w] = rohstoff_offen.get(w, 0) + 1
        if rohstoffe:
            t['rohstoffe'] = rohstoffe

        # --- Humangeographie ---
        setze('medianalter', iso, feld(volk, 'Median age', 'total'))
        setze('geburten', iso, feld(volk, 'Birth rate'))
        setze('sterbefaelle', iso, feld(volk, 'Death rate'))
        setze('wanderung', iso, feld(volk, 'Net migration rate'))
        setze('schuljahre', iso, feld(volk, 'School life expectancy (primary to tertiary education)', 'total'), stellen=0)
        setze('aerzte', iso, feld(volk, 'Physician density'), stellen=2)

        # --- Wirtschaft ---
        for schl, quelle in (('bipLandw', 'agriculture'), ('bipIndustrie', 'industry'), ('bipDienst', 'services')):
            setze(schl, iso, feld(wirt, 'GDP - composition, by sector of origin', quelle))
        setze('jugendarbeitslos', iso, feld(wirt, 'Youth unemployment rate (ages 15-24)', 'total'))
        setze('gini', iso, erste(wirt, 'Gini Index coefficient - distribution of family income'))
        setze('schulden', iso, erste(wirt, 'Public debt'))
        setze('armut', iso, feld(wirt, 'Population below poverty line'))
        for schl, quelle in (('exportpartner', 'Exports - partners'), ('importpartner', 'Imports - partners')):
            txt = feld(wirt, quelle) or ''
            partner = []
            txt = re.sub(r'(Bahamas|Gambia), The', r'The \1', txt).replace('Congo, Democratic Republic of the', 'DRC').replace('Congo, Republic of the', 'Republic of the Congo')
            for teil in txt.split(','):
                m = re.match(r'\s*(.+?)\s+(\d+)%', teil)
                if m:
                    p_iso = iso_von(m.group(1))
                    if p_iso and p_iso in isos:
                        partner.append([p_iso, int(m.group(2))])
                    else:
                        unbekannt.add('Partner „%s“ bei %s' % (m.group(1), iso))
                        partner = None
                        break
            if partner:
                t[schl] = partner + [jahr(txt)]

        # --- Mensch und Umwelt ---
        strom = {}
        for schl, quelle in (('stromFossil', 'fossil fuels'), ('stromKern', 'nuclear'), ('stromWasser', 'hydroelectricity'), ('stromWind', 'wind'), ('stromSonne', 'solar'), ('stromBio', 'biomass and waste'), ('stromErde', 'geothermal')):
            txt = feld(ener, 'Electricity generation sources', quelle)
            if txt and 'installed capacity' in txt:
                strom[schl] = txt
        if 'stromFossil' in strom or len(strom) >= 2:
            for schl, txt in strom.items():
                setze(schl, iso, txt)
        setze('feinstaub', iso, feld(umw, 'Particulate matter emissions'), nur_wenn=r'micrograms')
        setze('recycling', iso, feld(umw, 'Waste and recycling', 'percent of municipal solid waste recycled'))
        setze('energie', iso, (erste(ener, 'Energy consumption per capita') or '').replace('million Btu', 'Mio. Btu'), faktor=293.071, stellen=0, nur_wenn=r'Mio\. Btu')  # 1 Mio. Btu = 293,071 kWh
        erbe = feld(d.get('Government') or {}, 'National heritage', 'total World Heritage Sites')
        if erbe and re.match(r'\s*\d+', erbe):
            werte['welterbe'][iso] = [int(re.match(r'\s*(\d+)', erbe).group(1))]
        probleme = stichworte(feld(umw, 'Environmental issues'), UMWELT)
        if probleme:
            t['umwelt'] = probleme
        if t:
            texte[iso] = t

    felder = {k: {'titel': FELDER[k][0], 'einheit': FELDER[k][1], 'dezimalen': FELDER[k][2], 'werte': werte[k]} for k in FELDER if werte[k]}
    obj = {
        'quelle': {'name': 'CIA: The World Factbook (Archivstand, als JSON von factbook/factbook.json)', 'url': 'https://github.com/factbook/factbook.json', 'lizenz': 'Public Domain'},
        'stand': 'letzter Archivstand vor der Einstellung des Factbook im Februar 2026, abgerufen %s; Bezugsjahr je Wert, wenn die Quelle eines nennt' % HEUTE,
        'genauigkeit': 'Landeswerte, oft Schätzungen („est.“) der Quelle',
        'hinweis': 'Das Factbook wird seit Februar 2026 nicht mehr aktualisiert. Klima, Naturgefahren, Umweltprobleme und Bodenschätze sind Stichworte: Der englische Text der Quelle wurde nach festen Begriffen durchsucht, nicht übersetzt. Fehlt ein Stichwort, heißt das nicht, dass es dort nicht vorkommt. Namen von Bergen und Städten stehen in der Schreibweise der Quelle. Strom: Anteile an der installierten Kraftwerksleistung, nicht am erzeugten Strom. Energieverbrauch von Btu in kWh umgerechnet.',
        'felder': felder, 'texte': texte,
    }
    pfad = os.path.join(ZIEL, 'laenderfakten.js')
    with open(pfad, 'w', encoding='utf-8') as f:
        f.write('// Zusätzliche Länderfakten für den Steckbrief: CIA World Factbook (Public Domain), Archivstand. Erzeugt mit werkzeuge/laenderfakten_aufbereiten.py\n')
        f.write('(window.Geoatlas = window.Geoatlas || {}).daten = window.Geoatlas.daten || {};\n')
        f.write('Geoatlas.daten.laenderfakten = ' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('geschrieben', pfad, os.path.getsize(pfad) // 1024, 'KB;', len(texte), 'Länder')
    for k in felder:
        print(' ', k, len(werte[k]))
    print('nicht zugeordnet:', sorted(unbekannt))
    print('Bodenschätze ohne Übersetzung (häufigste):', sorted(rohstoff_offen.items(), key=lambda x: -x[1])[:40])


if __name__ == '__main__':
    main()
