"use client";
import Link from "next/link";

export function Hero() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Link
        href="/basics"
        className="card group bg-gradient-to-br from-accent/20 via-panel to-accent2/10 transition-all hover:from-accent/30"
      >
        <div className="text-xs uppercase tracking-wider text-accent2">📘 Start here</div>
        <div className="mt-1 text-xl font-bold">Gen AI &amp; Agentic AI — the Primer</div>
        <p className="mt-1 text-sm text-white/75">
          Everything a PM needs to be dangerous: LLMs, tokens, RAG, agents, MCP, multi-agent, and
          evals — in plain language with "why PMs care" callouts.
        </p>
        <div className="mt-3 text-sm text-accent2 group-hover:underline">Read the primer →</div>
      </Link>
      <Link
        href="/interview"
        className="card group bg-gradient-to-br from-gold/20 via-panel to-accent2/10 transition-all hover:from-gold/30"
      >
        <div className="text-xs uppercase tracking-wider text-gold">🎯 New</div>
        <div className="mt-1 text-xl font-bold">AI PM Interview Prep</div>
        <p className="mt-1 text-sm text-white/75">
          Frameworks, 8 practice questions with model answers, the 90-second eval response,
          and a 30/60/90 plan. Inspired by Aakash Gupta's "Grow Product."
        </p>
        <div className="mt-3 text-sm text-gold group-hover:underline">Open prep →</div>
      </Link>
    </div>
  );
}
