"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useFunnel } from "@/components/funnel/funnel-context";

/** Mobile bottom bar: appears after the hero, hides near the footer or while the funnel is open. */
export function StickyCTA() {
  const { open, isOpen } = useFunnel();
  const [pastHero, setPastHero] = useState(false);
  const [footer, setFooter] = useState(false);

  useEffect(() => {
    const on = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const f = document.querySelector("[data-footer]");
    const io = new IntersectionObserver(([e]) => setFooter(e.isIntersecting));
    if (f) io.observe(f);
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !footer && !isOpen;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
          style={{ viewTransitionName: "sticky-cta" }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/90 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
        >
          <button type="button" onClick={() => open({ sourceSection: "mobile-sticky" })} className="sheen relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary font-medium text-on-primary shadow-e2">
            Get my free AI review <ArrowRight className="size-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
