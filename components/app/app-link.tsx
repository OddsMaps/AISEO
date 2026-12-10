"use client";
import Link from "next/link";
import { createContext, useContext } from "react";

/**
 * The dashboard is served two ways: at app.roarvisibility.com/ (host rewrite to /dashboard)
 * and at /dashboard on localhost or preview deploys. The layout reads the host on the server
 * and passes the right base down, so server and client render the same links.
 */
const AppBase = createContext("/dashboard");

export function AppBaseProvider({ base, children }: { base: string; children: React.ReactNode }) {
  return <AppBase.Provider value={base}>{children}</AppBase.Provider>;
}

export function useAppBase() {
  return useContext(AppBase);
}

export function appPath(base: string, path: string) {
  if (path === "/") return base || "/";
  return `${base}${path}`;
}

/** Current dashboard path without the /dashboard prefix ("/" for the overview). */
export function stripBase(pathname: string) {
  return pathname.replace(/^\/dashboard(?=\/|$)/, "") || "/";
}

export function AppLink({ href, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const base = useAppBase();
  return <Link href={appPath(base, href)} {...props} />;
}
