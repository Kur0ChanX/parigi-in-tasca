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
