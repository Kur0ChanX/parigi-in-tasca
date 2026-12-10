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
