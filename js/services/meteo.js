import { myfetch } from "../utils/utils.js";
export async function getCityCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&countryCode=MA`;

  const data = await myfetch(url);
  if (!data.results || data.results.length === 0) {
    throw new Error("Ville Introuvable");
  }
 
  return data.results[0];
}
export async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code&timezone=auto`;

  const data = await myfetch(url);

  if (!data.current) {
    throw new Error("Donnes de meteo inconnus");
  }

  return data.current;
}