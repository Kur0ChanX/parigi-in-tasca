# Errori e difese

| Data | Errore | Causa vera | Difesa |
|---|---|---|---|
| 23/11/2026 | A Mario «non hai toccato More options» (video della verifica di GitHub): l’aveva toccato. Detto anche che lì c’era GitHub Mobile: c’era solo «Reconfigure 2FA». | Video guardato a un fotogramma ogni 2 s (il tocco cadeva in mezzo) e menu descritto dalla guida del login, non da quella pagina. | Su un video di Mario: «dal video non vedo…», mai «non hai…»; il passo di cui parlo lo guardo a fotogrammi fitti; dei menu dico solo le voci che vedo nelle sue foto. |
| 23/11/2026 | Al giro del Kit 53 prova rossa 2 su 2 (v46 online): con «riduci movimento» luna e stelline della testata fuori posto (stelline 8/19/7). | Misurato: il cielo con «riduci movimento» si disegna una volta sola, a volte quando la testata è ancora più alta (tela 1101 contro 1063); si ridisegnava solo a finestra cambiata, non a testata cambiata. | Il cielo si ridisegna quando la testata cambia misura (`ResizeObserver`), v47; la prova «C27 · slitta» lo ferma (82/82, 2 giri su 2). Disegno fatto una volta sola: ridisegno a ogni cambio di misura del suo contenitore. |
| 23/11/2026 | Pro e contro degli alloggi in 2 colonne sul computer (trovato da me, C29): terzo difetto dalla stessa causa, dopo la pagina larga (21/11) e i paragrafi rientrati (C28). | Due cose diverse con lo stesso nome di classe (`.pc`: contenitore della pagina e pro/contro): ogni regola per una vale anche per l'altra. | Pro e contro con la classe loro (`.pcx`); prova «C29» (un solo `.pc`, pro e contro in una colonna sul computer). Classe nuova: prima `grep` che il nome non esista già. |
| 27/11/2026 | C30: Booking blocca i programmi e ho chiesto a Mario di leggere lui 56 recensioni del n. 23 (Mario: «che senso ha se devo leggerle io»). | Al primo blocco ho passato il lavoro a Mario senza chiedermi se quel dato cambiava la scelta né cercare una strada che non lo impegnasse. | Fonte bloccata: prima dico se il dato serve davvero alla scelta; a Mario solo il passo più corto (un messaggio pronto da copiare al gestore), mai «leggi tu». |
| 27/11/2026 | v50, prima di pubblicare: prova «Indice … ognuno porta al suo posto» rossa (`#ricontrollare top 426`), a caso: rifatta a mano dà 308–426 anche sulla v49. | Attesa fissa di 0,9 s dopo il tocco: lo scorrimento dolce fino in fondo alla pagina, col computer carico (2 prove insieme), dura di più. Provato: aspettando lo scorrimento fermo, v49 e v50 danno sempre 227. | La prova aspetta che lo scorrimento sia fermo (stesso punto per 150 ms, al massimo 4,5 s). Nelle prove mai attese fisse dopo uno scorrimento o un salto. |
| 28/11/2026 | C31: tempi del n. 23 ai parchi, «a piedi al giorno» e ordine «Vicino a Disney» calcolati con 5 minuti a piedi, il resto della pagina con 9 (trovato dalla rilettura dell’aiutante dopo la scelta di Mario). | Lo stesso dato scritto in due tabelle con fonti diverse: scheda (`min:9`, 700 m di Booking) e tempi ai parchi (`DV`, «meno di 5» del gestore). | Un dato, un numero: prova «minuti a piedi uguali nella scheda e nei tempi ai parchi (±1)» in `prova-web-app.js`. |
| 28/11/2026 | C32 (trovato da me): v52, col primo giorno di previsioni (28/11), alla seconda apertura meteo e «Mangiare» spariti («B is not defined»); il 13/12 vuoto di Open-Meteo letto come «0°–0°». Stessa causa dalla v48: «📍 Più vicini» non scriveva le distanze. | Il meteo sta fuori dal blocco dove vive `B` (bollini) e nessuna prova gli dava una previsione: prima del 28/11 la pagina non la chiedeva, la prova guardava solo che il riquadro ci fosse. E «null» trattato come numero. | Prove C32 in `prova-web-app.js` con risposta e posizione simulate (giorno vuoto e pieno, prima e seconda apertura, «📍», zero errori); il meteo ha i suoi bollini e non ferma il resto. Ogni dato da fuori si prova con una risposta finta, anche quella vuota. |
| 07/12/2026 | L'hook `titolo-giallo.py` ha chiesto 🛑 per una domanda non decisiva. | Cerca «🛑» nel messaggio: l'ha preso dal blocco «⚠️ Aspettano te». | Non seguito. Per il kit: saltare quel blocco (`.claude/`: ok di Mario). |
| 09/12/2026 | C34 (trovato da me): la mappa della guida di dicembre non si salvava per l'uso senza rete (0 pezzi IGN nel cassetto su 4 guardati), mentre Info diceva «la mappa tiene i pezzi già guardati». | I pezzi si caricavano come immagini senza `crossOrigin`: risposte «opache», e il service worker salva solo quelle `ok` (esperimento: 0/4 prima, 4/4 dopo). La prova controllava solo che la mappa si vedesse, non che si salvasse. | `crossOrigin:'anonymous'` sui pezzi (il server IGN dà CORS) e prova in `prova-web-app.js` che conta i pezzi nel cassetto; tasto «📥 Mappa senza rete». Regola: una promessa «funziona senza rete» si prova a rete spenta o contando il cassetto. |

## Lezioni ereditate da RVC (numeri «RVC E..»)
- **RVC E1** Si lavora solo in Claude Code. Ogni file ricevuto va subito in `archivio/` con commit.
- **RVC E7** Prima di chiedere a Mario (o di scrivere un prompt a un aiutante), `grep` in documenti e archivio.
- **RVC E11** La sessione nuova la apre Claude con `create_session` (catena di 8); a 8 la apre Mario: nel testo per lui il repo esatto e il ramo.
- **RVC E19** «unrelated histories» dopo uno squash: prima `git fetch --unshallow origin`, poi merge normale.
- **RVC E20** Mai `prove … | grep … && git commit`: prima l'esito delle prove, poi il commit a parte.
- **RVC E21** Mai inventare il nome di un pulsante. Nel selettore: medium = «Medio», high = «Alto», xhigh = «Extra».
- **RVC E23 E32 E33 E36** Prima `grep -n`, poi solo le righe utili. All'avvio niente `list_sessions` completo, `actions_list`, `list_events`, `Artifact read` di controllo.
- **RVC E24** Un solo ramo. Il ramo nuovo per sessione ha diviso il lavoro in due.
- **RVC E28** Mai `add_repo` di un secondo repo: spegne in silenzio gli hook.
- **RVC E29** Segreti mai in chat né nel repo: vanno nelle impostazioni dell'ambiente.
- **RVC E30** Mai dire «non è successo» senza una prova che lo possa vedere.
- **RVC E31** Dopo lo squash: unire `main` PRIMA di ogni altro commit.
- **RVC E37 E48 E49** Foto: io guardo un'anteprima ≤600 px e ≤40 KB (hook `foto-check.py`); a Mario un telefono per foto, una schermata per foto, pezzi alti al massimo ~1100 px.
- **RVC E59** File di `.claude/`: ok di Mario (scritto) nella chat di quella sessione.
- **RVC E60** Dopo un riavvio: unire la scorta e leggere `docs/ULTIMO-MESSAGGIO.md`.
- **RVC E64** Scheda delle domande persa: rifarla subito, scritta anche in chiaro con le scelte numerate. Foto e domanda nello stesso messaggio.
- **RVC E61** Prima di ogni push `git fetch`: lavoro di un'altra chat si unisce con un merge normale, mai forzare.
- **RVC E65** Dopo «worker process was restarted»: se il mio ultimo passo era uno strumento e non il resoconto a Mario, il turno NON è finito: continuo e scrivo il resoconto.
- **RVC E66** `effort_level` assente in `get_session` = Mario non l'ha scelto nel selettore: non prova «normale». `"effortLevel"` in `.claude/settings.json` vale anche nel cloud.
- **RVC E67** File con righe lunghissime (tabelle): `grep -n -o '.\{0,80\}parola.\{0,80\}'`, mai `grep` semplice (una riga sola = migliaia di token).

