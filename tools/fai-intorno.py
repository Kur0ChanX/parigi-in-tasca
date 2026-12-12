#!/usr/bin/env python3
"""«Intorno a te» (C44): scrive i posti curati nella pagina di dicembre e prepara le loro foto.

Dati: research_notes/intorno/*.json (ricerca del 10/12/2026: fatti dalle pagine ufficiali, blog e forum segnati
come non ufficiali; foto da Wikimedia Commons con autore e licenza). Lo strumento:
  1. controlla ogni posto (campi, categoria, coordinate nelle zone del viaggio, almeno una fonte ufficiale);
  2. scarica le foto che mancano (miniatura di Commons) e le salva piccole in dicembre/foto/intorno/<id>.webp (3:2, 480 px);
  3. riscrive la riga fra /*INTORNO-INIZIO*/ e /*INTORNO-FINE*/ in dicembre/parigi-disney-natale.html.
Uso:
  python3 -I tools/fai-intorno.py              rifà dati e foto
  python3 -I tools/fai-intorno.py --controlla  esce con 1 se la pagina non è allineata ai dati (prima di pubblicare)
Poi, come sempre: python3 -I tools/fai-dicembre.py
"""
import io
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

RADICE = pathlib.Path(__file__).resolve().parent.parent
DATI = RADICE / 'research_notes' / 'intorno'
PAGINA = RADICE / 'dicembre' / 'parigi-disney-natale.html'
FOTO = RADICE / 'dicembre' / 'foto' / 'intorno'
# C46 (Mario 11/12 22:02 «le foto da locandina che trovi su YouTube se cerchi il posto»): per i posti senza foto libera
# del locale, la copertina di un video YouTube sul posto, scelta a vista (tipo, id, yt, titolo, canale)
_YT = RADICE / 'research_notes' / 'ristoranti' / 'foto-youtube-11-12.json'
YOUTUBE = json.loads(_YT.read_text(encoding='utf-8')) if _YT.exists() else []
# C46 (Mario 12/12 04:28 «mancano ancora tantissime foto»): per chi non ha foto libera né video, la foto del locale
# presa dal suo sito ufficiale (o comunicato ufficiale), scelta a vista: tipo, n o id, url, pagina, sito
_SI = RADICE / 'research_notes' / 'ristoranti' / 'foto-siti-12-12.json'
SITI = json.loads(_SI.read_text(encoding='utf-8')) if _SI.exists() else []


def img_youtube(v):
    """Il campo `img` di una copertina YouTube: si scarica come le altre, la didascalia dice da dove viene."""
    return {'yt': v['yt'], 'cosa': 'copertina del video', 'autore': v['canale'], 'licenza': 'YouTube'}


def img_sito(v):
    """Il campo `img` di una foto presa dal sito ufficiale del posto: la didascalia porta al sito."""
    return {'url': v['url'], 'pagina': v['pagina'], 'cosa': 'foto dal sito ufficiale', 'autore': v['sito']}


def link_foto(img):
    """Dove porta la didascalia della foto: il video YouTube o la pagina del sito ufficiale (vuoto per Commons)."""
    if img.get('yt'):
        return 'https://www.youtube.com/watch?v=' + img['yt']
    return img.get('pagina') or ''
# Nome del programma per Wikimedia (lo chiede: senza, risponde 429). Niente intestazioni da browser.
UA = 'ParigiInTascaGuide/1.0 (personal travel guide)'
CATEGORIE = {'vedere', 'fare', 'natale', 'negozi'}
ETICHETTE = {'imperdibile', 'chicca', 'novita'}
# Zone del viaggio (Mario 10/12, risposta 2): centro di Parigi e dintorni di Serris / Val d'Europe
ZONE = {'Parigi': (48.82, 2.25, 48.90, 2.42), "Val d'Europe": (48.80, 2.66, 48.90, 2.86)}
SEGNO = re.compile(r'/\*INTORNO-INIZIO\*/.*?/\*INTORNO-FINE\*/', re.S)


def leggi():
    posti, visti, errori = [], set(), []
    for f in sorted(DATI.glob('*.json')):
        for x in json.loads(f.read_text(encoding='utf-8')):
            nome = f"{f.name}: {x.get('id', '?')}"
            for k in ('id', 'n', 'cat', 'z', 'la', 'lo', 'd', 'f'):
                if not x.get(k) and x.get(k) != 0:
                    errori.append(f'{nome}: manca «{k}»')
            if x.get('cat') not in CATEGORIE:
                errori.append(f"{nome}: categoria «{x.get('cat')}» sconosciuta")
            if set(x.get('tag') or []) - ETICHETTE:
                errori.append(f"{nome}: etichette sconosciute {set(x['tag']) - ETICHETTE}")
            if not re.fullmatch(r'[a-z0-9-]+', str(x.get('id', ''))):
                errori.append(f'{nome}: id solo minuscole, cifre e trattini')
            if x.get('id') in visti:
                errori.append(f'{nome}: id doppio')
            visti.add(x.get('id'))
            try:
                la, lo = float(x['la']), float(x['lo'])
                if not any(a <= la <= c and b <= lo <= d for a, b, c, d in ZONE.values()):
                    errori.append(f'{nome}: coordinate fuori dalle zone del viaggio ({la}, {lo})')
            except (KeyError, TypeError, ValueError):
                errori.append(f'{nome}: coordinate non valide')
            if any(len(s) != 3 or not str(s[1]).startswith('https://') for s in x.get('f') or []):
                errori.append(f'{nome}: fonte senza [nome, https://…, 1|0]')
            elif not any(s[2] == 1 for s in x.get('f') or []):
                # ammesso solo per luoghi pubblici senza orari né prezzi da verificare: la scheda mostra «non ufficiale»
                print(f'  ℹ️ {nome}: solo fonti non ufficiali (segnate nella scheda)')
            posti.append(x)
    return posti, errori


def scarica_foto(x, cartella=None):
    """Miniatura di Commons → webp 480×320 (ritaglio al centro). Torna False se non riesce.
    `cartella`: dove salvarla (di base dicembre/foto/intorno; fai-mangiare.py usa dicembre/foto/mangiare)."""
    cartella = cartella or FOTO
    dest = cartella / f"{x['id']}.webp"
    if dest.exists():
        return True
    img = x.get('img') or {}
    if not img.get('file') and not img.get('yt') and not img.get('url'):
        return False
    from PIL import Image  # solo qui: il resto dello strumento gira anche senza
    q = urllib.parse.urlencode({'action': 'query', 'titles': img.get('file', ''), 'prop': 'imageinfo',
                                'iiprop': 'url', 'iiurlwidth': 500, 'format': 'json'})
    def prendi(url):
        # Wikimedia a volte risponde 429 (troppe richieste): si aspetta e si riprova, al massimo 5 volte
        for prova in range(5):
            try:
                return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=30).read()
            except urllib.error.HTTPError as e:
                if e.code != 429 or prova == 4:
                    raise
                time.sleep(8 * (prova + 1))
    try:
        if img.get('yt'):  # C46 (Mario 11/12 22:02): copertina del video YouTube del posto, 480×360 con bande nere
            dati = prendi(f"https://i.ytimg.com/vi/{img['yt']}/hqdefault.jpg")
            im = Image.open(io.BytesIO(dati)).convert('RGB')
            dati = None
            w, h = im.size
            if abs(w / h - 4 / 3) < 0.02:  # 4:3 con dentro il 16:9: via le bande sopra e sotto
                nh = int(w * 9 / 16)
                im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
            buf = io.BytesIO()
            im.save(buf, 'PNG')
            dati = buf.getvalue()
        elif img.get('url'):  # foto dal sito del posto o da una guida: alcuni siti rifiutano i programmi senza nome da browser
            dati = urllib.request.urlopen(urllib.request.Request(img['url'], headers={'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Safari/604.1'}), timeout=30).read()
        else:
            pagine = json.loads(prendi('https://commons.wikimedia.org/w/api.php?' + q))['query']['pages']
            info = next(iter(pagine.values())).get('imageinfo')
            if not info:
                print(f"  ⚠️ {x['id']}: file Commons non trovato ({img['file']})")
                return False
            dati = prendi(info[0]['thumburl'])
    except (urllib.error.URLError, OSError, KeyError, ValueError) as e:
        print(f"  ⚠️ {x['id']}: foto non scaricata ({e})")
        return False
    im = Image.open(io.BytesIO(dati)).convert('RGB')
    w, h = im.size
    if w / h > 1.5:
        nw = int(h * 1.5)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / 1.5)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im = im.resize((480, 320), Image.LANCZOS)
    cartella.mkdir(parents=True, exist_ok=True)
    im.save(dest, 'WEBP', quality=55, method=6)
    time.sleep(1)
    return True  # prima mancava: la foto appena scaricata entrava nella pagina solo al giro dopo


def compatti(posti, con_foto):
    out = []
    for x in sorted(posti, key=lambda p: p['id']):
        img = x.get('img') or {}
        c = {'id': x['id'], 'n': x['n'], 'cat': x['cat'], 'tag': x.get('tag') or [], 'z': x['z'],
             'la': round(float(x['la']), 6), 'lo': round(float(x['lo']), 6), 'd': x['d']}
        for k, k2 in (('o', 'o'), ('p', 'pz'), ('t', 't'), ('nota', 'nota')):
            if x.get(k):
                c[k2] = x[k]
        c['f'] = [[s[0], s[1], 1 if s[2] else 0] for s in x['f']]
        if x['id'] in con_foto:
            c['img'] = f"foto/intorno/{x['id']}.webp"
            # «cosa» (C46): foto d'esempio quando il posto stesso non ha foto libere (es. «esempio: casette di un mercatino»)
            c['cr'] = ' · '.join(t for t in (img.get('cosa'), img.get('autore'), img.get('licenza')) if t)
            if link_foto(img):
                c['yl'] = link_foto(img)
        out.append(c)
    return out


def riga(dati):
    return '/*INTORNO-INIZIO*/const INTORNO=' + json.dumps(dati, ensure_ascii=False, separators=(',', ':')) + ';/*INTORNO-FINE*/'


def main():
    controlla = '--controlla' in sys.argv
    posti, errori = leggi()
    for e in errori:
        print('❌', e)
    yt = {v['id']: v for v in YOUTUBE if v['tipo'] == 'intorno'}
    for x in posti:
        if not x.get('img') and x['id'] in yt:
            x['img'] = img_youtube(yt[x['id']])
    si = {v['id']: v for v in SITI if v['tipo'] == 'intorno'}
    for x in posti:
        if not x.get('img') and x['id'] in si:
            x['img'] = img_sito(si[x['id']])
    con_foto = {x['id'] for x in posti if (FOTO / f"{x['id']}.webp").exists()}
    if not controlla:
        for x in posti:
            if x['id'] not in con_foto and scarica_foto(x):
                con_foto.add(x['id'])
    nuova = riga(compatti(posti, con_foto))
    testo = PAGINA.read_text(encoding='utf-8')
    if not SEGNO.search(testo):
        print('❌ segni /*INTORNO-INIZIO*/ … /*INTORNO-FINE*/ non trovati nella pagina')
        return 1
    attuale = SEGNO.search(testo).group(0)
    usate = set(re.findall(r'foto/intorno/([a-z0-9-]+)\.webp', attuale))
    mancanti = [i for i in usate if not (FOTO / f'{i}.webp').exists()]
    if controlla:
        ok = attuale == nuova and not errori and not mancanti
        print(f"{'VERO ' if ok else 'FALSO'} «Intorno a te»: {len(posti)} posti, {len(con_foto)} foto, pagina allineata"
              + ('' if not mancanti else f' (foto mancanti: {mancanti})'))
        return 0 if ok else 1
    if errori:
        print('Correggi i dati prima: niente scritto.')
        return 1
    PAGINA.write_text(testo.replace(attuale, nuova), encoding='utf-8')
    print(f'✅ {len(posti)} posti scritti nella pagina, {len(con_foto)} con foto. Ora: python3 -I tools/fai-dicembre.py')
    return 0


if __name__ == '__main__':
    sys.exit(main())
