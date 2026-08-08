import { Star, Loader2, MapPin } from "lucide-react";
import "./CurrentWeatherCard.css";

export default function CurrentWeatherCard({
  city,
  country,
  date,
  temp,
  unit,
  favorite,
  onToggleFavorite,
  isLocal,
  loading,
  locating,
  error,
}) {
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

  return (
    <div className="hero-card">
      <button
        className="hero-favorite"
        onClick={onToggleFavorite}
        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={favorite}
      >
        <Star size={18} fill={favorite ? "currentColor" : "none"} />
      </button>

      <div className="hero-left">
        {isLocal && (
          <div className="hero-badge">
            <MapPin size={11} /> Your location
          </div>
        )}
        <div className="hero-city">
          {city}
          {country ? `, ${country}` : ""}
        </div>
        <div className="hero-date">{date}</div>
      </div>

      <div className="hero-sun" aria-hidden="true">
        <div className="hero-sun-glow" />
        <div className="hero-sun-core" />
      </div>

      <div className="hero-temp">
        {temp}
        <span className="hero-degree">°{unit}</span>
      </div>

      <Star size={14} className="hero-star-decor" aria-hidden="true" />
    </div>
  );
}
