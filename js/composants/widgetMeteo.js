import { showErrorPopUP } from "../utils/utils.js";
import { getCityCoordinates, getWeather } from "../services/meteo.js";
const searchVille = document.querySelector("#weather-city-input")
const formMeteo = document.querySelector("#weather-form")
const btn = formMeteo.querySelector("button[type='submit']");
const loading = document.querySelector("#weather-loading");
let villeaRecherche = "";
const CODES = {
  0:  { texte: "Ciel dégagé",            icone: "fa-sun" },
  1:  { texte: "Plutôt dégagé",          icone: "fa-cloud-sun" },
  2:  { texte: "Partiellement nuageux",  icone: "fa-cloud-sun" },
  3:  { texte: "Couvert",                icone: "fa-cloud" },
  45: { texte: "Brouillard",             icone: "fa-smog" },
  48: { texte: "Brouillard givrant",     icone: "fa-smog" },
  51: { texte: "Bruine légère",          icone: "fa-cloud-rain" },
  53: { texte: "Bruine modérée",         icone: "fa-cloud-rain" },
  55: { texte: "Bruine dense",           icone: "fa-cloud-rain" },
  61: { texte: "Pluie faible",           icone: "fa-cloud-rain" },
  63: { texte: "Pluie modérée",          icone: "fa-cloud-showers-heavy" },
  65: { texte: "Pluie forte",            icone: "fa-cloud-showers-heavy" },
  71: { texte: "Neige faible",           icone: "fa-snowflake" },
  73: { texte: "Neige modérée",          icone: "fa-snowflake" },
  75: { texte: "Neige forte",            icone: "fa-snowflake" },
  80: { texte: "Averses légères",        icone: "fa-cloud-sun-rain" },
  81: { texte: "Averses modérées",       icone: "fa-cloud-showers-heavy" },
  82: { texte: "Averses violentes",      icone: "fa-cloud-showers-heavy" },
  95: { texte: "Orage",                  icone: "fa-bolt" },
  96: { texte: "Orage avec grêle",       icone: "fa-bolt" },
  99: { texte: "Orage violent avec grêle", icone: "fa-bolt" }
};

export function weatherSituation(code) {
  return CODES[code] ?? { texte: "Conditions inconnues", icone: "fa-circle-question" };
}
formMeteo.addEventListener("submit",(e) => { 
    e.preventDefault();
    villeaRecherche = searchVille.value.trim();
    afficherMeteoWidget()
})
export async function afficherMeteoWidget() {
    if (villeaRecherche === "") { 
document.querySelector("#weather-city-name").textContent = `___, ___`;
document.querySelector("#weather-temp").textContent = `___ °C `;
document.querySelector("#weather-desc").textContent = "Chargement..."
document.querySelector("#weather-wind").textContent = `__ km/h`;
document.querySelector("#weather-rain").textContent = `__ mm`;
document.querySelector("#weather-icon").className = ``;
document.querySelector("#conseil").textContent = "Conseil : chargement..."
return;
    }
btn.disabled = true;
loading.classList.remove("hidden");
    try {
        const { latitude, longitude, name, country } = await getCityCoordinates(villeaRecherche);
        const weather = await getWeather(latitude,longitude); 
        const { texte, icone } = weatherSituation(weather.weather_code);

document.querySelector("#weather-city-name").textContent = `${name}, ${country}`;
document.querySelector("#weather-temp").textContent = `${Math.round(weather.temperature_2m)}°C`;
document.querySelector("#weather-desc").textContent = texte.toLowerCase()
document.querySelector("#weather-wind").textContent = `${weather.wind_speed_10m} km/h`;
document.querySelector("#weather-rain").textContent = `${weather.precipitation} mm`;
document.querySelector("#weather-icon").className = `fa-solid ${icone} text-2xl`;
document.querySelector("#conseil").textContent =
  weather.precipitation > 0
    ? `Conseil : ${texte.toLowerCase()}, inutile d'arroser aujourd'hui.`
    : `Conseil : ${texte.toLowerCase()}, vérifiez l'arrosage des plantes fréquentes.`;
}
    catch (err) {
    console.log(err)
    showErrorPopUP(err.message);
    }
    finally {
        btn.disabled = false;
        loading.classList.add("hidden");
    }
}