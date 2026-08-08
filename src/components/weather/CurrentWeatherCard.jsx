import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import "./CurrentWeatherCard.css";

function formatClock(date) {
  const h = date.getHours();
  const m = date.getMinutes();
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

// Builds a "Area, City, State, Country" breadcrumb, skipping any part
// that's missing (search results, for example, rarely have an area) and
// collapsing an area/city or state/country that happen to be identical.
function buildLocationLabel({ area, city, state, country }) {
  const parts = [];
  if (area && area !== city) parts.push(area);
  if (city) parts.push(city);
  if (state && state !== city) parts.push(state);
  if (country) parts.push(country);
  return parts.join(", ");
}

export default function CurrentWeatherCard({ place, time, temp, unit, loading, locating, error }) {
  const [clock, setClock] = useState(time || null);

  // Re-sync the clock whenever a fresh fetch comes in, then tick it forward
  // once a second so the hero card shows a live local time.
  useEffect(() => {
    if (!time) return;
    setClock(time);
    const interval = setInterval(() => {
      setClock((prev) => (prev ? new Date(prev.getTime() + 1000) : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, [time]);

  if (locating) {
    return (
      <div className="hero-card hero-status">
        <Loader2 size={18} className="spin" />
        <span>Finding your location…</span>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="hero-card hero-status">
        <Loader2 size={18} className="spin" />
        <span>Loading weather…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="hero-card hero-status hero-error">
        <span>Couldn't load weather for this location. {error}</span>
      </div>
    );
  }

  const locationLabel = place ? buildLocationLabel(place) : "";

  return (
    <div className="hero-card">
      <div className="hero-left">
        {locationLabel && <div className="hero-location">{locationLabel}</div>}
        <div className="hero-time">{clock ? formatClock(clock) : "—"}</div>
      </div>

      <div className="hero-sun" aria-hidden="true">
        <div className="hero-sun-glow" />
        <div className="hero-sun-core" />
      </div>

      <div className="hero-temp">
        {temp}
        <span className="hero-degree">°{unit}</span>
      </div>
    </div>
  );
}
