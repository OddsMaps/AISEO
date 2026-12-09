"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { mainNav, type NavItem } from "@/lib/content/nav";
import { useFunnel } from "@/components/funnel/funnel-context";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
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
    const on = () => {
      setScrolled(window.scrollY > 24);
      const hero = document.querySelector(".hero-dark + .forest") ?? document.querySelector(".hero-dark");
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > 90);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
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
              <li key={item.title} className={"items" in item && item.items.length > 4 ? undefined : "relative"} onMouseEnter={() => ("items" in item ? enter(item.title) : setOpenMenu(null))} onMouseLeave={leave}>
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
  const wide = items.length > 4;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
      className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
    >
      <div className={cn("grid gap-2 rounded-[20px] border border-border bg-card p-3 shadow-e3", wide ? "w-[760px] grid-cols-[1fr_1fr_240px]" : "w-[420px] grid-cols-1")}>
        <ul className={cn("grid gap-1", wide && "col-span-2 grid-cols-2")} aria-label={title}>
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <li key={it.href}>
                <Link href={it.href} onClick={onPick} className="group flex gap-3 rounded-[14px] p-3 transition-colors hover:bg-surface">
                  {Icon && (
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-primary-soft text-primary transition-transform duration-200 group-hover:scale-105">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                  )}
                  <span>
                    <span className="block text-[15px] font-medium text-ink">{it.title}</span>
                    {it.description && <span className="block text-sm leading-snug text-muted">{it.description}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {wide && (
          <Link href="/free-ai-visibility-checker" onClick={onPick} className="group relative flex flex-col justify-end overflow-hidden rounded-[16px] bg-primary-soft p-4">
            <div aria-hidden className="absolute inset-x-4 top-4 space-y-2">
              {[72, 48, 86].map((w, i) => (
                <div key={i} className="h-2 rounded-full bg-card">
                  <div className="h-full rounded-full" style={{ width: `${w}%`, background: ["#f55200", "#cccac7", "#f55200"][i] }} />
                </div>
              ))}
            </div>
            <span className="text-sm font-semibold text-ink">See a sample report</span>
            <span className="mt-1 inline-flex items-center gap-1 text-sm text-primary">
              Run a free scan <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
