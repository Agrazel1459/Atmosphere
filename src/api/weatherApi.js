import axios from "axios";

const http = axios.create({ timeout: 12000 });

async function withRetry(fn, attempts = 2) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

/**
 * Forward geocoding: city name -> { name, state, country, lat, lon }
 */
export async function geocodeCity(query) {
  return withRetry(async () => {
    try {
      const { data } = await http.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        { params: { name: query, count: 1, language: "en", format: "json" } }
      );
      if (!data.results || !data.results.length) {
        throw new Error("City not found");
      }
      const r = data.results[0];
      return {
        name: r.name,
        state: r.admin1 || "",
        country: r.country || "",
        lat: r.latitude,
        lon: r.longitude,
      };
    } catch (e) {
      if (e.message === "City not found") throw e;
      throw new Error("Could not reach the geocoding service. Check your connection and try again.");
    }
  });
}

/**
 * Reverse geocoding: coords -> { area, city, state, country }
 * `area` is the finer-grained locality/neighborhood, when available.
 */
export async function reverseGeocode(lat, lon) {
  try {
    const { data } = await http.get(
      "https://api.bigdatacloud.net/data/reverse-geocode-client",
      { params: { latitude: lat, longitude: lon, localityLanguage: "en" } }
    );
    const city = data.city || data.locality || data.principalSubdivision || "Your location";
    const area =
      data.locality && data.locality !== city ? data.locality : data.localityInfo?.administrative?.[data.localityInfo.administrative.length - 1]?.name || "";
    return {
      area: area && area !== city ? area : "",
      city,
      state: data.principalSubdivision || "",
      country: data.countryName || "",
    };
  } catch {
    return { area: "", city: "Your location", state: "", country: "" };
  }
}

/**
 * Forecast: coords -> raw Open-Meteo payload
 */
export async function fetchForecast(lat, lon) {
  return withRetry(async () => {
    try {
      const { data } = await http.get("https://api.open-meteo.com/v1/forecast", {
        params: {
          latitude: lat,
          longitude: lon,
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
          hourly: "temperature_2m,weather_code",
          daily: "weather_code,temperature_2m_max,temperature_2m_min",
          timezone: "auto",
          forecast_days: 7,
        },
      });
      return data;
    } catch {
      throw new Error("Could not reach the weather service. Check your connection and try again.");
    }
  });
}

/**
 * Shape the raw Open-Meteo response into what the UI components consume.
 */
export function parseForecast(data) {
  const current = {
    tempC: data.current.temperature_2m,
    feelsLikeC: data.current.apparent_temperature,
    humidity: Math.round(data.current.relative_humidity_2m),
    windKmh: Math.round(data.current.wind_speed_10m),
    precipMm: data.current.precipitation,
    code: data.current.weather_code,
    time: new Date(data.current.time),
  };

  const daily = data.daily.time.map((t, i) => ({
    date: new Date(t),
    highC: data.daily.temperature_2m_max[i],
    lowC: data.daily.temperature_2m_min[i],
    code: data.daily.weather_code[i],
  }));

  const hourlyByDay = {};
  data.hourly.time.forEach((t, i) => {
    const dt = new Date(t);
    const key = dt.toISOString().slice(0, 10);
    if (!hourlyByDay[key]) hourlyByDay[key] = [];
    hourlyByDay[key].push({ dt, tempC: data.hourly.temperature_2m[i], code: data.hourly.weather_code[i] });
  });

  return { current, daily, hourlyByDay };
}

/**
 * Convenience: fetch + parse in one call.
 */
export async function loadForecast(lat, lon) {
  const raw = await fetchForecast(lat, lon);
  return parseForecast(raw);
}
