const URL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6pHT06m_2bpO4d7CNA3SImU4yN0kw9gcm7M85k9Yu8CiWiO2U9wzJLjb7qFH30fxeZYmCya9Ecjma/pub?gid=0&single=true&output=csv";

const URL_FOTO_051 =
  "https://virgizucchini-jpg.github.io/guida-bologna/immagini/051-osteria.jpg";

const stato = document.querySelector("#stato-locali");
const elenco = document.querySelector("#elenco-locali-dati");

function mostraErrore() {
  stato.textContent = "Non è stato possibile caricare i locali. Riprova più tardi.";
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
    .filter(Boolean)
    .join(" · ");

  scheda.append(titolo, dettagli);

  // Usa il link diretto per 051 Osteria Emiliana.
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

    immagine.addEventListener("error", function () {
      figura.remove();
    });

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
  descrizione.textContent = locale.descrizione || "";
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

if (!stato || !elenco) {
  console.error("Non trovo gli elementi #stato-locali o #elenco-locali-dati.");
} else if (!URL_CSV.startsWith("https://")) {
  mostraErrore();
} else {
  stato.textContent = "Caricamento dei locali…";

  Papa.parse(URL_CSV, {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete: function (risultato) {
      elenco.replaceChildren();

      const locali = risultato.data.filter(function (riga) {
        return riga.nome && riga.nome.trim() !== "";
      });

      if (locali.length === 0) {
        stato.textContent = "Non ci sono ancora locali da mostrare.";
        return;
      }

      stato.textContent = "Locali trovati: " + locali.length + ".";
      locali.forEach(creaScheda);
    },

    error: mostraErrore
  });
}
