#!/usr/bin/env python3
# Prova del driver «scorta» (ERRORI 09/12, Controllo 39): unendo una scorta, ULTIMO-MESSAGGIO*/ULTIMA-RISPOSTA* tengono
# la data più nuova della prima riga. Prima («cp %B %A») la scorta di una sessione più vecchia rimetteva file vecchi.
# Uso: python3 -I tools/test-driver-scorta.py → VERO / FALSO con il caso che sbaglia. Fa anche un git merge vero.
import os, subprocess, sys, tempfile

QUI = os.path.dirname(os.path.abspath(__file__))
SCORTA = os.path.join(os.path.dirname(QUI), ".claude", "hooks", "scorta.py")
VECCHIO = "# Ultimo messaggio di Mario (09/12/2026 10:18 ora italiana)\n\nvecchio\n"
NUOVO = "# Ultimo messaggio di Mario (09/12/2026 11:04 ora italiana)\n\nnuovo\n"
ALTRO_GIORNO = "# Ultimo messaggio di Mario (10/12/2026 08:00 ora italiana)\n\ndomani\n"
SENZA_DATA = "testo senza data\n"
errori = []


def driver(nostro, loro):
    with tempfile.TemporaryDirectory() as d:
        o, a, b = (os.path.join(d, n) for n in "OAB")
        for p, t in ((o, ""), (a, nostro), (b, loro)):
            with open(p, "w", encoding="utf-8") as f:
                f.write(t)
        rc = subprocess.run([sys.executable, "-I", SCORTA, "unisci-ultimo", o, a, b]).returncode
        with open(a, encoding="utf-8") as f:
            return rc, f.read()


for nome, nostro, loro, atteso in (
        ("scorta più nuova → vince la scorta", VECCHIO, NUOVO, NUOVO),
        ("scorta più vecchia → resta il nostro", NUOVO, VECCHIO, NUOVO),
        ("giorno dopo con ora più bassa → vince il giorno dopo", NUOVO, ALTRO_GIORNO, ALTRO_GIORNO),
        ("nostro del giorno dopo, scorta di ieri → resta il nostro", ALTRO_GIORNO, NUOVO, ALTRO_GIORNO),
        ("data che non si legge → la scorta, come prima", SENZA_DATA, VECCHIO, VECCHIO)):
    rc, esito = driver(nostro, loro)
    if rc != 0 or esito != atteso:
        errori.append(f"{nome}: uscita {rc}, file «{esito.splitlines()[0] if esito else ''}»")

# git merge vero con .gitattributes e il driver, come all'unione di una scorta vecchia
with tempfile.TemporaryDirectory() as d:
    def g(*a):
        return subprocess.run(["git", "-C", d, *a], capture_output=True, text=True)
    g("init", "-q", "-b", "ramo"); g("config", "user.email", "prova@esempio"); g("config", "user.name", "prova")
    g("config", "merge.scorta.driver", f"{sys.executable} -I {SCORTA} unisci-ultimo %O %A %B")
    f = os.path.join(d, "ULTIMO.md")
    with open(os.path.join(d, ".gitattributes"), "w") as h:
        h.write("ULTIMO.md merge=scorta\n")
    with open(f, "w", encoding="utf-8") as h:
        h.write("# Ultimo messaggio di Mario (09/12/2026 09:00 ora italiana)\n\nbase\n")
    g("add", "-A"); g("commit", "-qm", "base")
    g("checkout", "-qb", "scorta-vecchia")
    with open(f, "w", encoding="utf-8") as h:
        h.write(VECCHIO)
    g("commit", "-qam", "scorta vecchia"); g("checkout", "-q", "ramo")
    with open(f, "w", encoding="utf-8") as h:
        h.write(NUOVO)
    g("commit", "-qam", "ramo più nuovo")
    m = g("merge", "-q", "--no-edit", "scorta-vecchia")
    with open(f, encoding="utf-8") as h:
        dopo = h.read()
    if m.returncode != 0 or dopo != NUOVO:
        errori.append(f"git merge di una scorta vecchia: uscita {m.returncode}, file «{dopo.splitlines()[0]}»")

print("VERO: driver «scorta» tiene il file più nuovo (6 casi)" if not errori else "FALSO:\n- " + "\n- ".join(errori))
sys.exit(1 if errori else 0)
