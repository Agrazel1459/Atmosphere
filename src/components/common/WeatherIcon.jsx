import { Sun, Cloud, CloudRain, Snowflake } from "lucide-react";

const ICONS = { sun: Sun, cloud: Cloud, rain: CloudRain, snow: Snowflake };

export default function WeatherIcon({ type, size = 16, className }) {
  const Icon = ICONS[type];
  if (!Icon) return null;
  return <Icon size={size} className={className} />;
}
