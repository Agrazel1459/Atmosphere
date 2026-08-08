import { useEffect, useState } from "react";
import { loadForecast } from "../api/weatherApi";
import { wmoIcon, wmoLabel } from "../constants/weatherCodes";
import { INDIAN_STATE_CAPITALS } from "../constants/indianCapitals";

/**
 * Loads live current-weather snapshots for all 28 Indian state capitals.
 * Requests are fired with a small concurrency cap so we don't blast the
 * (free, rate-limited) API with 28 simultaneous requests at once.
 */
export function useIndianCapitals(concurrency = 6) {
  const [capitals, setCapitals] = useState(
    INDIAN_STATE_CAPITALS.map((c) => ({ ...c, current: null }))
  );

  useEffect(() => {
    let cancelled = false;

    async function run() {
      let cursor = 0;

      async function worker() {
        while (cursor < INDIAN_STATE_CAPITALS.length) {
          const i = cursor++;
          const seed = INDIAN_STATE_CAPITALS[i];
          try {
            const parsed = await loadForecast(seed.lat, seed.lon);
            if (cancelled) return;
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
        }
      }

      const workers = Array.from({ length: concurrency }, () => worker());
      await Promise.all(workers);
    }

    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return capitals;
}
