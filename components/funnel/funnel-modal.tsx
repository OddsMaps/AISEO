"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useFunnel } from "./funnel-context";
import { Funnel } from "./funnel";

/** Desktop: centered 720px+ modal. Mobile: full-height bottom sheet with drag-to-dismiss. */
export function FunnelModal() {
  const { isOpen, close, context } = useFunnel();
  const [mobile, setMobile] = useState(false);
  const drag = useDragControls();
  useEffect(() => {
    const mq = matchMedia("(max-width: 767px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => !o && close()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                data-funnel-open
                className={
                  mobile
                    ? "fixed inset-x-0 bottom-0 z-[71] flex h-[94svh] flex-col overflow-hidden rounded-t-[24px] bg-card shadow-e3 outline-none"
                    : "fixed left-1/2 top-1/2 z-[71] flex h-[min(680px,90vh)] w-[min(980px,94vw)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[24px] bg-card shadow-e3 outline-none"
                }
                initial={mobile ? { y: "100%" } : { opacity: 0, scale: 0.96 }}
                animate={mobile ? { y: 0 } : { opacity: 1, scale: 1 }}
                exit={mobile ? { y: "100%" } : { opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
                drag={mobile ? "y" : false}
                dragControls={drag}
                dragListener={false}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.6 }}
                onDragEnd={(_, info) => info.offset.y > 120 && close()}
              >
                <Dialog.Title className="sr-only">Get your free AI visibility review</Dialog.Title>
                {mobile && (
                  <div className="flex justify-center pb-1 pt-3" onPointerDown={(e) => drag.start(e)} style={{ touchAction: "none" }}>
                    <span className="h-1.5 w-10 rounded-full bg-border" />
                  </div>
                )}
                <Dialog.Close className="absolute right-4 top-4 z-10 rounded-full p-2 text-muted hover:bg-surface hover:text-ink" aria-label="Close">
                  <X className="size-5" />
                </Dialog.Close>
                <div className="min-h-0 flex-1">
                  <Funnel context={context} onClose={close} />
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
