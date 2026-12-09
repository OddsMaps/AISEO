import { shiftStats } from "@/lib/content/home";
import { CTAButton } from "@/components/funnel/cta-button";
import { MockChat } from "./mock-chat";

export function TheShift() {
  return (
    <section className="section" aria-labelledby="shift-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="eyebrow mb-4">The shift</p>
          <h2 id="shift-title" className="h2">
            Search changed. <span className="text-gradient">Your customers now ask AI.</span>
          </h2>
          <p className="prose-width mt-4 text-lg text-text">
            Instead of ten blue links, AI gives one answer that names a few businesses. If you&apos;re not one of them, you don&apos;t get the call.
          </p>
          <dl className="mt-8 space-y-5">
            {shiftStats.map((s) => (
              <div key={s.label} className="flex gap-4">
                <dt className="w-20 shrink-0 font-display text-2xl font-bold text-primary tabular">{s.value}</dt>
                <dd className="text-text">
                  {s.label}
                  {!s.source.startsWith("TODO") && <span className="mt-0.5 block text-xs text-muted">Source: {s.source}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <CTAButton source="the-shift" />
          </div>
        </div>
        <div data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
          <MockChat
            script={{
              question: "Who's the best medspa in Scottsdale for Botox?",
              answerIntro: "Here are three highly rated options in Scottsdale for Botox:",
              picks: [
                { name: "Radiance Aesthetics", why: "praised for natural results" },
                { name: "Luxe Skin Studio", why: "board-certified injectors" },
                { name: "Desert Glow Medspa", why: "strong reviews and fair pricing" },
              ],
            }}
          />
        </div>
      </div>
    </section>
  );
}
