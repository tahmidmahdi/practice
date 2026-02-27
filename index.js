// DOM Element Selections
const weatherForm = document.getElementById("weatherForm");
const locationInput = document.getElementById("locationInput");
const locationElement = document.getElementById("location");
const temperatureElement = document.getElementById("temperature");
const descriptionElement = document.getElementById("description");
const errorMessage = document.getElementById("errorMessage");

weatherForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevents the page from refreshing
  const location = locationInput.value.trim();

  if (location) {
    fetchWeather(location);
  }
});

async function fetchWeather(city) {
  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`,
    );
    const geoData = await geoResponse.json();
    console.log(geoData.results[0].latitude, geoData.results[0].longitude);
    document.getElementById("latitude").innerText =
      `${geoData.results[0].latitude} Latitude`;
    document.getElementById("longitude").innerText =
      `${geoData.results[0].longitude} longitude`;
  } catch (error) {
    console.log(error);
  }
}
