import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import WeatherForm from "./components/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay";
import ThemeSettings from "./components/ThemeSettings";
import { fetchWeather } from "./features/weather/weatherSlice";

export default function App() {
  const dispatch = useDispatch();
  const { favoriteCity, favoriteCountry, textColor, backgroundColor } =
    useSelector((state) => state.weather);

  useEffect(() => {
    if (favoriteCity) {
      dispatch(fetchWeather({ city: favoriteCity, country: favoriteCountry }));
    }
  }, [dispatch, favoriteCity, favoriteCountry]);

  return (
    <div className="app" style={{ color: textColor, backgroundColor }}>
      <div className="container">
        <h1>Weather App</h1>
        <p className="subtitle">
          Search by city, or country, view sunrise and sunset, and save your
          settings.
        </p>

        <ThemeSettings />
        <WeatherForm />
        <WeatherDisplay />
      </div>
    </div>
  );
}
