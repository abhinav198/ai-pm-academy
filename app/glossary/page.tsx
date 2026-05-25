"use client";
import { useState } from "react";
import Link from "next/link";
import { GLOSSARY } from "@/lib/content";

export default function Glossary() {
  const [q, setQ] = useState("");
  const filtered = GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(q.toLowerCase()) ||
      g.def.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">📖 Glossary</div>
        <h1 className="mt-1 text-2xl font-bold">PM-friendly AI terms</h1>
        <input
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 p-2 text-sm focus:border-accent focus:outline-none"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((g) => (
          <div key={g.term} className="card">
            <div className="text-sm font-semibold text-accent2">{g.term}</div>
            <div className="mt-1 text-sm text-white/80">{g.def}</div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-sm text-white/60">No matches.</div>}
      </div>
    </div>
  );
}
