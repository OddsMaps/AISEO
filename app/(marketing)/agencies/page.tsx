import type { Metadata } from "next";
import { LayoutDashboard, FileText, Handshake, Wrench } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { AgencyForm } from "@/components/funnel/agency-form";
import { FAQSection } from "@/components/sections/faq-section";
import { TiltCard } from "@/components/motion/tilt-card";
import { JsonLd } from "@/components/seo/json-ld";
import { agencyFaqs } from "@/lib/content/agencies";
import { faqPage, graph, service } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "White-Label AI Visibility for Agencies",
  description: "Sell AI search visibility under your brand. White-label dashboard, reports and fulfillment handled by AISEO. Apply to become an agency partner.",
  path: "/agencies",
});

const GETS = [
  { icon: LayoutDashboard, title: "White-label dashboard", body: "Your logo, your colors, your domain. Clients log in to your brand." },
  { icon: FileText, title: "White-label reports", body: "Monthly reports your clients actually read, branded as yours." },
  { icon: Wrench, title: "Fulfillment handled", body: "Audits, content, citations and optimization delivered by our team." },
  { icon: Handshake, title: "Partner enablement", body: "Sales decks, demo access and a partner manager to help you close." },
];
const STEPS = ["Apply and meet your partner manager", "Get demo access and sales materials", "Sell AI visibility under your brand", "We deliver, you own the relationship"];

export default function AgenciesPage() {
  return (
    <>
      <JsonLd data={graph(service({ name: "White-label AI visibility for agencies", description: "AISEO's Agency Partner program lets agencies sell AI search visibility under their own brand.", path: "/agencies", audience: "Marketing agencies" }), faqPage(agencyFaqs))} />
      <PageHero crumbs={[{ name: "Agencies", path: "/agencies" }]} eyebrow="Agency Partner program" title={<>Sell AI visibility <span className="text-gradient">under your brand</span></>} answer="Your clients are asking about ChatGPT and AI search. Offer them a proven AI visibility service with your logo on it, while our team handles the fulfillment." />
      <section className="section pt-0" aria-labelledby="how-agency">
        <div className="container-site">
          <h2 id="how-agency" className="h2 mb-10 text-center" data-reveal>How the partnership works</h2>
          <ol className="grid gap-4 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s} className="rounded-[20px] border border-border bg-card p-5 shadow-e1" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <span className="grid size-9 place-items-center rounded-full bg-primary font-semibold text-on-primary">{i + 1}</span>
                <p className="mt-3 font-medium text-ink">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section bg-surface" aria-labelledby="gets">
        <div className="container-site">
          <h2 id="gets" className="h2 mb-10 text-center" data-reveal>What partners get</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GETS.map((g, i) => (
              <li key={g.title} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <TiltCard className="h-full rounded-[20px] border border-border bg-card p-6 shadow-e1">
                  <span className="grid size-10 place-items-center rounded-[10px] bg-primary-soft text-primary"><g.icon className="size-5" strokeWidth={1.75} /></span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="mt-2 text-text">{g.body}</p>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="apply-agency" id="apply">
        <div className="container-site max-w-4xl">
          <h2 id="apply-agency" className="h2 mb-3 text-center">Apply to become a partner</h2>
          <p className="mb-10 text-center text-lg text-text">Takes about 60 seconds. We reply within one business day.</p>
          <AgencyForm />
        </div>
      </section>
      <FAQSection faqs={agencyFaqs} title="Agency partner FAQ" />
    </>
  );
}
