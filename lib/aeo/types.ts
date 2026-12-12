/**
 * ROAR AEO engine: the shared shapes for a full AI search visibility audit.
 * See lib/aeo/README.md for how the 14 steps map onto these modules.
 */
export type Bucket = "best" | "vs" | "alternatives" | "use_case" | "pricing";
export type EngineId = "chatgpt" | "claude" | "gemini" | "perplexity";

export interface Brand {
  name: string;
  domain: string;
  /** Other names AI may use for the brand (abbreviations, old names). */
  aliases?: string[];
}

export interface AeoInput {
  brand: Brand;
  competitors: Brand[];
  /** What the brand sells, in buyer words, e.g. "medspa in Austin, TX". */
  category: string;
  market?: string;
  /** Ground truth the client signs off on (prices, plans, hours, features). Used to catch wrong facts. */
  facts?: Record<string, string>;
  /** Buyer profiles to rewrite top questions for (team size, budget, industry, country...). */
  personas?: string[];
}

export interface Question {
  id: string;
  text: string;
  bucket: Bucket;
  /** Higher = closer to the moment of purchase (1 to 5). */
  intent: number;
  persona?: string;
  /** The generic question a persona variant was rewritten from. */
  baseId?: string;
}

export interface Citation {
  url: string;
  title?: string;
}

export interface EngineAnswer {
  engine: EngineId;
  questionId: string;
  run: number;
  text: string;
  citations: Citation[];
  /** The searches the engine ran before answering (its rewrite of the buyer question). */
  searchQueries: string[];
  error?: string;
}

/** Step 4: mention, citation and recommendation are tracked separately. */
export interface Judgement {
  mentioned: boolean;
  cited: boolean;
  recommended: boolean;
  /** 1 = first pick. null when not recommended. */
  rank: number | null;
  recommendedBrands: string[];
  /** Statements the answer makes about the brand, checked against facts. */
  claims: string[];
}

export interface JudgedAnswer extends EngineAnswer {
  judgement: Judgement;
  /** Step 5: competitors that appear in the engine's own searches but the brand doesn't. */
  competitorsInjected: string[];
}

export interface QuestionStats {
  questionId: string;
  runs: number;
  mentionRate: number;
  citationRate: number;
  recommendationRate: number;
  /** Wilson lower bound of the recommendation rate: a loss only counts when it is stable. */
  recommendationLow: number;
  byEngine: Partial<Record<EngineId, { runs: number; recommended: number }>>;
  topRivals: { name: string; rate: number }[];
  status: "winning" | "contested" | "losing" | "absent";
}

export interface SourceTarget {
  url: string;
  domain: string;
  /** How many losing answers cited this page for a rival. */
  hits: number;
  questions: string[];
  rivalsListed: string[];
  brandListed: boolean | null;
  kind: "listicle" | "comparison" | "forum" | "review_site" | "directory" | "news" | "other";
  owner?: string;
  howToGetAdded?: string;
}

export interface CrawlCheck {
  id: string;
  label: string;
  ok: boolean;
  severity: "critical" | "high" | "medium" | "low";
  detail: string;
}

export interface WrongFact {
  claim: string;
  truth: string;
  factKey: string;
  engines: EngineId[];
  questionIds: string[];
  likelySources: string[];
}

export interface CoverageGap {
  questionId: string;
  question: string;
  bestPage: string | null;
  verdict: "answered" | "stale" | "partial" | "missing";
  note: string;
}

export interface Fix {
  id: string;
  title: string;
  type: "crawl" | "wrong_fact" | "page_update" | "new_page" | "outreach" | "unique_facts";
  questionIds: string[];
  /** Sum of intent across the questions it touches: what the ranking sorts by. */
  impact: number;
  evidence: string[];
  target: string;
}

export interface AeoReport {
  input: AeoInput;
  generatedAt: string;
  engines: EngineId[];
  runsPerEngine: number;
  questions: Question[];
  answers: JudgedAnswer[];
  stats: QuestionStats[];
  summary: {
    shareOfRecommendation: number;
    mentionRate: number;
    citationRate: number;
    /** Answers that cite the brand but recommend someone else (step 4's "loss, not a win"). */
    citedButNotRecommended: number;
    rivalShare: { name: string; share: number }[];
    personaGaps: { persona: string; recommendationRate: number }[];
  };
  crawl: CrawlCheck[];
  sources: SourceTarget[];
  coverage: CoverageGap[];
  wrongFacts: WrongFact[];
  fixes: Fix[];
}
