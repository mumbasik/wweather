const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function fetchWeatherAPI(city, country) {
  if (!API_KEY) {
    throw new Error('API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.');
  }

  const location = country?.trim() ? `${city.trim()},${country.trim()}` : city.trim();

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${API_KEY}&units=metric`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'Failed to fetch weather data.');
  }

  return data;
}
