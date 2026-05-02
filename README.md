# Weather Redux App

A complete React + Redux Toolkit weather application based on OpenWeather API.

## Features

- Search weather by city
- Optional country input for cities with the same name
- Sunrise and sunset time display
- Sun icon during daytime, moon icon during nighttime
- Save user settings in localStorage
  - favorite city
  - favorite country
  - text color
  - background color
- Auto-load favorite location
- Loading and error states

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

3. Put your OpenWeather API key into `.env`:

```env
VITE_OPENWEATHER_API_KEY=your_real_api_key
```

4. Run the project:

```bash
npm run dev
```

## OpenWeather API

Get your API key here:

https://openweathermap.org/api
