import { MAPTILER_KEY } from "./map";

/**
 * Venue search for the "where is it being played" field.
 *
 * Uses MapTiler's geocoder when a key is configured (same key as the map),
 * otherwise Photon, the free OpenStreetMap search run by Komoot. Both are
 * biased towards the player's position so "Hyde Park" finds the nearby one.
 * Returns [{ id, name, detail, lat, lng }].
 */
export const searchPlaces = async (query, near, signal) => {
  const q = query.trim();
  if (q.length < 3) return [];
  return MAPTILER_KEY ? searchMapTiler(q, near, signal) : searchPhoton(q, near, signal);
};

const searchMapTiler = async (q, near, signal) => {
  const params = new URLSearchParams({ key: MAPTILER_KEY, limit: "5", autocomplete: "true" });
  if (near) params.set("proximity", `${near[1]},${near[0]}`);
  const res = await fetch(`https://api.maptiler.com/geocoding/${encodeURIComponent(q)}.json?${params}`, { signal });
  if (!res.ok) throw new Error(`Place search failed (${res.status})`);
  const data = await res.json();
  return (data.features || []).map((f) => ({
    id: f.id,
    name: f.text,
    detail: f.place_name?.startsWith(f.text) ? f.place_name.slice(f.text.length).replace(/^,\s*/, "") : f.place_name,
    lng: f.center[0],
    lat: f.center[1],
  }));
};

const searchPhoton = async (q, near, signal) => {
  const params = new URLSearchParams({ q, limit: "5", lang: "en" });
  if (near) { params.set("lat", near[0]); params.set("lon", near[1]); }
  const res = await fetch(`https://photon.komoot.io/api/?${params}`, { signal });
  if (!res.ok) throw new Error(`Place search failed (${res.status})`);
  const data = await res.json();
  return (data.features || []).map((f) => {
    const p = f.properties || {};
    const street = [p.housenumber, p.street].filter(Boolean).join(" ");
    const name = p.name || street || p.city || q;
    const detail = [p.name ? street : null, p.city || p.county, p.state, p.country]
      .filter((part, i, all) => part && part !== name && all.indexOf(part) === i)
      .join(", ");
    return {
      id: `${p.osm_type}${p.osm_id}`,
      name,
      detail,
      lng: f.geometry.coordinates[0],
      lat: f.geometry.coordinates[1],
    };
  });
};
