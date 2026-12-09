# Guida culinaria di Bologna

Un piccolo sito web per scoprire alcuni piatti tipici della cucina bolognese, consultare un catalogo di locali ed esplorare Bologna con informazioni meteo.

**Sito online:** https://virgizucchini-jpg.github.io/guida-bologna/

## Pagine del sito

- `index.html` — pagina Home
- `piatti.html` — piatti tipici bolognesi
- `locali.html` — catalogo dei locali
- `esplora.html` — pagina Esplora con informazioni meteo

## Tecnologie utilizzate

- HTML, CSS e JavaScript
- Google Fonts, con il carattere Lora
- Papa Parse, caricato tramite CDN, per leggere i dati CSV
- Google Sheets, pubblicato come CSV, per il catalogo dei locali
- Open-Meteo per i dati meteo
- GitHub per il versionamento del codice e GitHub Pages per la pubblicazione

## Aprire il progetto in locale

1. Clona il repository:

   ```bash
   git clone https://github.com/virgizucchini-jpg/guida-bologna.git
   ```

2. Apri la cartella `guida-bologna` in Visual Studio Code.
3. Avvia il sito con un server locale, per esempio tramite l’estensione **Live Server**.
4. Apri nel browser l’indirizzo locale indicato da Live Server.

È consigliato usare un server locale invece di aprire direttamente le pagine come file: alcune funzionalità, come il caricamento dei dati CSV, potrebbero non funzionare correttamente con un indirizzo che inizia con `file://`.

## Catalogo dei locali

La pagina `locali.html` carica i dati da un foglio Google Sheets pubblicato in formato CSV. Papa Parse viene usato per analizzare il CSV e mostrare i dati nelle schede dei locali.

Le intestazioni previste nel foglio sono:

```text
id, nome, categoria, zona, indirizzo, fascia_prezzo, descrizione, fonte
```

Il campo `fonte` è mostrato nelle schede. Per aggiungere o modificare i locali, aggiorna il foglio Google rispettando le intestazioni e le indicazioni contenute in [`dati/SCHEMA.md`](dati/SCHEMA.md).

La pagina gestisce quattro stati dei dati: caricamento, risultati, nessun dato ed errore.

## Dati meteo

La pagina `esplora.html` usa l’API di Open-Meteo per richiedere informazioni meteorologiche. I dati vengono visualizzati nella pagina dopo la risposta dell’API.

## Design e accessibilità

Il sito è stato progettato per adattarsi a schermi di diverse dimensioni ed è stato verificato alle larghezze di 375 px, 768 px e 1280 px, senza scorrimento orizzontale.

Sono stati inclusi:

- `lang="it"` nelle pagine HTML;
- un solo titolo principale `h1` per pagina;
- testi alternativi utili per le immagini;
- un indicatore di focus visibile durante la navigazione da tastiera;
- immagini e impaginazione responsive.

I colori principali sono definiti tramite variabili CSS:

- Crema: `#fff8ec`
- Rosso: `#8f2d24`
- Testo: `#28231f`
- Bianco: `#ffffff`

Il carattere principale è Lora, con Georgia e serif come alternative.

## Documentazione del progetto

- [`dati/SCHEMA.md`](dati/SCHEMA.md) — struttura e indicazioni per i dati del catalogo;
- [`dati/crediti-immagini.md`](dati/crediti-immagini.md) — crediti delle immagini;
- [`moodboard.pdf`](moodboard.pdf) — moodboard del progetto;
- [`progettazione/resoconto-ai.md`](progettazione/resoconto-ai.md) — resoconto dell’utilizzo dell’AI.

## Crediti delle immagini

L’immagine dei tortellini usata in `piatti.html` è di Angelo.Muratore, da Wikimedia Commons, ed è distribuita con licenza CC BY-SA 4.0. Per i dettagli e gli altri crediti, consulta [`dati/crediti-immagini.md`](dati/crediti-immagini.md).

## Pubblicazione

Il sito è pubblicato con GitHub Pages:

https://virgizucchini-jpg.github.io/guida-bologna/

Per pubblicare le modifiche dopo averle salvate, apri il terminale di Visual Studio Code ed esegui:

```bash
git add .
git commit -m "Aggiorna il sito"
git push
```
