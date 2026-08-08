import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import CurrentWeatherCard from "./components/weather/CurrentWeatherCard";
import StatsRow from "./components/weather/StatsRow";
import DailyForecast from "./components/weather/DailyForecast";
import GlobalCapitals from "./components/weather/GlobalCapitals";
import HourlyForecast from "./components/weather/HourlyForecast";
import { useForecast } from "./hooks/useForecast";
import { useCapitals } from "./hooks/useCapitals";
import { geocodeCity } from "./api/weatherApi";
import { wmoIcon } from "./constants/weatherCodes";
import { convertTemp, formatFullDate } from "./utils/format";
import "./App.css";

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [unit, setUnit] = useState("C");
  const [favorite, setFavorite] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const {
    city,
    forecast,
    loading,
    locating,
    error,
    isLocal,
    selectedDayIdx,
    setSelectedDayIdx,
    loadCity,
  } = useForecast();

  const capitals = useCapitals();

  async function handleSearch(query) {
    setSearchLoading(true);
    setSearchError(null);
    try {
      const loc = await geocodeCity(query);
      await loadCity(loc.lat, loc.lon, loc.name, loc.country, false);
      setFavorite(false);
    } catch (e) {
      setSearchError(e.message || "City not found");
    } finally {
      setSearchLoading(false);
    }
  }

  function handleSelectCapital(capital) {
    loadCity(capital.lat, capital.lon, capital.name, capital.country, false);
    setFavorite(false);
  }

  const daily = forecast
    ? forecast.daily.map((d) => ({
        date: d.date,
        highC: convertTemp(d.highC, unit),
        lowC: convertTemp(d.lowC, unit),
        icon: wmoIcon(d.code),
      }))
    : [];

  const selectedDayKey =
    forecast && forecast.daily[selectedDayIdx]
      ? forecast.daily[selectedDayIdx].date.toISOString().slice(0, 10)
      : null;

  const hours =
    forecast && selectedDayKey && forecast.hourlyByDay[selectedDayKey]
      ? forecast.hourlyByDay[selectedDayKey].slice(0, 8).map((h) => ({
          dt: h.dt,
          tempC: convertTemp(h.tempC, unit),
          icon: wmoIcon(h.code),
        }))
      : [];

  return (
    <div className="app-shell">
      <Sidebar active={activeNav} onSelect={setActiveNav} />

      <div className="main-column">
        <TopBar
          unit={unit}
          onUnitChange={setUnit}
          onSearch={handleSearch}
          searchLoading={searchLoading}
          searchError={searchError}
        />

        <div className="main-scroll">
          <CurrentWeatherCard
            city={city.name}
            country={city.country}
            date={forecast ? formatFullDate(forecast.current.time) : ""}
            temp={forecast ? convertTemp(forecast.current.tempC, unit) : null}
            unit={unit}
            favorite={favorite}
            onToggleFavorite={() => setFavorite((f) => !f)}
            isLocal={isLocal}
            loading={loading}
            locating={locating}
            error={error}
          />

          <StatsRow
            loading={loading || !forecast}
            feelsLike={forecast ? convertTemp(forecast.current.feelsLikeC, unit) : null}
            humidity={forecast ? forecast.current.humidity : null}
            wind={forecast ? forecast.current.windKmh : null}
            precip={forecast ? forecast.current.precipMm : null}
          />

          <DailyForecast
            days={daily}
            selectedIdx={selectedDayIdx}
            onSelectDay={setSelectedDayIdx}
            loading={loading || !forecast}
          />

          <GlobalCapitals capitals={capitals} onSelectCapital={handleSelectCapital} />
        </div>
      </div>

      <HourlyForecast
        days={forecast ? forecast.daily : []}
        selectedIdx={selectedDayIdx}
        onSelectDay={setSelectedDayIdx}
        hours={hours}
        loading={loading || !forecast}
      />
    </div>
  );
}
