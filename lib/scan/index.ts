import type { ScanResult } from "./types";

/**
 * Client entry point. Calls /api/scan, which currently uses the mock
 * scanner. Swap the implementation in app/api/scan/route.ts for a real one.
 */
export async function scanDomain(domain: string): Promise<ScanResult> {
  const res = await fetch("/api/scan", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ domain }),
  });
  if (!res.ok) throw new Error("Scan failed");
  return res.json();
}

export * from "./types";
export * from "./normalize";
