const input = document.getElementById("city");
const result = document.getElementById("result");

async function getWeather(city) {
  try {
    const geo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    ).then(r => r.json());

    if (!geo.results) {
      result.textContent = "Şehir bulunamadı.";
      return;
    }

    const { latitude, longitude, name } = geo.results[0];
    const data = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    ).then(r => r.json());

    const c = data.current;
    result.innerHTML = `
      <h2>${name}</h2>
      <p class="temp">${c.temperature_2m}°C</p>
      <p>💧 Nem: %${c.relative_humidity_2m}</p>
      <p>💨 Rüzgar: ${c.wind_speed_10m} km/s</p>
    `;
  } catch {
    result.textContent = "Bir hata oluştu.";
  }
}

document.getElementById("search").addEventListener("click", () => getWeather(input.value));

input.addEventListener("keydown", e => {
  if (e.key === "Enter") getWeather(input.value);
});