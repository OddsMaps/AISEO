import { CountUp } from "@/components/motion/count-up";
import { clientLogos, trustStats } from "@/lib/content/home";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";

export function TrustStrip() {
  return (
    <section aria-labelledby="trust-title" className="forest panel-bottom py-14">
      <PauseOffscreen />
      <div className="container-site">
        <h2 id="trust-title" className="mb-8 text-center font-sans text-sm font-medium text-muted">
          Trusted by forward-thinking businesses
        </h2>
        {/* TODO: replace text wordmarks with real client logos */}
        <div className="marquee overflow-hidden">
          <ul className="marquee-track gap-14">
            {[...clientLogos, ...clientLogos].map((l, i) => (
              <li
                key={i}
                aria-hidden={i >= clientLogos.length || undefined}
                className="whitespace-nowrap font-display text-xl font-semibold text-muted/70 grayscale transition-colors duration-300 hover:text-ink"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
        <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {trustStats.map((s) => (
            <div key={s.label} data-reveal>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-ink">
                <CountUp to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
              </dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
