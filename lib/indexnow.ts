/**
 * IndexNow key. It is public by design: search engines verify ownership by fetching
 * /{key}.txt, which is served from public/. Override with INDEXNOW_KEY if you rotate it
 * (and add the matching public/<key>.txt file).
 */
export const INDEXNOW_KEY = process.env.INDEXNOW_KEY ?? "8d0411a3738f2f3067c4d3a7af666d23";
