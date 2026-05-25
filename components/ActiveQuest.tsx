"use client";
import Link from "next/link";
import { ACTIVE_QUEST_ID, findScenario } from "@/lib/content";

export function ActiveQuest() {
  const q = findScenario(ACTIVE_QUEST_ID);
  if (!q) return null;
  return (
    <div className="card bg-gradient-to-br from-accent/15 via-panel to-accent2/10">
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex-1 min-w-[260px]">
          <div className="text-xs uppercase tracking-wider text-accent2">
            ⚔ Active Quest · Phase 3 · Lesson 2
          </div>
          <div className="mt-1 text-lg font-semibold">{q.title}</div>
          <div className="mt-1 text-sm text-white/70">{q.setup}</div>
          <div className="mt-3 flex items-center gap-3 text-xs">
            <span className="chip">Reward +{q.reward} XP</span>
            {q.badge && <span className="chip">🏅 {q.badge}</span>}
            <span className="chip">Difficulty · {q.difficulty}</span>
          </div>
        </div>
        <Link href={`/quest/${q.id}`} className="btn btn-primary">
          ▶ Play Scenario
        </Link>
      </div>
    </div>
  );
}
