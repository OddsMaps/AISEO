/**
 * Free scan result: a quick, real audit of the business's Google Business
 * Profile and the nearby businesses competing for the same customers.
 * Every number here comes from Google Maps data. Nothing is simulated.
 */

export type ThreatLevel = "High" | "Medium" | "Low";

export interface ProfileCheck {
  id: "found" | "rating" | "reviews" | "website" | "phone" | "hours" | "photos";
  label: string;
  pass: boolean;
  detail: string;
}

export interface BusinessProfile {
  name: string;
  address: string;
  category: string;
  mapsUrl?: string;
  rating: number | null;
  reviews: number;
  /** Google returns at most 10 photo references, so 10 means "10 or more". */
  photos: number;
  hasPhone: boolean;
  hasHours: boolean;
  websiteLinked: boolean;
}

export interface Competitor {
  name: string;
  address: string;
  mapsUrl?: string;
  rating: number | null;
  reviews: number;
  distanceKm: number;
  threat: ThreatLevel;
  /** One plain sentence on why they are (or are not) a threat. */
  reason: string;
}

export interface ScanResult {
  domain: string;
  scannedAt: string;
  /**
   * ok: profile found and audited.
   * no_profile: no Google Business Profile could be linked to the website.
   * unavailable: the lookup could not run right now (no key, quota reached).
   */
  status: "ok" | "no_profile" | "unavailable";
  /** Profile strength 0-100, from the checks below. 0 when no profile. */
  score: number;
  label: "Strong" | "Needs work" | "Weak" | "Not found" | "Unavailable";
  business?: BusinessProfile;
  checks: ProfileCheck[];
  /** Real nearby competitors, biggest threat first. */
  competitors: Competitor[];
  /** How many same-category businesses were found nearby. */
  competitorsFound: number;
}
