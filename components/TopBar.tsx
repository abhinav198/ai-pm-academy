"use client";
import Link from "next/link";
import { useProgress, levelFromXp } from "@/lib/store";
import { useEffect, useState } from "react";

export function TopBar() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak);
  const badges = useProgress((s) => s.badges);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const lvl = levelFromXp(xp);
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="text-xl">🎮</span>
          <span>AI PM Academy</span>
        </Link>
        <nav className="ml-4 hidden flex-wrap gap-1 md:flex">
          <Link href="/basics" className="btn btn-ghost text-xs">📘 Basics</Link>
          <Link href="/interview" className="btn btn-ghost text-xs">🎯 Interview Prep</Link>
          <Link href="/sim/eval" className="btn btn-ghost text-xs">🧪 Eval Lab</Link>
          <Link href="/sim/cost" className="btn btn-ghost text-xs">💰 Cost</Link>
          <Link href="/sim/rag" className="btn btn-ghost text-xs">🔍 RAG</Link>
          <Link href="/sim/guardrails" className="btn btn-ghost text-xs">🛡 Guard</Link>
          <Link href="/sim/mcp" className="btn btn-ghost text-xs">🔌 MCP</Link>
          <Link href="/glossary" className="btn btn-ghost text-xs">📖 Glossary</Link>
          <Link href="/skill-tree" className="btn btn-ghost text-xs">🌳 Skills</Link>
          <Link href="/cert" className="btn btn-ghost text-xs">🎓 Cert</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3 text-xs">
          {mounted && (
            <>
              <span className="chip">Lvl {lvl}</span>
              <span className="chip">💎 {xp.toLocaleString()} XP</span>
              <span className="chip">🔥 {streak}</span>
              <span className="chip">🏅 {badges.length}</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
