"use client";
import Link from "next/link";
import { PHASES } from "@/lib/content";
import { useProgress } from "@/lib/store";
import { useEffect, useState } from "react";

const BRANCHES = [
  { name: "Foundations", phaseIds: ["p1"], skills: ["Tokens & Context", "Embeddings", "Transformers", "RLHF"] },
  { name: "Prompting", phaseIds: ["p1"], skills: ["Zero/Few-shot", "Chain-of-Thought", "ReAct"] },
  { name: "Agents", phaseIds: ["p2"], skills: ["Tool Calling", "Memory", "MCP", "Multi-agent"] },
  { name: "AI UX", phaseIds: ["p3"], skills: ["Intent Parsing", "HITL", "Streaming UX", "Failure UX"] },
  { name: "Evals", phaseIds: ["p4"], skills: ["LLM-as-Judge", "Golden Sets", "Red-team", "Guardrails", "Cost/Latency"] },
  { name: "Proof of Work", phaseIds: ["p5"], skills: ["No-code", "Low-code", "Local AI", "Ship-it"] },
];

export default function SkillTree() {
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">🌳 Skill Tree</div>
        <h1 className="mt-1 text-2xl font-bold">What you've mastered</h1>
        <p className="mt-1 text-sm text-white/70">Branches unlock as you complete phase lessons.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {BRANCHES.map((b) => {
          const phaseLessons = PHASES.filter((p) => b.phaseIds.includes(p.id)).flatMap(
            (p) => p.lessons
          );
          const done = mounted ? phaseLessons.filter((l) => completed[l.id]).length : 0;
          const total = phaseLessons.length;
          const pct = total ? (done / total) * 100 : 0;
          return (
            <div key={b.name} className="card">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">{b.name}</div>
                <span className="text-xs text-white/50">{done}/{total}</span>
              </div>
              <div className="mt-2 progress">
                <span style={{ width: `${pct}%` }} />
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {b.skills.map((s, i) => {
                  const unlocked = mounted && i < done;
                  return (
                    <li key={s} className={unlocked ? "tag-good" : "text-white/40"}>
                      {unlocked ? "✓" : "🔒"} {s}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
