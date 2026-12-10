# C44 · «Intorno a me»: cose belle vicine sulla mappa (guida di dicembre)

## Parole di Mario (10/12 12:38, Controllo 46)
> Vorrei una funzione super smart che ti dice io clicco dove siamo e mi fa vedere intorno tutti i punti di interesse più belli, che sia da mangiare, da guardare, da visitare, eventi o qualsiasi cosa. Nel punto dove sono io clicco, lui mi fa vedere nella mappa dove sono e mi fa vedere cosa c'è vicino, e se clicco mi esce l'immagine di quello che c'è con la descrizione, ecco. Cose da non perdere, nicchie o cose mainstream, qualsiasi cosa, cose però belle da non perdere, di qualsiasi cosa, sia da mangiare o da guardare o da fare o qualsiasi. super curata e utile

## Cosa c'è già (non rifare, si riusa)
- Mappa Leaflet della domenica (`#map`) con «📍 Dove sono» (`watchPosition`, freccia, bussola, bagni 🚻).
- 168 ristoranti con coordinate, voti e fonti (`MANGIARE`, C35): diventano lo strato «🍽️ Mangiare».
- Scadenza: ultima versione nuova sabato 12/12 entro le 18 (partenza domenica 13).

## Bozza di specifica (si chiude dopo le risposte di Mario)
- Un tocco → mappa a tutto schermo centrata su di te, intorno i posti belli entro ~1 km, i più vicini in una lista sotto.
- Anche senza GPS: tieni premuto un punto della mappa → «cosa c'è qui intorno» (serve anche per decidere prima).
- Filtri a tasti: Da vedere · Da fare · Mangiare · Natale ed eventi · Chicche (nicchie) · Tutto.
- Tocco su un posto → scheda: foto, 2-3 righe «perché merita», orari del 13–17/12 se servono, prezzo, «Portami» (Google Maps a piedi), fonte ufficiale.
- Dati curati a mano, ogni fatto dalla pagina ufficiale (fonti); foto con licenza libera (Wikimedia Commons) o del sito ufficiale, piccole.
- Senza rete: lista e schede vanno; foto salvate sul telefono col tasto «📥 Mappa senza rete».
- Con rete (se Mario dice sì): eventi ufficiali di Parigi (open data del Comune, «Que faire à Paris») e luoghi vicini da Wikipedia, segnati «non ufficiale».

## Domande (10/12)
- DOMANDA 1 🛑 dove si apre · DOMANDA 2 🛑 quali zone · DOMANDA 3 extra dal vivo (testo in `docs/DA-FARE.md` «## 0»).

## Scelte in corsa
- Fable: non serve (la struttura è chiara e riusa mappa e posizione; il lavoro grosso è la ricerca dei posti).

## Risposte di Mario (10/12 ~12:45)
> 1 Fai un tasto magari sempre presente ma che non rovini la pagina, che non sia troppo impegnativo, che oscuri troppo la pagina, però un tasto magari sempre presente. La facciamo solo in tutto nei pressi di Parigi, se no diventa troppo impegnativo. No, sarò a Parigi la domenica. Dalla domanda 3 ovviamente i posti devono essere magari aperti e che siano delle fonti abbastanza attendibili. Controllare i forum, siti, eccetera, eccetera. Magari i blogger, cose che magari nuove che sono uscite, negozi, eventi, mercati, cose da vedere, da mangiare, da fare, eccetera, eccetera.

## Scelte prese dalle risposte
- D1: tasto piccolo tondo sempre presente (galleggiante sopra la barra in basso, a destra), non copre i testi; apre la mappa a tutto schermo.
- D2: zone del viaggio (scelta 1): centro di Parigi (domenica) + Serris / Val d'Europe / Disney Village (sere 13–16). Letto come «non tutta Parigi»: lo dico a Mario.
- D3: sì, ma solo cose aperte nei giorni del viaggio e fonti attendibili: eventi in diretta SOLO dal Comune di Parigi (open data «Que faire à Paris», ufficiale). Wikipedia vicina: NO (troppi posti a caso, niente orari).
- Ricerca: 4 aiutanti (Parigi est, Parigi ovest, Natale/eventi/negozi/mercati di Parigi, Val d'Europe); blog e forum per scoprire, fatti dalle pagine ufficiali. Mangiare = i 168 ristoranti già nella guida.
- Foto: Wikimedia Commons (licenza libera, autore citato), miniature webp in `dicembre/foto/intorno/`.

## Stato (10/12 pomeriggio)
- Codice fatto (tasto ✨, mappa, filtri, lista, scheda, eventi del Comune, foto per «📥 Mappa senza rete», mappa offline allargata fino a Eiffel); prove C44 in `tools/prova-web-app.js`; novità v65 scritte.
- Dati: `research_notes/intorno/` parigi-est (31), parigi-ovest (30), parigi-natale (29: tolto il doppione Shakespeare and Company); Val d'Europe in arrivo. Foto: `python3 -I tools/fai-intorno.py` (Wikimedia risponde spesso 429: rilanciarlo finché le prende tutte).
- Scoperte degli aiutanti (da controllare sulla guida): metro 4 Saint-Michel chiusa fino al 19/12 (RATP; nelle schede dei ristoranti «fe» è citata 8 volte); villaggio di Natale dell'Hôtel de Ville confermato dal Comune (4/12–3/1, 11–21); Marché des Enfants Rouges bruciato (già scritto nella guida).
