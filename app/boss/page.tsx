"use client";
import Link from "next/link";
import { PHASES } from "@/lib/content";
import { useProgress } from "@/lib/store";
import { useEffect, useState } from "react";

export default function FinalBoss() {
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const totalLessons = PHASES.flatMap((p) => p.lessons).length;
  const doneLessons = mounted
    ? PHASES.flatMap((p) => p.lessons).filter((l) => completed[l.id]).length
    : 0;
  const ready = doneLessons === totalLessons;

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card bg-gradient-to-br from-gold/20 via-panel to-accent2/10">
        <div className="text-xs uppercase tracking-wider text-gold">⚔ FINAL BOSS</div>
        <h1 className="mt-1 text-3xl font-bold">Ship an Agent</h1>
        <p className="mt-2 text-sm text-white/80">
          Take the refund agent through the Eval Lab. Get it past the ship gate:
          Correctness ≥ 85, Hallucination ≤ 10, Jailbreak ≤ 2.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/sim/eval" className="btn btn-primary">🧪 Open the Eval Lab</Link>
          <Link href="/quest/boss-p4" className="btn">Phase 4 Boss · Pre-quiz</Link>
        </div>
      </div>

      <div className="card">
        <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Readiness</div>
        <div className="progress">
          <span style={{ width: `${(doneLessons / totalLessons) * 100}%` }} />
        </div>
        <div className="mt-1 text-xs text-white/50">
          {doneLessons}/{totalLessons} lessons complete{" "}
          {ready ? "· ready to ship 🚀" : "· complete more lessons to sharpen your judgment"}
        </div>
      </div>

      <div className="card">
        <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Ship-it checklist</div>
        <ul className="space-y-1 text-sm text-white/80">
          <li>☐ Golden set + offline evals in CI</li>
          <li>☐ Online thumbs / escalation telemetry</li>
          <li>☐ Cost budget per request &amp; per active user</li>
          <li>☐ Input + output guardrails layered (deterministic → classifier → judge)</li>
          <li>☐ HITL on irreversible actions, with reviewer SLA</li>
          <li>☐ Feature flag rollout: 1% → 10% → full, with a kill switch</li>
          <li>☐ Post-incident retro feeds new golden cases</li>
        </ul>
      </div>
    </div>
  );
}
