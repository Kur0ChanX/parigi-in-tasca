# C34 · Guida di dicembre più smart e moderna (dopo la v55)

## Parole di Mario (9/12 ~08:30)
> Poi falla diventare molto piú smart è utile prendi spunto da app famose gold standard e migliora la grafica falla moderna

## Stato
- 9/12: v55 online (C33). Prima del codice: domande a Mario (stile grafico, cosa aggiungere), poi specifica qui.
- Già nella v55 (non rifare): barra in basso a 5 schede, «Adesso» con la prossima tappa, meteo Open-Meteo, «Prima di partire», mappa del giro con «📍 Dove sono», «🧭 Portami a casa», messaggio in francese ai gestori.
- Vincolo: partenza domenica 13 mattina. Ultima versione nuova sabato 12 entro le 18 (poi solo correzioni urgenti), così la guida sul telefono è quella provata.

## Idee prese dalle app di riferimento (da far scegliere a Mario)
- Citymapper / Google Maps: conto alla rovescia grande al prossimo treno, barra del giorno che avanza.
- Apple Wallet: schede «portafoglio» (volo, appartamento, biglietti) con copia e apri al tocco.
- Meteo ora per ora con consiglio (ombrello, guanti).
- Frasi utili in francese che il telefono pronuncia.
- Lista «prima di uscire» ogni mattina.

## Parole di Mario (9/12 ~08:55)
> 11    domanda 2, 1 2 3
>
> non ci sono funzioni piú utili per spostarsi o orientarsi?
> e soprattutto una ricerca dei migliori ristoranti di Parigi non prezzi spropositati da stellato a 200 euro a persona
> divisi per cibo esempio tradizionale francese, sushi, orientale , Carne, Pesce, aperitivo, dolci o golosità le migloori del posto assolutamente da non perdere.
> preso da recensioni siti e forum di utenti ecc ecc che cercano posto non solo blasonati  ma anche nicchie ecc ricerca approfondita accurata con piccola review con voti e dove si trova magari mi manda a maps e the fork o tripadvisor o google ecc ecc ne voglio tanti di ristoranti in ordine di filtri anche aggiungi anche bancarelle o piccoli locali food con sfiziosità da non perdere ecc ecc

> (9/12 ~09:05) con un tasto carica la posizione attuale e ti dice la distanza del posto e ti manda a maps

## Specifica (9/12)
- DOMANDA 1 = 1 (letto «11» come «1»): notte di Natale rifinita (schede di vetro, titoli grandi, piccole animazioni).
- DOMANDA 2 = 1, 2, 3: conto alla rovescia del prossimo treno e barra della giornata in «Adesso»; schede «portafoglio» (volo, appartamento, biglietti) con copia/apri; meteo ora per ora con consiglio.
- **Mangiare** (nuova scheda nella barra in basso): ristoranti per tipo (tradizionale francese, sushi e giapponese, orientale, carne, pesce, aperitivo, dolci e golosità, cibo di strada e bancarelle), filtri (tipo, aperto domenica 13, vicino a me, Parigi o vicino all'alloggio, nicchia), scheda corta con voti delle fonti (Google, TheFork, TripAdvisor: «non ufficiale»), perché andarci, piatto da non perdere, prezzo a testa, link a Maps/TheFork/TripAdvisor/sito. Tetto: niente stellati costosi (fino a ~70 € a testa; oltre, raro e segnato).
- Tasto «📍 Dove sono» in Mangiare: carica la posizione, scrive la distanza (a piedi) di ogni locale, li ordina dal più vicino; ogni scheda ha «Portami» che apre Google Maps a piedi.
- Ricerca 9/12: 5 aiutanti (orientale, aperitivo, dolci, cibo di strada, ricontrollo dei 56 + cene vicino a Val d'Europe) → `research_notes/ristoranti/cat-*.json` e `ricontrollo-9-12.json`; brief in scratchpad (fonti ufficiali per orari e prezzi, voti solo letti con link e data).
- Base: i 56 locali già cercati il 23/11 (`research_notes/ristoranti/*.json`: tradizionale, carne, sushi, pesce): da ricontrollare prezzo e domenica; nuovi: orientale, aperitivo, dolci, cibo di strada.
- Occhio critico: a Parigi si mangia davvero solo domenica 13 (pranzo e cena, molti locali chiusi la domenica: filtro «aperto domenica» in cima); lun–mer sera vicino all'alloggio (Val d'Europe, Montevrain). Il resto della lista serve per un altro viaggio o un cambio di piano.
- Spostarsi e orientarsi (proposte a Mario, vado col consiglio): mappa del giro senza rete, «cosa leggere sul tabellone» per ogni treno, freccia verso la prossima tappa, bagni pubblici vicini (dati ufficiali della città), «mandami dove sei» su WhatsApp.

## Scelte in corsa

## Parole di Mario (9/12, Controllo 36)
> fai scaricare la guida offline anche con i dati cell e fai una sezione per il food completa se non l'hai già fatta

> e publica con i migliori posti food e sfiziosità

Scelte (Controllo 36):
- «pubblica» = sì alla v56 (riga 🛑 delle foto chiusa): esce con dentro anche le strade a piedi vere (`tools/fai-strade.py`, linee col bordo scuro: sulle vie gialle IGN i puntini d'oro non si vedevano) e lo scaricamento coi dati.
- Senza rete coi dati: nel codice nulla bloccava i dati, solo le scritte «col wifi». Misurato 9/12: 322 pezzi di mappa × ~65 KB = circa 20 MB (la pagina diceva 15). Tasto anche in Info; scarica anche la libreria della mappa.
- Cibo: la scheda «🍽️ Mangiare» (168 posti, 8 tipi, «⭐ Da non perdere», «🥐 Dolci», «🌯 Di strada») c'era già nella v56: esce così.

## Parole di Mario (9/12 10:09, Controllo 36) — intere in `docs/MESSAGGI-MARIO-PARALLELA.md`
> Ok, va bene come consiglio. Poi nella parte dei ristoranti metti c'è la loro specialità … nella scheda prima di entrare qual è la loro specialità … sfiziosità, delle bancarelle dove magari fanno le cose tipiche, come ad esempio i posti che ci sono a Napoli … verifica i forum, Reddit, i recensori che fanno recensioni di viaggi, tutti attuali … se non sono chiusi … me li dividi per filtri … migliora un po' l'applicazione … ti do carta bianca … abbiamo solo un giorno per girare Parigi … negozio bello, imperdibile … videogiochi … Disney, Harry Potter, Pixar, anime, manga … chitarristi, hard rock … Stranger Things …

## Specifica v57 (Controllo 36, 9/12)
1. Domenica: mattina +10 minuti dall'Hôtel de Ville (11:30) alle Galeries (15:40), sera uguale (DOMANDA 1 = 1).
2. Mangiare: in ogni scheda, sotto il nome, «🍴 <specialità>» corta e in evidenza (campo `sp`, da `research_notes/ristoranti/specialita-9-12.json`, aiutante A) e il tipo scritto a parole, non solo l'emoji.
3. «😋 Da assaggiare a Parigi»: le cose tipiche (come le bancarelle di Napoli) → 1–3 posti della lista, aperti domenica 13, vicini al giro; tocco → scheda.
4. Controllo su Reddit, forum e recensori di viaggio 2025–2026 dei 55 posti «di strada» e «dolci» (ancora aperti? hype o buoni davvero?) e posti tipici che mancano (aiutante B, `research_notes/ristoranti/reddit-9-12.json`).
5. «🛍️ Per voi due»: negozi imperdibili aperti domenica 13 vicino al giro: videogiochi, anime/manga, Harry Potter, Disney/Pixar, Stranger Things, chitarre/rock (aiutante C, `research_notes/negozi/negozi-9-12.json`); Disney e Pixar anche al Disney Village nei giorni di Disney.
6. Filtri: per tipo (già), più «😋 Sfiziosità» (dolci + di strada) e «☕ Colazione».
Già deciso, non rifare: la ricerca dei 168 posti del 9/12 (C35) con aperture di domenica 13.

## Parole di Mario (9/12 ~10:30, Controllo 36) — intere in `docs/MESSAGGI-MARIO-PARALLELA.md`
> metti poi una piccola sezione, magari … in un bottoncino. Non la voglio in primo piano perché la pagina è molto bella … Per la preparazione della valigia accurata per i giorni che ci siamo, non mettendo magari le cose contate … almeno un paio di mutande, un paio di calze in più, un paio di magliette in più, la roba per dormire … 2 magliette in più per dormire, più il pigiama … magari un 5 maglioncini forse, il giubbotto, lo zainetto da portare a Parigi … i power bank … controlla nelle app Gold Standard per fare la valigia e implementiamola.

## Specifica «🧳 Valigia» (v57, da fare nella Controllo 37)
- Tasto piccolo e discreto (non in primo piano): in Info, dentro o accanto a «Prima di partire»; apre un pannello.
- Quantità dai giorni del viaggio (13→17: 5 giorni, 4 notti) + scorta, mai contate al giusto: mutande e calze giorni + 2 (scarpe bagnate, imprevisti), magliette giorni + 1, 2 magliette per dormire + pigiama, maglioni (Mario: «forse 5»), giubbotto, berretto, sciarpa, guanti, scarpe impermeabili già usate.
- Gruppi come le app migliori (PackPoint, Packr, PackPal: ricerca aggiornata prima): vestiti, notte, igiene (liquidi ≤100 ml in busta da 1 l in cabina), elettronica (power bank in cabina mai in stiva, caricatori, cavi; prese francesi tipo E: le spine italiane piccole entrano, la tripolare grande no), documenti (carta d'identità, carte d'imbarco Volotea, biglietti Disney sul telefono), farmaci, «zainetto per Parigi» della domenica (power bank, ombrello, guanti, acqua, fazzoletti).
- Spunta su ogni voce, conteggio «12 su 30 pronti», «Azzera»; salvataggio solo su quel telefono (ognuno il suo, try/catch), funziona senza rete.
- Vincolo: Volotea tariffa base = solo borsa 40×30×20 sotto il sedile; trolley 55×40×25 solo con imbarco prioritario (`research_notes/…/giovedi_17_orly_verifica.md`). DOMANDA 2 a Mario: che bagaglio avete? La lista cambia (con la sola borsa: meno maglioni, strati addosso in aereo).

## Parole di Mario (9/12 ~10:20, Controllo 36)
> vai avanti come consiglio e pubblica direttamente. Mi fido delle tue scelte, falli in modo accurato e pubblica. Magari stavo pensando, senza rovinare la pagina, che è bellissima esteticamente, è molto moderna, puoi renderla un pochino più Disney senza rovinarla. Conta che magari a me piace Nightmare Before Christmas e a lei piace Malefica. Insomma, tema un pochino Disney, Pixar. Anche Up gli piace tanto Up, Malefica, Harry Potter, e a me piace Nightmare Before Christmas.

Scelte: DOMANDA 2 = consiglio (trolley da cabina + nota borsa); v57 pubblicata senza attesa delle foto; tocco Disney solo con richiami originali (niente immagini dei personaggi sul sito pubblico).

## Parole di Mario (9/12 ~10:25, Controllo 36)
> Se devi fare qualcosa, non farle tu in vettoriale di immagini che fanno veramente schifo, prendile da internet, tanto è a uso interno, non devo pubblicarla da nessuna parte. Prendi immagini vere, fatte bene.

Nota: il sito è pubblico (GitHub Pages): prima di immagini Disney/Warner, domanda a Mario (consegne Controllo 37, passo 3b).

## Parole di Mario (9/12 ~10:40, Controllo 37)
> non mettere per lui e per lei. Boh, non ha molto senso, perché magari le cose che interessano a me interessano anche a lei. L'icona non mi piace molto che è rimasta, l'icona dell'app. Falla in modo professionale, ma stile Parigi e Disneyland. E poi si chiama Natale, non ha molto senso l'icona della guida che si chiama Natale. Magari la chiamiamo guida, non so come si chiamano i nomi delle app, guide così. Boh, guida Parigi mi sembra un po' scontato, non lo so, inventati qualcosa di carino e pubblica.

Scelte (Controllo 37): via «per lui/per lei» dai negozi; icona nuova disegnata (Torre Eiffel dorata davanti, castello da fiaba dietro, luna e stelle, blu notte della guida; niente marchi Disney); nome nuovo deciso da me (Mario: «inventati qualcosa»), cambiabile in un minuto; pubblicata nella v57.

## Parole di Mario (9/12 11:04, Controllo 37) = DOMANDA 1 → 2
> No, no, metti le foto con proprio quelle della Disney, tanto lo devo utilizzare solo io. L'abbiamo fatto anche altre volte, tranquillo. Ti do l'autorizzazione io. Cerca su internet foto Disney proprio. Ridammi il link della pagina che ricarico la nuova icona.

## v58 online (Controllo 38, 09/12 11:32, PR 60)
- Copertine 16:10 con solo il titolo sulla foto (sfumatura blu notte, contrasto misurato ≥ 8:1 sul 5% più chiaro), frase sotto; Malefica in una scheda di Disney; Harry Potter sulla scheda «Per voi due». Foto e fonti: `research_notes/foto/foto-disney-v58.md`. Precaricate dal service worker.
- Scelta mia, da confermare: Malefica del film (Angelina Jolie); scartato «il drago della Tanière è Malefica» (fonti in disaccordo).

## Specifica v58 «tocco Disney» (per la Controllo 38)
- Foto Disney vere da internet (autorizzate da Mario; la pagina ha già `noindex`): Nightmare Before Christmas (Jack, gusto suo), Malefica (lei), Up (la casa coi palloncini), Harry Potter, Pixar. Piccole e curate, SENZA rovinare la grafica (Mario: «bellissima, molto moderna»): es. una striscia o una testata per schermata (Domenica, Disney, Valigia, Mangiare), mai disegni vettoriali fatti da noi.
- Immagini salvate nel repo (vanno anche senza rete), leggere (WebP, ≤60 KB l'una), fonte e data in `research_notes/` e nelle Fonti della pagina.
- Prove: `prova-web-app.js`, `prova-scritte.js`, `controlla-colori.py`, foto a Mario con la scritta in alto; poi v58 pubblicata (Mario: «pubblica direttamente»). Ultima versione nuova sabato 12 entro le 18.

## Parole di Mario (9/12 19:22, Controllo 39) — risposta alla DOMANDA 1 della v58
> No, non voglio abbellimenti così, non voglio abbellimenti così, con foto del genere. No, no, non mi piacciono foto così grandi, volevo delle cose veramente piccole, di contorno, scontornate, e poi non Malefica del film, ma Malefica del cartone animato, eh, messa magari, non so, di contorno per abbellire la pagina, non queste immagini così non le voglio proprio.

> Domanda 2, vai su 1, sì. (= ok a correggere in `.claude/` il driver «scorta», ERRORI 09/12)

> E anche l'icona la voglio creata tipo in stile Disney, però presa da immagini vere, non che la crei tu in vettoriale.

## Specifica v59 (Controllo 39)
- Via le 6 foto grandi della v58 (copertine 16:10 di Domenica, Mangiare, Disney, Ritorno; scheda Malefica; Harry Potter in «Per voi due»): le copertine tornano come prima della v58.
- Al loro posto personaggi PICCOLI e SCONTORNATI (immagini vere, sfondo trasparente), di contorno: affacciati al bordo dei titoli o delle schede, senza coprire testo. Malefica del CARTONE («La bella addormentata»), non del film. Gusti: Jack (Nightmare Before Christmas), Malefica, Up, Rémy, Topolino, Harry Potter.
- Icona dell'app in stile Disney da immagini vere (niente disegni nostri), nome «Lumière» resta.
- WebP con trasparenza, leggeri, nel service worker con nomi NUOVI; fonti in `research_notes/foto/` e nelle Fonti della pagina; foto a Mario prima di dire «fatto».

## Parole di Mario (9/12 ~19:33, dopo l'handoff della Controllo 39) — CAMBIA la specifica v59
> Lo sai che le foto che hai messo sono abbastanza sensate, non mi dispiacciono. Non mi dispiacciono le foto che hai messo. Io volevo più che altro anche aggiungere magari degli abbellimenti, magari nei contorni delle finestre, farlo un po' più natalizio, magari che fai piovere fiocchi di neve di Jack Skeleton, qualcosa del genere, di abbellimenti. Per le foto non sono male, Puoi fare di meglio però secondo me per renderla più natalizia e più Disney pixariana. I consigli per Disneyland, diciamo che c'è già la guida di Disneyland, quindi non li avrei messi. Cioè che cosa andare a vedere a Disneyland? C'è già la guida, che è un altro programma, che hai messo anche tu il link per andare direttamente sul programma.

**Specifica v59 aggiornata (vale questa):** le 6 foto della v58 RESTANO (si possono migliorare). In più abbellimenti natalizi: bordi delle «finestre» (schede, riquadri) decorati, fiocchi di neve che cadono in stile Jack Skellington (Nightmare Before Christmas), pagina più natalizia e «Disney pixariana». Via i consigli su cosa vedere a Disneyland (c'è già la Guida Disneyland, altro programma, col link nella pagina): scheda «🖤 Malefica e il castello» compresa. Personaggi piccoli scontornati e Malefica del cartone: idea della 19:22, da rivedere con questa (Mario non li ha più chiesti). Icona Disney da immagini vere: resta (19:23).

## Parole di Mario (9/12 ~19:40, Controllo 40) — guardando la v58 online
> Ma guarda, ti dirò che anche Malefica messa così non è per niente male. L'unica cosa è che magari il contesto, nel senso che magari dirmi che di andare a vedere nel castello di Disneyland che c'è questo e quell'altro, insomma, ci siamo andati più volte a Disney, quindi la conosciamo bene e poi c'è già una guida. Magari si può inserire da qualche altra parte. Remi per il cibo, tipo, mi piace molto.

## v59 (Controllo 40, 09/12) — scelte in corsa
- Una v59 «via tutte e 6 le foto» era pronta e provata: **NON pubblicata, tolta** (messaggi delle 19:33 e 19:40: le foto restano).
- Malefica: la foto resta, il testo sul castello va via (19:33 e 19:40); dove metterla → DOMANDA 2 della Controllo 40 (⏭ consiglio: dov'è adesso, solo la foto con «🖤 Malefica»; prove in `archivio/2026-12-09-v59-domande/`).
- Abbellimenti, prove fatte (copia della pagina, non online), codice in `archivio/2026-12-09-v59-domande/strumenti/deco.py`: bordi = elemento `<i class="deco-n|deco-l">` in cima a ogni `.card:not(.now)` (neve SVG `preserveAspectRatio='none'`: senza, buco ogni 160 px; lucine sotto la scheda quando c'è anche la neve, sennò coprono il titolo); fiocchi = tela fissa z-index 800 (sotto testata e barra), 18–40 fiocchi a ricciolo con ombra (sulla mappa bianca sennò spariscono), fermi con «riduci movimento». Scartato: neve DIETRO le schede (non si vede, foto e schede la coprono). DOMANDA 4 (consiglio 3 neve+lucine) e 5 (consiglio 1) ⏭.
- Dopo: v59 vera = Malefica solo foto, via «🎆 Spettacoli della sera» (cosa vedere: c'è la Guida) con «Non fate tardi: giovedì si esce alle 8:10» spostato in «🌙 Ogni sera», abbellimenti scelti; prove, `allineamenti.mjs`, foto «DOPO · NUOVA · v59», pubblicazione col sì di Mario alle foto.
- **v59 fatta nella pagina vera (Controllo 40, 20:10)**: neve `::before` e lucine `::after` su `.card:not(.now):not(.rc)` (solo CSS, valgono anche per le schede create dopo; niente sui ristoranti, sono tanti), tela `#neve` z-index 800 (fiocchi a ricciolo semitrasparenti, 18–40, fermi con «riduci movimento»), Malefica `<figure class="malf">` solo foto, via «🎆 Spettacoli della sera» con «Mercoledì non fate tardi» in «🌙 Ogni sera». Prova nuova «v59» in `tools/prova-web-app.js`. Foto e video finali `archivio/2026-12-09-v59-domande/v59-*`. Aspetta il sì di Mario (DOMANDA 6) per pubblicare.
- `allineamenti.mjs` con i fiocchi: un fiocco che passa sopra un'emoji la fa sembrare fuori centro → rifare la misura (2 giri uguali = vero).

## Parole di Mario (9/12 23:00, alla Controllo 40 chiusa, girate alla Controllo 41)
> Allora, la neve deve essere collegata meglio alla cornice, che è collegata male, e i fiocchi devono essere più piccoli. Ti mando un fiocco adesso. Molto più piccoli, e poi magari voglio che passino dietro le schermate, non davanti, se no intralcia la lettura. Magari puoi ritagliare le facce di Jack come queste e farle cadere tipo fiocchi di neve, tutti diversi.

> e poi publica

Con un'immagine: `archivio/2026-12-09-v59-domande/mario-facce-jack.jpg` (25 facce di Jack disegnate, immagine Alamy con filigrana).

## Parole di Mario (9/12 ~23:25 e ~23:30, Controllo 41)
> No, i fiocchi di neve non hanno un problema, il problema ce l'hai tu. Ti autorizzo a farlo, tanto devo utilizzarlo solo io. Non preoccuparti per il copyright.

> Falle tutte di grandezza diverse, principalmente piccole, che scendono, che si muovono, che girano un po', insomma.

> e poi pubblica.

## v59 corretta (Controllo 41, 09/12 23:20) — scelte in corsa
- Neve attaccata: `::before` da `top:-1px` a bordo intero (`left/right:-1px`), angoli tondi uguali alla scheda (`border-radius:var(--r) var(--r) 0 0`), striscia piena in alto con 3 gocce ogni 160 px; niente sfumatura ai lati (era quella a farla sembrare staccata).
- Fiocchi: raggi 8 / 6,5 / 5 (prima 21 / 16 / 12, circa 3 volte più piccoli), 24–56 secondo lo schermo, più chiari (.8–1) perché ora stanno DIETRO: tela `z-index:-1`, sopra solo lo sfondo stellato; si vedono negli spazi e velati attraverso le schede (sfondo semitrasparente).
- Facce di Jack (Mario 23:25 «ti autorizzo… non preoccuparti per il copyright» = anche DOMANDA 3 chiusa): 24 facce ritagliate dalla sua immagine (`facce.py` in `archivio/2026-12-09-v59-domande/strumenti/`, sfondo tolto, niente ritocchi alla filigrana), foglio `dicembre/foto/jack-facce.webp` salvato dal service worker; ~1 su 3 fra i fiocchi, mai due uguali insieme, 8–26 px quasi tutte piccole, girano un po' (Mario 23:30). Anche i fiocchi di misure diverse.
- «e poi pubblica» (23:00 e 23:30) = pubblico la v59 così (DOMANDE 2, 3, 4, 5, 6 chiuse).
- Prove: web app 44/44 (corretta l'attesa del service worker, ERRORI 09/12), scritte verdi, colori ok, allineamenti = solo il noto 2,8 px. Foto e video: `archivio/2026-12-09-v59-domande/v59b-*`.

## Icona «Lumière» da immagini vere (Controllo 42, 09/12 23:4x)
- 3 proposte da immagini Disney vere, niente disegni nostri: 1 Lumière scontornato (Disney Wiki) sul blu notte con la luce delle candele · 2 Topolino e Minnie a Natale (foto Disney Parks Blog) · 3 castello di Disneyland Paris (foto Disney Wiki) verso sera + Lumière. Consiglio 1: il nome dell'app è lui, è francese e Disney, a 60 px si riconosce (la foto di Topolino e Minnie a quella misura diventa piccola; il castello è scuro).
- File, fonti e strumenti: `archivio/2026-12-09-icona-lumiere/` (`fonti.md`). DOMANDA 1 🛑 in «Aspetta Mario». Dopo la scelta: icone 512/192/180/maskable (soggetto dentro l'80% centrale), `?v=8` nel manifest, anteprima del link, v60 con la correzione dei 2,8 px.
- 10/12 11:0x Mario «publica» (DOMANDA 4 → 1): v64 ok, si pubblica (Controllo 46).
