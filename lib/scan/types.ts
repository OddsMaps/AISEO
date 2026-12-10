/**
 * Free scan result: a quick, real audit of a business's local presence and
 * the nearby businesses competing for the same customers. Site checks come
 * from the visitor's own homepage; places come from OpenStreetMap. Nothing
 * is simulated.
 */

export type ThreatLevel = "High" | "Medium" | "Low";

export type CheckId = "maps_link" | "schema" | "address" | "phone" | "hours" | "listed" | "listing_complete";

export interface ProfileCheck {
  id: CheckId;
  label: string;
  pass: boolean;
  detail: string;
}

export interface BusinessInfo {
  name: string;
  address?: string;
  /** Human label, e.g. "Dentist". */
  category?: string;
  /** OpenStreetMap listing URL, when the business is on the map. */
  mapUrl?: string;
  onMap: boolean;
  /** Rating the business publishes on its own site (schema.org AggregateRating). */
  selfRating?: { rating: number; count: number };
}

export interface Competitor {
  name: string;
  address: string;
  mapUrl: string;
  website?: string;
  distanceKm: number;
  threat: ThreatLevel;
  /** One plain sentence on why they are (or are not) a threat. */
  reason: string;
}

export interface ScanResult {
  domain: string;
  scannedAt: string;
  /**
   * ok: business placed on the map, competitors checked.
   * no_location: site checked, but the business could not be placed on a map.
   * unavailable: the scan could not run right now.
   */
  status: "ok" | "no_location" | "unavailable";
  /** Whether the homepage could be read. */
  siteRead: boolean;
  /** Local presence score 0-100, from the checks. */
  score: number;
  label: "Strong" | "Needs work" | "Weak" | "Unavailable";
  business?: BusinessInfo;
  checks: ProfileCheck[];
  /** Real nearby competitors in the same category, biggest threat first. */
  competitors: Competitor[];
  /** How many same-category businesses were found in the search radius. */
  competitorsFound: number;
  radiusMi: number;
}
