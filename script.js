async function getWeather() {
  let city = document.getElementById("city").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  try {
    // Step 1: Get latitude & longitude
    let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    let geoRes = await fetch(geoUrl);
    let geoData = await geoRes.json();

    if (!geoData.results) {
      document.getElementById("result").innerText = "City not found 😢";
      return;
    }

    let lat = geoData.results[0].latitude;
    let lon = geoData.results[0].longitude;

    // Step 2: Get weather data
    let weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    let weatherRes = await fetch(weatherUrl);
    let weatherData = await weatherRes.json();

    let temp = weatherData.current_weather.temperature;
    let wind = weatherData.current_weather.windspeed;

    document.getElementById("result").innerText =
      `📍 ${city}\n🌡️ Temp: ${temp}°C\n💨 Wind: ${wind} km/h`;

  } catch (error) {
    document.getElementById("result").innerText = "Error fetching data 😓";
  }
}