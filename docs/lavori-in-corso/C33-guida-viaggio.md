# C33 · Guida di dicembre pronta per il viaggio (valigie al n. 23 la mattina, guida «smart»)

Chat: Controllo 34 (dal 9/12/2026). File: `dicembre/parigi-disney-natale.html` (poi `tools/fai-dicembre.py`), `tools/prova-web-app.js`.

## Parole di Mario (9/12)
> Allora, puoi aggiornare che il padrone dell'appartamento dove andiamo, insomma quello che abbiamo scelto, ci dà le chiavi per lasciare la valigia adesso non ricordo, alle 10 o alle 10:30. Quindi aggiorna tutto e penso che andremo con i mezzi per risparmiare un po' di soldi. Insomma, migliora l'app, falla proprio utile come la guida. Se vuoi riprendila in mano tutta, vai avanti da solo e rendila proprio smart, rendila molto chiara per il nostro viaggio. Anche quando siamo lì sappiamo, ci può dare delle informazioni utili senza che siano difficili da capire, che ci siano 30 miliardi di informazioni. Magari fammi vedere che la fai, magari qualche animazione di strade, di tragitti, percorsi, o magari dove siamo noi, o dove dobbiamo arrivare, insomma non lo so, però cose utili. Mi raccomando, vai avanti da solo, prendi in mano tutta la guida che ci serve come guida per quando viaggiamo, e vedi dove migliorarla, dove perfezionarla.

> Cioè, nel senso, appena arriviamo andiamo a lasciare subito le valigie nell'alloggio. Appena arriviamo. E poi andiamo a farci un giro a Parigi per i mercatini, eccetera. E poi il giorno dopo andiamo a Disneyland, ecco.

«Vai avanti da solo, prendila in mano tutta» = risposta alla DOMANDA 2 della Controllo 32 col mio consiglio (1: n. 23 in cima, gli altri alloggi in un riquadro chiuso in fondo).

> Tanto tutti i confronti degli appartamenti, dei prezzi non servono più. I prezzi degli appartamenti non servono più. Quindi anche i biglietti di Disneyland, insomma abbiamo prenotato tutto tranne i mezzi, gli spostamenti diciamo no, ristoranti no, però biglietti dei parchi e alloggio c'è già, quindi magari quella roba si potrebbe togliere per far spazio a una pagina molto più pulita, smart, che ci aiuti nel viaggio, ecco, molto chiara. Quindi se vuoi puoi rifarla completamente. Ci deve aiutare soprattutto nel primo giorno a Parigi, perché poi a Disneyland sappiamo come muoverci, ecco. Magari il ritorno ci servirà, ritorno quando andiamo via, e basta, però magari punta molto su Parigi, ecco, del giorno dei mercatini e tutto quanto, gli spostamenti eccetera. Falla proprio effetto wow, sorprendete, una guida al passo coi tempi.

## Specifica (9/12, dopo il secondo messaggio): pagina NUOVA, rifatta da zero
Stesso indirizzo (`/dicembre/`), stessa catena: si scrive `dicembre/parigi-disney-natale.html` → `tools/fai-dicembre.py` → `index.html`, service worker e icone uguali. La pagina vecchia (v54 + domenica nuova) resta in `dicembre/completa.html`, linkata in fondo come «Guida di prima» (paracadute).
- Tolto: 35 alloggi, confronti, prezzi, «Questo o quello?», Hotel Disney, costi e biglietti Disney.
- **⏱️ Adesso** (in cima): secondo giorno e ora. Prima del viaggio: conto alla rovescia + 3 cose da fare. Durante: la tappa di adesso e la prossima, grande, con «Portami lì» (Google Maps) e il treno giusto.
- **🎄 Domenica a Parigi** (il cuore): mappa con tutto il giro, linea che si disegna da sola tappa dopo tappa (animazione), tappe numerate; tocco su una tappa → scheda (cosa vedere, quanto restare, come arrivare alla prossima, mangiare). Percorso corto se piove o siete stanchi. Pulsante **📍 Dove sono** (GPS, solo col vostro permesso): punto blu sulla mappa e minuti a piedi alla prossima tappa.
- **🏰 Lun–Mer Disney**: corto: treni del mattino e della sera, orari dei parchi, link alla vostra Guida Disneyland.
- **✈️ Giovedì ritorno**: passo per passo fino a Orly con i treni ufficiali, avviso sciopero aeroporti (dal 17/12).
- **🧳 Info utili**: appartamento (indirizzo, gestori, messaggio pronto, chiavi, spesa, silenzio), ticket sul telefono (come si comprano), numeri utili, meteo, funziona senza rete.
- **Fonti** ufficiali in fondo, come sempre.
Prove: nuove (`tools/prova-web-app.js` riscritto per la pagina nuova), scritte sovrapposte, foto telefono prima di pubblicare.

## Scelte in corsa
- 9/12: orari RER della domenica mattina dal PDF ufficiale 13–24/12 (sab/dom/festivi): Gare de Lyon 9:13 → Val d'Europe 9:48, 9:23 → 9:58; ritorno Val d'Europe 10:37 → Gare de Lyon 11:13 (Châtelet ~11:16), 10:47 → 11:23.
- 9/12 ~03:00: guida nuova scritta (commit 05d8469, prove 614feda). Prove locali: `prova-web-app.js` 30/30 vere, `prova-scritte.js` 30/30 (5 schermate × 3 larghezze × schede aperte e chiuse), allineamenti a posto su 4 schermate (390 px). Foto a Mario: `archivio/2026-12-09-guida-nuova-prova.png`. La guida di prima in `dicembre/completa.html` (si apre dal link in fondo a Info).
- Manca: ok di Mario alla foto → skill `pr`, v55 online. Dopo: strade a piedi più vere sulla mappa del giro (ora linee dritte fra le tappe), ora esatta delle chiavi.
- 9/12 08:21 Mario: «si va bene» (ok alla foto, DOMANDA 1 della Controllo 34 chiusa) → v55 online. Prove locali prima della PR: `controlla-colori` e `fai-dicembre --controlla` verdi, web app + scritte 63/63 vere.
- 9/12 ~08:30 Mario (richiesta nuova, dopo la v55): «Poi falla diventare molto piú smart è utile prendi spunto da app famose gold standard e migliora la grafica falla moderna» → C34.
