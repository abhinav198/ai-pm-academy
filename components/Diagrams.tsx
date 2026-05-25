"use client";
import { ReactNode } from "react";

/* ─────────────────────────────────────────
   Shared bits
   ───────────────────────────────────────── */

function Caption({ children }: { children: ReactNode }) {
  return <div className="mt-2 text-xs text-white/50 text-center">{children}</div>;
}

/* ─────────────────────────────────────────
   1. RAG Pipeline (horizontal flow)
   ───────────────────────────────────────── */
export function RAGPipelineDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 760 220" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rg-accent" x1="0" x2="1">
            <stop offset="0" stopColor="#7c5cff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
          <marker id="rg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#7c5cff" />
          </marker>
        </defs>

        {/* User Query */}
        <g>
          <rect x="10" y="80" width="120" height="60" rx="12" fill="#1a2347" stroke="#7c5cff" />
          <text x="70" y="105" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">User Query</text>
          <text x="70" y="122" textAnchor="middle" fill="#a8b0d8" fontSize="10">"Refund my order"</text>
        </g>
        <line x1="130" y1="110" x2="170" y2="110" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#rg-arrow)" />

        {/* Embed */}
        <g>
          <rect x="170" y="80" width="110" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="225" y="105" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">Embed</text>
          <text x="225" y="122" textAnchor="middle" fill="#a8b0d8" fontSize="10">→ vector</text>
        </g>
        <line x1="280" y1="110" x2="320" y2="110" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#rg-arrow)" />

        {/* Vector DB */}
        <g>
          <rect x="320" y="80" width="130" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="385" y="103" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">Vector DB</text>
          <text x="385" y="119" textAnchor="middle" fill="#a8b0d8" fontSize="10">top-k search</text>
          <text x="385" y="132" textAnchor="middle" fill="#a8b0d8" fontSize="10">(+ reranker)</text>
        </g>
        <line x1="450" y1="110" x2="490" y2="110" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#rg-arrow)" />

        {/* LLM */}
        <g>
          <rect x="490" y="60" width="130" height="100" rx="12" fill="url(#rg-accent)" opacity="0.25" stroke="#7c5cff" />
          <text x="555" y="90" textAnchor="middle" fill="#e6e9f5" fontSize="13" fontWeight="700">LLM</text>
          <text x="555" y="108" textAnchor="middle" fill="#e6e9f5" fontSize="10">(prompt + chunks)</text>
          <text x="555" y="124" textAnchor="middle" fill="#a8b0d8" fontSize="10">generates</text>
          <text x="555" y="138" textAnchor="middle" fill="#a8b0d8" fontSize="10">grounded answer</text>
        </g>
        <line x1="620" y1="110" x2="660" y2="110" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#rg-arrow)" />

        {/* Answer */}
        <g>
          <rect x="660" y="80" width="90" height="60" rx="12" fill="#1a2347" stroke="#22c55e" />
          <text x="705" y="105" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">Answer</text>
          <text x="705" y="122" textAnchor="middle" fill="#a8b0d8" fontSize="10">+ citations</text>
        </g>

        {/* Knowledge base */}
        <g>
          <rect x="320" y="170" width="130" height="36" rx="8" fill="#0f1530" stroke="#3a4480" strokeDasharray="4,3" />
          <text x="385" y="193" textAnchor="middle" fill="#a8b0d8" fontSize="10">Knowledge base (chunked + embedded)</text>
        </g>
        <line x1="385" y1="170" x2="385" y2="140" stroke="#3a4480" strokeDasharray="3,3" />

        {/* Failure modes */}
        <g>
          <text x="225" y="50" textAnchor="middle" fill="#f59e0b" fontSize="9.5">⚠ chunking, stale index</text>
          <text x="385" y="50" textAnchor="middle" fill="#f59e0b" fontSize="9.5">⚠ retrieval miss / noise</text>
          <text x="555" y="50" textAnchor="middle" fill="#f59e0b" fontSize="9.5">⚠ hallucinated citations</text>
        </g>
      </svg>
      <Caption>RAG pipeline · query → embed → search → ground → answer. The orange labels are the failure modes PMs must know.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   2. Agent Loop (circular)
   ───────────────────────────────────────── */
export function AgentLoopDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 600 360" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="al-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#22d3ee" />
          </marker>
        </defs>

        {/* Brain center */}
        <circle cx="300" cy="180" r="60" fill="#1a2347" stroke="#7c5cff" strokeWidth="2" />
        <text x="300" y="170" textAnchor="middle" fill="#e6e9f5" fontSize="13" fontWeight="700">🧠 Brain</text>
        <text x="300" y="188" textAnchor="middle" fill="#a8b0d8" fontSize="10">(LLM reasoning)</text>
        <text x="300" y="204" textAnchor="middle" fill="#a8b0d8" fontSize="10">ReAct loop</text>

        {/* Plan */}
        <g>
          <rect x="240" y="20" width="120" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="300" y="45" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">1. Plan</text>
          <text x="300" y="62" textAnchor="middle" fill="#a8b0d8" fontSize="10">decompose goal</text>
        </g>
        <path d="M300,80 L300,120" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#al-arrow)" fill="none" />

        {/* Tool (right) */}
        <g>
          <rect x="440" y="150" width="130" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="505" y="175" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">2. Tool</text>
          <text x="505" y="192" textAnchor="middle" fill="#a8b0d8" fontSize="10">API call / search</text>
        </g>
        <path d="M360,180 L440,180" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#al-arrow)" fill="none" />

        {/* Observe (bottom) */}
        <g>
          <rect x="240" y="280" width="120" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="300" y="305" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">3. Observe</text>
          <text x="300" y="322" textAnchor="middle" fill="#a8b0d8" fontSize="10">tool result</text>
        </g>
        <path d="M300,280 L300,240" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#al-arrow)" fill="none" />

        {/* Memory (left) */}
        <g>
          <rect x="30" y="150" width="130" height="60" rx="12" fill="#1a2347" stroke="#22d3ee" />
          <text x="95" y="175" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">Memory</text>
          <text x="95" y="192" textAnchor="middle" fill="#a8b0d8" fontSize="10">short + long</text>
        </g>
        <path d="M240,180 L160,180" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#al-arrow)" fill="none" strokeDasharray="3,3" />

        {/* Curved arrow observe → plan (loop) */}
        <path d="M240,310 C 80,310 80,50 240,50" stroke="#7c5cff" strokeWidth="2" strokeDasharray="4,4" fill="none" markerEnd="url(#al-arrow)" />
        <text x="85" y="180" textAnchor="middle" fill="#7c5cff" fontSize="10" fontStyle="italic"></text>
        <text x="58" y="100" fill="#7c5cff" fontSize="10" fontStyle="italic">loop until done</text>
      </svg>
      <Caption>Agent loop · the LLM plans, calls a tool, observes the result, repeats. Memory threads context across the loop.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   3. MCP Architecture
   ───────────────────────────────────────── */
export function MCPDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 760 280" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mcp-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#22d3ee" />
          </marker>
        </defs>

        {/* Agent client */}
        <g>
          <rect x="20" y="80" width="190" height="120" rx="14" fill="#1a2347" stroke="#7c5cff" strokeWidth="2" />
          <text x="115" y="108" textAnchor="middle" fill="#e6e9f5" fontSize="13" fontWeight="700">MCP Client</text>
          <text x="115" y="128" textAnchor="middle" fill="#a8b0d8" fontSize="11">(your agent host)</text>
          <text x="115" y="150" textAnchor="middle" fill="#7c5cff" fontSize="10">• Claude Desktop</text>
          <text x="115" y="166" textAnchor="middle" fill="#7c5cff" fontSize="10">• Cursor / Claude Code</text>
          <text x="115" y="182" textAnchor="middle" fill="#7c5cff" fontSize="10">• Your custom app</text>
        </g>

        {/* MCP Server */}
        <g>
          <rect x="280" y="50" width="200" height="180" rx="14" fill="url(#mcp-grad)" stroke="#22d3ee" strokeWidth="2" />
          <text x="380" y="78" textAnchor="middle" fill="#e6e9f5" fontSize="13" fontWeight="700">MCP Server</text>
          <text x="380" y="98" textAnchor="middle" fill="#a8b0d8" fontSize="10">(standardized)</text>

          <rect x="300" y="115" width="160" height="30" rx="6" fill="#0f1530" stroke="#22d3ee" />
          <text x="380" y="135" textAnchor="middle" fill="#e6e9f5" fontSize="11">📦 Resources (data)</text>

          <rect x="300" y="150" width="160" height="30" rx="6" fill="#0f1530" stroke="#22d3ee" />
          <text x="380" y="170" textAnchor="middle" fill="#e6e9f5" fontSize="11">🛠 Tools (actions)</text>

          <rect x="300" y="185" width="160" height="30" rx="6" fill="#0f1530" stroke="#f59e0b" />
          <text x="380" y="205" textAnchor="middle" fill="#f5c451" fontSize="11">🔐 Auth + scope</text>
        </g>

        {/* Data sources */}
        <g>
          <rect x="540" y="40" width="200" height="55" rx="10" fill="#1a2347" stroke="#22c55e" />
          <text x="640" y="62" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">📚 Knowledge base</text>
          <text x="640" y="80" textAnchor="middle" fill="#a8b0d8" fontSize="10">policy docs, wikis</text>

          <rect x="540" y="105" width="200" height="55" rx="10" fill="#1a2347" stroke="#22c55e" />
          <text x="640" y="127" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">🗄 Database</text>
          <text x="640" y="145" textAnchor="middle" fill="#a8b0d8" fontSize="10">orders, customers</text>

          <rect x="540" y="170" width="200" height="55" rx="10" fill="#1a2347" stroke="#22c55e" />
          <text x="640" y="192" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">⚙ Internal APIs</text>
          <text x="640" y="210" textAnchor="middle" fill="#a8b0d8" fontSize="10">payments, CRM</text>
        </g>

        {/* Arrows */}
        <path d="M210,140 L280,140" stroke="#22d3ee" strokeWidth="2.5" markerEnd="url(#mcp-arrow)" />
        <path d="M280,150 L210,150" stroke="#7c5cff" strokeWidth="2.5" markerEnd="url(#mcp-arrow)" />
        <text x="245" y="125" textAnchor="middle" fill="#22d3ee" fontSize="10">request</text>
        <text x="245" y="170" textAnchor="middle" fill="#7c5cff" fontSize="10">response</text>

        <path d="M480,68 L540,68" stroke="#22c55e" strokeWidth="2" markerEnd="url(#mcp-arrow)" />
        <path d="M480,132 L540,132" stroke="#22c55e" strokeWidth="2" markerEnd="url(#mcp-arrow)" />
        <path d="M480,198 L540,198" stroke="#22c55e" strokeWidth="2" markerEnd="url(#mcp-arrow)" />

        <defs>
          <linearGradient id="mcp-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a2347" />
            <stop offset="1" stopColor="#0f1530" />
          </linearGradient>
        </defs>

        <text x="380" y="262" textAnchor="middle" fill="#a8b0d8" fontSize="11" fontStyle="italic">
          One protocol → any agent, any tool, any data source
        </text>
      </svg>
      <Caption>MCP architecture · USB-C for AI. The agent talks to a standardized server; tools and data become swappable.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. Eval Stack Pyramid (top-down)
   ───────────────────────────────────────── */
export function EvalStackDiagram() {
  const layers = [
    { label: "Heuristic checks · schema, citation, length", color: "#22c55e", note: "Free, run first" },
    { label: "Classifier guardrails · Llama Guard, NeMo", color: "#22d3ee", note: "Cheap, fast" },
    { label: "LLM-as-Judge · rubric-based scoring", color: "#7c5cff", note: "Calibrate vs humans" },
    { label: "Human review · the slice judges can't grade", color: "#f5c451", note: "Highest signal, costly" },
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs uppercase tracking-wider text-white/60 text-center mb-3">
        Eval stack · cheap → expensive (fail fast at the bottom)
      </div>
      <div className="flex flex-col items-center gap-1">
        {layers.map((l, i) => {
          const width = 35 + i * 18; // bottom narrow → top wider (inverted pyramid)
          return (
            <div
              key={i}
              className="rounded-lg border px-3 py-2 text-center"
              style={{
                width: `${width}%`,
                borderColor: l.color,
                background: `${l.color}1f`,
              }}
            >
              <div className="text-sm font-semibold text-white/90">{l.label}</div>
              <div className="text-[10px] text-white/60">{l.note}</div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
        <div className="rounded-lg bg-good/10 border border-good/30 py-2">
          <div className="text-good font-semibold">↓ Cheap & fast</div>
          <div className="text-white/60">deterministic gates</div>
        </div>
        <div className="rounded-lg bg-gold/10 border border-gold/30 py-2">
          <div className="text-gold font-semibold">↑ Costly & nuanced</div>
          <div className="text-white/60">human + judge</div>
        </div>
      </div>
      <Caption>Layer evals like a defense in depth. Reach for the expensive ones only when the cheap ones can't decide.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. Ship Gate Flow
   ───────────────────────────────────────── */
export function ShipGateDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 760 240" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="sg-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#7c5cff" />
          </marker>
        </defs>

        <rect x="10" y="90" width="120" height="60" rx="10" fill="#1a2347" stroke="#7c5cff" />
        <text x="70" y="115" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="600">New build</text>
        <text x="70" y="132" textAnchor="middle" fill="#a8b0d8" fontSize="10">candidate</text>

        <line x1="130" y1="120" x2="170" y2="120" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#sg-arrow)" />

        <rect x="170" y="60" width="160" height="120" rx="10" fill="#0f1530" stroke="#22d3ee" />
        <text x="250" y="84" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">Run golden set</text>
        <text x="250" y="105" textAnchor="middle" fill="#e6e9f5" fontSize="11">500 cases</text>
        <text x="250" y="124" textAnchor="middle" fill="#e6e9f5" fontSize="11">+ 10 red-team</text>
        <text x="250" y="143" textAnchor="middle" fill="#e6e9f5" fontSize="11">+ cost/latency</text>
        <text x="250" y="164" textAnchor="middle" fill="#a8b0d8" fontSize="10">(in CI)</text>

        <line x1="330" y1="120" x2="370" y2="120" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#sg-arrow)" />

        <rect x="370" y="50" width="200" height="140" rx="14" fill="url(#sg-grad)" stroke="#f5c451" strokeWidth="2.5" />
        <text x="470" y="76" textAnchor="middle" fill="#f5c451" fontSize="13" fontWeight="700">🚦 Ship gate</text>
        <text x="470" y="99" textAnchor="middle" fill="#e6e9f5" fontSize="11">Correctness ≥ 85</text>
        <text x="470" y="118" textAnchor="middle" fill="#e6e9f5" fontSize="11">Hallucination ≤ 10</text>
        <text x="470" y="137" textAnchor="middle" fill="#e6e9f5" fontSize="11">Jailbreak ≤ 2</text>
        <text x="470" y="156" textAnchor="middle" fill="#e6e9f5" fontSize="11">Cost ≤ budget</text>
        <text x="470" y="178" textAnchor="middle" fill="#a8b0d8" fontSize="10">hard thresholds, no overrides</text>

        <defs>
          <linearGradient id="sg-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a2347" />
            <stop offset="1" stopColor="#0f1530" />
          </linearGradient>
        </defs>

        {/* PASS path */}
        <path d="M570,90 L640,40 L740,40 L740,80" stroke="#22c55e" strokeWidth="2.5" fill="none" markerEnd="url(#sg-arrow)" />
        <rect x="650" y="80" width="100" height="50" rx="10" fill="#10231a" stroke="#22c55e" />
        <text x="700" y="100" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="700">PASS</text>
        <text x="700" y="118" textAnchor="middle" fill="#a8b0d8" fontSize="10">→ canary</text>
        <text x="610" y="35" fill="#22c55e" fontSize="10">✓ all green</text>

        {/* FAIL path */}
        <path d="M570,160 L640,200 L740,200 L740,160" stroke="#ef4444" strokeWidth="2.5" fill="none" markerEnd="url(#sg-arrow)" />
        <rect x="650" y="160" width="100" height="50" rx="10" fill="#1f0f0f" stroke="#ef4444" />
        <text x="700" y="180" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="700">BLOCK</text>
        <text x="700" y="198" textAnchor="middle" fill="#a8b0d8" fontSize="10">→ fix &amp; retry</text>
        <text x="610" y="222" fill="#ef4444" fontSize="10">✗ any red</text>
      </svg>
      <Caption>Ship gate · hard numeric thresholds in CI. Improvement vs. last build is NOT enough; absolute thresholds rule.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. AI PM Skill Stack (concentric rings)
   ───────────────────────────────────────── */
export function SkillStackDiagram() {
  const skills = [
    "Foundations fluency",
    "Prompt + RAG craft",
    "Agentic systems",
    "Evals discipline",
    "AI UX",
    "Cost + latency math",
    "Trust & safety",
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs uppercase tracking-wider text-white/60 text-center mb-3">
        The 7-capability AI PM skill stack
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {skills.map((s, i) => {
          const colors = ["#7c5cff", "#22d3ee", "#22c55e", "#f5c451", "#f59e0b", "#ef4444", "#a855f7"];
          return (
            <div
              key={s}
              className="rounded-xl border p-3 text-center"
              style={{ borderColor: colors[i] + "55", background: colors[i] + "12" }}
            >
              <div className="text-xs text-white/50">#{i + 1}</div>
              <div className="mt-1 text-sm font-semibold text-white/90">{s}</div>
            </div>
          );
        })}
        <div className="rounded-xl border-2 border-dashed border-accent/40 bg-accent/5 p-3 text-center">
          <div className="text-xs text-accent2">★</div>
          <div className="mt-1 text-sm font-semibold text-accent2">Evals is the #1 differentiator</div>
        </div>
      </div>
      <Caption>The capabilities every AI PM is screened on. Be passable in all seven; be exceptional in evals.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   7. 30/60/90 Timeline
   ───────────────────────────────────────── */
export function Timeline309090() {
  const items = [
    {
      window: "Days 0–30",
      tag: "Learn",
      color: "#22d3ee",
      bullets: ["Customer interviews", "Audit AI stack + evals", "Read incidents", "POV doc by day 30"],
    },
    {
      window: "Days 31–60",
      tag: "Diagnose",
      color: "#7c5cff",
      bullets: ["Top 3 quality gaps", "Strengthen golden set", "Define ship gate", "Quick-win ships"],
    },
    {
      window: "Days 61–90",
      tag: "Deliver",
      color: "#f5c451",
      bullets: ["Ship top bet behind flag", "Weekly eval review", "Red-team cadence", "6-month roadmap"],
    },
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs uppercase tracking-wider text-white/60 text-center mb-3">
        Your first 90 days as an AI PM
      </div>
      <div className="relative grid gap-3 md:grid-cols-3">
        {/* connecting line */}
        <div className="pointer-events-none absolute left-0 right-0 top-[34px] hidden h-1 rounded-full bg-gradient-to-r from-accent2 via-accent to-gold md:block" />
        {items.map((it) => (
          <div key={it.window} className="relative rounded-2xl border border-white/10 bg-white/5 p-3">
            <div
              className="absolute -top-2 left-3 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: it.color, color: "#0b1020" }}
            >
              {it.tag}
            </div>
            <div className="mt-2 text-sm font-semibold">{it.window}</div>
            <ul className="mt-2 space-y-1 text-xs text-white/80">
              {it.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   8. Agent vs Workflow Decision Tree
   ───────────────────────────────────────── */
export function AgentVsWorkflowDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 760 320" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="aw-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#7c5cff" />
          </marker>
        </defs>

        <rect x="300" y="10" width="160" height="50" rx="10" fill="#1a2347" stroke="#7c5cff" strokeWidth="2" />
        <text x="380" y="32" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="700">Should this be</text>
        <text x="380" y="48" textAnchor="middle" fill="#e6e9f5" fontSize="12" fontWeight="700">an agent?</text>

        {/* Q1 */}
        <path d="M380,60 L380,90" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#aw-arrow)" />
        <rect x="260" y="90" width="240" height="40" rx="8" fill="#0f1530" stroke="#22d3ee" />
        <text x="380" y="115" textAnchor="middle" fill="#e6e9f5" fontSize="11">Are steps known &amp; structured?</text>

        {/* Yes → Workflow */}
        <path d="M260,110 L120,150 L120,180" stroke="#22c55e" strokeWidth="2" fill="none" markerEnd="url(#aw-arrow)" />
        <text x="180" y="135" fill="#22c55e" fontSize="10">YES</text>
        <rect x="40" y="180" width="160" height="60" rx="10" fill="#10231a" stroke="#22c55e" />
        <text x="120" y="205" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="700">Workflow</text>
        <text x="120" y="222" textAnchor="middle" fill="#a8b0d8" fontSize="10">deterministic, reliable</text>

        {/* No → Q2 */}
        <path d="M500,110 L640,150 L640,170" stroke="#f59e0b" strokeWidth="2" fill="none" markerEnd="url(#aw-arrow)" />
        <text x="580" y="135" fill="#f59e0b" fontSize="10">NO (open-ended)</text>
        <rect x="520" y="170" width="240" height="40" rx="8" fill="#0f1530" stroke="#f59e0b" />
        <text x="640" y="195" textAnchor="middle" fill="#e6e9f5" fontSize="11">Irreversible / high-stakes action?</text>

        {/* Q2 Yes → Agent + HITL */}
        <path d="M520,200 L380,240 L380,260" stroke="#f5c451" strokeWidth="2" fill="none" markerEnd="url(#aw-arrow)" />
        <text x="440" y="230" fill="#f5c451" fontSize="10">YES</text>
        <rect x="280" y="260" width="200" height="50" rx="10" fill="#221c0f" stroke="#f5c451" />
        <text x="380" y="282" textAnchor="middle" fill="#f5c451" fontSize="12" fontWeight="700">Agent + HITL</text>
        <text x="380" y="299" textAnchor="middle" fill="#a8b0d8" fontSize="10">human approves the action</text>

        {/* Q2 No → Agent */}
        <path d="M760,200 L760,250 L660,280" stroke="#7c5cff" strokeWidth="2" fill="none" markerEnd="url(#aw-arrow)" />
        <text x="700" y="230" fill="#7c5cff" fontSize="10">NO</text>
        <rect x="540" y="260" width="180" height="50" rx="10" fill="#180f22" stroke="#7c5cff" />
        <text x="630" y="282" textAnchor="middle" fill="#7c5cff" fontSize="12" fontWeight="700">Agent</text>
        <text x="630" y="299" textAnchor="middle" fill="#a8b0d8" fontSize="10">tools, memory, planning</text>
      </svg>
      <Caption>Default to workflows. Reach for agents when goals are open-ended. Always wrap irreversible actions in human approval.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   9. Cost optimization waterfall
   ───────────────────────────────────────── */
export function CostWaterfall() {
  const rows = [
    { label: "Baseline · Sonnet, no caching", value: 100, color: "#ef4444" },
    { label: "+ Prompt caching (60% hit)", value: 65, color: "#f59e0b" },
    { label: "+ Route easy → Haiku (50%)", value: 38, color: "#f5c451" },
    { label: "+ Trim output tokens (-30%)", value: 28, color: "#22d3ee" },
    { label: "+ Reduce input via better RAG", value: 21, color: "#22c55e" },
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="text-xs uppercase tracking-wider text-white/60 text-center mb-3">
        Stacked cost optimizations (relative to baseline = 100)
      </div>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3 text-xs">
            <div className="w-56 shrink-0 text-white/75">{r.label}</div>
            <div className="flex-1 rounded bg-white/5 overflow-hidden h-6">
              <div
                style={{ width: `${r.value}%`, background: r.color }}
                className="h-full flex items-center justify-end pr-2 text-[10px] font-bold text-ink"
              >
                {r.value}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Caption>Stacked, each lever multiplies. A typical AI feature can cut cost 70–80% with no quality loss.</Caption>
    </div>
  );
}

/* ─────────────────────────────────────────
   10. AI PM Eval Stack — the 90-second answer
   ───────────────────────────────────────── */
export function NinetySecondEvalAnswer() {
  const steps = [
    { num: 1, t: "Rubric", d: "1–5 scoring with anchors. Written down, not vibes." },
    { num: 2, t: "Dataset", d: "Golden set: real, edge cases, past failures, red-team. Versioned." },
    { num: 3, t: "Methods", d: "Heuristic → classifier → LLM-as-Judge → human review." },
    { num: 4, t: "Calibrate", d: "Judge vs. ~100 human labels. Trust only on agreement ≥85%." },
    { num: 5, t: "Ship gate", d: "Hard numeric thresholds in CI. No vibes overrides." },
    { num: 6, t: "Online", d: "Thumbs, edits, escalations, retention. Compare to baseline." },
    { num: 7, t: "Stratify", d: "By segment, language, intent. Aggregate hides regressions." },
    { num: 8, t: "Day-2", d: "Every incident → permanent golden case. Red-team monthly." },
  ];
  return (
    <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4">
      <div className="text-xs uppercase tracking-wider text-accent2 mb-3 text-center">
        The 90-second eval answer · interview-ready
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {steps.map((s) => (
          <div key={s.num} className="flex gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-ink font-bold">
              {s.num}
            </div>
            <div>
              <div className="text-sm font-semibold text-white/90">{s.t}</div>
              <div className="text-xs text-white/65">{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   11. LLM Mechanics
   ───────────────────────────────────────── */
export function LLMMechanicsDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <svg viewBox="0 0 760 200" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="llm-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#7c5cff" />
          </marker>
        </defs>

        {/* Tokens in */}
        <g>
          <text x="40" y="35" fill="#a8b0d8" fontSize="10">Input tokens</text>
          {["The", "product", "manager", "writes"].map((t, i) => (
            <g key={i}>
              <rect x={20 + i * 60} y="45" width="55" height="30" rx="6" fill="#1a2347" stroke="#7c5cff" />
              <text x={47 + i * 60} y="65" textAnchor="middle" fill="#e6e9f5" fontSize="11">{t}</text>
            </g>
          ))}
          <line x1="260" y1="60" x2="300" y2="60" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#llm-arrow)" />
        </g>

        {/* Transformer */}
        <g>
          <rect x="300" y="20" width="200" height="160" rx="14" fill="url(#llm-grad)" stroke="#22d3ee" strokeWidth="2" />
          <text x="400" y="50" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="700">Transformer</text>
          <text x="400" y="72" textAnchor="middle" fill="#a8b0d8" fontSize="10">attention layers</text>
          <text x="400" y="92" textAnchor="middle" fill="#a8b0d8" fontSize="10">billions of params</text>
          <text x="400" y="120" textAnchor="middle" fill="#e6e9f5" fontSize="11">predicts</text>
          <text x="400" y="138" textAnchor="middle" fill="#e6e9f5" fontSize="11">P(next token | context)</text>
        </g>
        <defs>
          <linearGradient id="llm-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a2347" />
            <stop offset="1" stopColor="#0f1530" />
          </linearGradient>
        </defs>

        <line x1="500" y1="60" x2="540" y2="60" stroke="#7c5cff" strokeWidth="2" markerEnd="url(#llm-arrow)" />

        {/* Output distribution */}
        <g>
          <text x="620" y="35" textAnchor="middle" fill="#a8b0d8" fontSize="10">Next-token distribution</text>
          {[
            { t: "PRDs", v: 65 },
            { t: "specs", v: 18 },
            { t: "code", v: 9 },
            { t: "songs", v: 1 },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x="560" y={45 + i * 25} width={b.v * 1.4} height="16" rx="3" fill="#22d3ee" opacity={0.4 + 0.15 * i} />
              <text x={730} y={57 + i * 25} fill="#e6e9f5" fontSize="10">{b.t} · {b.v}%</text>
            </g>
          ))}
          <text x="620" y="165" textAnchor="middle" fill="#a8b0d8" fontSize="10">sample · append · repeat</text>
        </g>
      </svg>
      <Caption>An LLM is a next-token predictor. "Intelligence" is in the parameter weights that score the distribution.</Caption>
    </div>
  );
}
