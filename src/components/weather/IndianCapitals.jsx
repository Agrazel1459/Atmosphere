import { Loader2 } from "lucide-react";
import WeatherIcon from "../common/WeatherIcon";
import "./IndianCapitals.css";

export default function IndianCapitals({ capitals, onSelectCapital }) {
  return (
    <section>
      <h2 className="section-heading">Indian State Capitals</h2>
      <div className="indian-capitals-grid">
        {capitals.map((c) => {
          if (!c.current) {
            return (
              <div className="indian-capital-card indian-capital-card-loading" key={c.state}>
                <Loader2 size={16} className="spin" />
              </div>
            );
          }
          return (
            <button
              className="indian-capital-card"
              key={c.state}
              onClick={() => onSelectCapital(c)}
            >
              <div className="indian-capital-top">
                <span className="indian-capital-city">{c.city}</span>
                <WeatherIcon type={c.current.icon} size={14} className="indian-capital-icon" />
              </div>
              <div className="indian-capital-state">{c.state}</div>
              <div className="indian-capital-bottom">
                <span className="indian-capital-temp">{c.current.tempC}°</span>
                <span className="indian-capital-condition">{c.current.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
