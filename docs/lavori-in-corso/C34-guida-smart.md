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
