"use client";
import Link from "next/link";
import { PHASES } from "@/lib/content";
import { useProgress } from "@/lib/store";
import { useEffect, useState } from "react";

function phaseProgress(phaseId: string, completed: Record<string, true>) {
  const phase = PHASES.find((p) => p.id === phaseId)!;
  const total = phase.lessons.length;
  const done = phase.lessons.filter((l) => completed[l.id]).length;
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

export function QuestMap() {
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="card">
      <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Quest Map</div>
      <div className="relative overflow-x-auto">
        <div className="flex min-w-max items-center gap-2 px-2 py-4">
          {PHASES.map((p, i) => {
            const { pct, done, total } = mounted
              ? phaseProgress(p.id, completed)
              : { pct: 0, done: 0, total: p.lessons.length };
            const status = pct === 100 ? "done" : "active";
            return (
              <div key={p.id} className="flex items-center gap-2">
                <Link
                  href={`/phase/${p.id}`}
                  className={`group relative w-48 rounded-2xl border p-4 transition-all ${
                    status === "done"
                      ? "border-good/40 bg-good/10"
                      : "border-accent/60 bg-accent/10 hover:glow-ring"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <span>Phase {p.num}</span>
                    <span>·</span>
                    <span>{status === "done" ? "✓" : "▶"}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold">{p.title}</div>
                  <div className="text-xs text-white/60">{p.subtitle}</div>
                  <div className="mt-3 progress">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-1 text-[10px] text-white/50">
                    {done}/{total} lessons
                  </div>
                </Link>
                {i < PHASES.length - 1 && (
                  <div className="h-px w-6 bg-white/15" />
                )}
              </div>
            );
          })}
          <div className="h-px w-6 bg-white/15" />
          <Link
            href="/boss"
            className="w-40 rounded-2xl border border-gold/40 bg-gold/10 p-4"
          >
            <div className="text-xs text-gold">FINAL BOSS</div>
            <div className="mt-1 text-sm font-semibold">Ship an Agent</div>
            <div className="text-xs text-white/60">Pass the ship gate</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
