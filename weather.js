const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city");
const result = document.querySelector("#result");

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) return;

  result.textContent = "Loading...";

  try {
    // Step 1: Find the city
    const cityResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );

    if (!cityResponse.ok) throw new Error("City lookup failed");

    const cityData = await cityResponse.json();

    if (!cityData.results || cityData.results.length === 0) {
      result.textContent = "City not found.";
      return;
    }

    const location = cityData.results[0];

    // Step 2: Get the coordinates
    const latitude = location.latitude;
    const longitude = location.longitude;

    // Step 3: Get the weather
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
    );

    if (!weatherResponse.ok) throw new Error("Weather lookup failed");

    const weatherData = await weatherResponse.json();

    // Step 4: Display the temperature
    const temperature = weatherData.current.temperature_2m;

    result.textContent = `${location.name}: ${temperature}°C`;
  } catch (error) {
    result.textContent = "Could not get weather. Please try again.";
    console.error(error);
  }
});