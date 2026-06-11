const CONDITION_ICONS = {
  Clear: "☀️", Clouds: "☁️", Rain: "🌧️", Drizzle: "🌦️",
  Thunderstorm: "⛈️", Snow: "❄️", Mist: "🌫️", Smoke: "🌫️",
  Haze: "🌫️", Dust: "🌪️", Fog: "🌫️", Sand: "🌪️",
  Ash: "🌋", Squall: "💨", Tornado: "🌪️",
};

const input = document.getElementById("cityInput");
input.addEventListener("keydown", e => { if (e.key === "Enter") search(); });

async function search() {
  const city = input.value.trim();
  if (!city) return showError("Please enter a city name.");

  clearError();
  showSkeleton();

  try {
    const res = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    renderCard(data);
  } catch (err) {
    hideSkeleton();
    showError(err.message);
  }
}

function renderCard(d) {
  document.getElementById("cityName").textContent = d.city;
  document.getElementById("countryTag").textContent = d.country;
  document.getElementById("conditionIcon").textContent = CONDITION_ICONS[d.condition] || "🌡️";
  document.getElementById("conditionLabel").textContent = d.description;
  document.getElementById("tempCurrent").textContent = Math.round(d.temperature.current);
  document.getElementById("feelsLike").textContent = Math.round(d.temperature.feels_like);
  document.getElementById("tempMax").textContent = Math.round(d.temperature.max);
  document.getElementById("tempMin").textContent = Math.round(d.temperature.min);
  document.getElementById("humidity").textContent = d.humidity;
  document.getElementById("windSpeed").textContent = d.wind_speed;
  document.getElementById("visibility").textContent = d.visibility;
  document.getElementById("conditionMain").textContent = d.condition;

  const ts = new Date(d.timestamp);
  document.getElementById("timestamp").textContent =
    `Updated ${ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

  hideSkeleton();
  document.getElementById("weatherCard").style.display = "block";
}

function showSkeleton() {
  document.getElementById("weatherCard").style.display = "none";
  document.getElementById("skeleton").style.display = "block";
  document.getElementById("searchBtn").disabled = true;
}

function hideSkeleton() {
  document.getElementById("skeleton").style.display = "none";
  document.getElementById("searchBtn").disabled = false;
}

function showError(msg) {
  const el = document.getElementById("errorMsg");
  el.textContent = `× ${msg}`;
  el.style.display = "block";
}

function clearError() {
  document.getElementById("errorMsg").style.display = "none";
}