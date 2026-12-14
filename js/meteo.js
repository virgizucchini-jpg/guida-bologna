const statoMeteo = document.querySelector("#stato-meteo");
const datiMeteo = document.querySelector("#dati-meteo");

const URL_METEO =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=44.4949" +
  "&longitude=11.3426" +
  "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m" +
  "&timezone=Europe%2FRome";

function descriviMeteo(codice) {
  const descrizioni = {
    0: "Cielo sereno",
    1: "Prevalentemente sereno",
    2: "Parzialmente nuvoloso",
    3: "Coperto",
    45: "Nebbia",
    48: "Nebbia con brina",
    51: "Pioviggine leggera",
    53: "Pioviggine moderata",
    55: "Pioviggine intensa",
    61: "Pioggia leggera",
    63: "Pioggia moderata",
    65: "Pioggia intensa",
    71: "Neve leggera",
    73: "Neve moderata",
    75: "Neve intensa",
    80: "Rovesci di pioggia leggeri",
    81: "Rovesci di pioggia moderati",
    82: "Rovesci di pioggia intensi",
    95: "Temporale"
  };

  return descrizioni[codice] || "Condizioni meteo variabili";
}

function mostraErrore() {
  statoMeteo.textContent =
    "Non è stato possibile caricare il meteo. Riprova più tardi.";
}

async function caricaMeteo() {
  try {
    const risposta = await fetch(URL_METEO);

    if (!risposta.ok) {
      throw new Error(`Risposta del servizio: ${risposta.status}`);
    }

    const dati = await risposta.json();
    const attuali = dati.current;

    if (!attuali || attuali.temperature_2m == null) {
      statoMeteo.textContent = "Al momento non ci sono dati meteo disponibili.";
      return;
    }

    const iconeMeteo = {
  0: "☀️",
  1: "🌤️",
  2: "⛅",
  3: "☁️",
  45: "🌫️",
  48: "🌫️",
  51: "🌦️",
  53: "🌦️",
  55: "🌧️",
  61: "🌧️",
  63: "🌧️",
  65: "🌧️",
  71: "🌨️",
  73: "🌨️",
  75: "❄️",
  80: "🌦️",
  81: "🌧️",
  82: "🌧️",
  95: "⛈️"
};

const scheda = document.createElement("article");
scheda.className = "scheda-meteo";

const intestazione = document.createElement("div");
intestazione.className = "meteo-intestazione";

const icona = document.createElement("span");
icona.className = "meteo-icona";
icona.setAttribute("aria-hidden", "true");
icona.textContent = iconeMeteo[attuali.weather_code] || "🌡️";

const riepilogo = document.createElement("div");

const luogo = document.createElement("h3");
luogo.textContent = "Bologna";

const condizioni = document.createElement("p");
condizioni.className = "meteo-condizioni";
condizioni.textContent = descriviMeteo(attuali.weather_code);

riepilogo.append(luogo, condizioni);

const valoreTemperatura = document.createElement("p");
valoreTemperatura.className = "meteo-temperatura";
valoreTemperatura.textContent = `${attuali.temperature_2m} °C`;
valoreTemperatura.setAttribute(
  "aria-label",
  `Temperatura: ${attuali.temperature_2m} gradi Celsius`
);

intestazione.append(icona, riepilogo, valoreTemperatura);

const dettagli = document.createElement("div");
dettagli.className = "meteo-dettagli";

const creaDettaglio = (etichetta, valore) => {
  const elemento = document.createElement("div");
  elemento.className = "meteo-dettaglio";

  const nome = document.createElement("span");
  nome.className = "meteo-etichetta";
  nome.textContent = etichetta;

  const dato = document.createElement("strong");
  dato.textContent = valore;

  elemento.append(nome, dato);
  return elemento;
};

dettagli.append(
  creaDettaglio(
    "Percepita",
    `${attuali.apparent_temperature} °C`
  ),
  creaDettaglio(
    "Umidità",
    `${attuali.relative_humidity_2m}%`
  ),
  creaDettaglio(
    "Vento",
    `${attuali.wind_speed_10m} km/h`
  )
);

scheda.append(intestazione, dettagli);
datiMeteo.replaceChildren(scheda);

    statoMeteo.textContent = "Meteo aggiornato.";
  } catch (errore) {
    console.error("Errore durante il caricamento del meteo:", errore);
    mostraErrore();
  }
}

if (statoMeteo && datiMeteo) {
  caricaMeteo();
}
