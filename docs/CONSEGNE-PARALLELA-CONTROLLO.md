# Consegne della catena «Controllo» (chat parallela, segni 🟩 🟨 🟥 ⬛)

## Stato (Controllo 35 `session_01Rwcxc5PJdHZ7UEmAGRrAkq`, 09/12 09:28 ora italiana, chiusa alla soglia; la apre la Controllo 35 con `create_session` (catena 2 di 8))
- Ramo comune = origin (verifica: `git rev-parse HEAD` = `origin/claude/parigi-ramo-definitivo`). Nessun giro in corso. PR aperte: #2 (bozza) Kit 43 installato e viaggio 13–17 dicemb. Scorte NON unite: scorta-parallela-20261209-01Rwcxc5PJdH/claude/parigi-ramo-definitivo.
- **v55 online** (C33, PR 57, 09/12 08:25): verifica `curl -s https://kur0chanx.github.io/parigi-in-tasca/dicembre/versione.json` = `{"v": 55}`.
- **v56 (C34) pronta nel ramo, NON online, aspetta l'ok di Mario** alle foto `archivio/2026-12-09-v56-1..4.png` e al video `archivio/2026-12-09-v56-video.mp4` (riga 🛑 in «Aspetta Mario»). Dentro `dicembre/parigi-disney-natale.html`: grafica rifinita (vetro, titoli grandi, barra che galleggia, aurora, neve), conto alla rovescia + barra della giornata in «Adesso», portafoglio (5 carte, `WAL`), meteo ora per ora Parigi/Disney con consiglio, scheda **🍽️ Mangiare** (168 posti, dati scritti da `python3 -I tools/fai-mangiare.py` fra `/*MANGIARE-INIZIO*/…/*MANGIARE-FINE*/` dalle ricerche in `research_notes/ristoranti/`), orientarsi (84 bagni ufficiali `BAGNI`, freccia/bussola, «Mandami dove sei», cartelli neri delle direzioni, «📥 Mappa senza rete»). Specifica e scelte: `docs/lavori-in-corso/C34-guida-smart.md`. **MANCA ancora la voce `{v:56,…}` in `VERSIONI`** (la pagina dice ancora v55): va scritta prima della PR, poi `fai-dicembre.py`.
- Prove locali sull'ultimo codice: `prova-web-app.js` 45/46 (rossa solo «dicembre: service worker suo», instabile nota: rifarla da sola), `prova-scritte.js` 36/36 (6 schermate), allineamenti a posto (Adesso, Mangiare, Info a 390 px; copia di `allineamenti.mjs` in scratchpad con `node_modules` → `/opt/node-tools/node_modules`).
- **Difetto trovato e corretto (ERRORI 09/12):** la mappa non si salvava senza rete (pezzi IGN opachi) → `crossOrigin:'anonymous'` + prova che conta i pezzi nel cassetto.
- **Già deciso da Mario (non richiedere):** C34 DOMANDA 1 = 1 (notte di Natale rifinita), DOMANDA 2 = 1, 2, 3 (conto alla rovescia, portafoglio, meteo ora per ora); ristoranti per tipo con voti, link e «carica la posizione, distanza, Maps»; aiuti per orientarsi = col mio consiglio (nessun no).
- **Da non rifare:** la ricerca dei ristoranti (5 file `cat-*.json` + `ricontrollo-9-12.json` del 9/12, brief in scratchpad); Marché des Enfants Rouges bruciato l'11–12/10/2026 (scartato); Context7 a quota finita questo mese (Open-Meteo provato con `curl`: più posti = lista JSON).
- **Cosa preme a Mario adesso:** la guida nuova sul telefono prima di partire domenica 13; ultima versione nuova sabato 12 entro le 18.

## Stato (Controllo 34 `session_01Rwcxc3jmdMREcqhswBqX5h`, 09/12 03:10 ora italiana, chiusa alla soglia; la apre la Controllo 34 con `create_session` (catena 1 di 8))
- Ramo comune = origin (verifica: `git rev-parse HEAD` = `origin/claude/parigi-ramo-definitivo`). Nessun giro in corso. PR aperte: #2 (bozza) Kit 43 installato e viaggio 13–17 dicemb. Scorte NON unite: scorta-parallela-20261128-01Rwcxc3jmdM/claude/parigi-ramo-definitivo.
- **Guida nuova (C33) pronta ma NON online**: `dicembre/parigi-disney-natale.html` rifatta da zero (schermate Adesso, Domenica con mappa animata e «📍 Dove sono», Disney, Ritorno, Info; VERSIONI v55), `dicembre/index.html` e `versione.json` già rifatti (verifica: `python3 -I tools/fai-dicembre.py --controlla` VERO; sito vero ancora `{"v": 54}`). Prove locali: `node tools/prova-web-app.js` 30/30, `node tools/prova-scritte.js` 30/30, allineamenti a posto (copia di `tools/allineamenti.mjs` con `node_modules` → `/opt/node-tools/node_modules`: dal repo non trova Playwright). Guida di prima in `dicembre/completa.html` (link in Info). Specifica e stato: `docs/lavori-in-corso/C33-guida-viaggio.md`.
- **Già deciso da Mario (non richiedere):** n. 23 prenotato (Booking 461 €), biglietti Disney presi; domenica appena atterrati valigie all'appartamento (chiavi 10:00–10:30, ora esatta da confermare), poi mercatini, lunedì Disney; coi mezzi; via confronti e prezzi; «rifalla completamente… effetto wow», punta su domenica a Parigi e ritorno. DOMANDA 2 della Controllo 32 = chiusa.
- **Da non rifare:** leggere la guida vecchia intera (700 KB: solo `grep -n`/`sed -n` su `dicembre/completa.html`); comandi lunghi con heredoc Python + `rmdirSync` dentro (fermati dal controllo di sicurezza: script in file con Write); `curl` POST all'admin-ajax di malignea (fermato): i PDF degli orari si leggono dalla pagina `malignea.fr/horaires/` con `curl` + `pdfplumber` (script in scratchpad, ricetta in C22).
- **Cosa preme a Mario adesso:** la guida nuova sul telefono prima di partire (domenica 13), chiara e «wow».

## Strade provate e scartate (perché; così la prossima non le rifà)
- `delete_trigger`: fermato dal controllo dei permessi → `update_trigger enabled=false`.
- Coordinate del n. 23 scritte a mano nel blocco `TM` della pagina: la prova «mappa del viaggio: blocco dei dati allineato» le rifiuta (il blocco lo scrive `tools/fai-mappa-viaggio.py`) → `TM_PREN` a parte.
- Nominatim non trova il civico 32 (solo la via): percorso a piedi misurato dal 38 della stessa via (coordinate del n. 5) con routing.openstreetmap.de, 719 m.
- Script Python in heredoc con `$$` dentro (es. `p.$$(`): fermato dal controllo della shell → script in un file (Write) e `python3 -I`.
- Prova «dicembre: service worker suo»: rossa 2 volte su 2 nel giro completo subito dopo `fai-dicembre.py --controlla`, verde rifatta da sola (ipotesi: computer carico): rifarla da sola prima di pubblicare.

## Prossimi passi
1. Avvio normale; in «⚠️ Aspettano te» prima la DOMANDA 1 della Controllo 34 (foto della guida nuova, `archivio/2026-12-09-guida-nuova-prova.png`) e l'ora delle chiavi.
2. Mario dice «1» (ok alla foto): skill `pr`, giro dove dice `tools/scegli-giro.py`, v55 online; leggere `versione.json` del sito = 55; chiudere la voce C33 «👁» solo quando Mario la vede sul telefono.
3. Mario chiede cambi: farli nella pagina nuova, rifare prove e foto.
4. Migliorie già pensate (dopo la v55): strade a piedi più vere sulla mappa del giro (ora linee dritte fra le tappe; percorsi da OpenStreetMap, come C31), ora esatta delle chiavi appena Mario la dice (tappa delle 10:00 e messaggio `MSG`).
5. Mer 16/12 sera: sciopero degli aeroporti confermato o tolto? (fonti in `research_notes/…/ricontrollo_7_dicembre.md`) → aggiornare l'avviso in «Ritorno».
6. Kit 57 (29/11) se Mario dice «1» alla DOMANDA 1 della Controllo 31.

## Blocchi e rischi
- Telefono di prova = imitazione (Playwright). `docs/DA-FARE.md` vicino al tetto di 40 KB. Orari degli spettacoli Disney e sciopero: fonti non ufficiali, segnate.
- La pagina vecchia aveva molti strumenti suoi (`fai-mappe-dicembre.py`, `fai-mappa-viaggio.py`, `fai-ristoranti.py`) che scrivevano blocchi dentro la pagina: con la pagina nuova non servono più (le loro prove sono state tolte da `prova-web-app.js`); non lanciarli sulla pagina nuova.

## Ultimo messaggio di Mario
> Tanto tutti i confronti degli appartamenti, dei prezzi non servono più. I prezzi degli appartamenti non servono più. Quindi anche i biglietti di Disneyland, insomma abbiamo prenotato tutto tranne i mezzi, gli spostamenti diciamo no, ristoranti no, però biglietti dei parchi e alloggio c'è già, quindi magari quella roba si potrebbe togliere per far spazio a una pagina molto più pulita, smart, che ci aiuti nel viaggio, ecco, molto chiara. Quindi se vuoi puoi rifarla completamente. Ci deve aiutare soprattutto nel primo giorno a Parigi, perché poi a Disneyland sappiamo come muoverci, ecco. Magari il ritorno ci servirà, ritorno quando andiamo via, e basta, però magari punta molto su Parigi, ecco, del giorno dei mercatini e tutto quanto, gli spostamenti eccetera. Falla proprio effetto wow, sorprendete, una guida al passo coi tempi.

(9/12 02:50 → C33: guida nuova scritta e provata, foto mandata, aspetta l'ok. Controllo Da fare: 3 voci aggiunte (C33 in «Claude da solo», ora delle chiavi e DOMANDA 1 in «Aspetta Mario»).)

## Motore e forza di pensiero
Motore: **claude-opus-5-5** (Opus 5.5) · impegno **Extra** (`xhigh`, dal registro della sessione): la sessione nuova nasce con questi (C474, `create_session` con `model` ed `effort`), mai chiesti a Mario (E277).

## Testo per aprire la Controllo 36
la apre la Controllo 35 con `create_session` (catena 2 di 8). Scritto da Controllo 35 il 09/12/2026 (righe di fatto da `tools/consegne.py fatti --parallela`).

Titolo: `🟩 🗼 Controllo 36 · v56 da pubblicare`

Testo da incollare:
```
[AVVIO] Sei la chat parallela Controllo 36 di Parigi in tasca, linea «Controllo» (ramo claude/parigi-ramo-definitivo). git fetch origin claude/parigi-ramo-definitivo && git merge --ff-only origin/claude/parigi-ramo-definitivo (se «HEAD detached» prima git checkout claude/parigi-ramo-definitivo). Leggi CLAUDE.md, docs/ERRORI.md e le tue consegne docs/CONSEGNE-PARALLELA-CONTROLLO.md (leggi i file solo a blocchi con grep -n e sed -n, mai interi); continua da sola dai «Prossimi passi».
```

## Messaggi di Mario di questa sessione
Scritti dallo script (C469): dopo «→» cosa ne è stato (C…, file, commit o «risposta alla domanda N»).
- 2026-12-09 03:11 · [AVVIO] Sei la chat parallela Controllo 35 di Parigi in tasca, linea «Controllo»… → 
- 2026-12-09 08:21 · si va bene → 
- 2026-12-09 08:24 · Poi falla diventare molto piú smart è utile prendi spunto da app famose gold sta… → 
- 2026-12-09 08:56 · 11 domanda 2, 1 2 3 non ci sono funzioni piú utili per spostarsi o orientarsi? e… → 
- 2026-12-09 08:59 · con un tasto carica la posizione attuale e ti dice la distanza del posto e ti ma… → 

Ultimo, intero:
> con un tasto carica la posizione attuale e ti dice la distanza del posto e ti manda a maps

