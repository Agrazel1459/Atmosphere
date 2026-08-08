export function cToF(c) {
  return Math.round((c * 9) / 5 + 32);
}

export function convertTemp(c, unit) {
  return unit === "F" ? cToF(c) : Math.round(c);
}

export function formatFullDate(date) {
  return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}

export function formatDayShort(date) {
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatDayLabel(date) {
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function formatHour(date) {
  return date.toLocaleTimeString("en-US", { hour: "numeric" });
}
