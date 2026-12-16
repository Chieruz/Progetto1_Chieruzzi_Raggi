# ERFC Gallery

ERFC Gallery è un’applicazione web realizzata con React e Vite per cercare e consultare opere del Cleveland Museum of Art.

## Funzioni

- Ricerca per titolo o artista.
- Filtri per dipartimento, periodo e opere CC0.
- Schede con immagini e informazioni disponibili.
- Stati di caricamento, errore e risultati vuoti.
- Interfaccia adattabile a computer e smartphone.

## Avvio

Dalla cartella principale del progetto:

```bash
npm install
npm run dev
```

Apri nel browser l’indirizzo indicato nel terminale, di solito `http://localhost:5173`.

## Struttura

- `package.json`: dipendenze e comandi.
- `vite.config.js`: configurazione di Vite e collegamento all’API.
- `nomeProgetto/src/pages/`: schermate Home, Risultati e Dettaglio.
- `nomeProgetto/src/components/`: elementi dell’interfaccia.
- `nomeProgetto/src/services/`: richieste API, opere, immagini e periodi.
- `nomeProgetto/src/styles/`: stili dell’app.

L’app usa l’[API Open Access del Cleveland Museum of Art](https://openaccess-api.clevelandart.org/). I dati e le immagini possono essere disponibili nella lingua originale del catalogo.

Progetto scolastico di Chieruzzi e Raggi, classe 5BIA.