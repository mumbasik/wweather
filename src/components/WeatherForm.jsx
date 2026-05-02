import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchWeather,
  setFavoriteCity,
  setFavoriteCountry,
} from '../features/weather/weatherSlice';

export default function WeatherForm() {
  const dispatch = useDispatch();
  const { favoriteCity, favoriteCountry, loading } = useSelector((state) => state.weather);

  const [city, setCity] = useState(favoriteCity);
  const [country, setCountry] = useState(favoriteCountry);

  useEffect(() => {
    setCity(favoriteCity);
    setCountry(favoriteCountry);
  }, [favoriteCity, favoriteCountry]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!city.trim()) return;

    dispatch(fetchWeather({ city, country }));
  };

  const handleSaveFavorite = () => {
    dispatch(setFavoriteCity(city.trim()));
    dispatch(setFavoriteCountry(country.trim()));
  };

  return (
    <div className="card">
      <h2>Search Weather</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <input
          type="text"
          placeholder="Enter country code (optional)"
          value={country}
          onChange={(event) => setCountry(event.target.value.toUpperCase())}
          maxLength={3}
        />
        <div className="buttonRow">
          <button type="submit" disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
          <button type="button" className="secondaryButton" onClick={handleSaveFavorite}>
            Save Favorite
          </button>
        </div>
      </form>
    </div>
  );
}
