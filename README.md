# Atmosphere

A dark-themed, live weather dashboard built with **React + Vite**. Powered by
the free, open-source [Open-Meteo](https://open-meteo.com/) API (no API key
required) for geocoding and forecasts, with browser geolocation to show your
local weather on load.

## Features

- Detects your location on load and shows real local weather in the hero
  card (falls back to Berlin if location access is denied/unavailable)
- Hero card shows a live-ticking local time and current temperature
- Search any city by name (geocoded via Open-Meteo)
- Live 7-day daily forecast, hourly forecast, current conditions, and
  four Global Capitals cards, all backed by real API data
- An Indian State Capitals section with live weather for all 28 state
  capitals — click any card to load it as the main city
- °C / °F unit toggle that converts every temperature on the page
- Active-day selection and an hourly day-picker

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [axios](https://axios-http.com/) for all API requests
- [lucide-react](https://lucide.dev/) for icons
- Plain CSS (component-scoped stylesheets, CSS custom properties for theming)

## Project structure

```
src/
  api/                 # axios calls to Open-Meteo + reverse geocoding
    weatherApi.js
  constants/            # static/reference data
    cities.js             # capital city seed list + default fallback city
    indianCapitals.js      # all 28 Indian state capitals with coordinates
    weatherCodes.js         # WMO weather-code -> icon/label mapping
  hooks/                # reusable stateful logic
    useForecast.js        # active city + geolocation-on-mount
    useCapitals.js          # live weather for the Global Capitals cards
    useIndianCapitals.js     # live weather for all 28 Indian state capitals
    useGeolocation.js         # promise wrapper around navigator.geolocation
  utils/
    format.js            # date/temperature formatting helpers
  components/
    layout/               # app chrome
      Sidebar.jsx / .css
      TopBar.jsx / .css
    weather/               # weather-specific cards
      CurrentWeatherCard.jsx / .css
      StatsRow.jsx / .css
      DailyForecast.jsx / .css
      GlobalCapitals.jsx / .css
      IndianCapitals.jsx / .css
      HourlyForecast.jsx / .css
    common/
      WeatherIcon.jsx        # shared icon-by-weather-code component
  App.jsx / App.css
  main.jsx
  index.css              # design tokens + global resets
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Your browser will prompt for location
permission on load — allow it to see your real local weather in the hero
card, or deny it to fall back to Berlin.

> **Note:** `navigator.geolocation` requires either `localhost` or HTTPS.
> It won't work when previewing over plain HTTP on a non-localhost address.

## Build

```bash
npm run build
npm run preview
```
