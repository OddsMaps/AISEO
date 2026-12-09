"use client";
import { BrandStamp } from "@/components/layout/logo";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LineChart } from "@/components/dashboard/charts";
import { months, shareOfVoice } from "@/lib/content/dashboard";

/** UI-only auth screen with a product visual. TODO: wire to your auth provider. */
export function AuthSplit({ mode }: { mode: "login" | "signup" }) {
  const [msg, setMsg] = useState("");
  const login = mode === "login";
  const field = "h-12 w-full rounded-[12px] border border-border bg-card px-4 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/70";
  return (
    <div className="container-site grid min-h-[calc(100svh-8rem)] items-center gap-10 pb-16 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-md">
        <BrandStamp size={52} className="mb-6" />
        <h1 className="font-display text-4xl font-bold text-ink">{login ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-2 text-text">{login ? "Log in to your AI visibility dashboard." : "Clients get dashboard access after onboarding."}</p>
        <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); setMsg("Dashboard login isn't connected yet. This is a UI preview."); }}>
          {!login && <div><label htmlFor="a-name" className="mb-1.5 block text-sm font-medium text-ink">Full name</label><input id="a-name" autoComplete="name" className={field} /></div>}
          <div><label htmlFor="a-email" className="mb-1.5 block text-sm font-medium text-ink">Work email</label><input id="a-email" type="email" autoComplete="email" className={field} /></div>
          <div><label htmlFor="a-pw" className="mb-1.5 block text-sm font-medium text-ink">Password</label><input id="a-pw" type="password" autoComplete={login ? "current-password" : "new-password"} className={field} /></div>
          <Button type="submit" size="lg" className="w-full">{login ? "Log in" : "Create account"}</Button>
          <p aria-live="polite" className="min-h-5 text-sm text-muted">{msg}</p>
        </form>
        <p className="text-sm text-muted">
          {login ? <>New here? <Link href="/signup" className="font-medium text-primary">Create an account</Link></> : <>Already a client? <Link href="/login" className="font-medium text-primary">Log in</Link></>}
        </p>
      </div>
      <div aria-hidden className="relative hidden overflow-hidden rounded-[28px] border border-border bg-primary-soft p-8 lg:block">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-[image:var(--gradient)] opacity-25 blur-3xl" />
        <p className="relative font-display text-2xl font-semibold text-ink">Your share of AI voice, at a glance</p>
        <div className="relative mt-6 rounded-[20px] border border-border bg-card p-4 shadow-e3"><LineChart series={shareOfVoice} labels={months} /></div>
      </div>
    </div>
  );
}
