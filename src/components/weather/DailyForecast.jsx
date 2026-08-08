import { Loader2 } from "lucide-react";
import WeatherIcon from "../common/WeatherIcon";
import { formatDayShort } from "../../utils/format";
import "./DailyForecast.css";

export default function DailyForecast({ days, selectedIdx, onSelectDay, loading }) {
  if (loading) {
    return (
      <section>
        <h2 className="section-heading">Daily forecast</h2>
        <div className="daily-row">
          {Array.from({ length: 7 }).map((_, i) => (
            <div className="day-card day-card-loading" key={i}>
              <Loader2 size={16} className="spin" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-heading">Daily forecast</h2>
      <div className="daily-row">
        {days.map((d, i) => {
          const isToday = i === 0;
          const isSelected = i === selectedIdx;
          return (
            <button
              key={d.date.toISOString()}
              className={`day-card ${isToday ? "day-card-today" : ""} ${
                isSelected ? "day-card-selected" : ""
              }`}
              onClick={() => onSelectDay(i)}
            >
              <span className="day-label">{formatDayShort(d.date)}</span>
              <span className="day-icon-slot">
                <WeatherIcon type={d.icon} size={18} className="day-icon" />
              </span>
              <span className="day-temps">
                <span className="day-high">{d.highC}°</span>{" "}
                <span className="day-low">{d.lowC}°</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
