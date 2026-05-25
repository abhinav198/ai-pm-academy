"use client";
import { useProgress } from "@/lib/store";
import type { Difficulty } from "@/lib/types";

const OPTS: { id: Difficulty; label: string; sub: string }[] = [
  { id: "basic", label: "Basic", sub: "Definitions, light quizzes" },
  { id: "moderate", label: "Moderate", sub: "Scenarios + small builds" },
  { id: "advanced", label: "Advanced", sub: "Full scenarios, eval thresholds" },
];

export function DifficultySwitch() {
  const d = useProgress((s) => s.difficulty);
  const set = useProgress((s) => s.setDifficulty);
  return (
    <div className="card">
      <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Difficulty</div>
      <div className="grid grid-cols-3 gap-2">
        {OPTS.map((o) => (
          <button
            key={o.id}
            onClick={() => set(o.id)}
            className={`rounded-xl border px-3 py-3 text-left transition-all ${
              d === o.id
                ? "border-accent bg-accent/15 glow-ring"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="text-sm font-semibold">{o.label}</div>
            <div className="text-xs text-white/60">{o.sub}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
