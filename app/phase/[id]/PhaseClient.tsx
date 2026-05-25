"use client";
import Link from "next/link";
import { findPhase } from "@/lib/content";
import { useProgress } from "@/lib/store";
import { useEffect, useState } from "react";

export function PhaseClient({ id }: { id: string }) {
  const phase = findPhase(id);
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!phase) {
    return (
      <div className="card">
        <p>Phase not found.</p>
        <Link href="/" className="btn btn-ghost mt-3">← Back</Link>
      </div>
    );
  }

  const total = phase.lessons.length;
  const done = mounted ? phase.lessons.filter((l) => completed[l.id]).length : 0;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">Phase {phase.num}</div>
        <h1 className="mt-1 text-2xl font-bold">{phase.title}</h1>
        <div className="text-sm text-white/60">{phase.subtitle}</div>
        <p className="mt-3 text-sm text-white/80">{phase.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {phase.concepts.map((c) => (
            <span key={c} className="chip">{c}</span>
          ))}
        </div>
        <div className="mt-4 progress">
          <span style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1 text-xs text-white/50">{done}/{total} lessons · {pct}%</div>
      </div>

      <div className="card">
        <div className="mb-3 text-xs uppercase tracking-wider text-white/60">Lessons</div>
        <div className="space-y-2">
          {phase.lessons.map((l, i) => {
            const isDone = mounted && completed[l.id];
            const status = isDone ? "done" : "active";
            return (
              <Link
                key={l.id}
                href={`/lesson/${phase.id}/${l.id}`}
                className={`flex items-center justify-between rounded-xl border p-3 transition-all ${
                  status === "done"
                    ? "border-good/30 bg-good/5"
                    : "border-accent/40 bg-accent/10 hover:bg-accent/15"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-center text-sm">{status === "done" ? "✓" : "▶"}</span>
                  <div>
                    <div className="text-sm font-semibold">L{i + 1}. {l.title}</div>
                    <div className="text-xs text-white/60">{l.summary}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {l.build && <span className="chip">🛠 build</span>}
                  {l.scenario && <span className="chip">⚔ scenario</span>}
                  <span className="chip">+{l.xp} XP</span>
                </div>
              </Link>
            );
          })}
        </div>
        {phase.boss && (
          <Link
            href={`/quest/${phase.boss.id}`}
            className="mt-3 flex items-center justify-between rounded-xl border border-gold/40 bg-gold/10 p-3"
          >
            <div className="flex items-center gap-3">
              <span>⚔</span>
              <div>
                <div className="text-sm font-semibold">Mini-Boss: {phase.boss.title}</div>
                <div className="text-xs text-white/60">{phase.boss.setup}</div>
              </div>
            </div>
            <span className="chip">+{phase.boss.reward} XP</span>
          </Link>
        )}
      </div>
    </div>
  );
}
