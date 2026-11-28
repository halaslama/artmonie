# ArtMonie

Site responsive per le candele artigianali personalizzate ArtMonie. L’interfaccia è disponibile in francese, italiano, spagnolo, inglese e arabo (con layout RTL). Le storie e le immagini dei prodotti attualmente visibili sono contenuti dimostrativi ricavati dai materiali forniti; i testi segnalati come esempi vanno sostituiti con quelli approvati dall’attività.

## Avvio

- Node.js 18 o successivo
- npm

```bash
npm install
npm run dev
```

Verifica della build:

```bash
npm run build
```

## Pubblicazione demo

Il workflow in `.github/workflows/pages.yml` compila e pubblica il sito su GitHub Pages a ogni push sul branch `main`. Dopo aver abilitato GitHub Pages nelle impostazioni del repository con origine `GitHub Actions`, il sito sarà disponibile su `https://halaslama.github.io/artmonie/`.

## Richieste e contatti

Il form non finge di inviare né salvare le richieste. Per abilitarlo, configurare `VITE_ARTMONIE_FORM_ENDPOINT` nell’ambiente di build con un endpoint HTTPS di un servizio backend/form che accetti richieste `multipart/form-data`. L’endpoint riceve i campi della richiesta (inclusa l’immagine facoltativa), oppure il messaggio di contatto, con `type` impostato a `reservation` o `contact`. Deve restituire una risposta HTTP di successo solo dopo aver acquisito la richiesta; l’invio delle notifiche all’attività e della ricevuta al cliente va configurato nel servizio collegato. Non inserire chiavi segrete o credenziali nel bundle frontend.

Finché l’endpoint non è configurato, l’interfaccia segnala che l’invio non è disponibile. Telefono, e-mail, biografia, informazioni di produzione, prezzi e disponibilità non sono stati inventati e vanno completati con i dati forniti da ArtMonie.

## Gestione

Il collegamento a un backend con autenticazione, archivio persistente e gestione delle richieste non è incluso. L’area atelier spiega esplicitamente questa limitazione: non è un’area protetta simulata e non dichiara di salvare modifiche.
