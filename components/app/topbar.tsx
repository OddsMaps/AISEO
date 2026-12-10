import { Bell, LogOut, Search } from "lucide-react";
import { authEnabled } from "@/lib/supabase/env";
import { workspace } from "@/lib/app/demo";
import { MobileSidebar } from "./sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <MobileSidebar />
        <label className="relative hidden max-w-md flex-1 md:block">
          <span className="sr-only">Search prompts</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input placeholder="Search prompts, competitors, sources" className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/60" />
        </label>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-[12px] font-semibold text-primary-text sm:inline-flex">
            <span className="size-1.5 rounded-full bg-primary" /> Sample data
          </span>
          <span className="hidden text-[12px] text-muted xl:inline">Last scan {workspace.lastScan}</span>
          <ThemeToggle />
          <button type="button" className="relative grid size-10 place-items-center rounded-full border border-border bg-card text-ink" aria-label="Notifications">
            <Bell className="size-[18px]" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-primary ring-2 ring-card" />
          </button>
          <div className="grid size-10 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-bg" aria-label="Account">ND</div>
          {authEnabled && (
            <form action="/auth/signout" method="post">
              <button type="submit" className="grid size-10 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink" aria-label="Log out" title="Log out">
                <LogOut className="size-[18px]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </header>
  );
}
