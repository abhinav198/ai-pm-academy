"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Scenario } from "@/lib/types";
import { useProgress } from "@/lib/store";

export function ScenarioRunner({ scenario }: { scenario: Scenario }) {
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const completeScenario = useProgress((s) => s.completeScenario);
  const done = useProgress((s) => !!s.completedScenarios[scenario.id]);

  const grade = useMemo(() => {
    let correct = 0;
    let total = 0;
    scenario.questions.forEach((q, i) => {
      if (q.kind === "mcq") {
        total++;
        if (answers[i] === q.correctId) correct++;
      } else if (q.kind === "multi") {
        total++;
        const picked: string[] = answers[i] || [];
        const ok =
          picked.length === q.correctIds.length &&
          q.correctIds.every((id) => picked.includes(id));
        if (ok) correct++;
      } else if (q.kind === "text") {
        total++;
        const v: string = (answers[i] || "").trim();
        if (v.length >= 20) correct++;
      }
    });
    return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 };
  }, [answers, scenario.questions]);

  function submit() {
    setSubmitted(true);
    if (grade.pct >= 70 && !done) {
      completeScenario(scenario.id, scenario.reward, scenario.badge);
    }
  }

  return (
    <div className="space-y-5">
      <div className="card bg-gradient-to-br from-accent/15 via-panel to-accent2/10">
        <div className="text-xs uppercase tracking-wider text-accent2">⚔ Scenario · {scenario.difficulty}</div>
        <h1 className="mt-1 text-2xl font-bold">{scenario.title}</h1>
        <p className="mt-2 text-sm text-white/80">{scenario.setup}</p>
        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="chip">Reward +{scenario.reward} XP</span>
          {scenario.badge && <span className="chip">🏅 {scenario.badge}</span>}
        </div>
      </div>

      {scenario.questions.map((q, i) => (
        <div key={i} className="card">
          <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Q{i + 1}</div>
          <div className="mb-3 text-sm font-medium">{q.stem}</div>

          {q.kind === "mcq" && (
            <div className="space-y-2">
              {q.choices.map((c) => {
                const selected = answers[i] === c.id;
                const correct = submitted && c.id === q.correctId;
                const wrong = submitted && selected && c.id !== q.correctId;
                return (
                  <button
                    key={c.id}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: c.id }))}
                    className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition-all ${
                      selected ? "border-accent bg-accent/15" : "border-white/10 bg-white/5 hover:bg-white/10"
                    } ${correct ? "border-good" : ""} ${wrong ? "border-bad" : ""}`}
                  >
                    {c.label}
                    {correct && <span className="ml-2 tag-good">✓</span>}
                    {wrong && <span className="ml-2 tag-bad">✗</span>}
                  </button>
                );
              })}
            </div>
          )}

          {q.kind === "multi" && (
            <div className="space-y-2">
              {q.choices.map((c) => {
                const picked: string[] = answers[i] || [];
                const isSel = picked.includes(c.id);
                const correct = submitted && q.correctIds.includes(c.id);
                const wrong = submitted && isSel && !q.correctIds.includes(c.id);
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
                    className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition-all ${
                      isSel ? "border-accent bg-accent/15" : "border-white/10 bg-white/5 hover:bg-white/10"
                    } ${correct ? "border-good" : ""} ${wrong ? "border-bad" : ""}`}
                  >
                    <span className="mr-2">{isSel ? "☑" : "☐"}</span>
                    {c.label}
                    {correct && <span className="ml-2 tag-good">✓</span>}
                    {wrong && <span className="ml-2 tag-bad">✗</span>}
                  </button>
                );
              })}
            </div>
          )}

          {q.kind === "text" && (
            <div className="space-y-2">
              <textarea
                disabled={submitted}
                placeholder={q.placeholder}
                value={answers[i] || ""}
                onChange={(e) => setAnswers((a) => ({ ...a, [i]: e.target.value }))}
                rows={4}
                className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm focus:border-accent focus:outline-none"
              />
              {submitted && (
                <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs">
                  <div className="mb-1 text-white/60">Sample strong answer:</div>
                  <div className="text-white/80">{q.sampleAnswer}</div>
                </div>
              )}
            </div>
          )}

          {submitted && q.kind !== "text" && (
            <div className="mt-3 rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-white/80">
              <span className="font-semibold text-accent2">Why:</span> {q.explain}
            </div>
          )}
        </div>
      ))}

      <div className="card flex items-center justify-between">
        <div className="text-sm">
          {submitted ? (
            <>
              Score: <span className="font-bold">{grade.correct}/{grade.total}</span> ({grade.pct}%) ·{" "}
              {grade.pct >= 70 ? (
                <span className="tag-good">🎉 Reward unlocked +{scenario.reward} XP</span>
              ) : (
                <span className="tag-warn">Below 70% — try again to claim XP</span>
              )}
            </>
          ) : (
            "Answer all questions, then submit to grade."
          )}
        </div>
        <div className="flex gap-2">
          {!submitted ? (
            <button onClick={submit} className="btn btn-primary">Submit</button>
          ) : (
            <>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setAnswers({});
                }}
                className="btn btn-ghost"
              >
                Retry
              </button>
              <Link href="/" className="btn">← Map</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
