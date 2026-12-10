"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, FileText, LayoutDashboard, Link2, ListChecks, Menu, MessageSquareText, Settings, Swords, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { workspace } from "@/lib/app/demo";
import { appPath, stripBase, useAppBase } from "./app-link";
import { SiteFavicon } from "./site-favicon";

export const appNav = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/prompts", label: "Prompts", icon: MessageSquareText },
  { href: "/competitors", label: "Competitors", icon: Swords },
  { href: "/sources", label: "Sources", icon: Link2 },
  { href: "/actions", label: "Action plan", icon: ListChecks },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const base = useAppBase();
  const pathname = usePathname() ?? "/";
  const current = stripBase(pathname);
  return (
    <nav aria-label="Dashboard" className="space-y-1">
      {appNav.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? current === "/" : current.startsWith(href);
        return (
          <Link
            key={href}
            href={appPath(base, href)}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors",
              active ? "bg-white/[0.08] text-white" : "text-white/60 hover:bg-white/[0.05] hover:text-white",
            )}
          >
            <Icon className={cn("size-[18px] transition-colors", active ? "text-primary" : "text-white/45 group-hover:text-white/80")} strokeWidth={1.8} />
            {label}
            {active && <span className="ml-auto size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_rgba(245,82,0,.7)]" />}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const base = useAppBase();
  return (
    <div className="flex h-full flex-col">
      <Link href={appPath(base, "/")} className="flex items-center gap-2 px-3 pt-1" onClick={onNavigate}>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG */}
        <img src="/brand/roar-wordmark.svg" alt="ROAR" width={92} height={24} style={{ height: 22, width: "auto" }} />
        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">App</span>
      </Link>

      <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">Workspace</p>
        <div className="mt-2 flex items-center gap-2.5">
          <SiteFavicon domain={workspace.domain} className="size-8 rounded-lg bg-white p-1" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{workspace.business}</p>
            <p className="truncate text-xs text-white/50">{workspace.domain}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex-1">
        <NavList onNavigate={onNavigate} />
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/25 via-primary/10 to-transparent p-4">
        <BarChart3 className="size-5 text-primary" />
        <p className="mt-2 text-sm font-semibold text-white">Next scan</p>
        <p className="text-xs text-white/60">{workspace.nextScan}</p>
        <div className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/40 blur-2xl" />
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="forest hidden w-[264px] shrink-0 border-r border-white/5 bg-[#141212] lg:block">
      <div className="sticky top-0 h-svh px-4 py-6">
        <SidebarBody />
      </div>
    </aside>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-border bg-card text-ink lg:hidden" aria-label="Open menu">
        <Menu className="size-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <button type="button" className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="forest absolute inset-y-0 left-0 w-[280px] bg-[#141212] px-4 py-6 shadow-2xl">
            <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-5 grid size-9 place-items-center rounded-full text-white/70 hover:bg-white/10" aria-label="Close menu">
              <X className="size-5" />
            </button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
