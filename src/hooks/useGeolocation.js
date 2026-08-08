/**
 * Wraps navigator.geolocation.getCurrentPosition in a promise.
 * Rejects if geolocation isn't supported, permission is denied, or it times out.
 */
export function getBrowserLocation({ timeout = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Geolocation not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(err),
      { timeout, maximumAge: 10 * 60 * 1000 }
    );
  });
}
