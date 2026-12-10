"use client";
import { Glyph } from "@/components/ui/glyph";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { mainNav } from "@/lib/content/nav";
import { Button } from "@/components/ui/button";
import { useFunnel } from "@/components/funnel/funnel-context";
import { appUrl, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const pathname = usePathname();
  const funnel = useFunnel();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target exists only after mount
  useEffect(() => setMounted(true), []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after navigation
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="relative z-[61] grid size-11 place-items-center rounded-full text-ink hover:bg-surface"
      >
        <span className="relative block h-3.5 w-5">
          <span className={cn("absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ease-standard", open && "translate-y-[6px] rotate-45")} />
          <span className={cn("absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-opacity duration-200", open && "opacity-0")} />
          <span className={cn("absolute left-0 top-3 h-0.5 w-5 rounded bg-current transition-transform duration-300 ease-standard", open && "-translate-y-[6px] -rotate-45")} />
        </span>
      </button>
      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-bg px-6 pb-8 pt-20"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 grid size-11 place-items-center rounded-full text-ink hover:bg-surface"
            >
              <X className="size-5" />
            </button>
            <ul className="flex-1 divide-y divide-border">
              {mainNav.map((item) => (
                <li key={item.title}>
                  {"items" in item ? (
                    <>
                      <button type="button" aria-expanded={section === item.title} onClick={() => setSection((s) => (s === item.title ? null : item.title))} className="flex w-full items-center justify-between py-4 text-lg font-medium text-ink">
                        {item.title}
                        <ChevronDown className={cn("size-5 transition-transform", section === item.title && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {section === item.title && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3">
                            {item.items.map((it) => (
                              <li key={it.href}>
                                <Link href={it.href} className="flex items-center gap-3 rounded-[12px] px-2 py-2.5 text-text hover:bg-surface">
                                  {it.glyph && <Glyph kind={it.glyph} size={32} />}
                                  {it.title}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className="block py-4 text-lg font-medium text-ink">
                      {item.title}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <a href={`${appUrl}/login`} className="block py-4 text-lg font-medium text-ink">
                  Log in
                </a>
              </li>
            </ul>
            <div className="mt-6 flex shrink-0 items-center justify-between">
              <span className="text-sm text-muted">Theme</span>
              <ThemeToggle />
            </div>
            <Button
              size="xl"
              variant="glow"
              arrow
              className="mt-4 w-full shrink-0"
              onClick={() => {
                setOpen(false);
                funnel.open({ sourceSection: "mobile-menu" });
              }}
            >
              {siteConfig.cta.short}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
