/**
 * Minimal Google Places API (New) client. Asks only for the handful of fields
 * the free audit shows, so each scan stays small. A scan makes 2 to 3 calls,
 * billed at the Enterprise SKU, which has 1,000 free calls a month. Daily
 * quota caps in the Google Cloud console keep it inside the free tier.
 */

const BASE = "https://places.googleapis.com/v1";

export class PlacesUnavailable extends Error {}

export interface Place {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  location?: { latitude: number; longitude: number };
  primaryType?: string;
  primaryTypeDisplayName?: { text: string };
  types?: string[];
  businessStatus?: string;
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  nationalPhoneNumber?: string;
  regularOpeningHours?: unknown;
  photos?: unknown[];
  googleMapsUri?: string;
}

const SELF_FIELDS = [
  "id",
  "displayName",
  "formattedAddress",
  "location",
  "primaryType",
  "primaryTypeDisplayName",
  "types",
  "businessStatus",
  "rating",
  "userRatingCount",
  "websiteUri",
  "nationalPhoneNumber",
  "regularOpeningHours",
  "photos",
  "googleMapsUri",
];

const COMPETITOR_FIELDS = [
  "id",
  "displayName",
  "formattedAddress",
  "location",
  "primaryType",
  "businessStatus",
  "rating",
  "userRatingCount",
  "websiteUri",
  "googleMapsUri",
];

const mask = (fields: string[]) => fields.map((f) => `places.${f}`).join(",");

async function call(path: string, body: object, fields: string[], okOn400 = false): Promise<Place[]> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) throw new PlacesUnavailable("GOOGLE_PLACES_API_KEY is not set");
  let res: Response;
  try {
    res = await fetch(`${BASE}/${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key, "x-goog-fieldmask": mask(fields) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
  } catch (e) {
    throw new PlacesUnavailable(`Places request failed: ${(e as Error).message}`);
  }
  if (res.status === 400 && okOn400) return []; // a category Google does not accept as a filter
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 200);
    console.warn("[scan] Places", res.status, detail);
    throw new PlacesUnavailable(`Places ${res.status}`);
  }
  const json = (await res.json()) as { places?: Place[] };
  return json.places ?? [];
}

type Circle = { center: { latitude: number; longitude: number }; radius: number };

export function findBusiness(query: string, near?: Circle) {
  return call(
    "places:searchText",
    { textQuery: query, pageSize: 5, ...(near ? { locationBias: { circle: near } } : {}) },
    SELF_FIELDS,
  );
}

/** Same-category businesses around a point, most popular first. */
export function nearbySameType(type: string, circle: Circle) {
  return call(
    "places:searchNearby",
    { includedPrimaryTypes: [type], maxResultCount: 10, rankPreference: "POPULARITY", locationRestriction: { circle } },
    COMPETITOR_FIELDS,
    true,
  );
}

/** Fallback when a category can't be used as a nearby filter. */
export function textNearby(query: string, circle: Circle) {
  return call("places:searchText", { textQuery: query, pageSize: 10, locationBias: { circle } }, COMPETITOR_FIELDS);
}
