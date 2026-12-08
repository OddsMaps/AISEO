import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { FunnelProvider } from "@/components/funnel/funnel-context";
import { FunnelModal } from "@/components/funnel/funnel-modal";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-outfit", display: "swap" });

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1115" },
  ],
};

// Runs before paint: marks JS available (enables reveal start states) and applies the saved/system theme.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}try{if(!sessionStorage.getItem('aiseo-landing'))sessionStorage.setItem('aiseo-landing',location.pathname)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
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
