# C46 · Foto a tutti i posti di «Intorno a te» e «Mangiare» (Controllo 48)

Mario 11/12 17:24, con foto `archivio/2026-12-11-intorno-foto/da-mario/1-ristorante-senza-foto.jpg` (La Belle Hortense con 🍽️ al posto della foto):
> mancano foto e metti foto attinenti a quello che è il servizio o cose da vedere provare mangiare comprare ecc ecc ecc ecc

## Scelte
- Mancano: 151 ristoranti di «Intorno a te» e 14 posti curati (negozi, mercatini, parchi giochi).
- Fonte: solo Wikimedia Commons con licenza libera, come le altre foto: la pagina è pubblica, le foto dei siti dei locali o di Google non si possono usare.
- Prima la foto del locale stesso; se non c'è, la foto del piatto o della cosa tipica, scritta «esempio: …» nella didascalia (onesto: non è quel locale).
- 4 aiutanti cercano (3 sui ristoranti, 1 sui posti curati); risultati in `research_notes/ristoranti/foto-11-12.json` e campo `img` in `research_notes/intorno/*.json`.
- Strumenti: `fai-mangiare.py` scarica in `dicembre/foto/mangiare/` (480×320 webp), `fai-intorno.py` come prima.
- Dove si vedono: scheda e lista di «Intorno a te», schede di «Mangiare».

## Cambio (Controllo 49): solo foto del locale vero
Mario 11/12 ~21:25 (alla Controllo 48 dopo l'handoff), parola per parola:
> No, no, ma che non devi, se fanno i croissant non è che devi farmi la foto del croissant, devi farmi una foto del locale. E anche, cioè, non è che se vendono vino mi fai la foto al bicchiere di vino, cioè.
- Tolte 125 foto «esempio»: 113 ristoranti (tipo «piatto») e 12 posti curati (`img` → `img_scartata` col motivo, anche «il vero Fort Boyard» che non è il locale di Val d'Europe). `fai-mangiare.py` usa solo `tipo == "locale"`.
- Restano: 34 ristoranti, 98 posti su 110. Nuova ricerca dei locali: Commons per coordinate (geosearch 120 m, nome nel titolo del file).
- Foto dai siti dei locali (senza licenza libera): solo con l'ok di Mario.
- **Punto (11/12 ~21:45, Controllo r1)**: v68 «solo locali» sul ramo, prove verdi, foto 4-5 a Mario, DOMANDA 1 🛑 aperta. Prossimo: risposta 1 → pubblica v68 + kit 76 su main (skill `pr`); 2 → chiedere quali locali, foto dai siti con link.
- Pagina «Da fare per Mario» (VKEQsDXECH91eVxZmdEhHy): da questo account 404 → schede 📮 non scritte, detto a Mario.

Mario 11/12 22:02 (risposta alla DOMANDA 1 della Controllo r1):
> No, le foto da locandina che trovi su YouTube se cerchi il posto, ecco. Niente di più, niente di meno. Se è un locale. Insomma, vedi tu.
- Scelta: per i locali senza foto libera, la copertina di un video YouTube sul posto (che mostri il locale), con link al video e nome del canale.
- **Scelte YouTube (Controllo r1, 11/12 ~22:40)**: ricerca su 147 posti senza foto (script in scratchpad, perso al riavvio: non serve). Guardate a vista le prime 4 copertine di ogni posto e letti i titoli: tenute 54 (`research_notes/ristoranti/foto-youtube-11-12.json`: tipo, id del posto, id del video, titolo, canale). Scartate: video di un altro locale con nome simile (Augustin 15e, Breizh Café Odéon, Lao Lane Xang, Sushi Takuya…), video generici («6 indirizzi…»), solo piatti.
- **Prossimo passo**: 1) scaricare `https://i.ytimg.com/vi/<id>/hqdefault.jpg`, togliere le bande nere (16:9), ritaglio 480×320 webp in `dicembre/foto/mangiare/` o `dicembre/foto/intorno/` (stessa funzione di `scarica_foto`); 2) `cr` = «copertina del video di <canale> · YouTube» e link al video nelle fonti (riga 1152 della pagina dice «Wikimedia Commons»: va detto YouTube); 3) `fai-intorno.py`, `fai-mangiare.py`, `fai-dicembre.py`, prove, foto a Mario, DOMANDA (ok a pubblicare v68 + kit).
- **Fatto (11/12 ~23:00)**: copertine nella pagina (82 ristoranti, 105 posti), link al video nelle didascalie, `scarica_foto` ora torna True; prove 57/57 e 36/36; foto 6 a Mario; DOMANDA 2 🛑 = ok a pubblicare v68 + kit 76.

- **Pubblicata (Controllo r2, 11/12 ~23:00)**: v68 con PR 70 (squash 1aba07f), insieme al kit 76. Sito: versione.json = 68, novità visibile; prima pubblicazione fallita per errore 500 di GitHub, rilanciata: verde. Resta: Mario guarda la v68 sul telefono.

Mario 12/12 04:28 (con 7 foto in `archivio/2026-12-12-foto-mancanti/`):
> Che strano, mancano ancora tantissime foto.
- Causa: dopo la v68, 87 ristoranti su 169 senza foto (né Commons né YouTube buoni). Non l'avevo detto (ERRORI 12/12).
- **Fatto (Controllo r2, 12/12 ~05:00)**: foto del locale dai **siti ufficiali** (og:image e prime immagini della pagina), scelte a vista solo sala o facciata: 29 ristoranti + 2 posti (fo-guang-shan, gentle-monster-marais) in `research_notes/ristoranti/foto-siti-12-12.json`. Didascalia «foto dal sito ufficiale · dominio» col link al sito (`yl` ora è il link intero, anche per YouTube). Ristoranti con foto 111/169, Intorno 107/110. Prove verdi (96 VERO), v69 nella pagina, foto 1-2 in archivio.
- Scartati: siti con solo piatti, loghi, disegni o persone; TheFork 403; 10 ristoranti senza sito.
- Mancano ancora: 58 ristoranti; Intorno: debeaulieu-noel, home-maison-des-fetes, mercatino-natale-val-deurope.
- **Prossimo**: DOMANDA 1 🛑 (pubblico v69 sì/no); poi foto dalle guide (Michelin, Time Out, Le Fooding) per i 58, segnate «non ufficiale».

- **v69 online (12/12)**: PR 71, sito verificato. In corso: un aiutante cerca pagine di guide (Michelin, Le Fooding, Time Out, Paris je t’aime) per i 58 ristoranti senza foto → `scratchpad/guide58.json` (elenco in `scratchpad/mancano58.json`). **Prossimo**: `og.py` su quelle pagine, fogli a vista, scegliere solo sala o facciata, aggiungere a `foto-siti-12-12.json` con «non ufficiale» nella didascalia, v70.

- **v70 (12/12)**: guide trovate da un aiutante (55 su 58); a vista tenute 18 foto di sala o facciata (Time Out, Le Fooding, rankeat, ecc.), didascalia «foto da una guida (non ufficiale)». Ristoranti con foto 129/169, ne mancano 40 (siti e guide hanno solo piatti o loghi). Prove verdi 96 VERO. Foto 3 in archivio.

Mario 12/12 (dopo la DOMANDA 2 sui 40 senza foto):
> Guarda, mi sembra impossibile che nei ristoranti, che oltretutto sono ristoranti tra virgolette imperdibili, tu non riesci a trovare una foto del locale che non puoi mettere. Mi sembra assurdo.
- DOMANDA 2 superata (Mario vuole la foto del locale, non ripieghi). Google Maps e RestaurantGuru bloccano i programmi.
- **v71**: per i 40, tutte le immagini (fino a 14) di sito + pagine delle guide + 2 ricerche YouTube; scartate le immagini ripetute fra più locali; tenute 13 (sala o facciata). Ristoranti con foto 142/169, ne mancano 27. Fallita: Saigon Sandwich (link non era un'immagine).
- **v71 online (PR 73)**. Per i 27 rimasti: aiutante → `scratchpad/guide27.json` (27/27 con pagine nuove); `scratchpad/q27.py` → `og27.json` (454 candidate), fogli `og27/p-f-00..08.jpg` (289 foto). **Prossimo**: guardare i 9 fogli, scegliere solo sala/facciata, scartare immagini ripetute fra locali (controllo con Counter sugli URL), aggiungere a `foto-siti-12-12.json` (cosa «foto da una guida (non ufficiale)» se non è il sito del locale), `fai-mangiare.py`, novità v72, prove, PR. Nessun aiutante aperto.
- Scelte 27 in corso: `scratchpad/scelte27.json` (indice ristorante → indice foto in og27.json), fogli 0-2 guardati.
- **v72 in prova**: 17 foto in più dai 27 (scelte in `scratchpad/scelte27.json`), ristoranti con foto 159/169; restano 10 (Didon? no: vedi elenco con lo script dei mancanti). Prossimo: prove, PR, sito.
- **v72 online (PR 74)**: 159/169. Restano 10 (elenco in DA-FARE).

Mario 12/12 09:04:
> non si vede di nuovo nulla risolvi dalla radice e fai togliere cerca qui che non si toglie più e non riesco a cercare nella mappa
- Misura sul sito vero (v72, telefono simulato in Italia): «Mangiare» 20/20 foto caricate; «Intorno a te» 54 punti all'apertura, **0 punti e 0 righe** dopo «Cerca qui» lontano dai posti; spostando la mappa niente di nuovo.
- Causa: la mappa disegnava solo i posti vicini al punto (1–4 km); «📍 Io» senza posizione (GPS negato) non toglieva il 🎯.
- **v73 in prova**: via «Cerca qui» e 🎯; sulla mappa tutti i posti del filtro; spostata col dito, la lista segue il centro (cerchietto rosso); niente entro 4 km → i 8 più vicini; «Io» torna sempre. Prova C46 in `tools/prova-web-app.js`. Prove locali verdi (web app 61 VERO).
- Giro v73 (2de20d1) 09:2x: colori, fai-dicembre, intorno, mangiare verdi; web app 60 VERO + 1 FALSO (C33: server IGN lento, un pezzo di mappa 131 s con curl). Riprovo quando IGN torna veloce; scritte in corso.
- **v73 online (PR 75, 09:33)**: provata sul sito vero (iPhone simulato in Italia): niente «Cerca qui», 210 punti, mappa spostata → 8 righe dal centro, «Io» → 54 righe. Nel ramo: «ecco i più vicini (N)» per la prossima versione.
- 12/12 23:55 Mario ha invitato questo account come Editor nella pagina «Da fare per Mario» (foto in `archivio/2026-12-12-pagina-da-fare/`, email coperta): schede 📮 B1 (v73, mappa) e B2 (v72, foto) scritte. **Punto**: v73 online; nel ramo «ecco i più vicini (N)» per la prossima versione. **Prossimo**: aspettare B1 e B2; i 10 ristoranti senza foto restano fermi.
