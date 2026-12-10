# Passaggio di consegne

Sessione attuale: #24 (dopo la #23 `session_01WTjqUxDzyXzhmKPc6GNMRN`, chiusa alla soglia 10/12 13:55; la apre la #23 con `create_session` (catena 5 di 8)).

- **Già deciso da Mario (non richiedere):** viaggio dom 13 → gio 17/12/2026 in 2, senza auto; dom mercatini a Parigi, lun–mer Disneyland; alloggio con voto sopra 8 e pulizia buona, comodo senza auto (niente taxi né Uber); vanno bene hotel, B&B, appartamenti, stanze; kit installato (21/11), icona 🗼, ramo `claude/parigi-ramo-definitivo`; pagina «un po' disneyana, un po' mercatini», sera romantica; DUE colori a scelta (Blu notte · Vin brulé, interruttore sotto il titolo: Mario «va bene» 21/11). Notti: 4, dal 13 al 17 («le notti le conti in base al biglietto del volo», 21/11). Relax SOLO il primo giorno (domenica), lun–mer solo Disney con trasporti zero stress; tutto «a prova di stupido» (21/11, dopo l'handoff della #6). Link per l'amico = **web app** sul sito (21/11 17:25); pagina riordinata approvata («ok», 17:34). **Luna a forma di Topolino** con la trama della luna e le stelline (Mario 18:55 «ti autorizzo io»): niente obiezioni sul marchio. Mappe e distanze dentro la scheda dell'alloggio (C5). **Luna-Topolino come la foto di Mario** (21/11 19:13, `archivio/2026-11-21-lune-topolino-dettagli/mario-esempio-luna-topolino.jpg`): 3 lune piene vere, beige. Date (Mario 22/11 ~00:15, a «Controllo 1»): **13→17 in priorità**, 14→17 come seconda strada; DOMANDA 3 presa come «decidi tu» → pagina a 4 schede (C6, la fa Controllo 1). Alloggio prenotato n. 23 (pagina v54). Mario 22/11 17:11 (altro account): niente lavoro accavallato fra i due account; chi è fermo dice cosa resta e Mario decide.
- **Da non rifare:** ricerca alloggi (#4, `alloggi_spa_comodi.md`, `alloggi_ricerca_ampia.md`, prezzi Booking 13→17 del 21/11), confronto delle 28 foto (`hotel_foto_booking_mario.md`), ricerca jacuzzi (`alloggi_jacuzzi.md`), rilettura tariffe del Relais Spa; nella pagina (tutto pubblicato): «Alloggi» 15 numerati, colori Blu notte · Vin brulé, consiglio n. 12 e domenica con la spa (C2), verdetto spa, mega consiglio dei mercatini, pagina che segue l'alloggio scelto (C1), Ki Space nei costi e barre che portano alla scheda (C3), icona e anteprima del link (C4); `add_repo` di RVC (vietato). #11: C5 riquadro «Dov'è» (`tools/fai-mappe-dicembre.py`, `dicembre/mappe/`) e C7 luna-Topolino con la trama (`luna()` di `tools/fai-icone-dicembre.js`): nel ramo, prove 24 VERO, foto mandate. #12: luna «come la foto di Mario» (`lunaFoto()` in `tools/luna-topolino.js`) e 3 versioni di prova (`lunaTopolino()`: argento, oro, con l'ombra; foto in `archivio/2026-11-21-lune-topolino-dettagli/lavoro/`). #14: pulsanti grandi in cima (`nav.go`, tolta la barra `.jump`), barra fissa `#topbar`, riquadro `#mkAl` (`mkAl()`), «🚶 La strada» nelle 7 tappe, n. 7 domenica veloce (`by22`): tutto online (v7 PR #8, v8 PR #9). #15: v10 online (PR #11): casette e Torre Eiffel intere scorrendo (`data-max`), costi in una colonna (classe `cresce` al posto di `go`), barra in alto piena; prove `tools/prova-scritte.js` e casette in `prova-web-app.js`. C10: prezzi 1 notte Parigi 13→14 + 3 notti 14→17 (4 gruppi) in `research_notes/…/alloggi_notte_parigi_3notti.md`: NON rifarli. #16: prezzi 3 notti 14→17 dei 15 + 4 hotel di Parigi (`alloggi_prezzi_3notti_15.md`), ricerca larga notte a Parigi (`alloggi_parigi_1notte_ampia.md`), ricerca larga 3 notti vicino a Disney (`alloggi_3notti_disney_nuovi.md`); sezione `#scegli` e motore della scelta (C11 pezzi 1–6). Già deciso (#16): consiglio ★ = Hotel Locomo + n. 8 Moxy; Zenitude ed East-Blue fuori (cauzione addebitata 7 giorni prima). #18: v11 (scelta dell'alloggio corta) e v12 (PC: menù a sinistra, testata intera) online; ricerca Airbnb 14→17 (`alloggi_airbnb_disney_14_17.md`, 11 letti, 3 con jacuzzi scartati perché serve l'auto). #21: n. 25–30 inseriti e online (v16, PR #17); prezzi 3 notti 14→17 dei 6 in `alloggi_nuovi_13_17_ricerca.md` («Prezzi 3 notti 14→17»). #22: ricontrollo della settimana prima (7/12): RER A, scioperi Parigi e Italia, terminal Orly 1, ticket sul telefono, tutto in `research_notes/…/ricontrollo_7_dicembre.md`.
- **Cosa preme a Mario adesso:** partenza dom 13/12. Alloggio prenotato: n. 23, appartamento a 2 km da Disneyland, 4 notti (pagina v54, 28/11). La pagina di dicembre è della catena «Controllo» (al 7/12 la 34, `session_01Rwcxc3jmdMREcqhswBqX5h`, sull'ALTRO account di Mario: da qui `send_message` dà «not found»). Mario 22/11 17:11: «cerca di non creare conflitti con l'altro account … non calpestarvi lavoro»: la Principale non tocca la pagina. Per la Principale: DOMANDA 1 del 7/12 (avviso sciopero ADP del 17/12: lo scrive Controllo o la Principale?) e DOMANDA 6 (luna).

## Stato (10/12 13:55 ora italiana)
- Ramo comune = origin (verifica: `git rev-parse HEAD` = `origin/claude/parigi-ramo-definitivo`). Nessun giro in corso. PR aperte: #2 (bozza) Kit 43 installato e viaggio 13–17 dicemb. Scorte NON unite: scorta-principale-20261207-01WTjqUxDzyX/claude/parigi-ramo-definitivo.
- Kit 53 · 22/11/2026 · Preferenze v38 (verifica: `docs/kit-progetto/VERSIONE`). L'hook `kit-check.py` avvisa: `REGOLE.md` ~6590 token, tetto 6275 (problema del kit, non del progetto); Controllo 31 ha chiesto a Mario se applicare il Kit 56 (sua DOMANDA 1).
- Pagina di dicembre **v54 online** (Controllo, 28/11): verifica `grep -o "{v:[0-9]*" dicembre/parigi-disney-natale.html | head -1` → `{v:54` o più. La Principale non l'ha cambiata dopo la v16.
- Catena: #19 = 1 di 8, #20 = 2, #21 = 3, #22 = 4; la #23 la apre la #22 (5 di 8). Sveglia del 7/12 suonata nella #21 e passata alla #22: fatta. Possono arrivare altre sveglie uguali (della #16 e #17): si ignorano. Verifica: `list_triggers` senza «Parigi · ricontrollo prima di partire» attivo.
- Altra catena sullo stesso ramo: «Controllo» (al 7/12 la 34; `docs/CHI-FA-COSA.md`), sull'altro account. Le sue scorte NON si uniscono (E97). Per passarle un lavoro: una voce in `docs/DA-FARE.md` col suo segno 🟩 (lei legge il ramo), perché `send_message` non arriva.
- Pagina: si cambia `dicembre/parigi-disney-natale.html`, poi `python3 -I tools/fai-dicembre.py` (web app `dicembre/index.html`). Artifact su claude.ai fermo alla versione 7: vale la web app.

- Sito `main`: guida di novembre `index.html` non toccata (verifica: `git diff origin/main~1 origin/main -- index.html` vuoto); `sw.js` con una riga che lascia stare `/dicembre/`; web app in `dicembre/` (verifica: il link risponde con «<title>Parigi e Disney a Natale»).

## Riferimenti
- Appunti: `research_notes/Parigi mercatini e Disneyland dicembre/` → `hotel_val_d_europe.md`, `hotel_disney.md`, `biglietti_disney.md`, `mercatini_natale.md`, `trasporti_bagagli.md`.
- Foto di Mario col codice di prenotazione: mai nel repo.

- Mappe (#11): `tools/fai-mappe-dicembre.py` (posizioni con la fonte in `ALLOGGI`, Plan IGN, Licence Ouverte); tempi e fonti in testa al blocco «Dov'è» della pagina.

## Sessione appena chiusa
- #22 (Opus 5.5 · Extra), 22/11–7/12: avvio, scorta della #20 unita (solo consumi e ultima risposta), 3 scorte proprie unite dopo i riavvii.
- 22/11: verifiche hotel passate a Controllo (fatte da Controllo 5, v22); chiesto alla catena Controllo di non mandare avvisi di cortesia (sveglie e token).
- 7/12, sveglia del ricontrollo: tutto uguale alla pagina TRANNE il preavviso di sciopero del personale ADP a Orly e Roissy da gio 17/12 ore 5 a dom 20/12 (volo di ritorno 17/12 12:45 Orly). Appunti e fonti: `research_notes/Parigi mercatini e Disneyland dicembre/ricontrollo_7_dicembre.md`; voce aggiornata in `docs/DA-FARE.md` (riga «Ricontrollo della settimana prima»); riga in «## 0. Aspetta Mario» (DOMANDA 1, non decisiva: consiglio 1 = lo fa Controllo).
- `send_message` a Controllo 34: «not found» (altro account). Hook `titolo-giallo.py` ha letto come «domanda decisiva 🛑» il 🛑 di Controllo 32 dentro il blocco «⚠️ Aspettano te»: falso, non seguito (riga in `docs/ERRORI.md`).
- Controllo Da fare: 0 voci aggiunte (i 3 messaggi del 22/11 17:11–17:34 dell'altro account sono già in C20, `docs/lavori-in-corso/C20-nascondi-e-due-alloggi.md`).

## Strade provate e scartate (perché; così la prossima non le rifà)
- Rifare da capo la ricerca alloggi vicino a Disney: scartato (Mario 20:25), si riusano i candidati della ricerca grande e si leggono solo i prezzi mancanti. Superato il 22/11: Mario la chiede a «Controllo 1» (C12).
- Playwright su Booking: 403 «You have been detected as a robot» → letto con `web_fetch` di Parallel (Airbnb invece va col browser).
- Più vecchie (Disney 403, Booking senza Genius ed elenchi vuoti, PR #2 per pubblicare, service worker su 127.0.0.1, Static Maps, OSM…): in `docs/STRADE-SCARTATE.md`.

## Prossimi passi
1. **Chiave del kit** (Mario 10/12: «ho il codice», «provalo»): salvata 2 volte col modulo (12:01, 12:55) per `raw.githubusercontent.com`, ma GitHub risponde 404 anche su file pubblici (`curl .../git/git/master/README.md`) → rifiutata. Ipotesi non provate: due regole doppie nei «Network secrets» (Mario deve cancellare la più vecchia) o chiave di Magic 98 scaduta. Aspetto la sua risposta («fatto» / «una sola» / «niente kit»). Dopo «fatto»: riprova `RVC_KIT_TOKEN=proxy-injected python3 -I tools/scarica-kit.py --versione`. Dopo 2 tentativi falliti già fatti: niente altre prove senza una novità. Il kit non serve al viaggio: consiglio di lasciarlo al dopo il 17/12.
2. **Sveglia mer 16/12 19:00** `trig_01Mt7fWf3ZvcNvypYEzHbzg4` (legata alla #23 `session_01WTjqUxDzyXzhmKPc6GNMRN`): ricontrollare lo sciopero ADP del 17/12 (fonti negli appunti del 7/12), dirlo a Mario in 2 righe. Sessione nuova: rifarla sua e cancellare questa (E248).
3. DOMANDA 6 (luna) di Principale 13: ricordarla nel blocco «⚠️ Aspettano te», non riscriverla.
4. Sciopero ADP: avviso già nella pagina (v64, Controllo). Nulla da fare.

## Blocchi e rischi
- Sciopero ADP 17–20/12 (Orly e Roissy): può dare code al ritorno; può essere tolto prima. Volotea avvisa per mail e app.
- Due account: le sessioni dell'altro account non si raggiungono con `send_message`; si passa il lavoro solo dal repo (voci in `docs/DA-FARE.md`).
- Cancellazioni e prezzi degli alloggi non scelti: non contano più (alloggio prenotato).

## Ultimo messaggio di Mario
Alla #22 nessuno (solo avvio automatico, avvisi di altre chat e la sveglia del 7/12). L'ultimo di Mario nel registro (altro account, 22/11 17:34), parola per parola: «Attenzione perché molti, tipo questi due, uno di questi due su Booking costa meno addirittura. Ti dico esattamente quale, così non fai ricerche invano. Quello nella foto su Booking è 461 euro. Strano questi prezzi di differita. Speriamo sia affidabile la guida che mi stai facendo. Comunque potenziali per questi due che ti ho messo. Hotel, potenzia la guida. metti la funzione potenzia in2 alloggi da me citati e publica» (fatto da Controllo 14, C20).

## Numeri liberi
Prossimo E libero: E1.

## Motore e forza di pensiero
Motore: **claude-sonnet-5-5** (Sonnet 5.5) · impegno **Medio** (`medium`, dal registro della sessione): la sessione nuova nasce con questi (C474, `create_session` con `model` ed `effort`), mai chiesti a Mario (E277).

## Messaggi di Mario di questa sessione
Scritti dallo script (C469): dopo «→» cosa ne è stato (C…, file, commit o «risposta alla domanda N»).
- 2026-12-07 09:14 · [AVVIO] Sessione #23 di Parigi in tasca (repo Kur0ChanX/parigi-in-tasca, ramo cl… → avvio fatto; scorta unita, sveglia 16/12 (sciopero ADP)
- 2026-12-10 12:52 · Non me lo ricordo, dammi modo di trovarlo. Git, user, content, eccetera. Non me … → `docs/GUIDA-CHIAVE-KIT-RVC.md` «Ritrovare la chiave»
- 2026-12-10 13:01 · ti metto il codice → modulo `request_credential` aperto (12:01), chiave rifiutata (404)
- 2026-12-10 13:03 · provalo → prova rifatta: 404 anche su file pubblico, guida aggiornata
- 2026-12-10 13:54 · ho il codice → secondo modulo (12:55), ancora 404; ipotesi nella guida, domanda aperta

Ultimo, intero:
> ho il codice

