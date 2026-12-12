import { z } from "zod";

export const businessTypes = ["Car Dealership", "Dealer Group", "Medspa", "Plastic Surgery", "Dental", "Other Cosmetic", "Other"] as const;
export const locationOptions = ["1", "2–5", "6–20", "20+"] as const;
export const budgetOptions = ["Under $2K", "$2K–5K", "$5K–15K", "$15K+"] as const;
export const goalOptions = ["More leads & appointments", "Beat a specific competitor", "Show up in AI answers", "Protect & improve reputation"] as const;
export const roleOptions = ["Owner / Partner", "GM / Director", "Marketing Manager", "Agency"] as const;
export const timelineOptions = ["ASAP", "Within 30 days", "Within 90 days", "Just researching"] as const;
// "AI search" is its own answer so AI-sourced leads can be measured separately.
export const heardOptions = ["AI search (ChatGPT, Gemini, Perplexity...)", "Google search", "Social media", "Referral or word of mouth", "Other"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Mind adding your full name?"),
  email: z.string().trim().email("That email looks off. Mind checking it?"),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length === 10, "That number looks short. 10 digits, please."),
  consent: z.boolean().refine((v) => v, "Please tick this so we can reach you about your review."),
});

export const leadSchema = z.object({
  website: z.string().min(3),
  businessType: z.enum(businessTypes),
  locations: z.enum(locationOptions),
  budget: z.enum(budgetOptions),
  goal: z.enum(goalOptions),
  role: z.enum(roleOptions),
  timeline: z.enum(timelineOptions),
  heardFrom: z.enum(heardOptions),
  ...contactSchema.shape,
});

export type LeadAnswers = z.infer<typeof leadSchema>;
export type PartialAnswers = Partial<LeadAnswers>;

const FREE_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com", "icloud.com", "live.com", "msn.com", "proton.me", "protonmail.com"];
export const isFreeEmail = (email: string) => FREE_DOMAINS.includes(email.split("@")[1]?.toLowerCase() ?? "");
