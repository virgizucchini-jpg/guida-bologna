const URL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6pHT06m_2bpO4d7CNA3SImU4yN0kw9gcm7M85k9Yu8CiWiO2U9wzJLjb7qFH30fxeZYmCya9Ecjma/pub?gid=0&single=true&output=csv";
const stato = document.querySelector("#stato-locali");
const elenco = document.querySelector("#elenco-locali-dati");

function mostraErrore() function creaScheda(locale) {
  const scheda = document.createElement("article");

  const titolo = document.createElement("h3");
  titolo.textContent = locale.nome || "Locale senza nome";

  const dettagli = document.createElement("p");
  dettagli.textContent = [
    locale.categoria,
    locale.zona,
    locale.fascia_prezzo
  ].filter(Boolean).join(" · ");

  const descrizione = document.createElement("p");
  descrizione.textContent = locale.descrizione || "";

  const fonte = document.createElement("p");
  const testoFonte = document.createElement("small");
  testoFonte.textContent = locale.fonte ? "Fonte: " + locale.fonte : "";
  fonte.append(testoFonte);

  scheda.append(titolo, dettagli, descrizione, fonte);
  elenco.append(scheda);
}
function creaScheda(locale) {
  const scheda = document.createElement("article");

  const titolo = document.createElement("h3");
  titolo.textContent = locale.nome || "Locale senza nome";

  const dettagli = document.createElement("p");
  dettagli.textContent = [
    locale.categoria,
    locale.zona,
    locale.fascia_prezzo
  ].filter(Boolean).join(" · ");

  const descrizione = document.createElement("p");
  descrizione.textContent = locale.descrizione || "";

  scheda.append(titolo, dettagli, descrizione);
  elenco.append(scheda);
}

if (!URL_CSV.startsWith("http")) {
  mostraErrore();
} else {
  stato.textContent = "Caricamento dei locali…";

  Papa.parse(URL_CSV, {
    download: true,
    header: true,
    skipEmptyLines: true,

    complete: function (risultato) {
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
