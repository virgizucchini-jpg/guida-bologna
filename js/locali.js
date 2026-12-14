const URL_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6pHT06m_2bpO4d7CNA3SImU4yN0kw9gcm7M85k9Yu8CiWiO2U9wzJLjb7qFH30fxeZYmCya9Ecjma/pub?gid=0&single=true&output=csv";

const URL_FOTO_051 =
  "https://virgizucchini-jpg.github.io/guida-bologna/immagini/051-osteria.jpg";

const stato = document.querySelector("#stato-locali");
const elenco = document.querySelector("#elenco-locali-dati");
const contenitoreMappa = document.querySelector("#mappa-locali");

function mostraErrore() {
  if (stato) {
    stato.textContent =
      "Non è stato possibile caricare i locali. Riprova più tardi.";
  }
}

function leggiCoordinata(valore) {
  if (valore === undefined || valore === null) return null;

  const testo = String(valore).trim().replace(",", ".");
  if (testo === "") return null;

  const numero = Number(testo);
  return Number.isFinite(numero) ? numero : null;
}

function creaScheda(locale) {
  const scheda = document.createElement("article");

  const nomeLocale = (locale.nome || "").trim();
  const titolo = document.createElement("h3");
  titolo.textContent = nomeLocale || "Locale senza nome";

  const dettagli = document.createElement("p");
  dettagli.textContent = [
    locale.categoria,
    locale.zona,
    locale.fascia_prezzo,
    locale.indirizzo
  ]
    .map((valore) => (valore || "").trim())
    .filter(Boolean)
    .join(" · ");

  scheda.append(titolo, dettagli);

  const immagineLocale =
    nomeLocale.toLocaleLowerCase("it-IT") === "051 osteria emiliana"
      ? URL_FOTO_051
      : (locale.immagine || "").trim();

  if (immagineLocale) {
    const figura = document.createElement("figure");
    const immagine = document.createElement("img");

    immagine.src = immagineLocale;
    immagine.alt =
      (locale.alt_immagine || `Foto di ${nomeLocale || "un locale"}`).trim();
    immagine.loading = "lazy";
    immagine.decoding = "async";

    immagine.addEventListener("error", () => figura.remove());

    figura.append(immagine);

    const creditoTesto = (locale.credito_immagine || "").trim();
    if (creditoTesto) {
      const didascalia = document.createElement("figcaption");
      didascalia.textContent = creditoTesto;
      figura.append(didascalia);
    }

    scheda.append(figura);
  }

  const descrizione = document.createElement("p");
  descrizione.textContent = (locale.descrizione || "").trim();
  scheda.append(descrizione);

  const fonteTesto = (locale.fonte || "").trim();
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
      fonte.textContent = "Fonte: " + fonteTesto;
    }

    scheda.append(fonte);
  }

  elenco.append(scheda);
}

function inizializzaMappa() {
  if (!contenitoreMappa || !window.L) return null;

  if (window.mappaLocali) return window.mappaLocali;

  const mappa = L.map(contenitoreMappa).setView([44.49389, 11.34278], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(mappa);

  window.mappaLocali = mappa;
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
    return false;
  }

  const marker = L.marker([latitudine, longitudine]).addTo(mappa);
  const popup = document.createElement("div");
  const nome = document.createElement("strong");

  nome.textContent = (locale.nome || "Locale senza nome").trim();
  popup.append(nome);

  const indirizzo = (locale.indirizzo || "").trim();
  if (indirizzo) {
    const rigaIndirizzo = document.createElement("p");
    rigaIndirizzo.textContent = indirizzo;
    popup.append(rigaIndirizzo);
  }

  marker.bindPopup(popup);
  return true;
}

if (!stato || !elenco) {
  console.error("Non trovo #stato-locali o #elenco-locali-dati.");
} else if (!window.Papa) {
  mostraErrore();
  console.error("Papa Parse non è stato caricato.");
} else {
  stato.textContent = "Caricamento dei locali…";

  Papa.parse(URL_CSV, {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete(risultato) {
      elenco.replaceChildren();

      const locali = risultato.data.filter(
        (riga) => (riga.nome || "").trim() !== ""
      );

      if (locali.length === 0) {
        stato.textContent = "Non ci sono ancora locali da mostrare.";
        return;
      }

      locali.forEach(creaScheda);

      let mappa = null;
      let markerAggiunti = 0;

      try {
        mappa = inizializzaMappa();

        if (mappa) {
          locali.forEach((locale) => {
            if (aggiungiMarker(mappa, locale)) markerAggiunti += 1;
          });
        }
      } catch (errore) {
        console.error("Errore durante la creazione della mappa:", errore);
      }

      stato.textContent =
        `Locali trovati: ${locali.length}. ` +
        `Locali sulla mappa: ${markerAggiunti}.`;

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
