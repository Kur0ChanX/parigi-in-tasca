#!/usr/bin/env python3
"""Scheda «🍽️ Mangiare» della guida di dicembre (C34, Mario 9/12/2026: «una ricerca dei migliori ristoranti di Parigi…
divisi per cibo… con piccola review con voti e dove si trova… mi manda a maps e the fork o tripadvisor»).

Unisce le ricerche in research_notes/ristoranti/ (zona*.json del 23/11 + ricontrollo-9-12.json, cat-*.json del 9/12)
(+ reddit-9-12.json, specialita-9-12.json) e scrive la lista compatta nella pagina, fra i segni /*MANGIARE-INIZIO*/ e /*MANGIARE-FINE*/.
Uso: python3 -I tools/fai-mangiare.py            (scrive la pagina)
     python3 -I tools/fai-mangiare.py --controlla (VERO se la pagina ha già la lista giusta; esce con 1 se no)
"""
import glob, json, os, re, sys, urllib.parse

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(RADICE, 'research_notes', 'ristoranti')
PAGINA = os.path.join(RADICE, 'dicembre', 'parigi-disney-natale.html')
INIZIO, FINE = '/*MANGIARE-INIZIO*/', '/*MANGIARE-FINE*/'
# specialità corta sotto il nome (Mario 9/12 10:09: «nella scheda prima di entrare qual è la loro specialità»)
_SP = os.path.join(DIR, 'specialita-9-12.json')
SPEC = json.load(open(_SP, encoding='utf-8'))['specialita'] if os.path.exists(_SP) else {}
# controllo su Reddit, forum e recensori 2025–2026 (Controllo 36–37, 9/12): chiusi fuori, «hype», giudizio corto, domenica incerta
_RD = os.path.join(DIR, 'reddit-9-12.json')
REDDIT = json.load(open(_RD, encoding='utf-8')) if os.path.exists(_RD) else {}
RD = {x['nome']: x for x in REDDIT.get('controllo', [])}
# foto dei posti (C46, Mario 11/12 17:24 «mancano foto e metti foto attinenti»): file di Wikimedia Commons, del locale
# vero (tipo «locale»); scaricate piccole in dicembre/foto/mangiare/<slug>.webp. Mario 11/12 ~21:25 «se fanno i
# croissant non è che devi farmi la foto del croissant, devi farmi una foto del locale»: le foto «piatto» (esempio) no.
_FT = os.path.join(DIR, 'foto-11-12.json')
FOTO_R = ({x['n']: x for x in json.load(open(_FT, encoding='utf-8')) if x.get('file') and x.get('tipo') == 'locale'}
          if os.path.exists(_FT) else {})
CARTELLA_FOTO = os.path.join(RADICE, 'dicembre', 'foto', 'mangiare')
_YT = os.path.join(DIR, 'foto-youtube-11-12.json')
YT_R = ({v['n']: {'yt': v['yt'], 'cosa': 'copertina del video', 'autore': v['canale'], 'licenza': 'YouTube'}
         for v in json.load(open(_YT, encoding='utf-8')) if v['tipo'] == 'mangiare'} if os.path.exists(_YT) else {})
CUCINE = ['tradizionale', 'carne', 'pesce', 'sushi', 'orientale', 'aperitivo', 'dolci', 'strada']
_SI = os.path.join(DIR, 'foto-siti-12-12.json')  # C46 (Mario 12/12): foto del locale dal suo sito ufficiale
SITI_R = ({v['n']: {'url': v['url'], 'pagina': v['pagina'], 'cosa': v.get('cosa', 'foto dal sito ufficiale'), 'autore': v['sito']}
           for v in json.load(open(_SI, encoding='utf-8')) if v['tipo'] == 'mangiare'} if os.path.exists(_SI) else {})


def corto(t, n):
    t = re.sub(r'\s+', ' ', str(t or '')).strip()
    return t if len(t) <= n else t[:n - 1].rsplit(' ', 1)[0] + '…'


def voti(lista):
    out = []
    for v in lista or []:
        val = str(v.get('valore') or '')
        m = re.search(r'(\d+(?:[.,]\d+)?)\s*/\s*(\d+)', val)
        if not m:
            continue
        fonte = str(v.get('fonte') or '')
        nome = next((k for k in ('Google', 'TripAdvisor', 'TheFork', 'OpenTable') if k.lower() in fonte.lower()), None)
        if not nome:
            continue
        out.append([nome, m.group(1).replace('.', ','), m.group(2), v.get('recensioni') or 0, v.get('url') or ''])
    return out


def url(u):
    u = str(u or '')
    return u if u.startswith('http') else ''


def maps(x):
    u = url(x.get('maps'))
    if u:
        return u
    q = f"{x.get('nome', '')}, {x.get('indirizzo', '')}"
    return 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote_plus(q)


def leggi():
    ric = {}
    p = os.path.join(DIR, 'ricontrollo-9-12.json')
    if os.path.exists(p):
        for r in json.load(open(p, encoding='utf-8')):
            ric[(r.get('file', ''), r.get('nome', ''))] = r
    out, visti = [], set()
    for f in sorted(glob.glob(os.path.join(DIR, 'zona*.json'))) + sorted(glob.glob(os.path.join(DIR, 'cat-*.json'))):
        base = os.path.basename(f)
        ve_file = base in ('zona3-val-europe-cena.json', 'cat-val-europe.json')
        for x in json.load(open(f, encoding='utf-8')):
            r = ric.get((base, x.get('nome', ''))) or {}
            rd = RD.get(x.get('nome')) or {}
            if r.get('ancora_aperto') is False or rd.get('ancora_aperto') is False:
                continue
            chiave = re.sub(r'\W+', '', (x.get('nome') or '').lower())
            if chiave in visti:
                continue
            visti.add(chiave)
            c = x.get('cucina')
            if c not in CUCINE or x.get('lat') is None or x.get('lon') is None:
                continue
            d13 = r.get('aperto_dom13', x.get('aperto_dom13'))
            if d13 is None and not r:
                d13 = bool(re.search(r'\bdom[^:]*:?\s*\d', str(x.get('aperto', '')).lower())) or None
            rec = {
                'n': x.get('nome'), 'c': c, 'st': corto(r.get('sottotipo') or x.get('sottotipo') or '', 40),
                'z': corto(re.sub(r'\s*·.*$', '', str(x.get('zona') or '')), 40), 've': 1 if ve_file else 0,
                'la': round(float(x['lat']), 6), 'lo': round(float(x['lon']), 6), 'f': x.get('fascia') or '',
                'pr': corto(x.get('prezzo'), 170), 'v': voti(x.get('voti')),
                'pe': corto(x.get('perche'), 260), 'as': corto(r.get('assaggia') or x.get('assaggia'), 140),
                'ds': corto(x.get('da_sapere'), 220), 'ap': corto(r.get('aperto') or x.get('aperto'), 240),
                'fe': corto(x.get('fermata'), 90), 'si': url(x.get('sito')), 'tf': url(x.get('thefork')),
                'ta': url(x.get('tripadvisor')), 'mp': maps(x), 'pn': url(x.get('prenota')),
            }
            PA = {'colazione': 'k', 'pranzo': 'p', 'merenda': 'm', 'aperitivo': 'a', 'cena': 'c'}
            pa = ''.join(sorted({PA[x] for x in (x.get('pasti') or []) if x in PA}))
            if pa:
                rec['pa'] = pa
            for k, v in (('d13', d13), ('top', r.get('top', x.get('top'))), ('bb', x.get('best_buy')), ('ni', x.get('nicchia')),
                         ('o70', r.get('prezzo_oltre_70'))):
                if v:
                    rec[k] = 1
            if d13 is False:
                rec['d13'] = 0
            for g in ('lun14', 'mar15', 'mer16'):
                v = r.get('aperto_' + g, x.get('aperto_' + g))
                if v is not None:
                    rec[g] = 1 if v else 0
            if SPEC.get(x.get('nome')):
                rec['sp'] = corto(SPEC[x.get('nome')], 44)
            if rd.get('ancora_aperto'):  # solo i posti ricontrollati davvero
                if rd.get('hype'):
                    rec['hy'] = 1
                if rd.get('giudizio'):
                    rec['gd'] = corto(rd['giudizio'], 170)
                if rd.get('domenica_incerta'):
                    rec['dq'] = 1
            out.append(rec)
    return out


def slug(nome):
    import unicodedata
    t = unicodedata.normalize('NFKD', nome).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:60] or 'posto'


def foto(dati, scarica):
    """Aggiunge img e cr ai posti con una foto scelta; con `scarica` prende quelle che mancano (serve internet)."""
    import pathlib
    cartella = pathlib.Path(CARTELLA_FOTO)
    for d in dati:
        f = FOTO_R.get(d['n'])
        if not f and d['n'] in YT_R:  # C46: copertina YouTube del locale (Mario 11/12 22:02)
            f = YT_R[d['n']]
        if not f and d['n'] in SITI_R:
            f = SITI_R[d['n']]
        if not f:
            continue
        x = {'id': slug(d['n']), 'img': f}
        if scarica and not (cartella / f"{x['id']}.webp").exists():
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
            import importlib
            importlib.import_module('fai-intorno').scarica_foto(x, cartella)
        if (cartella / f"{x['id']}.webp").exists():
            d['img'] = f"foto/mangiare/{x['id']}.webp"
            d['cr'] = re.sub(r'[<>"&]', '', ' · '.join(t for t in (f.get('cosa'), f.get('autore'), f.get('licenza')) if t))[:120]
            if f.get('yt') or f.get('pagina'):
                d['yl'] = 'https://www.youtube.com/watch?v=' + f['yt'] if f.get('yt') else f['pagina']


def assaggia(dati):
    """«😋 Da assaggiare a Parigi»: cose tipiche → i posti della lista che le fanno (solo quelli che ci sono)."""
    nomi = {d['n'] for d in dati}
    out = []
    for a in REDDIT.get('da_assaggiare', []):
        n = [p for p in a.get('posti', []) if p in nomi]
        if n:
            out.append({'e': a.get('emoji', '😋'), 'c': a.get('cosa'), 'p': corto(a.get('perche'), 120), 'n': n})
    return out


def blocco(dati):
    j = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    return INIZIO + 'const MANGIARE=' + j(dati) + ';const ASSAGGIA=' + j(assaggia(dati)) + ';' + FINE


def main():
    dati = leggi()
    foto(dati, '--controlla' not in sys.argv)
    s = open(PAGINA, encoding='utf-8').read()
    i, j = s.find(INIZIO), s.find(FINE)
    if i < 0 or j < 0:
        sys.exit('Nella pagina mancano i segni ' + INIZIO + ' … ' + FINE)
    nuovo = s[:i] + blocco(dati) + s[j + len(FINE):]
    if '--controlla' in sys.argv:
        ok = nuovo == s
        print(('VERO' if ok else 'FALSO') + f'  lista dei ristoranti nella pagina aggiornata ({len(dati)} posti)')
        sys.exit(0 if ok else 1)
    open(PAGINA, 'w', encoding='utf-8').write(nuovo)
    from collections import Counter
    print(f'{len(dati)} posti scritti nella pagina:', dict(Counter(d["c"] for d in dati)), '· vicino a casa:', sum(d['ve'] for d in dati))


if __name__ == '__main__':
    main()
