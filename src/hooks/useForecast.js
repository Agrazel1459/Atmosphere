import { useCallback, useEffect, useState } from "react";
import { loadForecast, reverseGeocode } from "../api/weatherApi";
import { getBrowserLocation } from "./useGeolocation";
import { DEFAULT_CITY } from "../constants/cities";

/**
 * Manages the currently displayed city's weather: geolocates on mount
 * (falling back to a default city), and exposes a loadCity() function
 * for search / capital-card selections to switch cities later.
 */
export function useForecast() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(true);
  const [error, setError] = useState(null);
  const [isLocal, setIsLocal] = useState(false);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  const loadCity = useCallback(async (lat, lon, name, country, local = false) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await loadForecast(lat, lon);
      setForecast(parsed);
      setCity({ name, country, lat, lon });
      setSelectedDayIdx(0);
      setIsLocal(local);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const { lat, lon } = await getBrowserLocation();
        if (cancelled) return;
        setLocating(false);
        const place = await reverseGeocode(lat, lon);
        if (cancelled) return;
        await loadCity(lat, lon, place.name, place.country, true);
      } catch {
        if (cancelled) return;
        setLocating(false);
        await loadCity(DEFAULT_CITY.lat, DEFAULT_CITY.lon, DEFAULT_CITY.name, DEFAULT_CITY.country, false);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    city,
    forecast,
    loading,
    locating,
    error,
    isLocal,
    selectedDayIdx,
    setSelectedDayIdx,
    loadCity,
  };
}
