const axios = require("axios");
require("dotenv").config();

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const fetchWeather = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;

  const response = await axios.get(BASE_URL, {
    params: {
      q: city,
      appid: apiKey,
      units: "metric", // Celsius — change to "imperial" for Fahrenheit
    },
  });

  const data = response.data;

  // Shape the response to only return what matters
  return {
    city: data.name,
    country: data.sys.country,
    temperature: {
      current: data.main.temp,
      feels_like: data.main.feels_like,
      min: data.main.temp_min,
      max: data.main.temp_max,
      unit: "°C",
    },
    humidity: `${data.main.humidity}%`,
    wind_speed: `${data.wind.speed} m/s`,
    condition: data.weather[0].main,
    description: data.weather[0].description,
    visibility: `${(data.visibility / 1000).toFixed(1)} km`,
    timestamp: new Date(data.dt * 1000).toISOString(),
  };
};

module.exports = { fetchWeather };
