import type { Metadata } from "next";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { PageHero } from "@/components/page/page-hero";
import { FAQSection } from "@/components/sections/faq-section";
import { RelatedLinks } from "@/components/page/related-links";
import { JsonLd } from "@/components/seo/json-ld";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { engines } from "@/lib/config";
import type { FAQ } from "@/lib/content/faqs";
import { faqPage, graph, softwareApp } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/free-ai-visibility-checker";
export const metadata: Metadata = pageMetadata({
  title: "Free AI Visibility Checker: Does AI Recommend You?",
  description: "Free AI visibility checker. In 30 seconds, see how your Google profile signals score and which nearby competitors are the biggest threat to your business.",
  path,
});

const faqs: FAQ[] = [
  { q: "Is the AI visibility checker really free?", a: "Yes. The checker is free with no credit card. If you want the full report and a custom plan, you can book a free strategy call, with no obligation." },
  { q: "What does the free checker look at?", a: "It reads your homepage for the local signals Google and AI assistants rely on (a link to your Google Maps listing, business schema, address, phone and hours), finds you on the public map, and lists the real businesses in your category nearby, ranked by how big a threat they are." },
  { q: "Is the data real?", a: "Yes. Every check comes from your live homepage and from OpenStreetMap, and every competitor is a real business near you. Nothing is simulated. Your full review adds Google ratings, reviews and 100+ real buyer prompts across six AI engines." },
  { q: "What does the Local Presence Score mean?", a: "It's a 0 to 100 measure of how clearly Google and AI can identify your business, where it is and what it does. Under 55 means important signals are missing." },
];

export default function CheckerPage() {
  return (
    <>
      <JsonLd data={graph(softwareApp({ name: "ROAR Free AI Visibility Checker", description: "Free tool that scores the local signals Google and AI rely on and shows your biggest nearby competitors.", path, free: true }), faqPage(faqs))} />
      <PageHero crumbs={[{ name: "Free AI Visibility Checker", path }]} eyebrow="Free tool" title={<>Free AI visibility checker</>} answer="In 30 seconds, see whether Google and AI can clearly find your business, and which real competitors near you are the biggest threat. Free, no credit card.">
        <HeroScanner source="checker" />
      </PageHero>

      <div className="container-site max-w-3xl space-y-14 pb-16 text-[1.0625rem] text-text">
        <section aria-labelledby="how">
          <h2 id="how" className="h3 mb-3">How does the AI visibility checker work?</h2>
          <p className="mb-3 border-l-4 border-primary pl-4 text-lg text-ink">The checker reads your homepage for the local signals Google and AI assistants rely on, finds your business on the public map, then looks up the real businesses in your category nearby and ranks who is the biggest threat.</p>
          <p>Behind the scenes, AI visibility depends on how confidently each AI engine can identify your business and how trusted sources describe it. The checker gives you a quick, real snapshot. Your full review goes further, running more than a hundred real buyer prompts for your exact location across six engines, so you can see precisely where you win and lose.</p>
        </section>
        <section aria-labelledby="measured">
          <h2 id="measured" className="h3 mb-3">What does the checker measure?</h2>
          <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
            <li><strong className="text-ink">Local Presence Score (0 to 100):</strong> one number for how clearly Google and AI can identify your business.</li>
            <li><strong className="text-ink">Google profile signals:</strong> a link to your Google Maps listing, business schema, address, phone and hours on your site.</li>
            <li><strong className="text-ink">Public map listing:</strong> whether you are on the map, and whether your listing has a website, phone and hours.</li>
            <li><strong className="text-ink">Your real competition:</strong> nearby businesses in your exact category, ranked by threat.</li>
          </ol>
        </section>
        <section aria-labelledby="engines">
          <h2 id="engines" className="h3 mb-3">Which AI engines does the full review cover?</h2>
          <p className="mb-4">Your free strategy call includes a full review across the six AI assistants your customers are most likely to use:</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{engines.map((e) => <li key={e} className="flex items-center gap-2 rounded-[12px] border border-border bg-card px-3 py-2 text-ink"><EngineGlyph engine={e} className="size-4" />{e}</li>)}</ul>
        </section>
        <section aria-labelledby="why">
          <h2 id="why" className="h3 mb-3">Why should you check your AI visibility?</h2>
          <p className="mb-3 border-l-4 border-primary pl-4 text-lg text-ink">AI assistants answer with a short list of two or three businesses. If you&apos;re not on it, customers asking AI for a recommendation won&apos;t hear about you at all, even if you rank well on Google.</p>
          <p>Many business owners are surprised to learn that AI engines confidently recommend competitors they&apos;ve never considered a threat. The good news is that AI visibility can be improved: by fixing inconsistent business information, publishing content that answers customer questions directly, and building reviews and mentions on the sources AI trusts. Checking your score is the first step.</p>
        </section>
        <section aria-labelledby="scores">
          <h2 id="scores" className="h3 mb-3">How to read your score</h2>
          <div className="overflow-x-auto rounded-[16px] border border-border">
            <table className="w-full text-sm">
              <thead className="bg-surface text-left"><tr><th scope="col" className="px-4 py-3 font-semibold text-ink">Score</th><th scope="col" className="px-4 py-3 font-semibold text-ink">What it means</th></tr></thead>
              <tbody>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">0 to 54</th><td className="px-4 py-3">Weak: key signals are missing, so Google and AI have to guess about you.</td></tr>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">55 to 79</th><td className="px-4 py-3">Needs work: the basics are there, but gaps let competitors win.</td></tr>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">80 to 100</th><td className="px-4 py-3">Strong: Google and AI can clearly identify you. Next step is reviews and AI answers.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section aria-labelledby="next">
          <h2 id="next" className="h3 mb-3">What to do after you check</h2>
          <p>If your score is lower than you&apos;d like, book a free strategy call. We&apos;ll walk through your full report, show you exactly what competitors are doing differently, and map out a plan to get your business recommended. You can also read <a href="/ai-search-visibility" className="font-medium text-primary hover:underline">our complete guide to AI search visibility</a> to start on your own.</p>
        </section>
      </div>
      <FAQSection faqs={faqs} title="AI visibility checker FAQ" />
      <div className="pt-16" />
      <RelatedLinks links={[{ title: "How ChatGPT chooses businesses", href: "/guides/how-chatgpt-chooses-businesses" }, { title: "AI Visibility Tracker", href: "/features/ai-visibility-tracker" }, { title: "How to rank in ChatGPT", href: "/blog/how-to-rank-in-chatgpt" }]} />
    </>
  );
}
