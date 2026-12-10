import type { NextConfig } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://roarvisibility.com";
const canonicalHost = new URL(siteUrl).host;
const altHost = canonicalHost.startsWith("www.") ? canonicalHost.slice(4) : `www.${canonicalHost}`;
// Client dashboard host: app.roarvisibility.com serves the /dashboard routes at its root.
const appHost = `app.${canonicalHost.replace(/^www\./, "")}`;
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? `https://${appHost}`;
// Any app.* host (app.roarvisibility.com, app.localhost:3000 in dev).
const appHostMatch = "app\\..+";
// Paths the app host serves as-is: framework files, APIs, auth screens, and any file with an extension.
const appPassthrough = "(?!_next|api|auth|login|signup|dashboard)(?!.*\\.[a-z0-9]+$)";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://*.posthog.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google.com https://*.gstatic.com https://*.google-analytics.com https://*.googletagmanager.com https://icons.duckduckgo.com https://www.facebook.com",
  "font-src 'self'",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.posthog.com https://www.facebook.com",
  "frame-src https://cal.com https://*.cal.com https://calendly.com https://*.calendly.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: false, // one convention: no trailing slash
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // One host: 301 the alternate (www / non-www) host to the canonical one.
    return [
      { source: "/:path*", has: [{ type: "host", value: altHost }], destination: `${siteUrl}/:path*`, permanent: true },
      // The dashboard lives on its own subdomain in production.
      { source: "/dashboard", has: [{ type: "host", value: canonicalHost }], destination: appUrl, permanent: false },
      { source: "/dashboard/:path*", has: [{ type: "host", value: canonicalHost }], destination: `${appUrl}/:path*`, permanent: false },
      // Placeholder person bylines were replaced by the team byline.
      { source: "/authors/founder", destination: "/authors/roar-team", permanent: true },
      { source: "/authors/head-of-strategy", destination: "/authors/roar-team", permanent: true },
      // Case study stories moved from /results to their own library.
      { source: "/results/:slug", destination: "/case-studies/:slug", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: appHostMatch }], destination: "/dashboard" },
        { source: `/:path(${appPassthrough}.+)`, has: [{ type: "host", value: appHostMatch }], destination: "/dashboard/:path" },
      ],
      afterFiles: [
        { source: "/blog/:slug.md", destination: "/md/blog/:slug" },
        { source: "/guides/:slug.md", destination: "/md/guides/:slug" },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      { source: "/md/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/dashboard/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/:path*", has: [{ type: "host", value: appHostMatch }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
