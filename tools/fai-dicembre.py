#!/usr/bin/env python3
"""Rifà la web app di dicembre per il sito: dicembre/index.html = intestazione del sito + la pagina.

La pagina si modifica SOLO in dicembre/parigi-disney-natale.html (la stessa che va su claude.ai).
Icona e anteprima del link (WhatsApp, Telegram): python3 -I tools/fai-icona-lumiere.py (v60, immagine vera) (immagini nuove: alza ?v= qui sotto).
Uso:
  python3 -I tools/fai-dicembre.py              rifà dicembre/index.html
  python3 -I tools/fai-dicembre.py --controlla  esce con 1 se index.html non è allineato (prima di pubblicare)
"""
import json
import pathlib
import re
import sys

RADICE = pathlib.Path(__file__).resolve().parent.parent
SORGENTE = RADICE / 'dicembre' / 'parigi-disney-natale.html'
USCITA = RADICE / 'dicembre' / 'index.html'
VERSIONE = RADICE / 'dicembre' / 'versione.json'  # C17: il numero dell'ultima versione, per il tasto «Aggiorna versione»

TESTA = """<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<!-- File fatto da tools/fai-dicembre.py: non modificarlo a mano, si cambia dicembre/parigi-disney-natale.html -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="Lumière, la vostra guida di Parigi e Disneyland, 13–17 dicembre: mercatini, mangiare, Disney e giorno per giorno.">
<meta name="theme-color" content="#0A1230">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Lumière">
<meta property="og:title" content="Lumière · Parigi e Disneyland, 13–17 dicembre">
<meta property="og:description" content="Mercatini di Natale, alloggi a confronto e giorno per giorno, in 2 senza auto.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kur0chanx.github.io/parigi-in-tasca/dicembre/">
<meta property="og:site_name" content="Parigi in tasca">
<meta property="og:locale" content="it_IT">
<meta property="og:image" content="https://kur0chanx.github.io/parigi-in-tasca/dicembre/anteprima.jpg?v=7">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Notte blu con la Torre Eiffel dorata, un castello da fiaba, la luna e le stelle: «Lumière · Parigi e Disneyland, 13–17 dicembre 2026»">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icona-192.png?v=8">
<link rel="apple-touch-icon" href="icona-180.png?v=8">
"""

CODA = """
<script>
/* Senza rete (metro, roaming): la pagina si salva sul telefono alla prima apertura. */
if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {}); });
}
</script>
</body>
</html>
"""


def costruisci() -> str:
    pagina = SORGENTE.read_text(encoding='utf-8').rstrip('\n')
    return TESTA + pagina + '\n' + CODA


def versione() -> str:
    m = re.search(r'const VERSIONI=\[\s*\{v:(\d+)', SORGENTE.read_text(encoding='utf-8'))
    if not m:
        raise SystemExit('FALSO: manca «const VERSIONI=[{v:…» nella pagina')
    return json.dumps({'v': int(m.group(1))}) + '\n'


def main() -> int:
    nuovo = costruisci()
    ver = versione()
    if '--controlla' in sys.argv[1:]:
        vecchio = USCITA.read_text(encoding='utf-8') if USCITA.exists() else ''
        if vecchio != nuovo:
            print('FALSO: dicembre/index.html non è allineato alla pagina. Rifallo: python3 -I tools/fai-dicembre.py')
            return 1
        if not VERSIONE.exists() or VERSIONE.read_text(encoding='utf-8') != ver:
            print('FALSO: dicembre/versione.json non ha il numero della pagina. Rifallo: python3 -I tools/fai-dicembre.py')
            return 1
        print('VERO: dicembre/index.html allineato alla pagina')
        return 0
    USCITA.write_text(nuovo, encoding='utf-8')
    VERSIONE.write_text(ver, encoding='utf-8')
    print(f'Scritto {USCITA.relative_to(RADICE)} ({len(nuovo.encode())} byte)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
