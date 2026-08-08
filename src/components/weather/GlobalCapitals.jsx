import { Loader2 } from "lucide-react";
import WeatherIcon from "../common/WeatherIcon";
import "./GlobalCapitals.css";

export default function GlobalCapitals({ capitals, onSelectCapital }) {
  return (
    <section>
      <h2 className="section-heading">Global Capitals</h2>
      <div className="capitals-row">
        {capitals.map((c) => {
          if (!c.current) {
            return (
              <div className="capital-card capital-card-loading" key={c.name}>
                <Loader2 size={18} className="spin" />
              </div>
            );
          }
          return (
            <button className="capital-card" key={c.name} onClick={() => onSelectCapital(c)}>
              <div className="capital-top">
                <span className="capital-city">{c.name}</span>
                <WeatherIcon type={c.current.icon} size={16} className="capital-icon" />
              </div>
              <div className="capital-temp">{c.current.tempC}°</div>
              <div className="capital-condition">{c.current.label}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
