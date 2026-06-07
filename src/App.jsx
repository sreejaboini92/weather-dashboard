import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const API_KEY = "269a6606a947977d0882b5139772529d";

  const getWeather = async (url) => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found ❌");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong ❌");
    }

    setLoading(false);
  };

  const handleCitySearch = (e) => {
    e.preventDefault();
    getWeather(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
  };

  const getLocationWeather = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported ❌");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      getWeather(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
    });
  };

  const getIcon = (type) => {
    switch (type) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
        return "🌧";
      case "Thunderstorm":
        return "⛈";
      case "Snow":
        return "❄️";
      default:
        return "🌡";
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="top-bar">
        <h1>🌦 Weather App</h1>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <form onSubmit={handleCitySearch}>
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button>Search</button>
      </form>

      <button className="location-btn" onClick={getLocationWeather}>
        📍 Use My Location
      </button>

      {loading && <p>Loading... ⏳</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>
          <h1>{getIcon(weather.weather[0].main)}</h1>
          <h3>{weather.main.temp}°C</h3>
          <p>{weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default App;