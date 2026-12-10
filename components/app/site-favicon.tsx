/** A client's site icon via the site's own favicon proxy (app/api/favicon). */
export function SiteFavicon({ domain, className = "size-6 rounded-md" }: { domain: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- proxied favicon, tiny
  return <img src={`/api/favicon?d=${encodeURIComponent(domain)}`} alt="" aria-hidden className={`${className} shrink-0 object-contain`} width={32} height={32} loading="lazy" />;
}
