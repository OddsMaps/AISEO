"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ScanResult } from "@/lib/scan/types";
import { track } from "@/lib/analytics";

export interface FunnelContext {
  domain?: string;
  scanResult?: ScanResult;
  sourceSection: string;
}

interface Ctx {
  isOpen: boolean;
  context: FunnelContext;
  open: (ctx: FunnelContext) => void;
  close: () => void;
  /** Latest scan, so any later CTA carries it into the funnel. */
  lastScan?: ScanResult;
  setLastScan: (s: ScanResult) => void;
}

const FunnelCtx = createContext<Ctx | null>(null);

export function FunnelProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [context, setContext] = useState<FunnelContext>({ sourceSection: "unknown" });
  const [lastScan, setLastScan] = useState<ScanResult>();

  const open = useCallback(
    (ctx: FunnelContext) => {
      const scan = ctx.scanResult ?? lastScan;
      setContext({ ...ctx, scanResult: scan, domain: ctx.domain ?? scan?.domain });
      setOpen(true);
      track("funnel_opened", { source: ctx.sourceSection, domain: ctx.domain ?? scan?.domain });
    },
    [lastScan],
  );
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ isOpen, context, open, close, lastScan, setLastScan }), [isOpen, context, open, close, lastScan]);
  return <FunnelCtx.Provider value={value}>{children}</FunnelCtx.Provider>;
}

export function useFunnel() {
  const c = useContext(FunnelCtx);
  if (!c) throw new Error("useFunnel must be used inside FunnelProvider");
  return c;
}
