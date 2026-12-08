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
  title: "Free AI Visibility Checker: Does ChatGPT Recommend You?",
  description: "Free AI visibility checker. See in 30 seconds whether ChatGPT, Gemini, Perplexity and Google AI recommend your business, and who they name instead.",
  path,
});

const faqs: FAQ[] = [
  { q: "Is the AI visibility checker really free?", a: "Yes. The checker is free with no credit card. If you want the full report and a custom plan, you can book a free strategy call, with no obligation." },
  { q: "How do I check if ChatGPT recommends my business?", a: "Enter your website in the checker above. We estimate how visible your business is across ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews, and show which competitors are recommended instead." },
  { q: "How accurate is the score?", a: "The instant score is a preview estimate. Your full review runs 100+ real buyer prompts for your market across six AI engines, which gives a precise picture." },
  { q: "What does the AI Visibility Score mean?", a: "It's a 0–100 measure of how often AI engines mention or recommend your business for the questions your customers ask. Under 35 is low visibility; most businesses start between 15 and 55." },
];

export default function CheckerPage() {
  return (
    <>
      <JsonLd data={graph(softwareApp({ name: "AISEO Free AI Visibility Checker", description: "Free tool that checks whether ChatGPT, Gemini, Perplexity and Google AI recommend your business.", path, free: true }), faqPage(faqs))} />
      <PageHero crumbs={[{ name: "Free AI Visibility Checker", path }]} eyebrow="Free tool" title={<>Free AI visibility checker</>} answer="Find out in 30 seconds whether ChatGPT, Gemini, Perplexity and Google AI recommend your business, how you score, and which competitors they name instead. Free, no credit card.">
        <HeroScanner source="checker" />
      </PageHero>

      <div className="container-site max-w-3xl space-y-14 pb-16 text-[1.0625rem] text-text">
        <section aria-labelledby="how">
          <h2 id="how" className="h3 mb-3">How does the AI visibility checker work?</h2>
          <p className="mb-3 border-l-4 border-primary pl-4 text-lg text-ink">The checker reads your website, identifies your industry and market, and estimates how often AI engines mention your business for the questions your customers ask. It then shows your AI Visibility Score, a breakdown by engine, competitors AI names instead, and example prompts you&apos;re missing.</p>
          <p>Behind the scenes, AI visibility depends on how confidently each AI engine can identify your business and how trusted sources describe it. The checker gives you a quick snapshot. Your full review goes further, running more than a hundred real buyer prompts for your exact location across six engines, so you can see precisely where you win and lose.</p>
        </section>
        <section aria-labelledby="measured">
          <h2 id="measured" className="h3 mb-3">What does the checker measure?</h2>
          <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
            <li><strong className="text-ink">AI Visibility Score (0–100):</strong> one number summarizing how visible you are across AI engines.</li>
            <li><strong className="text-ink">Visibility by engine:</strong> separate scores for ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews.</li>
            <li><strong className="text-ink">Competitors recommended instead:</strong> the businesses AI names when it doesn&apos;t name you.</li>
            <li><strong className="text-ink">Prompts you&apos;re missing:</strong> real customer questions where you don&apos;t appear.</li>
          </ol>
        </section>
        <section aria-labelledby="engines">
          <h2 id="engines" className="h3 mb-3">Which AI engines does it check?</h2>
          <p className="mb-4">It covers the six AI assistants your customers are most likely to use:</p>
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
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">0–34</th><td className="px-4 py-3">Low visibility: AI rarely mentions you. Big opportunity.</td></tr>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">35–59</th><td className="px-4 py-3">Needs work: you appear for some prompts, competitors win most.</td></tr>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">60–79</th><td className="px-4 py-3">Strong: you&apos;re a regular recommendation in your market.</td></tr>
                <tr className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium text-ink">80–100</th><td className="px-4 py-3">Leader: AI consistently names you first.</td></tr>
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
