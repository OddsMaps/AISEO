import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import { mockScan } from "@/lib/scan/mock";
import { ScoreGauge } from "@/components/hero/score-gauge";
import { CTAButton } from "@/components/funnel/cta-button";
import { siteConfig } from "@/lib/config";

// Shareable result pages. noindex by default to avoid thin pages; shareable OG image per domain.
export function generateStaticParams() {
  return [{ domain: "example.com" }];
}

export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }): Promise<Metadata> {
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  return {
    title: `AI Visibility Report for ${domain}`,
    description: `See how ChatGPT, Gemini and Google AI see ${domain}. Run your own free AI visibility check with ${siteConfig.name}.`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/report/${domain}` },
  };
}

async function Report({ params }: { params: Promise<{ domain: string }> }) {
  await connection(); // render per request
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  if (!isValidDomain(domain)) notFound();
  const r = mockScan(domain);
  return (
    <div className="flex flex-col items-center text-center">
      <p className="eyebrow mb-3">AI visibility report</p>
      <h1 className="h2">{domain}</h1>
      <p className="mt-2 text-muted">{r.industry} · preview estimate</p>
      <div className="mt-8 rounded-[24px] border border-border bg-card p-8 shadow-e3"><ScoreGauge score={r.score} label={r.label} /></div>
      <p className="prose-width mt-8 text-lg text-text">Want the full picture for your business? Get a free AI visibility review with 100+ real buyer prompts.</p>
      <div className="mt-6"><CTAButton source="report-page" /></div>
    </div>
  );
}

export default function ReportPage({ params }: { params: Promise<{ domain: string }> }) {
  return (
    <div className="container-site pb-24 pt-32">
      <Suspense fallback={<div className="mx-auto h-96 max-w-md skeleton rounded-[24px]" />}>
        <Report params={params} />
      </Suspense>
    </div>
  );
}
