"use client";
import { useMemo, useState } from "react";
import type { BuildChallenge as BC } from "@/lib/types";
import { useProgress } from "@/lib/store";

export function BuildChallenge({ challenge }: { challenge: BC }) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [ran, setRan] = useState(false);
  const completeBuild = useProgress((s) => s.completeBuild);
  const done = useProgress((s) => !!s.completedBuilds[challenge.id]);

  const results = useMemo(() => {
    return challenge.fields.map((f) => {
      const pickId = picks[f.id];
      const pick = f.options.find((o) => o.id === pickId);
      return { fieldId: f.id, label: f.label, pick, ok: !!pick?.correct };
    });
  }, [picks, challenge.fields]);

  const allCorrect = results.every((r) => r.ok);

  function onRun() {
    setRan(true);
    if (allCorrect && !done) completeBuild(challenge.id, challenge.reward);
  }

  return (
    <div className="card">
      <div className="text-xs uppercase tracking-wider text-accent2">🛠 Build Challenge</div>
      <h3 className="mt-1 text-lg font-semibold">{challenge.title}</h3>
      <p className="mt-1 text-sm text-white/70">{challenge.goal}</p>

      <div className="mt-4 space-y-3">
        {challenge.fields.map((f) => (
          <div key={f.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 text-sm font-medium">{f.label}</div>
            <div className="grid gap-2 sm:grid-cols-3">
              {f.options.map((o) => {
                const selected = picks[f.id] === o.id;
                const showResult = ran && selected;
                return (
                  <button
                    key={o.id}
                    onClick={() => setPicks((p) => ({ ...p, [f.id]: o.id }))}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition-all ${
                      selected
                        ? "border-accent bg-accent/15"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    } ${showResult ? (o.correct ? "border-good" : "border-bad") : ""}`}
                  >
                    {o.label}
                    {showResult && (
                      <span className={`ml-2 text-xs ${o.correct ? "tag-good" : "tag-bad"}`}>
                        {o.correct ? "✓" : "✗"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {challenge.testPrompts.length > 0 && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Test prompts</div>
            <ul className="space-y-1 text-sm">
              {challenge.testPrompts.map((p, i) => (
                <li key={i}>▸ {p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Checks</div>
            <ul className="space-y-1 text-sm">
              {challenge.expectedChecks.map((c, i) => (
                <li key={i}>
                  <span className={ran && allCorrect ? "tag-good" : "text-white/60"}>
                    {ran && allCorrect ? "✓" : "☐"}
                  </span>{" "}
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-white/60">
          {ran &&
            (allCorrect
              ? `🎉 All checks passed · +${challenge.reward} XP${done ? " (already claimed)" : ""}`
              : "Some picks aren't safe. Adjust and try again.")}
        </div>
        <button onClick={onRun} className="btn btn-primary">
          ▶ Run Tests
        </button>
      </div>
    </div>
  );
}
