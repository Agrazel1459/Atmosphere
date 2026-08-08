import { useCallback, useEffect, useState } from "react";
import { loadForecast, reverseGeocode } from "../api/weatherApi";
import { getBrowserLocation } from "./useGeolocation";
import { DEFAULT_CITY } from "../constants/cities";

const DEFAULT_PLACE = {
  area: "",
  city: DEFAULT_CITY.name,
  state: "",
  country: DEFAULT_CITY.country,
};

/**
 * Manages the currently displayed city's weather: geolocates on mount
 * (falling back to a default city), and exposes a loadCity() function
 * for search / capital-card selections to switch cities later.
 *
 * `place` shape: { area, city, state, country } — area is the finer-grained
 * locality/neighborhood (only populated for geolocation-detected locations).
 */
export function useForecast() {
  const [place, setPlace] = useState(DEFAULT_PLACE);
  const [coords, setCoords] = useState({ lat: DEFAULT_CITY.lat, lon: DEFAULT_CITY.lon });
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(true);
  const [error, setError] = useState(null);
  const [isLocal, setIsLocal] = useState(false);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  const loadCity = useCallback(async (lat, lon, nextPlace, local = false) => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await loadForecast(lat, lon);
      setForecast(parsed);
      setPlace({ area: "", city: "", state: "", country: "", ...nextPlace });
      setCoords({ lat, lon });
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
        const detected = await reverseGeocode(lat, lon);
        if (cancelled) return;
        await loadCity(lat, lon, detected, true);
      } catch {
        if (cancelled) return;
        setLocating(false);
        await loadCity(DEFAULT_CITY.lat, DEFAULT_CITY.lon, DEFAULT_PLACE, false);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    place,
    coords,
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
