"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { AlertCircle } from "lucide-react";
import { EngineGlyph } from "@/components/hero/engine-glyph";

export interface ChatScript {
  question: string;
  answerIntro: string;
  picks: { name: string; why: string }[];
}

/** Types the question, streams the answer, then flags "not mentioned". Final state is server-rendered for crawlers. */
export function MockChat({ script, yourName = "Your business" }: { script: ChatScript; yourName?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "q" | "a" | "done">("done");
  const [q, setQ] = useState(script.question.length);
  const [picks, setPicks] = useState(script.picks.length);

  useEffect(() => {
    if (reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset to the start state once hydrated
    setPhase("idle"); setQ(0); setPicks(0);
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start the typing sequence when scrolled into view
    setPhase("q");
    const t = setInterval(() => {
      i++;
      setQ(i);
      if (i >= script.question.length) {
        clearInterval(t);
        setTimeout(() => setPhase("a"), 400);
      }
    }, 22);
    return () => clearInterval(t);
  }, [inView, reduce, script.question.length]);

  useEffect(() => {
    if (phase !== "a") return;
    let n = 0;
    const t = setInterval(() => {
      n++;
      setPicks(n);
      if (n >= script.picks.length) {
        clearInterval(t);
        setTimeout(() => setPhase("done"), 500);
      }
    }, 450);
    return () => clearInterval(t);
  }, [phase, script.picks.length]);

  const showAnswer = phase === "a" || phase === "done";
  return (
    <div ref={ref} className="overflow-hidden rounded-[24px] border border-border bg-card shadow-e3">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="bx-dots" aria-hidden><i /><i /><i /></span>
        <span className="ml-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
          <EngineGlyph engine="ChatGPT" /> AI assistant
        </span>
      </div>
      <div className="min-h-[360px] space-y-4 p-5">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-[15px] text-on-primary">
          {script.question.slice(0, q)}
          {phase === "q" && <span className="caret ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-on-primary" />}
        </p>
        {!showAnswer && (
          <div aria-hidden className="max-w-[92%] space-y-2.5 pt-1">
            <span className="flex items-center gap-1.5 text-xs text-muted"><span className="bx-live" /> Thinking</span>
            {[92, 78, 85, 60].map((w, i) => (
              <span key={i} className="skel block h-3 rounded-full" style={{ width: `${w}%` }} />
            ))}
          </div>
        )}
        {showAnswer && (
          <div className="max-w-[92%] space-y-3 text-[15px] text-text">
            <p>{script.answerIntro}</p>
            <ol className="space-y-2">
              {script.picks.slice(0, picks).map((p, i) => (
                <motion.li key={p.name} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-surface px-3 py-2">
                  <span className="font-semibold text-ink">{i + 1}. {p.name}</span>
                  <span className="text-muted">: {p.why}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        )}
        <AnimatePresence>
          {phase === "done" && (
            <motion.p
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="inline-flex items-center gap-2 rounded-full border border-red/40 bg-red/10 px-3 py-1.5 text-sm font-medium text-red-text"
            >
              <AlertCircle className="size-4" /> {yourName}: not mentioned
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
