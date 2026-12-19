# Dungeons & Exams

Gioco di studio in pixel art per gli esami semestrali (HS 2026): BWL I, Weltpolitik seit 1945, Europäische Integration,
Strategische Studien I e Konfliktforschung I.
Disponibile in italiano, tedesco e francese.

Per giocare apri la pagina GitHub Pages del repository, oppure servi la cartella con un server web locale
(es. `python3 -m http.server`) — aprendo `index.html` direttamente dal disco le domande non si caricano.

## Stagioni e mondi

`index.html` è il **Crocevia dei Mondi**, la schermata iniziale: da lì si sceglie la stagione.

- **Stagione 1** (BWL I, Europäische Integration, Weltpolitik seit 1945): mondo **🐉 Fantasy** (`fantasia.html`)
  o **🪖 Militare** (`militare.html`, ambientazione dell'esercito svizzero).
- **Stagione 2** (Strategische Studien I, Konfliktforschung I): **Terra di Mezzo** (`terra.html`).

Domande, progressi e monete sono in comune; eroe e oggetti comprati sono salvati separatamente per ogni mondo.

`militare.html` e `terra.html` sono generati: non modificarli a mano. Dopo ogni modifica a `fantasia.html` rigenerali con

    python3 militare/build.py
    python3 terra/build.py

Lo strato militare sta in `militare/` (`mil-eroe.js`, `mil-mondo.js`, `mil.css`), quello della Terra di Mezzo in `terra/`.
