import { useSelector } from 'react-redux';
import {
  formatUnixTime,
  getCurrentLocalUnixTime,
  isDayTime,
} from '../utils/timeUtils';

function SunIcon() {
  return <div className="icon">☀️</div>;
}

function MoonIcon() {
  return <div className="icon">🌙</div>;
}

export default function WeatherDisplay() {
  const { weatherData, loading, error } = useSelector((state) => state.weather);

  if (loading) {
    return (
      <div className="card centerContent">
        <div className="loader"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card errorBox">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="card centerContent">
        <p>No weather data yet. Search for a city to begin.</p>
      </div>
    );
  }

  const sunrise = weatherData.sys.sunrise;
  const sunset = weatherData.sys.sunset;
  const timezone = weatherData.timezone;
  const currentLocalUnix = getCurrentLocalUnixTime(timezone);
  const day = isDayTime(currentLocalUnix, sunrise, sunset);

  return (
    <div className="card weatherCard">
      <div className="weatherHeader">
        <div>
          <h2>
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p className="weatherMain">{weatherData.weather[0].main}</p>
          <p>{weatherData.weather[0].description}</p>
        </div>
        {day ? <SunIcon /> : <MoonIcon />}
      </div>

      <div className="weatherGrid">
        <div>
          <span>Temperature</span>
          <strong>{Math.round(weatherData.main.temp)} °C</strong>
        </div>
        <div>
          <span>Feels Like</span>
          <strong>{Math.round(weatherData.main.feels_like)} °C</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{weatherData.main.humidity}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{weatherData.wind.speed} m/s</strong>
        </div>
        <div>
          <span>Sunrise</span>
          <strong>{formatUnixTime(sunrise, timezone)}</strong>
        </div>
        <div>
          <span>Sunset</span>
          <strong>{formatUnixTime(sunset, timezone)}</strong>
        </div>
      </div>
    </div>
  );
}
