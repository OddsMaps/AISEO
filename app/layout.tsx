import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { FunnelProvider } from "@/components/funnel/funnel-context";
import { FunnelModal } from "@/components/funnel/funnel-modal";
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
        </FunnelProvider>
      </body>
    </html>
  );
}
