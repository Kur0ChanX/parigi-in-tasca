# Strade provate e scartate (storia)

Dalle consegne: strade già scartate, col perché. Le più nuove restano in `docs/PASSAGGIO-CONSEGNE.md`.
- #10: sessione aperta a mano = hook spenti: dopo il merge `echo '{}' | python3 .claude/hooks/avvio-check.py`.
- #10: `list_triggers` sempre con `enabled: true` e `limit` basso (~20k token); `merge_pull_request`: `expectedHeadSha` di 40 caratteri.
- #11: immagine di Google Maps («Static Maps») = chiave a pagamento: scartata. Tessere di `tile.openstreetmap.org` per immagini fisse: la regola ufficiale vieta di scaricarle per l'uso senza rete: scartate. Overpass (dati OSM) bloccato dalla rete dell'ambiente. Usati: Plan IGN (WMS `data.geopf.fr`, 40 richieste/s, Licence Ouverte) e geocodifica IGN; Nominatim solo per ibis, Ki Space, Square Viviani, Orly.
- #11: nella prova, immagini con `loading="lazy"` fuori schermo non si caricano mai (prova bloccata): prima `scrollIntoView`, poi attesa con tempo massimo.
- #12: usare la foto di Mario (presa da Pinterest) dentro l'icona: scartata, è la foto di un altro; la luna è disegnata da noi con le stesse forme e colori.
- #12: `delete_trigger` della sveglia vecchia: bloccato dal filtro di sicurezza; funziona `update_trigger` con `enabled: false`.

## Dalle consegne della #14 (spostate dalla #15)
- Negozio ufficiale Disney e motore di prenotazione Disney con browser automatico: 403, bloccati. Prezzi dai siti non ufficiali concordi; il vero si legge alla cassa.
- Booking dal computer senza accesso: non mostra lo sconto Genius né il prezzo «solo su mobile» di Mario (circa −12 %); il prezzo vero lo legge Mario nell'app.
- Elenchi di Booking con browser automatico: pagina vuota; cambiare l'«user agent» = aggirare un blocco, vietato. Funziona `web_fetch` di Parallel Search sulle singole schede.
- Pubblicare con la PR #2 (ramo comune): scartato, metteva sul sito anche archivio, messaggi e appunti; si pubblica con un ramo-copia da `main` coi soli file di `dicembre/` (+ `sw.js`).
- Prova dei service worker su `127.0.0.1`: la guida di novembre si registra solo su `github.io` o `localhost`; `tools/prova-web-app.js` usa `localhost`.
- Testata: fermare solo lo strato davanti (v9) → casette intere ma Torre Eiffel e castello dietro le casette; scartato per `data-max` + sfondo che sale.
- Pagina per PC con solo colonna più larga: scartata per menù fisso a sinistra (Mario «ottimizza gli spazi»).
- Adagio Val d'Europe (7,7, pulizia 4,6/10) e Adagio Serris (8,0, non sopra 8): fuori per la regola del voto. «Vicino alla RER» con `h.min`: il Disney Hotel New York (min 0) finiva primo, ma è a 10 minuti dalla stazione → `rerMin` da `DV`.
- Airbnb con jacuzzi o sauna privata (Disney Chill 1.226 €, Marfa Suite, Casa Love 850 €): scartati, serve l'auto.
