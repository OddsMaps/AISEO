"use client";
import { BrandStamp } from "@/components/layout/logo";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LineChart } from "@/components/dashboard/charts";
import { months, shareOfVoice } from "@/lib/content/dashboard";
import { authEnabled } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/client";

/**
 * Auth screen with a product visual. Login sends a Supabase magic link (invite only:
 * clients are added after onboarding, so unknown emails get no account). Signup stays a
 * pointer to onboarding.
 */
export function AuthSplit({ mode }: { mode: "login" | "signup" }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const login = mode === "login";

  async function sendLink(email: string) {
    if (!authEnabled) {
      setMsg("Client logins are being switched on. Check back shortly.");
      return;
    }
    setBusy(true);
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next") ?? "/";
    const { error } = await createClient().auth.signInWithOtp({
      email,
      options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setBusy(false);
    setMsg(error ? "We couldn't find a client account for that email. Use the address you onboarded with." : `Check ${email} for your login link.`);
  }
  const field = "h-12 w-full rounded-[12px] border border-border bg-card px-4 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-primary/70";
  return (
    <div className="container-site grid min-h-[calc(100svh-8rem)] items-center gap-10 pb-16 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-md">
        <BrandStamp size={52} className="mb-6" />
        <h1 className="font-display text-4xl font-bold text-ink">{login ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-2 text-text">{login ? "Enter your work email and we'll send you a secure login link. No password needed." : "Clients get dashboard access after onboarding."}</p>
        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!login) {
              setMsg("Dashboard access comes with onboarding. Book a strategy call to get started.");
              return;
            }
            const email = new FormData(e.currentTarget).get("email");
            if (typeof email === "string" && email) void sendLink(email.trim());
          }}
        >
          {!login && <div><label htmlFor="a-name" className="mb-1.5 block text-sm font-medium text-ink">Full name</label><input id="a-name" autoComplete="name" className={field} /></div>}
          <div><label htmlFor="a-email" className="mb-1.5 block text-sm font-medium text-ink">Work email</label><input id="a-email" name="email" type="email" required autoComplete="email" className={field} /></div>
          {!login && <div><label htmlFor="a-pw" className="mb-1.5 block text-sm font-medium text-ink">Password</label><input id="a-pw" type="password" autoComplete="new-password" className={field} /></div>}
          <Button type="submit" size="lg" className="w-full" loading={busy} loadingText="Sending link">{login ? "Email me a login link" : "Create account"}</Button>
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
