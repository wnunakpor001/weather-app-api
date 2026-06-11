const { fetchWeather } = require("../services/weatherService");

const getWeather = async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ error: "City query parameter is required. e.g. /weather?city=Accra" });
  }

  try {
    console.log(`Fetching weather for: ${city}`);
    const weatherData = await fetchWeather(city);
    console.log(`Success for: ${city}`);
    res.status(200).json(weatherData);
  } catch (error) {
    console.error("Weather fetch error:", error.message);
    if (error.response) {
      console.error("OpenWeatherMap status:", error.response.status);
      console.error("OpenWeatherMap response:", error.response.data);
    }
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: `City "${city}" not found. Please check the spelling.` });
    }
    res.status(500).json({ error: "Failed to fetch weather data. Please try again later." });
  }
};

module.exports = { getWeather };