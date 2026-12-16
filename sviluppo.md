# Diario dei commit

Le voci seguono l’ordine dei commit, dal più vecchio al più recente. Per ogni passaggio sono indicati i file o le aree modificati e lo scopo del cambiamento.

## 1. Struttura iniziale

**Commit:** `Initial commit`  
È stato creato il repository del progetto.

**Commit:** `Creazione dei moduli node e della libreria…`  
Sono stati preparati `package.json` e `package-lock.json` con le dipendenze necessarie.

**Commit:** `problema vite risolto`  
È stata corretta la configurazione per avviare il progetto con Vite.

## 2. Prime pagine e stile

**Commit:** `Creazione dei file css e jsx`  
Sono stati aggiunti i primi componenti React e i fogli di stile.

**Commit:** `aggiunto il titolo del sito`  
È stato inserito il titolo ERFC Gallery nella pagina HTML.

**Commit:** `Aggiunta dei file jsx e css`  
Sono stati aggiunti altri componenti e stili per costruire la home e la struttura del sito.

**Commit:** `rimozione del vecchio titolo`  
È stato sostituito il titolo provvisorio con quello del progetto.

## 3. Opere e API

**Commit:** `aggiunta servizi API, card delle opere e…`  
Sono stati creati i servizi per recuperare i dati e i componenti per mostrare le opere.

**Commit:** `creazione dei nuovi 3 file`  
Sono stati aggiunti i moduli necessari per separare le richieste API e la visualizzazione delle immagini.

**Commit:** `importazione dei file API e usestate da…`  
Sono stati collegati i servizi ai componenti e aggiunti gli stati React necessari per visualizzare i dati.

**Commit:** `Aggiornamento codice artworksApi`  
Il servizio delle opere è stato adattato all’API Open Access del Cleveland Museum of Art.

## 4. Risultati, filtri e paginazione

**Commit:** `creazione liste di epoche e tecniche`  
È stato aggiunto l’elenco dei periodi usato nei filtri.

**Commit:** `Aggiornamento Filter` e `modifica file filters`  
Il pannello dei filtri è stato collegato alla ricerca e aggiornato.

**Commit:** `Creazione file Pagination`  
È stato aggiunto il componente per passare da una pagina di risultati all’altra.

**Commit:** `creazione del file result.css`  
Sono stati aggiunti gli stili per la pagina dei risultati, i filtri e la paginazione.

**Commit:** `creazione del file risultati.jsx` e `modifica del file risultati.jsx`  
È stata realizzata la pagina dei risultati, con ricerca, filtri, conteggio delle opere e messaggi di stato.

**Commit:** `Spostamento Risultati` e `Delete results.jsx`  
È stata sistemata la posizione dei file dei risultati e rimosso un file duplicato o non più utilizzato.

## 5. Scheda dell’opera

**Commit:** `creazione del file dettaglio.jsx`  
È stata creata la pagina con i dettagli dell’opera.

**Commit:** `creazione del file detail.css`  
Sono stati aggiunti gli stili della scheda di dettaglio.

**Commit:** `creazione del file text.js`  
È stata aggiunta una funzione di supporto per mostrare le descrizioni senza il codice HTML.

**Commit:** `Update Dettaglio.jsx` e `Aggiornamento Dettaglio.jsx`  
La pagina è stata aggiornata per mostrare i dati disponibili e permettere il ritorno ai risultati.

## 6. Navigazione e accessibilità

**Commit:** `Creazione contenuto Layout.jsx` e `Update App.jsx`  
Sono stati organizzati il layout comune e le rotte dell’applicazione.

**Commit:** `Creazione file useDocumentTitle`  
È stato aggiunto l’aggiornamento del titolo della scheda del browser.

**Commit:** `Creazione NotFound.jsx`  
È stata creata la pagina per gli indirizzi non riconosciuti.

**Commit:** `filtri compatibili su mobile`  
I filtri sono stati adattati agli schermi piccoli.

**Commit:** `migliorata l'accessibilità: bottoni più gr…`  
Sono state migliorate le dimensioni dei pulsanti e l’uso dell’interfaccia da tastiera.

## 7. Correzioni e rifiniture

**Commit:** `Errore "dev" missing package`  
È stato affrontato il problema dello script `dev` mancante nella cartella da cui veniva avviato il progetto.

**Commit:** `Aggiunta dizionario in Filters`  
Sono state preparate etichette italiane per i nomi dei dipartimenti, mantenendo i valori richiesti dall’API.

**Commit:** `Correzione file` e `Prove finali`  
Sono stati corretti gli ultimi problemi e controllato il funzionamento delle pagine principali.

**Commit:** `Create README.md`  
È stata aggiunta la guida per installare e avviare il progetto.

## Stato attuale

L’app usa l’API del Cleveland Museum of Art. Le richieste vengono inoltrate tramite il proxy di Vite; ricerca, filtri, paginazione e schede delle opere sono organizzati in file distinti. I titoli e le descrizioni possono restare nella lingua fornita dal catalogo.