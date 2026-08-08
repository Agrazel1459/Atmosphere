import { useState, useRef, useEffect } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import WeatherIcon from "../common/WeatherIcon";
import { formatDayLabel, formatHour } from "../../utils/format";
import "./HourlyForecast.css";

export default function HourlyForecast({ days, selectedIdx, onSelectDay, hours, loading }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const now = Date.now();

  return (
    <aside className="right-panel divider-left">
      <div className="hourly-header">
        <h2 className="hourly-heading">Hourly forecast</h2>
        <div className="day-dropdown" ref={ref}>
          <button
            className="day-dropdown-trigger"
            onClick={() => setOpen((o) => !o)}
            aria-haspopup="listbox"
            aria-expanded={open}
            disabled={loading}
          >
            {loading || !days.length ? "…" : formatDayLabel(days[selectedIdx].date)}
            <ChevronDown size={14} />
          </button>
          {open && !loading && (
            <ul className="day-dropdown-menu" role="listbox">
              {days.map((d, i) => (
                <li key={d.date.toISOString()}>
                  <button
                    role="option"
                    aria-selected={i === selectedIdx}
                    onClick={() => {
                      onSelectDay(i);
                      setOpen(false);
                    }}
                  >
                    {formatDayLabel(d.date)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="hourly-list">
        {loading &&
          Array.from({ length: 6 }).map((_, i) => (
            <div className="hourly-row hourly-row-loading" key={i}>
              <Loader2 size={16} className="spin" />
            </div>
          ))}

        {!loading && hours.length === 0 && (
          <div className="hourly-empty">No hourly data for this day.</div>
        )}

        {!loading &&
          hours.map((h) => {
            const selected = Math.abs(h.dt.getTime() - now) < 45 * 60 * 1000;
            return (
              <div
                className={`hourly-row ${selected ? "hourly-row-selected" : ""}`}
                key={h.dt.toISOString()}
              >
                <div className="hourly-left">
                  <WeatherIcon type={h.icon} size={16} className="hourly-icon" />
                  <span className="hourly-time">{formatHour(h.dt)}</span>
                </div>
                <span className="hourly-temp">{h.tempC}°</span>
              </div>
            );
          })}
      </div>
    </aside>
  );
}
