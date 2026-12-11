/**
 * Basemap and default-view settings for the Leaflet map.
 *
 * With VITE_MAPTILER_KEY set, tiles come from MapTiler's dark "dataviz" style
 * (free tier: 100k tile requests a month). Without a key the map still works:
 * it falls back to the standard OpenStreetMap tiles, darkened in CSS so they sit
 * inside the app's palette. That fallback is fine for development and light use,
 * but OSM's tile servers are volunteer-run, so production should carry a key.
 */

export const MAPTILER_KEY = (import.meta.env.VITE_MAPTILER_KEY || "").trim();

const OSM_ATTRIBUTION =
  '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';

export const tileLayer = MAPTILER_KEY
  ? {
      url: `https://api.maptiler.com/maps/dataviz-dark/256/{z}/{x}/{y}{r}.png?key=${MAPTILER_KEY}`,
      attribution:
        '<a href="https://www.maptiler.com/copyright/" target="_blank" rel="noopener">© MapTiler</a> ' + OSM_ATTRIBUTION,
      maxZoom: 20,
      className: undefined,
    }
  : {
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution: OSM_ATTRIBUTION,
      maxZoom: 19,
      className: "tiles-dark-filter",
    };

const LAST_POSITION_KEY = "playpulse:last-position";

/** The last GPS fix we saw, so a return visit opens on the right town instantly. */
export const readLastPosition = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(LAST_POSITION_KEY));
    return Array.isArray(saved) && saved.length === 2 && saved.every(Number.isFinite) ? saved : null;
  } catch {
    return null;
  }
};

export const saveLastPosition = (pos) => {
  try { localStorage.setItem(LAST_POSITION_KEY, JSON.stringify(pos)); } catch { /* private mode */ }
};

/*
 * When there is no GPS fix yet (first visit, or location turned off) the map
 * needs somewhere sensible to open. The browser's time zone narrows it to the
 * right part of the world without asking for anything.
 */
const ZONE_CENTRES = {
  "America/Chicago": [32.7767, -96.797],
  "America/New_York": [40.7128, -74.006],
  "America/Denver": [39.7392, -104.9903],
  "America/Phoenix": [33.4484, -112.074],
  "America/Los_Angeles": [34.0522, -118.2437],
  "America/Toronto": [43.6532, -79.3832],
  "America/Vancouver": [49.2827, -123.1207],
  "Europe/London": [51.5074, -0.1278],
  "Europe/Dublin": [53.3498, -6.2603],
  "Europe/Paris": [48.8566, 2.3522],
  "Europe/Berlin": [52.52, 13.405],
  "Asia/Kolkata": [17.385, 78.4867],
  "Asia/Calcutta": [17.385, 78.4867],
  "Asia/Dubai": [25.2048, 55.2708],
  "Asia/Singapore": [1.3521, 103.8198],
  "Australia/Sydney": [-33.8688, 151.2093],
  "Australia/Melbourne": [-37.8136, 144.9631],
};

export const guessStartPosition = () => {
  const saved = readLastPosition();
  if (saved) return saved;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (ZONE_CENTRES[zone]) return ZONE_CENTRES[zone];
  } catch { /* very old browser */ }
  return ZONE_CENTRES["Europe/London"];
};
