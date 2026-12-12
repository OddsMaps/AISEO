"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { AI_SOURCE_KEY, detectAiSource } from "@/lib/ai-referral";

/** Fires `ai_referral` once per session when the visitor came from an AI assistant. */
export function AiReferralTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(AI_SOURCE_KEY) !== null) return;
      const source = detectAiSource(document.referrer || undefined, new URLSearchParams(location.search).get("utm_source"));
      sessionStorage.setItem(AI_SOURCE_KEY, source ?? "");
      if (source) track("ai_referral", { ai_source: source, landing_page: location.pathname });
    } catch {
      /* storage blocked: skip */
    }
  }, []);
  return null;
}
