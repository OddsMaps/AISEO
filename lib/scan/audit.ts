import { cacheLife } from "next/cache";
import { geocode, namedAround, nearbyByCategory, searchPlaces, type MapPlace } from "./osm";
import { readSiteIdentity, type SiteIdentity } from "./site";
import type { BusinessInfo, CheckId, Competitor, ProfileCheck, ScanResult, ThreatLevel } from "./types";

/**
 * The free audit. Reads the visitor's homepage for the local signals Google
 * relies on, finds the business on OpenStreetMap, then finds the real
 * businesses in the same category nearby and ranks who threatens it most.
 * Costs nothing to run: no paid APIs, no keys.
 */

type Cat = { key: string; value: string };

/** schema.org business types to OpenStreetMap categories. */
const SCHEMA_TO_OSM: Record<string, Cat> = {
  Dentist: { key: "amenity", value: "dentist" },
  AutoDealer: { key: "shop", value: "car" },
  AutoRepair: { key: "shop", value: "car_repair" },
  AutoBodyShop: { key: "shop", value: "car_repair" },
  MedicalSpa: { key: "shop", value: "beauty" },
  DaySpa: { key: "shop", value: "beauty" },
  BeautySalon: { key: "shop", value: "beauty" },
  NailSalon: { key: "shop", value: "beauty" },
  HealthAndBeautyBusiness: { key: "shop", value: "beauty" },
  HairSalon: { key: "shop", value: "hairdresser" },
  Restaurant: { key: "amenity", value: "restaurant" },
  FastFoodRestaurant: { key: "amenity", value: "fast_food" },
  CafeOrCoffeeShop: { key: "amenity", value: "cafe" },
  Bakery: { key: "shop", value: "bakery" },
  BarOrPub: { key: "amenity", value: "bar" },
  Plumber: { key: "craft", value: "plumber" },
  Electrician: { key: "craft", value: "electrician" },
  HVACBusiness: { key: "craft", value: "hvac" },
  RoofingContractor: { key: "craft", value: "roofer" },
  LegalService: { key: "office", value: "lawyer" },
  Attorney: { key: "office", value: "lawyer" },
  RealEstateAgent: { key: "office", value: "estate_agent" },
  InsuranceAgency: { key: "office", value: "insurance" },
  AccountingService: { key: "office", value: "accountant" },
  Physician: { key: "amenity", value: "doctors" },
  MedicalClinic: { key: "amenity", value: "clinic" },
  Optician: { key: "shop", value: "optician" },
  Pharmacy: { key: "amenity", value: "pharmacy" },
  VeterinaryCare: { key: "amenity", value: "veterinary" },
  ExerciseGym: { key: "leisure", value: "fitness_centre" },
  HealthClub: { key: "leisure", value: "fitness_centre" },
  Hotel: { key: "tourism", value: "hotel" },
  Florist: { key: "shop", value: "florist" },
  ClothingStore: { key: "shop", value: "clothes" },
  FurnitureStore: { key: "shop", value: "furniture" },
  JewelryStore: { key: "shop", value: "jewelry" },
  PetStore: { key: "shop", value: "pet" },
  ChildCare: { key: "amenity", value: "childcare" },
};

/** Categories that fight for the same customer. */
const RELATED: Record<string, Cat[]> = {
  "amenity=restaurant": [{ key: "amenity", value: "fast_food" }],
  "amenity=fast_food": [{ key: "amenity", value: "restaurant" }],
  "amenity=doctors": [{ key: "amenity", value: "clinic" }],
  "amenity=clinic": [{ key: "amenity", value: "doctors" }],
};

/** Customers travel further for these, so look wider. */
const WIDE = new Set(["shop=car", "shop=furniture", "tourism=hotel", "shop=motorcycle", "shop=boat", "shop=caravan"]);

const LABELS: Record<string, string> = {
  "shop=car": "Car dealership",
  "shop=beauty": "Beauty and medspa",
  "amenity=doctors": "Doctor",
  "amenity=fast_food": "Fast food",
  "office=estate_agent": "Real estate agent",
  "leisure=fitness_centre": "Gym",
  "craft=hvac": "HVAC",
};
const catLabel = (c: Cat) => LABELS[`${c.key}=${c.value}`] ?? c.value.replace(/_/g, " ").replace(/^\w/, (m) => m.toUpperCase());

const host = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.toLowerCase().replace(/^www\d*\./, "");
  } catch {
    return "";
  }
};
const websiteOf = (p: MapPlace) => p.tags.website || p.tags["contact:website"] || p.tags.url || "";
const phoneOf = (p: MapPlace) => p.tags.phone || p.tags["contact:phone"] || "";
const sameSite = (a: string, b: string) => !!a && !!b && (a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`));
const squash = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const digits = (s?: string) => (s ?? "").replace(/\D/g, "").slice(-10);
const osmUrl = (id: string) => `https://www.openstreetmap.org/${id}`;

function nameMatches(p: MapPlace, names: string[]): boolean {
  const a = squash(p.name);
  if (a.length < 4) return false;
  return names.some((n) => {
    const b = squash(n);
    return b.length >= 4 && (a.includes(b) || b.includes(a));
  });
}

function km(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** The map entry for this business: website match first, then a name match backed by city or phone. */
function pick(places: MapPlace[], domain: string, id: SiteIdentity): MapPlace | null {
  const byWebsite = places.find((p) => sameSite(host(websiteOf(p)), domain));
  if (byWebsite) return byWebsite;
  const names = [id.name, ...id.altNames];
  const phone = digits(id.phone);
  return (
    places.find(
      (p) =>
        nameMatches(p, names) &&
        !websiteOf(p) &&
        ((phone.length === 10 && digits(phoneOf(p)) === phone) || (!!id.city && p.address.toLowerCase().includes(id.city.toLowerCase()))),
    ) ?? null
  );
}

async function locate(domain: string, id: SiteIdentity): Promise<{ self?: MapPlace; point?: { lat: number; lon: number } }> {
  const self = pick(await searchPlaces(id.city ? `${id.name}, ${id.city}` : id.name), domain, id);
  if (self) return { self, point: { lat: self.lat, lon: self.lon } };
  if (!id.address) return {};
  const point = await geocode(id.address);
  if (!point) return {};
  const around = await namedAround(point.lat, point.lon);
  const here =
    around.find((p) => sameSite(host(websiteOf(p)), domain)) ?? around.find((p) => nameMatches(p, [id.name, ...id.altNames]));
  return { self: here, point };
}

function categoryFor(self: MapPlace | undefined, id: SiteIdentity): Cat | undefined {
  if (self?.category) return self.category;
  for (const t of id.schemaTypes) if (SCHEMA_TO_OSM[t]) return SCHEMA_TO_OSM[t];
  return undefined;
}

const fmtDist = (d: number) => {
  const mi = d * 0.621371;
  return mi < 0.1 ? "right next to you" : `${mi < 10 ? mi.toFixed(1) : Math.round(mi)} mi away`;
};

function judge(p: MapPlace, d: number, radiusKm: number): Competitor & { score: number } {
  const site = websiteOf(p);
  const hasPhone = !!phoneOf(p);
  const hasHours = !!p.tags.opening_hours;
  const brand = !!(p.tags.brand || p.tags["brand:wikidata"]);
  const proximity = Math.max(0, 1 - d / radiusKm);
  const score = proximity * 2 + (site ? 1 : 0) + (hasPhone ? 0.5 : 0) + (hasHours ? 0.5 : 0) + (brand ? 0.5 : 0);

  const threat: ThreatLevel = d <= radiusKm * 0.35 && site ? "High" : d <= radiusKm * 0.7 || site ? "Medium" : "Low";

  const extras = [brand && "part of a known brand", site && "has a website", hasHours && "lists hours", hasPhone && "lists a phone"].filter(
    (x): x is string => !!x,
  );
  const tail = extras.length
    ? `, ${extras.length > 1 ? `${extras.slice(0, -1).join(", ")} and ${extras[extras.length - 1]}` : extras[0]}`
    : ", with a bare listing";
  return {
    name: p.name,
    address: p.address,
    mapUrl: osmUrl(p.id),
    website: host(site) || undefined,
    distanceKm: Math.round(d * 10) / 10,
    threat,
    reason: `Same category, ${fmtDist(d)}${tail}.`,
    score,
  };
}

async function competitorsFor(point: { lat: number; lon: number }, cat: Cat, self: MapPlace | undefined, domain: string, myName: string) {
  const key = `${cat.key}=${cat.value}`;
  const cats = [cat, ...(RELATED[key] ?? [])];
  const wide = WIDE.has(key);
  // Widen ring by ring until enough rivals show up, so dense cities stay local.
  const rings = wide ? [5, 16, 32] : [0.8, 2, 5, 10];
  // Restaurants: a pizza place competes with pizza places.
  const cuisine = self?.tags.cuisine?.split(";").map((c) => c.trim()).filter(Boolean);
  const me = squash(myName);

  let rivals: MapPlace[] = [];
  let radiusKm = rings[0];
  for (const r of rings) {
    radiusKm = r;
    const pool = await nearbyByCategory(point.lat, point.lon, Math.round(r * 1000), cats, cuisine);
    const seen = new Set<string>();
    rivals = pool.filter((p) => {
      if (p.id === self?.id || squash(p.name) === me || sameSite(host(websiteOf(p)), domain)) return false;
      const k = `${squash(p.name)}:${Math.round(p.lat * 1000)}:${Math.round(p.lon * 1000)}`;
      if (seen.has(k)) return false; // same place mapped twice (node + building)
      seen.add(k);
      return true;
    });
    if (rivals.length >= 5) break;
  }

  // Threat distances never shrink below a sensible local area.
  const scale = Math.max(radiusKm, wide ? 10 : 2);
  const judged = rivals
    .map((p) => judge(p, km(point.lat, point.lon, p.lat, p.lon), scale))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ score, ...c }) => (void score, c));
  const mi = radiusKm * 0.621371;
  return { list: judged, found: rivals.length, radiusMi: mi < 1 ? Math.round(mi * 10) / 10 : Math.round(mi) };
}

const WEIGHTS: Record<CheckId, number> = { maps_link: 20, schema: 15, address: 15, phone: 10, hours: 10, listed: 15, listing_complete: 15 };

function grade(id: SiteIdentity, self: MapPlace | undefined): ProfileCheck[] {
  const s = id.signals;
  const unread = "Could not read your homepage";
  const site = (ok: boolean, yes: string, no: string) => (!id.read ? unread : ok ? yes : no);
  const missing = self ? [!websiteOf(self) && "website", !phoneOf(self) && "phone", !self.tags.opening_hours && "hours"].filter(Boolean) : [];
  return [
    { id: "maps_link", label: "Link to your Google profile", pass: s.mapsLink, detail: site(s.mapsLink, "Homepage links to Google Maps", "No Google Maps link on your homepage") },
    { id: "schema", label: "Business schema", pass: s.businessSchema, detail: site(s.businessSchema, "Google and AI can read your details", "Missing, so Google and AI have to guess") },
    { id: "address", label: "Address on site", pass: s.address, detail: site(s.address, "Found", "Not found on your homepage") },
    { id: "phone", label: "Phone on site", pass: s.phone, detail: site(s.phone, "Found", "Not found on your homepage") },
    { id: "hours", label: "Hours on site", pass: s.hours, detail: site(s.hours, "Found", "Not found on your homepage") },
    { id: "listed", label: "On public maps", pass: !!self, detail: self ? "Listed on OpenStreetMap" : "Not found on OpenStreetMap" },
    {
      id: "listing_complete",
      label: "Map listing complete",
      pass: !!self && missing.length === 0,
      detail: !self ? "No listing to check" : missing.length ? `Missing ${missing.join(", ")}` : "Website, phone and hours listed",
    },
  ];
}

/** Runs the audit. Cached per domain for a day. Throws when the map services can't be reached (errors are not cached). */
export async function auditDomain(domain: string): Promise<ScanResult> {
  "use cache";
  cacheLife("days");

  const id = await readSiteIdentity(domain);
  const { self, point } = await locate(domain, id);
  const cat = categoryFor(self, id);
  const checks = grade(id, self);
  const score = checks.reduce((n, c) => n + (c.pass ? WEIGHTS[c.id] : 0), 0);

  const business: BusinessInfo = {
    name: self?.name ?? id.name,
    address: self?.address || id.address,
    category: self?.tags.cuisine && cat?.key === "amenity" ? `${catLabel({ key: "", value: self.tags.cuisine.split(";")[0].trim() })} restaurant` : cat ? catLabel(cat) : undefined,
    mapUrl: self ? osmUrl(self.id) : undefined,
    onMap: !!self,
    selfRating: id.selfRating,
  };

  const comp = point && cat ? await competitorsFor(point, cat, self, domain, business.name) : null;
  return {
    domain,
    scannedAt: new Date().toISOString(),
    status: comp ? "ok" : "no_location",
    siteRead: id.read,
    score,
    label: score >= 80 ? "Strong" : score >= 55 ? "Needs work" : "Weak",
    business,
    checks,
    competitors: comp?.list ?? [],
    competitorsFound: comp?.found ?? 0,
    radiusMi: comp?.radiusMi ?? 0,
  };
}

export function unavailableResult(domain: string): ScanResult {
  return {
    domain,
    scannedAt: new Date().toISOString(),
    status: "unavailable",
    siteRead: false,
    score: 0,
    label: "Unavailable",
    checks: [],
    competitors: [],
    competitorsFound: 0,
    radiusMi: 0,
  };
}

/** Never throws: returns an "unavailable" result when the scan can't run. */
export async function safeAudit(domain: string): Promise<ScanResult> {
  try {
    return await auditDomain(domain);
  } catch (e) {
    // Errors from inside the cached scope arrive redacted in production; the cause is logged where it happened.
    console.warn("[scan] audit failed for", domain, (e as Error).message);
    return unavailableResult(domain);
  }
}
