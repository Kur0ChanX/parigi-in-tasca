#!/usr/bin/env python3
"""Strade a piedi vere sulla mappa della guida di dicembre (C34 punto 6: prima le linee a piedi erano dritte).

Per ogni tratto a piedi (['w', [...]]) di VISTE nella pagina chiede il percorso pedonale a OSRM di FOSSGIS
(routing.openstreetmap.de/routed-foot, dati © OpenStreetMap), passando dalle vie scritte nel testo delle tappe
(VIA qui sotto: centro della via da Nominatim/OpenStreetMap, controllato il 9/12/2026), e lo scrive nella pagina
fra i segni /*STRADE-INIZIO*/ e /*STRADE-FINE*/. Senza percorso la pagina disegna la linea dritta di prima.
Metri e minuti salvati vanno da punto a punto della mappa (centro della stazione, del giardino…), non da un'uscita o un
ingresso: per correggere un tempo scritto nelle tappe, prima misurare dall'ingresso più vicino (ERRORI 09/12).
Uso: python3 -I tools/fai-strade.py --scarica   (chiede i percorsi e salva research_notes/strade/strade-a-piedi.json)
     python3 -I tools/fai-strade.py             (scrive la pagina dal file salvato, senza rete)
     python3 -I tools/fai-strade.py --controlla (VERO se la pagina ha i percorsi giusti e passano dalle tappe; 1 se no)
"""
import json, math, os, re, sys, time, urllib.request

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGINA = os.path.join(RADICE, 'dicembre', 'parigi-disney-natale.html')
DATI = os.path.join(RADICE, 'research_notes', 'strade', 'strade-a-piedi.json')
INIZIO, FINE = '/*STRADE-INIZIO*/', '/*STRADE-FINE*/'
OSRM = 'https://routing.openstreetmap.de/routed-foot/route/v1/driving/'
VICINO = 55     # metri: il percorso passa così vicino a ogni tappa e via (l'omino accende la tappa sotto i 60 m)
TOLLERANZA = 2.5  # metri di semplificazione della linea

# Vie dette nel testo delle tappe: il percorso più corto a volte ne prende un'altra, quindi ci passa per forza.
VIA = {
    'chat>hdv': [(48.8584, 2.3487, 'rue de Rivoli')],
    'hdv>nd': [(48.85548, 2.35057, "pont d'Arcole")],
    'nd>ndm': [(48.8526, 2.34844, 'pont au Double')],
    'ndm>sm': [(48.85294, 2.34586, 'rue de la Huchette')],
    'sm>sg': [(48.85331, 2.34235, 'rue Saint-André-des-Arts'), (48.85359, 2.33637, 'rue de Buci')],
    '48.871,2.3317>pv': [(48.86928, 2.33123, 'rue de la Paix')],
    'pv>tu': [(48.86627, 2.32824, 'rue de Castiglione')],
}


def num(x):
    return str(int(x)) if float(x).is_integer() else repr(float(x))


def nome(p):  # come kS() nella pagina: nome della tappa, o "lat,lon" scritto come lo scrive JavaScript
    return p if isinstance(p, str) else num(p[0]) + ',' + num(p[1])


def leggi_pagina(s):
    i = s.find('const P={')
    P = {k: [float(a), float(b)] for k, a, b in re.findall(r'(\w+):\[([\d.]+),([\d.]+)\]', s[i:s.find('};', i)])}
    i = s.find('const VISTE={')
    viste = s[i:s.find('\n};', i)]
    segs = []
    for corpo in re.findall(r"\['w',\[((?:[^\[\]]|\[[^\[\]]*\])*)\]\]", viste):
        pp = [x[0] if x[0] else [float(x[1]), float(x[2])] for x in re.findall(r"'(\w+)'|\[([\d.]+),([\d.]+)\]", corpo)]
        segs.append(pp)
    return P, segs


def metri(a, b):
    r = math.pi / 180
    x = math.sin((b[0] - a[0]) * r / 2) ** 2 + math.cos(a[0] * r) * math.cos(b[0] * r) * math.sin((b[1] - a[1]) * r / 2) ** 2
    return 2 * 6371e3 * math.asin(math.sqrt(x))


def da_linea(p, linea):  # distanza in metri di p dalla linea (pezzi corti: piano locale)
    k = math.cos(p[0] * math.pi / 180) * 111320
    xy = lambda q: ((q[1] - p[1]) * k, (q[0] - p[0]) * 110540)
    best = 1e9
    for a, b in zip(linea, linea[1:]):
        (ax, ay), (bx, by) = xy(a), xy(b)
        dx, dy = bx - ax, by - ay
        t = max(0, min(1, -(ax * dx + ay * dy) / ((dx * dx + dy * dy) or 1)))
        best = min(best, math.hypot(ax + t * dx, ay + t * dy))
    return best


def semplifica(pts, tol):  # Douglas-Peucker
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    i, dmax = 0, -1
    for j in range(1, len(pts) - 1):
        d = da_linea(pts[j], [a, b])
        if d > dmax:
            i, dmax = j, d
    if dmax <= tol:
        return [a, b]
    return semplifica(pts[:i + 1], tol)[:-1] + semplifica(pts[i:], tol)


def chiedi(coords):
    u = OSRM + ';'.join(f'{c[1]},{c[0]}' for c in coords) + '?overview=full&geometries=geojson&continue_straight=false'
    err = 'codice non Ok'
    for prova in range(4):
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'guida-viaggio/1.0'})
            r = json.load(urllib.request.urlopen(req, timeout=30))
            if r.get('code') == 'Ok':
                return r['routes'][0]
        except Exception as e:  # rete: riprovo con attesa crescente
            err = e
        time.sleep(2 ** prova)
    sys.exit(f'OSRM non risponde per {coords}: {err}')


def scarica(P, segs):
    out = {}
    for pp in segs:
        chiave = '>'.join(nome(p) for p in pp)
        if chiave in out:
            continue
        coords, tratti = [], []
        for a, b in zip(pp, pp[1:]):
            pa, pb = (P[a] if isinstance(a, str) else a), (P[b] if isinstance(b, str) else b)
            if not coords:
                coords.append(pa)
            vie = VIA.get(nome(a) + '>' + nome(b), [])
            coords += [[v[0], v[1]] for v in vie] + [pb]
            tratti.append({'da': nome(a), 'a': nome(b), 'vie': [v[2] for v in vie], 'n': len(vie) + 1})
        r = chiedi(coords)
        gambe = r['legs']
        g = 0
        for t in tratti:  # metri e minuti di ogni tratto fra due tappe (somma delle gambe fra le vie)
            sel = gambe[g:g + t.pop('n')]
            g += len(sel)
            t['metri'] = round(sum(x['distance'] for x in sel))
            t['minuti'] = round(sum(x['duration'] for x in sel) / 60, 1)
        linea = [[round(c[1], 5), round(c[0], 5)] for c in r['geometry']['coordinates']]
        linea = semplifica(linea, TOLLERANZA)
        out[chiave] = {'metri': round(r['distance']), 'minuti': round(r['duration'] / 60, 1), 'tratti': tratti, 'punti': linea}
        print(f'{chiave}: {len(linea)} punti, {round(r["distance"])} m')
        time.sleep(1)
    os.makedirs(os.path.dirname(DATI), exist_ok=True)
    dati = {'fonte': 'OSRM FOSSGIS routed-foot (routing.openstreetmap.de), dati © OpenStreetMap (ODbL)',
            'scaricato': time.strftime('%d/%m/%Y'), 'percorsi': out}
    with open(DATI, 'w', encoding='utf-8') as f:
        json.dump(dati, f, ensure_ascii=False, indent=1)
    return dati


def blocco(dati):
    strade = {k: v['punti'] for k, v in dati['percorsi'].items()}
    return INIZIO + 'const STRADE=' + json.dumps(strade, separators=(',', ':')) + ';' + FINE


def controlla(P, segs, dati):
    errori = []
    for pp in segs:
        chiave = '>'.join(nome(p) for p in pp)
        v = dati['percorsi'].get(chiave)
        if not v:
            errori.append(f'manca il percorso di {chiave} (rifai --scarica)')
            continue
        linea = v['punti']
        tappe = [(nome(p), P[p] if isinstance(p, str) else p) for p in pp]
        tappe += [(x[2], (x[0], x[1])) for a, b in zip(pp, pp[1:]) for x in VIA.get(nome(a) + '>' + nome(b), [])]
        for n, q in tappe:
            d = da_linea(q, linea)
            if d > VICINO:
                errori.append(f'{chiave}: passa a {d:.0f} m da {n} (massimo {VICINO})')
    return errori


def main():
    s = open(PAGINA, encoding='utf-8').read()
    P, segs = leggi_pagina(s)
    if not segs:
        sys.exit('Nella pagina non trovo i tratti a piedi di VISTE')
    if '--scarica' in sys.argv:
        dati = scarica(P, segs)
    else:
        if not os.path.exists(DATI):
            sys.exit('Manca ' + DATI + ': prima --scarica')
        dati = json.load(open(DATI, encoding='utf-8'))
    i, j = s.find(INIZIO), s.find(FINE)
    if i < 0 or j < 0:
        sys.exit('Nella pagina mancano i segni ' + INIZIO + ' … ' + FINE)
    nuovo = s[:i] + blocco(dati) + s[j + len(FINE):]
    errori = controlla(P, segs, dati)
    if '--controlla' in sys.argv:
        if nuovo != s:
            errori.append('i percorsi nella pagina non sono quelli del file (rifai: python3 -I tools/fai-strade.py)')
        for e in errori:
            print('FALSO:', e)
        print('VERO: strade a piedi a posto' if not errori else '')
        sys.exit(1 if errori else 0)
    for e in errori:
        print('ATTENZIONE:', e)
    if nuovo != s:
        open(PAGINA, 'w', encoding='utf-8').write(nuovo)
    print(f'Scritte {len(dati["percorsi"])} strade a piedi ({len(blocco(dati)) // 1024} KB) nella pagina')


if __name__ == '__main__':
    main()
