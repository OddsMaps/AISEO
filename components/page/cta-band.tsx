import { CTAButton } from "@/components/funnel/cta-button";
import { siteConfig } from "@/lib/config";

/** Compact inline CTA card for article bodies and page ends. */
export function CTABand({ source, title = "See what AI says about your business", body = "Get a free AI visibility review and a custom plan on a no-pressure strategy call." }: { source: string; title?: string; body?: string }) {
  return (
    <aside className="noise relative my-10 overflow-hidden rounded-[24px] border border-border bg-primary-soft p-6 sm:p-8">
      <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-[image:var(--gradient)] opacity-20 blur-3xl" />
      <p className="font-display text-2xl font-semibold text-ink">{title}</p>
      <p className="mt-2 max-w-xl text-text">{body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <CTAButton source={source} />
        <span className="text-xs text-muted">{siteConfig.trustLine}</span>
      </div>
    </aside>
  );
}
