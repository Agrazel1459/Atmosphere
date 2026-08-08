import { useEffect, useState } from "react";
import { loadForecast } from "../api/weatherApi";
import { wmoIcon, wmoLabel } from "../constants/weatherCodes";
import { CAPITALS_SEED } from "../constants/cities";

/**
 * Loads live current-weather snapshots for the fixed list of capital cities,
 * independent of whichever city is shown in the hero card.
 */
export function useCapitals() {
  const [capitals, setCapitals] = useState(
    CAPITALS_SEED.map((c) => ({ ...c, current: null }))
  );

  useEffect(() => {
    CAPITALS_SEED.forEach(async (seed, i) => {
      try {
        const parsed = await loadForecast(seed.lat, seed.lon);
        setCapitals((prev) => {
          const next = [...prev];
          next[i] = {
            ...seed,
            current: {
              tempC: Math.round(parsed.current.tempC),
              icon: wmoIcon(parsed.current.code),
              label: wmoLabel(parsed.current.code),
            },
          };
          return next;
        });
      } catch {
        // Leave that capital's card as null (loading state) on failure.
      }
    });
  }, []);

  return capitals;
}
