"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { mainNav, type NavItem } from "@/lib/content/nav";
import { useFunnel } from "@/components/funnel/funnel-context";
import { engines, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { Glyph } from "@/components/ui/glyph";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function Navbar({ minimal = false }: { minimal?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const { open } = useFunnel();
  // The home hero is a dark stage: keep the bar in ink tones until the visitor scrolls.
  const onDark = pathname === "/" && overHero;

  useEffect(() => {
    // Scroll state via observers: no layout reads inside the scroll handler.
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const dark = Array.from(document.querySelectorAll(".hero-dark, .hero-dark + .forest"));
    const seen = new Set<Element>();
    let io: IntersectionObserver | undefined;
    if (dark.length) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) seen.add(e.target);
            else seen.delete(e.target);
          }
          setOverHero(seen.size > 0);
        },
        { rootMargin: "-90px 0px 0px 0px" },
      );
      dark.forEach((el) => io!.observe(el));
    } else raf = requestAnimationFrame(() => setOverHero(false));
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      io?.disconnect();
    };
  }, [pathname]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close menus after navigation
  useEffect(() => setOpenMenu(null), [pathname]);

  // 120ms hover-intent delay
  const enter = (t: string) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenMenu(t), 120);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        onDark && "forest-nav",
        "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[padding] duration-500 ease-standard sm:px-5",
        scrolled ? "sm:pt-3" : "sm:pt-5",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:shadow-e2">
        Skip to content
      </a>
      <nav aria-label="Main" data-scrolled={scrolled || undefined} className="nav-island mx-auto flex h-[60px] items-center gap-4 pl-5 pr-2 lg:gap-6 lg:pl-6">
        <Logo height={24} className="nav-logo" />
        {!minimal && (
          <ul className="nav-track relative mx-auto hidden items-center gap-0.5 p-1 lg:flex" onMouseLeave={() => setHover(null)}>
            {mainNav.map((item) => (
              <li key={item.title} className={"items" in item && (item.items.length > 4 || item.title === "Industries") ? undefined : "relative"} onMouseEnter={() => ("items" in item ? enter(item.title) : setOpenMenu(null))} onMouseLeave={leave}>
                {"items" in item ? (
                  <button
                    type="button"
                    aria-expanded={openMenu === item.title}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu((m) => (m === item.title ? null : item.title))}
                    onMouseEnter={() => setHover(item.title)}
                    onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
                    className="relative inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[14px] font-medium text-text transition-colors hover:text-ink"
                  >
                    {hover === item.title && <motion.span layoutId="nav-pill" className="nav-pill absolute inset-0 -z-10 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                    {item.title}
                    <ChevronDown className={cn("size-4 transition-transform duration-200", openMenu === item.title && "rotate-180")} />
                  </button>
                ) : (
                  <Link href={item.href} onMouseEnter={() => setHover(item.title)} className="relative inline-flex h-9 items-center rounded-full px-3.5 text-[14px] font-medium text-text transition-colors hover:text-ink">
                    {hover === item.title && <motion.span layoutId="nav-pill" className="nav-pill absolute inset-0 -z-10 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                    {item.title}
                  </Link>
                )}
                {"items" in item && (
                  <AnimatePresence>
                    {openMenu === item.title && <MegaMenu title={item.title} items={item.items} onPick={() => setOpenMenu(null)} />}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        )}
        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          {!minimal && <ThemeToggle />}
          {!minimal && (
            <Link href="/login" className="hidden h-10 items-center rounded-full px-4 text-[14px] font-medium text-ink transition-colors hover:bg-ink/5 md:inline-flex">
              Log in
            </Link>
          )}
          <button type="button" onClick={() => open({ sourceSection: "navbar" })} className="nav-cta group hidden sm:inline-flex">
            <span className="relative z-10">{siteConfig.cta.short}</span>
            <span aria-hidden className="relative z-10 grid size-6 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45">
              <ArrowRight className="size-3.5" />
            </span>
          </button>
          {!minimal && <MobileNav />}
        </div>
      </nav>
    </header>
  );
}

function MegaMenu({ title, items, onPick }: { title: string; items: readonly NavItem[]; onPick: () => void }) {
  const wide = items.length > 4 || title === "Industries";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
    >
      <div className={cn("mega-panel grid gap-2 p-2.5", wide ? "w-[780px] grid-cols-[1fr_1fr_270px]" : "w-[420px] grid-cols-1")}>
        <div className={cn("flex flex-col", wide && "col-span-2")}>
        <ul className={cn("grid content-start gap-1 p-1", wide && "grid-cols-2")} aria-label={title}>
          {items.map((it, i) => {
            return (
              <motion.li key={it.href} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i, duration: 0.25, ease: [0.2, 0, 0, 1] }}>
                <Link href={it.href} onClick={onPick} className="mega-item group flex gap-3.5 rounded-[14px] p-3">
                  {it.glyph && <Glyph kind={it.glyph} size={42} />}
                  <span>
                    <span className="flex items-center gap-1 text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
                      {it.title}
                      <ArrowRight className="size-3.5 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    {it.description && <span className="mt-0.5 block text-[13px] leading-snug text-muted">{it.description}</span>}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
        {wide && (
          <Link href="/free-ai-visibility-checker" onClick={onPick} className="mega-foot group mx-1 mb-1 mt-auto flex items-center gap-3 rounded-[14px] px-4 py-3">
            <span className="flex -space-x-1.5">
              {engines.map((e) => (
                <span key={e} className="grid size-7 place-items-center rounded-full bg-white shadow-e1 ring-2 ring-[var(--card)]">
                  <EngineGlyph engine={e} className="size-3.5" />
                </span>
              ))}
            </span>
            <span className="text-[13px] leading-snug text-text">
              <span className="font-semibold text-ink">Free 30 second scan.</span> See what {engines.length} AI engines say about you.
            </span>
            <ArrowRight className="ml-auto size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
          </Link>
        )}
        </div>
        {wide && <SampleReportCard onPick={onPick} />}
      </div>
    </motion.div>
  );
}

const REPORT_ROWS = [
  { engine: "ChatGPT", pct: 86 },
  { engine: "Gemini", pct: 64 },
  { engine: "Perplexity", pct: 72 },
  { engine: "Claude", pct: 41 },
] as const;

/** Mini AI visibility report: dark silk card, animated score ring, real engine logos. */
function SampleReportCard({ onPick }: { onPick: () => void }) {
  const score = 78;
  const C = 2 * Math.PI * 34;
  return (
    <Link href="/report/glowmedspa.com" onClick={onPick} className="sample-card group forest relative flex flex-col overflow-hidden rounded-[16px] p-4">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative art */}
      <img src="/art/silk-dark-2.webp" alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-45 transition-transform duration-[1400ms] ease-standard group-hover:scale-110" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,18,0.35),rgba(20,18,18,0.92)_70%)]" />
      <div className="relative flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">AI visibility report</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#2ba84a]/15 px-2 py-0.5 text-[11px] font-semibold text-[#5fd17f]">▲ 34%</span>
      </div>
      <div className="relative mt-3 flex items-center gap-3">
        <svg viewBox="0 0 80 80" className="size-[68px] -rotate-90" aria-hidden>
          <defs>
            <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffb27f" />
              <stop offset="1" stopColor="#f55200" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
          <circle cx="40" cy="40" r="34" fill="none" stroke="url(#ring-g)" strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} className="ring-draw" style={{ "--c": C } as React.CSSProperties} />
        </svg>
        <div>
          <p className="font-display text-3xl font-semibold leading-none tracking-tight text-white">
            {score}
            <span className="text-base font-medium text-white/50">/100</span>
          </p>
          <p className="mt-1 text-[12px] text-white/60">glowmedspa.com</p>
        </div>
      </div>
      <ul className="relative mt-4 space-y-2.5">
        {REPORT_ROWS.map((r, i) => (
          <li key={r.engine} className="flex items-center gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-[7px] bg-white">
              <EngineGlyph engine={r.engine} className="size-3.5" />
            </span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className="bar-grow block h-full rounded-full bg-[linear-gradient(90deg,#f55200,#ffb27f)]" style={{ width: `${r.pct}%`, animationDelay: `${120 + i * 70}ms` }} />
            </span>
            <span className="w-8 text-right text-[11px] tabular-nums text-white/70">{r.pct}%</span>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto flex items-end justify-between pt-5">
        <span>
          <span className="block text-[14px] font-semibold text-white">See a sample report</span>
          <span className="block text-[12px] text-white/60">What AI says, engine by engine</span>
        </span>
        <span className="grid size-8 place-items-center rounded-full bg-white text-[#1a1a1a] transition-transform duration-300 group-hover:-rotate-45">
          <ArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
