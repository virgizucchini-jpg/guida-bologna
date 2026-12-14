const URL_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6pHT06m_2bpO4d7CNA3SImU4yN0kw9gcm7M85k9Yu8CiWiO2U9wzJLjb7qFH30fxeZYmCya9Ecjma/pub?gid=0&single=true&output=csv";

const URL_FOTO_051 =
  "https://virgizucchini-jpg.github.io/guida-bologna/immagini/051-osteria.jpg";

const stato = document.querySelector("#stato-locali");
const elenco = document.querySelector("#elenco-locali-dati");
const contenitoreMappa = document.querySelector("#mappa-locali");

function testo(valore) {
  return String(valore ?? "").trim();
}

function mostraErrore(messaggio) {
  if (stato) {
    stato.textContent =
      messaggio || "Non è stato possibile caricare i locali. Riprova più tardi.";
  }
}

function leggiCoordinata(valore) {
  const stringa = testo(valore).replace(",", ".");
  if (!stringa) return null;

  const numero = Number(stringa);
  return Number.isFinite(numero) ? numero : null;
}

function normalizzaRiga(riga) {
  const risultato = {};

  for (const [chiave, valore] of Object.entries(riga)) {
    const nomeColonna = chiave
      .replace(/^\uFEFF/, "")
      .trim()
      .toLocaleLowerCase("it-IT");

    risultato[nomeColonna] = valore;
  }

  return risultato;
}

function creaScheda(locale) {
  const scheda = document.createElement("article");

  const nomeLocale = testo(locale.nome) || "Locale senza nome";
  const titolo = document.createElement("h3");
  titolo.textContent = nomeLocale;

  const dettagli = document.createElement("p");
  dettagli.textContent = [
    locale.categoria,
    locale.zona,
    locale.fascia_prezzo,
    locale.indirizzo
  ]
    .map(testo)
    .filter(Boolean)
    .join(" · ");

  scheda.append(titolo, dettagli);

  const immagineLocale =
    nomeLocale.toLocaleLowerCase("it-IT") === "051 osteria emiliana"
      ? URL_FOTO_051
      : testo(locale.immagine);

  if (immagineLocale) {
    const figura = document.createElement("figure");
    const immagine = document.createElement("img");

    immagine.src = immagineLocale;
    immagine.alt = testo(locale.alt_immagine) || `Foto di ${nomeLocale}`;
    immagine.loading = "lazy";
    immagine.decoding = "async";

    immagine.addEventListener("error", () => figura.remove());

    figura.append(immagine);

    const credito = testo(locale.credito_immagine);
    if (credito) {
      const didascalia = document.createElement("figcaption");
      didascalia.textContent = credito;
      figura.append(didascalia);
    }

    scheda.append(figura);
  }

  const descrizione = document.createElement("p");
  descrizione.textContent = testo(locale.descrizione);
  scheda.append(descrizione);

  const fonteTesto = testo(locale.fonte);
  if (fonteTesto) {
    const fonte = document.createElement("p");

    if (fonteTesto.startsWith("https://")) {
      const link = document.createElement("a");
      link.href = fonteTesto;
      link.textContent = "Consulta la fonte";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      fonte.append("Fonte: ", link);
    } else {
      fonte.textContent = `Fonte: ${fonteTesto}`;
    }

    scheda.append(fonte);
  }

  elenco.append(scheda);
}

function inizializzaMappa() {
  if (!contenitoreMappa || !window.L) return null;

  const mappa = L.map(contenitoreMappa).setView([44.49389, 11.34278], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(mappa);

  return mappa;
}

function aggiungiMarker(mappa, locale) {
  const latitudine = leggiCoordinata(locale.latitudine);
  const longitudine = leggiCoordinata(locale.longitudine);

  if (
    latitudine === null ||
    longitudine === null ||
    latitudine < -90 ||
    latitudine > 90 ||
    longitudine < -180 ||
    longitudine > 180
  ) {
    return null;
  }

  const iconaBordeaux = L.divIcon({
    className: "",
    html: `
      <div style="
        width: 26px;
        height: 26px;
        box-sizing: border-box;
        background: #8f2d24;
        border: 2px solid #ffffff;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.35);
      ">
        <span style="
          display: block;
          width: 8px;
          height: 8px;
          margin: 7px;
          background: #ffffff;
          border-radius: 50%;
        "></span>
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 26],
    popupAnchor: [0, -24]
  });

  const marker = L.marker([latitudine, longitudine], {
    icon: iconaBordeaux
  }).addTo(mappa);

  const popup = document.createElement("div");
  const nome = document.createElement("strong");
  nome.textContent = testo(locale.nome) || "Locale senza nome";
  popup.append(nome);

  const indirizzo = testo(locale.indirizzo);
  if (indirizzo) {
    const rigaIndirizzo = document.createElement("p");
    rigaIndirizzo.textContent = indirizzo;
    popup.append(rigaIndirizzo);
  }

  marker.bindPopup(popup);
  return marker;
}

if (!stato || !elenco) {
  console.error("Non trovo #stato-locali o #elenco-locali-dati.");
} else if (!window.Papa) {
  mostraErrore("Non è stato possibile caricare la libreria dei dati.");
  console.error("Papa Parse non è stato caricato.");
} else {
  stato.textContent = "Caricamento dei locali…";

  Papa.parse(URL_CSV, {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete(risultato) {
      elenco.replaceChildren();

      const righe = Array.isArray(risultato.data)
        ? risultato.data.map(normalizzaRiga)
        : [];

      const locali = righe.filter((riga) => testo(riga.nome) !== "");

      if (locali.length === 0) {
        stato.textContent = "Non ci sono ancora locali da mostrare.";
        return;
      }

      locali.forEach(creaScheda);

      let mappa = null;
      const marker = [];

      try {
        mappa = inizializzaMappa();

        if (mappa) {
          locali.forEach((locale) => {
            const nuovoMarker = aggiungiMarker(mappa, locale);
            if (nuovoMarker) marker.push(nuovoMarker);
          });

          if (marker.length > 0) {
            const gruppoMarker = L.featureGroup(marker);
            mappa.fitBounds(gruppoMarker.getBounds(), {
              padding: [24, 24],
              maxZoom: 15
            });
          }
        }
      } catch (errore) {
        console.error("Errore durante la creazione della mappa:", errore);
      }

      stato.textContent =
        `Locali trovati: ${locali.length}. ` +
        `Locali sulla mappa: ${marker.length}.`;

      if (!mappa && contenitoreMappa) {
        contenitoreMappa.textContent =
          "La mappa non è disponibile. Riprova più tardi.";
      }
    },

    error(errore) {
      console.error("Errore durante il caricamento del CSV:", errore);
      mostraErrore();
    }
  });
}
