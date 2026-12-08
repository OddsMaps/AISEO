import Link from "next/link";
import { siteConfig } from "@/lib/config";

/** Wordmark with a small four-dot accent mark (not arranged like any existing logo). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 rounded-md ${className}`} aria-label={`${siteConfig.name} home`}>
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <circle cx="7" cy="7" r="3.2" fill="#1a73e8" />
        <circle cx="17" cy="7" r="3.2" fill="#8e44ef" opacity=".9" />
        <circle cx="7" cy="17" r="3.2" fill="#34a853" />
        <circle cx="17" cy="17" r="3.2" fill="#fbbc04" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight text-ink">{siteConfig.name}</span>
    </Link>
  );
}
