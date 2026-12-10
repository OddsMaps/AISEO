import { cacheLife } from "next/cache";
import { findBusiness, nearbySameType, textNearby, type Place } from "./places";
import { readSiteIdentity } from "./site";
import type { BusinessProfile, Competitor, ProfileCheck, ScanResult, ThreatLevel } from "./types";

/**
 * The free audit. Finds the Google Business Profile linked to a website,
 * grades it on seven simple checks, then finds the real businesses in the
 * same Google category nearby and ranks who threatens it most.
 */

const GENERIC_TYPES = new Set(["point_of_interest", "establishment", "store", "service", "health", "finance", "food"]);
/** Customers travel further for these, so look wider. */
const WIDE_TYPES = new Set(["car_dealer", "plastic_surgeon", "hospital", "university", "furniture_store", "rv_dealer", "boat_dealer", "motorcycle_dealer"]);

const host = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\d*\./, "");
  } catch {
    return "";
  }
};
const sameSite = (a: string, b: string) => !!a && !!b && (a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`));
const squash = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

function nameMatches(place: Place, names: string[]): boolean {
  const p = squash(place.displayName?.text ?? "");
  if (p.length < 4) return false;
  return names.some((n) => {
    const q = squash(n);
    return q.length >= 4 && (p.includes(q) || q.includes(p));
  });
}

function km(a: Place["location"], b: Place["location"]): number {
  if (!a || !b) return 0;
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Pick the profile whose website is this domain; else a confident name match with no website on it. */
function pick(places: Place[], domain: string, names: string[]): { place: Place; websiteLinked: boolean } | null {
  const byWebsite = places.find((p) => sameSite(host(p.websiteUri), domain));
  if (byWebsite) return { place: byWebsite, websiteLinked: true };
  const byName = places.find((p) => !p.websiteUri && nameMatches(p, names));
  return byName ? { place: byName, websiteLinked: false } : null;
}

async function locate(domain: string) {
  const id = await readSiteIdentity(domain);
  const names = [id.name, ...id.altNames];
  const first = await findBusiness(id.city ? `${id.name} ${id.city}` : id.name);
  const hit = pick(first, domain, names);
  if (hit) return hit;
  // Google often finds a business by its web address alone.
  const second = await findBusiness(domain);
  return pick(second, domain, names);
}

function categoryOf(p: Place): string | undefined {
  if (p.primaryType && !GENERIC_TYPES.has(p.primaryType)) return p.primaryType;
  return p.types?.find((t) => !GENERIC_TYPES.has(t));
}

/** Review volume matters most, rating amplifies it. 0 reviews = no pull. */
const strength = (rating: number | null | undefined, reviews: number) => Math.log10(reviews + 1) * ((rating ?? 0) / 5) ** 2;

const fmtKm = (d: number) => {
  const mi = d * 0.621371;
  return mi < 0.2 ? "right next to you" : `${mi < 10 ? mi.toFixed(1) : Math.round(mi)} mi away`;
};

function judge(self: BusinessProfile, c: Place, distanceKm: number, radiusKm: number): Competitor & { score: number } {
  const rating = c.rating ?? null;
  const reviews = c.userRatingCount ?? 0;
  const proximity = 0.6 + 0.4 * Math.max(0, 1 - distanceKm / radiusKm);
  const score = strength(rating, reviews) * proximity;
  const mine = Math.max(strength(self.rating, self.reviews), 0.15);
  const ratio = score / mine;

  let threat: ThreatLevel = ratio >= 1.15 ? "High" : ratio >= 0.7 ? "Medium" : "Low";
  if (reviews < 10) threat = "Low";

  const moreReviews = reviews > self.reviews;
  const higherRating = (rating ?? 0) > (self.rating ?? 0);
  const where = fmtKm(distanceKm);
  const r = rating?.toFixed(1) ?? "no";
  let reason: string;
  if (moreReviews && higherRating) reason = `More reviews (${reviews.toLocaleString("en-US")} vs ${self.reviews.toLocaleString("en-US")}) and a higher rating (${r} vs ${self.rating?.toFixed(1) ?? "none"}), ${where}.`;
  else if (moreReviews) {
    const x = self.reviews > 0 ? reviews / self.reviews : 0;
    reason = x >= 2 ? `${x.toFixed(x >= 10 ? 0 : 1)}x your reviews (${reviews.toLocaleString("en-US")}), ${where}.` : `More reviews (${reviews.toLocaleString("en-US")} vs ${self.reviews.toLocaleString("en-US")}), ${where}.`;
  } else if (higherRating) reason = `Rated higher (${r} vs ${self.rating?.toFixed(1) ?? "none"}) with ${reviews.toLocaleString("en-US")} reviews, ${where}.`;
  else reason = `Fewer reviews and a lower or equal rating than you, ${where}.`;

  return {
    name: c.displayName?.text ?? "Unnamed business",
    address: c.formattedAddress ?? "",
    mapsUrl: c.googleMapsUri,
    rating,
    reviews,
    distanceKm: Math.round(distanceKm * 10) / 10,
    threat,
    reason,
    score,
  };
}

async function competitorsFor(self: Place, profile: BusinessProfile, domain: string) {
  const type = categoryOf(self);
  if (!type || !self.location) return { list: [] as Competitor[], found: 0 };
  const radiusKm = WIDE_TYPES.has(type) ? 25 : 8;
  const circle = { center: self.location, radius: radiusKm * 1000 };

  let pool = await nearbySameType(type, circle);
  if (pool.length === 0 && profile.category) {
    const loose = await textNearby(profile.category, circle);
    const same = loose.filter((p) => p.primaryType === self.primaryType);
    pool = same.length ? same : loose;
  }

  const myName = squash(profile.name);
  const rivals = pool.filter(
    (p) =>
      p.id !== self.id &&
      p.businessStatus !== "CLOSED_PERMANENTLY" &&
      p.businessStatus !== "CLOSED_TEMPORARILY" &&
      !sameSite(host(p.websiteUri), domain) && // other locations of the same business are not rivals
      squash(p.displayName?.text ?? "") !== myName,
  );

  const judged = rivals
    .map((p) => judge(profile, p, km(self.location, p.location), radiusKm))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ score, ...c }) => (void score, c));
  return { list: judged, found: rivals.length };
}

function median(xs: number[]): number {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const WEIGHTS: Record<ProfileCheck["id"], number> = { found: 20, rating: 20, reviews: 20, website: 10, phone: 10, hours: 10, photos: 10 };

function grade(b: BusinessProfile, rivals: Competitor[]): ProfileCheck[] {
  const rated = rivals.filter((c) => c.rating != null);
  const avgRating = rated.length ? rated.reduce((n, c) => n + (c.rating ?? 0), 0) / rated.length : null;
  const medReviews = median(rivals.map((c) => c.reviews));
  const reviewBar = rivals.length ? Math.max(medReviews, 10) : 50;
  const n = (x: number) => Math.round(x).toLocaleString("en-US");

  return [
    { id: "found", label: "Google Business Profile", pass: true, detail: `Found: ${b.name}` },
    {
      id: "rating",
      label: "Star rating",
      pass: (b.rating ?? 0) >= 4.5,
      detail: b.rating == null ? "No rating yet" : `${b.rating.toFixed(1)} stars${avgRating != null ? `, top rivals average ${avgRating.toFixed(1)}` : ""}`,
    },
    {
      id: "reviews",
      label: "Review count",
      pass: b.reviews >= reviewBar,
      detail: rivals.length ? `${n(b.reviews)} reviews vs ${n(medReviews)} for your top rivals` : `${n(b.reviews)} reviews`,
    },
    { id: "website", label: "Website on profile", pass: b.websiteLinked, detail: b.websiteLinked ? "Linked to this site" : "Profile does not link to this site" },
    { id: "phone", label: "Phone number", pass: b.hasPhone, detail: b.hasPhone ? "Listed" : "Missing" },
    { id: "hours", label: "Opening hours", pass: b.hasHours, detail: b.hasHours ? "Listed" : "Missing" },
    { id: "photos", label: "Photos", pass: b.photos >= 10, detail: b.photos >= 10 ? "10 or more" : `Only ${b.photos}` },
  ];
}

/** Runs the audit. Cached per domain for a day; throws PlacesUnavailable (not cached) when Google can't be reached. */
export async function auditDomain(domain: string): Promise<ScanResult> {
  "use cache";
  cacheLife("days");

  const scannedAt = new Date().toISOString();
  const hit = await locate(domain);
  if (!hit) {
    return {
      domain,
      scannedAt,
      status: "no_profile",
      score: 0,
      label: "Not found",
      checks: [{ id: "found", label: "Google Business Profile", pass: false, detail: "No profile links to this website" }],
      competitors: [],
      competitorsFound: 0,
    };
  }

  const p = hit.place;
  const business: BusinessProfile = {
    name: p.displayName?.text ?? domain,
    address: p.formattedAddress ?? "",
    category: p.primaryTypeDisplayName?.text ?? "",
    mapsUrl: p.googleMapsUri,
    rating: p.rating ?? null,
    reviews: p.userRatingCount ?? 0,
    photos: p.photos?.length ?? 0,
    hasPhone: !!p.nationalPhoneNumber,
    hasHours: !!p.regularOpeningHours,
    websiteLinked: hit.websiteLinked,
  };

  const { list, found } = await competitorsFor(p, business, domain);
  const checks = grade(business, list);
  const score = checks.reduce((s, c) => s + (c.pass ? WEIGHTS[c.id] : 0), 0);
  return {
    domain,
    scannedAt,
    status: "ok",
    score,
    label: score >= 80 ? "Strong" : score >= 55 ? "Needs work" : "Weak",
    business,
    checks,
    competitors: list,
    competitorsFound: found,
  };
}

export function unavailableResult(domain: string): ScanResult {
  return {
    domain,
    scannedAt: new Date().toISOString(),
    status: "unavailable",
    score: 0,
    label: "Unavailable",
    checks: [],
    competitors: [],
    competitorsFound: 0,
  };
}

/** Never throws: returns an "unavailable" result when Google can't be reached. */
export async function safeAudit(domain: string): Promise<ScanResult> {
  if (!process.env.GOOGLE_PLACES_API_KEY) return unavailableResult(domain);
  try {
    return await auditDomain(domain);
  } catch (e) {
    // Errors from inside the cached scope arrive redacted in production; the real cause is logged there.
    console.warn("[scan] audit failed for", domain, (e as Error).message);
    return unavailableResult(domain);
  }
}
