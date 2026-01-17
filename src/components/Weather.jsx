import React, {useState} from "react";
import axios from "axios";
const Weather = () => {
  //  State for city input
  const [city, setCity] = useState("");

  // State for weather data
  const [weather, setWeather] = useState(null);

  //  State for error handling
  const [error, setError] = useState("");

  //  API key
  const API_KEY = "df62e566999c79b72db795bfbd7a18e3";

  //  Fetch weather function
  const fetchWeather = async () => {
    try {
      setError("");
      setWeather(null);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      setWeather(response.data);
    } catch (err) {
      setError("City not found or API error");
    }
  };

  return (
    <section className="weather-container">
      <h1>🌤 Weather Report App</h1>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Weather Data */}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>🌡 Temperature: {weather.main.temp} °C</p>
          <p>☁ Condition: {weather.weather[0].description}</p>
          <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}
    </section>
  );
};

export default Weather;