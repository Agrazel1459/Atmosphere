import { Thermometer, Droplet, Wind, CloudRain, Loader2 } from "lucide-react";
import "./StatsRow.css";

export default function StatsRow({ feelsLike, humidity, wind, precip, loading }) {
  const stats = [
    { key: "feels", label: "Feels Like", icon: Thermometer, value: `${feelsLike}°`, unitLabel: null },
    { key: "humidity", label: "Humidity", icon: Droplet, value: `${humidity}%`, unitLabel: null },
    { key: "wind", label: "Wind", icon: Wind, value: wind, unitLabel: "km/h" },
    { key: "precip", label: "Precipitation", icon: CloudRain, value: precip, unitLabel: "mm" },
  ];

  return (
    <div className="stats-row">
      {stats.map(({ key, label, icon: Icon, value, unitLabel }) => (
        <div className="stat-card" key={key}>
          <div className="stat-top">
            <Icon size={15} className="stat-icon" />
            <span className="stat-label">{label}</span>
          </div>
          <div className="stat-value">
            {loading ? (
              <Loader2 size={18} className="spin" />
            ) : (
              <>
                {value}
                {unitLabel && <span className="stat-unit">{unitLabel}</span>}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
