# Dungeons & Exams

Gioco di studio in pixel art per gli esami semestrali (HS 2026): BWL I, Weltpolitik seit 1945, Europäische Integration.
Disponibile in italiano, tedesco e francese.

Per giocare apri la pagina GitHub Pages del repository, oppure servi la cartella con un server web locale
(es. `python3 -m http.server`) — aprendo `index.html` direttamente dal disco le domande non si caricano.

## Due versioni

Dalla pagina iniziale si sceglie tra **🐉 Fantasy** (`index.html`) e **🪖 Militare** (`militare.html`,
ambientazione dell'esercito svizzero). Le domande e i progressi delle campagne sono in comune;
eroe, soldato e monete sono salvati separatamente.

`militare.html` è generato: non modificarlo a mano. Dopo ogni modifica a `index.html` rigeneralo con

    python3 militare/build.py

Lo strato militare sta in `militare/` (`mil-eroe.js`, `mil-mondo.js`, `mil.css`).
