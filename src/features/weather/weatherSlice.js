import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchWeatherAPI } from './weatherAPI';

const STORAGE_KEY = 'weather_app_settings';

const loadSavedSettings = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        favoriteCity: 'London',
        favoriteCountry: 'GB',
        textColor: '#ffffff',
        backgroundColor: '#0f172a',
      };
    }

    return JSON.parse(raw);
  } catch {
    return {
      favoriteCity: 'London',
      favoriteCountry: 'GB',
      textColor: '#ffffff',
      backgroundColor: '#0f172a',
    };
  }
};

const saveSettingsToStorage = (settings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async ({ city, country }, { rejectWithValue }) => {
    try {
      const data = await fetchWeatherAPI(city, country);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const saved = loadSavedSettings();

const initialState = {
  weatherData: null,
  loading: false,
  error: null,
  favoriteCity: saved.favoriteCity,
  favoriteCountry: saved.favoriteCountry,
  textColor: saved.textColor,
  backgroundColor: saved.backgroundColor,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setFavoriteCity(state, action) {
      state.favoriteCity = action.payload;
      saveSettingsToStorage({
        favoriteCity: state.favoriteCity,
        favoriteCountry: state.favoriteCountry,
        textColor: state.textColor,
        backgroundColor: state.backgroundColor,
      });
    },
    setFavoriteCountry(state, action) {
      state.favoriteCountry = action.payload;
      saveSettingsToStorage({
        favoriteCity: state.favoriteCity,
        favoriteCountry: state.favoriteCountry,
        textColor: state.textColor,
        backgroundColor: state.backgroundColor,
      });
    },
    setTextColor(state, action) {
      state.textColor = action.payload;
      saveSettingsToStorage({
        favoriteCity: state.favoriteCity,
        favoriteCountry: state.favoriteCountry,
        textColor: state.textColor,
        backgroundColor: state.backgroundColor,
      });
    },
    setBackgroundColor(state, action) {
      state.backgroundColor = action.payload;
      saveSettingsToStorage({
        favoriteCity: state.favoriteCity,
        favoriteCountry: state.favoriteCountry,
        textColor: state.textColor,
        backgroundColor: state.backgroundColor,
      });
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherData = action.payload;
        state.error = null;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unable to load weather data.';
      });
  },
});

export const {
  setFavoriteCity,
  setFavoriteCountry,
  setTextColor,
  setBackgroundColor,
  clearError,
} = weatherSlice.actions;

export default weatherSlice.reducer;
