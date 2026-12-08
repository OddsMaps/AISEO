import type { Metadata } from "next";
import { CheckSquare, ListChecks, PlayCircle, Search, Swords, Map } from "lucide-react";
import { BookedHeader } from "./booked-header";

export const metadata: Metadata = {
  title: "You're Booked: Your AI Visibility Strategy Call",
  description: "Your strategy call is confirmed. Here's what happens next and how to get the most out of it.",
  robots: { index: false, follow: true },
};

const CALL_STEPS = [
  { icon: Search, title: "We review your AI visibility live", body: "We'll show how ChatGPT, Gemini, Perplexity and Google AI talk about your business today." },
  { icon: Swords, title: "We show what competitors are doing", body: "See who gets recommended instead, and the signals AI is using to choose them." },
  { icon: Map, title: "We map out your custom plan", body: "Leave with clear next steps, whether you work with us or not." },
];
const PREP = ["List your top 3 competitors", "Have your main services and locations handy", "Bring any decision-makers to the call"];

export default function BookedPage() {
  return (
    <div className="container-site max-w-4xl pb-24">
      <BookedHeader />

      <section aria-labelledby="call-steps" className="mt-14">
        <h2 id="call-steps" className="h3 mb-6">What happens on the call</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {CALL_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-[20px] border border-border bg-card p-5 shadow-e1">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-[10px] bg-primary-soft text-primary">
                  <s.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="tabular text-sm font-medium text-muted">Step {i + 1}</span>
              </div>
              <h3 className="mb-1 font-sans text-base font-semibold text-ink">{s.title}</h3>
              <p className="text-sm text-text">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="prep" className="rounded-[20px] border border-border bg-surface p-6">
          <h2 id="prep" className="mb-4 flex items-center gap-2 font-sans text-base font-semibold text-ink">
            <ListChecks className="size-5 text-primary" /> To get the most out of the call
          </h2>
          <ul className="space-y-3">
            {PREP.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-text">
                <CheckSquare className="mt-0.5 size-5 shrink-0 text-green-text" /> {p}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="video" className="rounded-[20px] border border-border bg-card p-6">
          <h2 id="video" className="mb-4 font-sans text-base font-semibold text-ink">Watch this before our call</h2>
          {/* TODO: replace with a real 60–90s video */}
          <div className="grid aspect-video place-items-center rounded-[14px] bg-[image:var(--gradient)] text-white">
            <span className="flex flex-col items-center gap-2 text-sm">
              <PlayCircle className="size-12" strokeWidth={1.5} /> 90-second video coming soon
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
