/**
 * OpenStreetMap client (Nominatim + Overpass). Free, no key, no card.
 * Data © OpenStreetMap contributors, ODbL. Both services ask for light use:
 * one request at a time, an identifying User-Agent and caching, which the
 * audit's per-domain cache provides.
 */

const UA = "RoarVisibilityScan/1.0 (+https://roarvisibility.com)";
const NOMINATIM = "https://nominatim.openstreetmap.org";
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];

export class MapUnavailable extends Error {}

/** The OSM keys that describe what a business is. */
export const CATEGORY_KEYS = ["shop", "amenity", "craft", "office", "healthcare", "tourism", "leisure"] as const;

export interface MapPlace {
  id: string; // "node/123"
  name: string;
  lat: number;
  lon: number;
  /** e.g. { key: "amenity", value: "dentist" } */
  category?: { key: string; value: string };
  tags: Record<string, string>;
  address: string;
}

let lastNominatim = 0;
async function nominatim(path: string): Promise<unknown> {
  // Nominatim policy: at most one request per second.
  const wait = lastNominatim + 1100 - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastNominatim = Date.now();
  try {
    const res = await fetch(`${NOMINATIM}${path}`, {
      headers: { "user-agent": UA, "accept-language": "en" },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.warn("[scan] Nominatim", res.status);
      throw new MapUnavailable(`Nominatim ${res.status}`);
    }
    return await res.json();
  } catch (e) {
    if (e instanceof MapUnavailable) throw e;
    throw new MapUnavailable(`Nominatim failed: ${(e as Error).message}`);
  }
}

interface NominatimHit {
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  category: string;
  type: string;
  name?: string;
  display_name: string;
  extratags?: Record<string, string> | null;
}

const shortAddress = (display: string, name?: string) =>
  display
    .split(", ")
    .filter((p, i) => !(i === 0 && p === name) && !/Community Board|County$|^United States$/.test(p))
    .slice(0, 4)
    .join(", ")
    .replace(/^(\d+[A-Za-z]?), /, "$1 ");

function fromNominatim(h: NominatimHit): MapPlace {
  const tags = { ...(h.extratags ?? {}) };
  const isCategory = (CATEGORY_KEYS as readonly string[]).includes(h.category);
  return {
    id: `${h.osm_type}/${h.osm_id}`,
    name: h.name || h.display_name.split(",")[0],
    lat: Number(h.lat),
    lon: Number(h.lon),
    category: isCategory ? { key: h.category, value: h.type } : undefined,
    tags,
    address: shortAddress(h.display_name, h.name),
  };
}

/** Free-text search for a business. */
export async function searchPlaces(query: string): Promise<MapPlace[]> {
  const q = new URLSearchParams({ q: query, format: "jsonv2", extratags: "1", limit: "8" });
  const hits = (await nominatim(`/search?${q}`)) as NominatimHit[];
  return hits.filter((h) => h.name).map(fromNominatim);
}

/** Address to a point. */
export async function geocode(address: string): Promise<{ lat: number; lon: number } | null> {
  const q = new URLSearchParams({ q: address, format: "jsonv2", limit: "1" });
  const [hit] = (await nominatim(`/search?${q}`)) as NominatimHit[];
  return hit ? { lat: Number(hit.lat), lon: Number(hit.lon) } : null;
}

interface OverpassEl {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function fromOverpass(el: OverpassEl): MapPlace | null {
  const t = el.tags ?? {};
  const lat = el.lat ?? el.center?.lat;
  const lon = el.lon ?? el.center?.lon;
  if (!t.name || lat == null || lon == null) return null;
  const key = CATEGORY_KEYS.find((k) => t[k]);
  const street = [t["addr:housenumber"], t["addr:street"]].filter(Boolean).join(" ");
  return {
    id: `${el.type}/${el.id}`,
    name: t.name,
    lat,
    lon,
    category: key ? { key, value: t[key] } : undefined,
    tags: t,
    address: [street, t["addr:city"]].filter(Boolean).join(", "),
  };
}

async function overpass(query: string): Promise<MapPlace[]> {
  let lastErr = "";
  for (const url of OVERPASS) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "user-agent": UA, "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(15000),
        cache: "no-store",
      });
      if (!res.ok) {
        lastErr = `Overpass ${res.status}`;
        continue;
      }
      const json = (await res.json()) as { elements?: OverpassEl[] };
      return (json.elements ?? []).map(fromOverpass).filter((p): p is MapPlace => !!p);
    } catch (e) {
      lastErr = (e as Error).message;
    }
  }
  console.warn("[scan] Overpass failed:", lastErr);
  throw new MapUnavailable(`Overpass failed: ${lastErr}`);
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

/** Named businesses with any of these key=value categories within radius metres. */
export function nearbyByCategory(lat: number, lon: number, radius: number, cats: { key: string; value: string }[], cuisine?: string[]) {
  const c = cuisine?.length ? `["cuisine"~"${cuisine.map((x) => esc(x.replace(/[^a-z0-9_ -]/gi, ""))).join("|")}"]` : "";
  const parts = cats.map((k) => `nwr["${esc(k.key)}"="${esc(k.value)}"]["name"]${c}(around:${radius},${lat},${lon});`).join("");
  return overpass(`[out:json][timeout:20];(${parts});out center tags 200;`);
}

/** Named businesses right around a point (to find the business at a known address). */
export function namedAround(lat: number, lon: number, radius = 150) {
  const parts = CATEGORY_KEYS.map((k) => `nwr["${k}"]["name"](around:${radius},${lat},${lon});`).join("");
  return overpass(`[out:json][timeout:15];(${parts});out center tags 60;`);
}
