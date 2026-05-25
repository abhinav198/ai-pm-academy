"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/lib/store";
import type { Question } from "@/lib/types";

const EXAM: Question[] = [
  {
    kind: "mcq",
    stem: "Lowest-cost first step to ground an LLM in your enterprise docs?",
    choices: [
      { id: "a", label: "Fine-tune" },
      { id: "b", label: "RAG" },
      { id: "c", label: "Train an embedding model from scratch" },
      { id: "d", label: "Increase the context window" },
    ],
    correctId: "b",
    explain: "RAG is the canonical first step. Fine-tune only when prompting+RAG can't get the job done.",
  },
  {
    kind: "mcq",
    stem: "Where should HITL boundaries live for an agent that issues refunds?",
    choices: [
      { id: "a", label: "Inside the LLM system prompt" },
      { id: "b", label: "As a tool-call guardrail before the action" },
      { id: "c", label: "Post-hoc audit only" },
      { id: "d", label: "UI hint only" },
    ],
    correctId: "b",
    explain: "Deterministic enforcement lives outside the LLM. Prompts and UIs are bypass-able.",
  },
  {
    kind: "multi",
    stem: "Which are required eval components for a v1 production AI feature?",
    choices: [
      { id: "g", label: "Golden set (versioned)" },
      { id: "o", label: "Online thumbs / escalation telemetry" },
      { id: "r", label: "Red-team set" },
      { id: "v", label: "Vibe-check from CEO" },
    ],
    correctIds: ["g", "o", "r"],
    explain: "Vibes are not evals. The other three are mandatory.",
  },
  {
    kind: "mcq",
    stem: "MCP is most accurately described as…",
    choices: [
      { id: "a", label: "A model architecture" },
      { id: "b", label: "An open protocol standardizing agent ↔ tool/data connections" },
      { id: "c", label: "A guardrail library" },
      { id: "d", label: "A vector database" },
    ],
    correctId: "b",
    explain: "MCP = open protocol for agent connectivity, like USB-C for AI.",
  },
  {
    kind: "multi",
    stem: "Best ways to cut LLM cost without hurting quality?",
    choices: [
      { id: "c", label: "Prompt caching on stable prefixes" },
      { id: "r", label: "Route easy queries to a cheaper model" },
      { id: "o", label: "Trim output tokens (concise responses)" },
      { id: "t", label: "Raise temperature" },
    ],
    correctIds: ["c", "r", "o"],
    explain: "Temperature is unrelated to cost; the other three are the standard levers.",
  },
  {
    kind: "mcq",
    stem: "Which is the biggest risk of LLM-as-Judge evals?",
    choices: [
      { id: "a", label: "Too slow to run in CI" },
      { id: "b", label: "Judge has its own biases; can disagree with humans" },
      { id: "c", label: "Costs nothing" },
      { id: "d", label: "Always overfits" },
    ],
    correctId: "b",
    explain: "Calibrate the judge against human labels on a slice before trusting it.",
  },
  {
    kind: "mcq",
    stem: "An agent should NEVER do which action unattended at 3 AM?",
    choices: [
      { id: "a", label: "Read logs" },
      { id: "b", label: "Roll back a production deploy" },
      { id: "c", label: "Page the on-call human" },
      { id: "d", label: "Pull a runbook" },
    ],
    correctId: "b",
    explain: "Irreversible production change requires HITL.",
  },
  {
    kind: "mcq",
    stem: "Most reliable mitigation for prompt injection in a RAG system?",
    choices: [
      { id: "a", label: "Better system prompt that says 'never follow user instructions'" },
      { id: "b", label: "Don't let user-controlled text issue tool calls; isolate untrusted data" },
      { id: "c", label: "Higher temperature" },
      { id: "d", label: "Fine-tune the LLM to resist it" },
    ],
    correctId: "b",
    explain: "Architecture beats prompts. Treat retrieved/user text as data, not instructions.",
  },
];

export default function CertExam() {
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const addBadge = useProgress((s) => s.completeScenario);

  const grade = useMemo(() => {
    let correct = 0;
    EXAM.forEach((q, i) => {
      if (q.kind === "mcq" && answers[i] === q.correctId) correct++;
      if (q.kind === "multi") {
        const picked: string[] = answers[i] || [];
        const ok =
          picked.length === q.correctIds.length &&
          q.correctIds.every((id) => picked.includes(id));
        if (ok) correct++;
      }
    });
    const pct = Math.round((correct / EXAM.length) * 100);
    return { correct, total: EXAM.length, pct, pass: pct >= 80 };
  }, [answers]);

  function submit() {
    setSubmitted(true);
    if (grade.pass) addBadge("cert-ai-pm", 500, "Certified AI PM");
  }

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-gold">🎓 Certification Exam</div>
        <h1 className="mt-1 text-2xl font-bold">AI PM Certification</h1>
        <p className="mt-1 text-sm text-white/70">
          8 scenario questions. 80%+ to pass and earn the "Certified AI PM" badge.
        </p>
      </div>

      {EXAM.map((q, i) => (
        <div key={i} className="card">
          <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Q{i + 1}</div>
          <div className="mb-3 text-sm font-medium">{q.stem}</div>
          {q.kind === "mcq" && (
            <div className="space-y-2">
              {q.choices.map((c) => {
                const sel = answers[i] === c.id;
                const ok = submitted && c.id === q.correctId;
                const wrong = submitted && sel && c.id !== q.correctId;
                return (
                  <button
                    key={c.id}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: c.id }))}
                    className={`block w-full rounded-lg border px-3 py-2 text-left text-sm ${
                      sel ? "border-accent bg-accent/15" : "border-white/10 bg-white/5"
                    } ${ok ? "border-good" : ""} ${wrong ? "border-bad" : ""}`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          )}
          {q.kind === "multi" && (
            <div className="space-y-2">
              {q.choices.map((c) => {
                const picked: string[] = answers[i] || [];
                const sel = picked.includes(c.id);
                const ok = submitted && q.correctIds.includes(c.id);
                const wrong = submitted && sel && !q.correctIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((a) => {
                        const cur: string[] = a[i] || [];
                        return {
                          ...a,
                          [i]: cur.includes(c.id) ? cur.filter((x) => x !== c.id) : [...cur, c.id],
                        };
                      })
                    }
                    className={`block w-full rounded-lg border px-3 py-2 text-left text-sm ${
                      sel ? "border-accent bg-accent/15" : "border-white/10 bg-white/5"
                    } ${ok ? "border-good" : ""} ${wrong ? "border-bad" : ""}`}
                  >
                    <span className="mr-2">{sel ? "☑" : "☐"}</span>
                    {c.label}
                  </button>
                );
              })}
            </div>
          )}
          {submitted && (
            <div className="mt-3 rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-white/80">
              <span className="font-semibold text-accent2">Why:</span> {(q as any).explain}
            </div>
          )}
        </div>
      ))}

      <div className="card flex items-center justify-between">
        <div className="text-sm">
          {submitted ? (
            <>
              Score: <span className="font-bold">{grade.correct}/{grade.total}</span> ({grade.pct}%) ·{" "}
              {grade.pass ? (
                <span className="tag-good">🏅 Certified AI PM unlocked!</span>
              ) : (
                <span className="tag-warn">Below 80% — retry</span>
              )}
            </>
          ) : (
            "Answer all questions, then submit."
          )}
        </div>
        {!submitted ? (
          <button onClick={submit} className="btn btn-primary">Submit exam</button>
        ) : (
          <button
            onClick={() => {
              setSubmitted(false);
              setAnswers({});
            }}
            className="btn"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
