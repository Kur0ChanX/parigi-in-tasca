# Guida · chiave di sola lettura per il kit RVC (22/11/2026)

A cosa serve: con la chiave `RVC_KIT_TOKEN` ogni chat scarica da sola il kit di regole più nuovo dal repo RVC (`tools/scarica-kit.py`, hook `kit-check.py`).
Fonte: docs.github.com «Managing your personal access tokens» (fine-grained token, link precompilato con `target_name`, `expires_in`, `contents=read`), letta il 22/11/2026.

1. Link già compilato (nome, descrizione, proprietario RVC-Operation-by-YNOY-CORP, scadenza 366 giorni, Contents in sola lettura):
   https://github.com/settings/personal-access-tokens/new?name=Kit+RVC+lettura&description=Solo+lettura+del+kit+di+regole&target_name=RVC-Operation-by-YNOY-CORP&expires_in=366&contents=read
2. «Repository access» → «Only select repositories» → in «Selected repositories» scegliere `RVC`.
3. «Permissions»: solo «Contents» in sola lettura («Metadata» lo aggiunge GitHub da solo).
4. «Generate token». La chiave (inizia con `github_pat_`) si vede una volta sola: copiarla subito. Se l'organizzazione chiede l'approvazione, il proprietario la approva da sé.
5. Impostazioni dell'ambiente cloud (menu dell'ambiente nel titolo della sessione → «Edit»): variabile `RVC_KIT_TOKEN` con la chiave. Mai nello «Script di configurazione»: lo script non passa le variabili alla chat e chi apre l'ambiente lo legge.
6. Arriva solo alle sessioni aperte dopo il salvataggio. Prova: `python3 -I tools/scarica-kit.py --versione` stampa la riga «Kit N».
7. Scadenza: fra 366 giorni (22/11/2027) `scarica-kit.py` esce con 3 (chiave rifiutata): rifare dal passo 1.

## Ritrovare la chiave che c'è già (10/12/2026)
Fonti lette il 10/12/2026: code.claude.com/docs/en/cloud-environments («Set environment variables», «Add network secrets») e la guida GitHub (la chiave si vede una volta sola).
- Su GitHub non si rilegge: si vede solo alla creazione. «Regenerate token» cambia il valore e ferma gli altri progetti che usano quella vecchia.
- In un altro ambiente che ce l'ha come **variabile** si legge: chat di quell'ambiente → menu «⋯» dopo il titolo → «Edit environment» → riga «Environment variables» → riga `RVC_KIT_TOKEN=…`, si copia ciò che c'è dopo `=`. La chiave era nell'ambiente della catena Magic (Guida Disneyland, `env_017SC4CDoUzJtH1t2KFskKS9`, Magic 98 del 29/11).
- Se invece è un **Network secret** (riga «Network secrets»): il valore non si rilegge più, si vede solo l'host.
- Qui la si mette col modulo sicuro (`request_credential`, host `raw.githubusercontent.com`, prefisso `token`); gli script vanno lanciati con `RVC_KIT_TOKEN=finta` (la chiave vera la mette il proxy).
- Prova che la chiave salvata nel modulo vale (10/12): un file di un repo PUBBLICO con la chiave messa dal proxy, `curl -s -o /dev/null -w "%{http_code}\n" https://raw.githubusercontent.com/git/git/master/README.md`. 200 = GitHub la accetta; 404 anche lì = GitHub la rifiuta (copiata male, spazi o `RVC_KIT_TOKEN=` rimasti, scaduta o revocata): rifare il modulo incollando SOLO la parte che inizia con `github_pat_`. Il 10/12 dava 404: chiave rifiutata.
- 10/12, 2 tentativi col modulo (12:01 e 12:55): sempre 404, anche sul file pubblico. Ipotesi, non provate: (1) due regole per `raw.githubusercontent.com` nei «Network secrets» dell'ambiente di Parigi (il proxy ne manda una sola: la prima, sbagliata, può vincere) → Mario le guarda e cancella la vecchia; (2) la chiave di Magic 98 è scaduta o revocata → rifarne una col link del passo 1. Dopo 2 tentativi falliti: ferma, via nuova (regola del progetto).
