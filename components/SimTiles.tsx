"use client";
import Link from "next/link";

const TILES = [
  { href: "/sim/eval", emoji: "🧪", title: "Eval Bench", sub: "LLM-as-Judge, golden sets, ship-gate" },
  { href: "/sim/cost", emoji: "💰", title: "Cost Calc", sub: "Token math + caching wins" },
  { href: "/sim/rag", emoji: "🔍", title: "RAG Playground", sub: "Chunk, retrieve, rerank" },
  { href: "/sim/guardrails", emoji: "🛡", title: "Guardrails", sub: "Block prompt injection" },
  { href: "/sim/mcp", emoji: "🔌", title: "MCP Wiring", sub: "Scope agent to safe tools" },
];

export function SimTiles() {
  return (
    <div className="card">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs uppercase tracking-wider text-white/60">Sim Lab (open anytime)</div>
        <Link href="/glossary" className="text-xs text-white/60 hover:text-white">Glossary →</Link>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
        {TILES.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="rounded-xl border border-white/10 bg-white/5 p-3 transition-all hover:bg-white/10 hover:border-accent/40"
          >
            <div className="text-2xl">{t.emoji}</div>
            <div className="mt-1 text-sm font-semibold">{t.title}</div>
            <div className="text-xs text-white/60">{t.sub}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
