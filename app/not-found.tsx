import { BrandStamp } from "@/components/layout/logo";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Aurora } from "@/components/motion/aurora";
import { HeroScanner } from "@/components/hero/hero-scanner";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative isolate flex flex-1 items-center overflow-hidden pb-20 pt-32">
        <Aurora />
        <div className="container-site flex flex-col items-center text-center">
          <BrandStamp size={72} className="mb-6" />
          <svg viewBox="0 0 200 120" className="mb-6 w-56" aria-hidden>
            <circle cx="60" cy="60" r="34" fill="none" stroke="var(--primary)" strokeWidth="10" opacity=".9" />
            <line x1="85" y1="85" x2="110" y2="110" stroke="var(--primary)" strokeWidth="10" strokeLinecap="round" />
            <text x="60" y="70" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--ink)">?</text>
            <circle cx="150" cy="40" r="10" fill="#4d4848" /><circle cx="172" cy="62" r="7" fill="#cccac7" /><circle cx="150" cy="84" r="9" fill="#f55200" />
          </svg>
          <p className="eyebrow mb-3">404</p>
          <h1 className="h2 max-w-2xl">This page isn&apos;t showing up in AI either</h1>
          <p className="prose-width mt-4 text-lg text-text">The page you&apos;re looking for doesn&apos;t exist. While you&apos;re here, see whether AI recommends your business.</p>
          <div className="mt-10 flex w-full justify-center"><HeroScanner source="404" /></div>
          <Link href="/" className="link-underline mt-4 text-primary">Back to the homepage</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
