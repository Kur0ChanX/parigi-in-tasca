# C43 · Guida di dicembre tutta stile Disney (Controllo 43, 10/12/2026)

Parole di Mario (10/12, dopo le proposte 2 e 3 della barra a icone a linea):
> L'aereo l'hai fatto in modo pessimo. Scusa, non puoi utilizzare delle icone di Disneyland. Tutto ciò che puoi fare di Disneyland ufficiale, non puoi farlo. Tanto la guardo solo io l'app. Almeno tanto dopo il viaggio la cancello, cioè non me ne faccio niente. Almeno rendimela speciale, fatta tutta stile Disney. Rendimi felice.
> Distano dai pixel, magari scontornando, non lo so, facendo delle piccole icone, eccetera, e abbellimenti vari.

Prima ancora: «i tasti di sotto non rispecchiano il template moderno».

## Scelte in corsa
- Proposte 2 e 3 (icone a linea disegnate da me) scartate: Mario vuole immagini Disney vere, scontornate (come l'icona Lumière).
- Proposta 4 «barra Disney»: Tockins (Adesso, l'orologio), Marie degli Aristogatti (Domenica, Parigi), Rémy col cucchiaio (Mangiare; immagine di Mario 10/12, scontornata). Mario 10/12 dopo la foto 7: icone INTERE (cucchiaio e Genio interi), Domenica = Jack vestito da Babbo Natale (Nightmare Before Christmas) al posto di Marie, Topolino (Disney), Dumbo in volo con Timoteo (Ritorno; immagine di Mario 10/12, scontornata con `strumenti/scontorna.py`), Genio col cilindro (Info; immagine di Mario 10/12, già trasparente). Immagini da Disney Wiki (file in `archivio/2026-12-10-barra-in-basso/strumenti/icone.py; icone in lavoro/icone/`), orecchie d'oro di Topolino dietro la scelta. Foto: `archivio/2026-12-10-barra-in-basso/4-disney.png`. Aspetta DOMANDA 1.
- Copyright: già deciso da Mario (09/12 23:17, uso solo suo, pagina `noindex`).

- Controllo 44 (10/12): v62 pronta, NON pubblicata. Icone intere (`strumenti/icone.py` senza ritagli; Tockins, Topolino e Jack da Disney Wiki: «Cogsworth transparent.png», «Mickey Mouse image transparent.png», «Jack Skellington (Santa outfit) KHII.png»; alternativa Jack «Disney Emoji Blitz - Pin Emoji - Santa Jack.png»). Foto 8 `archivio/2026-12-10-barra-in-basso/8-v62-intere.png`: Jack A intero (nella pagina ora) o B col cappello. DOMANDA 2 abbellimenti ancora aperta.

- Controllo 44: v62 online (Malefica su Adesso, immagine di Mario). DOMANDA 2: Mario vuole foto e video (tranne 6, chiaro): `archivio/2026-12-10-abbellimenti/` 11-16, fatti con `prove.js` (solo prove, pagina vera non toccata).
- Mario 10/12: «usa meteo più attendibile possibile» → prossimo lavoro: oggi Open-Meteo «migliore scelta automatica»; valuto Météo-France (servizio ufficiale francese) per i primi giorni.
- Mario 10/12: «non sò se quello della marina sia il più attendibile» · «metti meteo per fonte» · «magari sotto posso selezionare 3 fonti le più beritiere e attendibili in piccolo che non sporchino la bella pagina» → 3 tasti piccoli sotto il meteo: Météo-France (base, 4 giorni; documento ECMWF 2024: AROME il migliore sulla Francia), Centro europeo ECMWF (il migliore a più giorni), servizio tedesco DWD; giorni oltre la portata dal Centro europeo con «*». Prova nuova in prova-web-app.js. Limite giornaliero di Open-Meteo raggiunto dal contenitore: prova coi dati finti.
