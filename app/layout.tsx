import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { FunnelProvider } from "@/components/funnel/funnel-context";
import { FunnelModal } from "@/components/funnel/funnel-modal";
import { AiReferralTracker } from "@/components/analytics/ai-referral-tracker";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `Get Recommended by ChatGPT & AI Search | ${siteConfig.name}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.definition,
  applicationName: siteConfig.name,
  alternates: { types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${siteConfig.name} Blog` }] } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Runs before paint: marks JS available (enables reveal start states) and applies dark mode only if the visitor chose it (light is the default).
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark')d.classList.add('dark')}catch(e){}try{if(!sessionStorage.getItem('aiseo-landing'))sessionStorage.setItem('aiseo-landing',location.pathname)}catch(e){}})()`;

// Google tag for the ROAR Analytics property (Roar Labs account). Override with NEXT_PUBLIC_GOOGLE_TAG_ID.
const googleTagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "GTM-P4VPKKNX";
const googleTagInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <FunnelProvider>
          {children}
          <FunnelModal />
          <RevealObserver />
          <AiReferralTracker />
        </FunnelProvider>
        {googleTagId ? (
          <>
            <Script id="google-tag-init" strategy="lazyOnload">{googleTagInit}</Script>
            <Script id="google-tag" strategy="lazyOnload" src={`https://www.googletagmanager.com/gtm.js?id=${googleTagId}`} />
          </>
        ) : null}
      </body>
    </html>
  );
}
