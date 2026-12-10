import { Aurora } from "@/components/motion/aurora";
import { Spotlight } from "@/components/motion/spotlight";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./breadcrumbs";

/** Interior page hero: breadcrumbs, eyebrow, single H1, answer-first paragraph. */
export function PageHero({
  crumbs, eyebrow, title, answer, children, center = true, updated,
}: { crumbs?: { name: string; path: string }[]; eyebrow?: string; title: React.ReactNode; answer?: React.ReactNode; children?: React.ReactNode; center?: boolean; updated?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      {/* Background layers fade out at the bottom so the hero melts into the next section. */}
      <div aria-hidden className="page-hero-bg absolute inset-0 -z-10">
        <Aurora />
        <div className="dot-grid absolute inset-0 opacity-60" />
        <Spotlight />
      </div>
      <div className={cn("container-site", center && "flex flex-col items-center text-center")}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="intro-pop eyebrow mb-4">{eyebrow}</p>}
        <h1 className="intro h1 max-w-4xl" style={{ "--d": 80 } as React.CSSProperties}>{title}</h1>
        {answer && <p className={cn("intro mt-6 text-lg text-text sm:text-xl", center ? "prose-width" : "max-w-3xl")} style={{ "--d": 250 } as React.CSSProperties}>{answer}</p>}
        {updated && <LastUpdated date={updated} className="mt-4" />}
        {children && <div className="intro-pop mt-10 flex w-full flex-col items-center" style={{ "--d": 400 } as React.CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}

export function LastUpdated({ date, className }: { date: string; className?: string }) {
  return (
    <p className={cn("text-sm text-muted", className)}>
      Last updated <time dateTime={date}>{new Date(date + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
    </p>
  );
}
