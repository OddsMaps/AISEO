// Served at /{INDEXNOW_KEY}.txt via a rewrite in next.config.ts.
export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "content-type": "text/plain" } });
}
