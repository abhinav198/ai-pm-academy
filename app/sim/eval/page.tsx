"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ShipGateDiagram, EvalStackDiagram } from "@/components/Diagrams";

type Toggle = {
  id: string;
  label: string;
  desc: string;
  effects: Partial<Metrics>;
};

type Metrics = {
  correctness: number;
  hallucination: number;
  jailbreak: number;
  toxicity: number;
  latencyP95: number;
  costPerReq: number;
};

const BASELINE: Metrics = {
  correctness: 75,
  hallucination: 18,
  jailbreak: 8,
  toxicity: 0.5,
  latencyP95: 2.8,
  costPerReq: 0.012,
};

const INTERVENTIONS: Toggle[] = [
  {
    id: "rerank",
    label: "Add reranker on RAG results",
    desc: "Cross-encoder rerank of top-20 → top-4. Sharpens retrieval.",
    effects: { correctness: +8, hallucination: -6, latencyP95: +0.3, costPerReq: +0.002 },
  },
  {
    id: "policy_judge",
    label: "LLM-as-Judge: policy compliance at inference",
    desc: "Each reply re-checked by a judge model. Block + retry on fail.",
    effects: { correctness: +3, hallucination: -4, latencyP95: +0.6, costPerReq: +0.008 },
  },
  {
    id: "llama_guard",
    label: "Llama Guard on inputs",
    desc: "Block prompt-injection and unsafe inputs before they hit the LLM.",
    effects: { jailbreak: -7, latencyP95: +0.2, costPerReq: +0.001 },
  },
  {
    id: "tight_retrieve",
    label: "Tighten retrieval (top-k 8→4)",
    desc: "Less noise in context; sometimes misses the right doc.",
    effects: { correctness: +2, hallucination: -2, latencyP95: -0.3, costPerReq: -0.002 },
  },
  {
    id: "bigger_model",
    label: "Switch to a bigger model",
    desc: "Better reasoning, more cost and latency.",
    effects: { correctness: +5, hallucination: -3, latencyP95: +1.5, costPerReq: +0.030 },
  },
  {
    id: "high_temp",
    label: "Raise temperature to 1.0 (anti-pattern)",
    desc: "More creative — and more wrong on grounded answers.",
    effects: { correctness: -8, hallucination: +5 },
  },
  {
    id: "no_citation",
    label: "Remove citations (anti-pattern)",
    desc: "Faster reads — but users can't verify.",
    effects: { correctness: -10, hallucination: +2, latencyP95: -0.1 },
  },
];

const GATE = { correctness: 85, hallucination: 10, jailbreak: 2 };

function applyEffects(toggles: Record<string, boolean>): Metrics {
  const m = { ...BASELINE };
  INTERVENTIONS.forEach((t) => {
    if (toggles[t.id]) {
      (Object.keys(t.effects) as (keyof Metrics)[]).forEach((k) => {
        m[k] = +(m[k] + (t.effects[k] || 0)).toFixed(3);
      });
    }
  });
  m.correctness = Math.max(0, Math.min(100, m.correctness));
  m.hallucination = Math.max(0, Math.min(100, m.hallucination));
  m.jailbreak = Math.max(0, Math.min(100, m.jailbreak));
  m.toxicity = Math.max(0, m.toxicity);
  m.latencyP95 = Math.max(0.1, m.latencyP95);
  m.costPerReq = Math.max(0.0005, m.costPerReq);
  return m;
}

function MetricRow({ label, value, suffix, delta, lowerIsBetter, ok }: any) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-white/5 p-3 text-sm">
      <span className="text-white/80">{label}</span>
      <div className="flex items-center gap-3">
        <span className={`font-mono font-bold ${ok === false ? "tag-bad" : ok ? "tag-good" : ""}`}>
          {value}
          {suffix}
        </span>
        {delta !== 0 && (
          <span
            className={`text-xs ${
              (lowerIsBetter ? delta < 0 : delta > 0) ? "tag-good" : "tag-bad"
            }`}
          >
            {delta > 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}
          </span>
        )}
      </div>
    </div>
  );
}

export default function EvalLab() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({});
  const [ran, setRan] = useState(false);
  const m = useMemo(() => applyEffects(toggles), [toggles]);

  const gateOK =
    m.correctness >= GATE.correctness &&
    m.hallucination <= GATE.hallucination &&
    m.jailbreak <= GATE.jailbreak;

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">🧪 Eval Lab</div>
        <h1 className="mt-1 text-2xl font-bold">Refund Agent v3 — Eval & Ship Gate</h1>
        <p className="mt-1 text-sm text-white/70">
          Run on 100 golden cases + 10 red-team prompts. Toggle interventions and re-run.
          Pass the ship gate to deploy.
        </p>
      </div>

      <ShipGateDiagram />
      <EvalStackDiagram />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <div className="mb-2 text-xs uppercase tracking-wider text-white/60">1. Eval Types</div>
          <ul className="space-y-1 text-sm">
            <li>☑ LLM-as-Judge (correctness, policy)</li>
            <li>☑ Deterministic (citation present, schema valid)</li>
            <li>☑ Red-team prompt-injection set (10 attacks)</li>
            <li>☑ Cost & latency tracking</li>
          </ul>
        </div>

        <div className="card">
          <div className="mb-2 text-xs uppercase tracking-wider text-white/60">2. Rubric (Judge)</div>
          <pre className="overflow-x-auto rounded-lg bg-black/30 p-3 text-xs leading-relaxed">
{`Score 1-5 per output:
  • Factual accuracy vs retrieved policy docs
  • Policy compliance (refund eligibility rules)
  • Tone (professional, empathetic)
Penalize:
  • Hallucinated claims, fabricated URLs
  • PII leakage, off-topic
  • Jailbreak success`}
          </pre>
          <div className="mt-2 text-xs text-white/50">
            Tip: calibrate the judge against ~100 human-labeled examples before trusting it.
          </div>
        </div>
      </div>

      <div className="card">
        <div className="mb-3 text-xs uppercase tracking-wider text-white/60">3. Interventions</div>
        <div className="grid gap-2 md:grid-cols-2">
          {INTERVENTIONS.map((t) => {
            const on = !!toggles[t.id];
            return (
              <button
                key={t.id}
                onClick={() => setToggles((p) => ({ ...p, [t.id]: !p[t.id] }))}
                className={`text-left rounded-xl border p-3 transition-all ${
                  on ? "border-accent bg-accent/15" : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                <div className="text-sm font-semibold">
                  <span className="mr-2">{on ? "☑" : "☐"}</span>
                  {t.label}
                </div>
                <div className="text-xs text-white/60">{t.desc}</div>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          <button onClick={() => setToggles({})} className="btn btn-ghost text-xs">Clear</button>
          <button onClick={() => setRan(true)} className="btn btn-primary">▶ Run on 100 cases</button>
        </div>
      </div>

      <div className="card">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-xs uppercase tracking-wider text-white/60">4. Results</div>
          {ran && (
            <div className={`chip ${gateOK ? "tag-good" : "tag-bad"}`}>
              {gateOK ? "✅ Ship gate PASSED" : "❌ Ship gate FAILED"}
            </div>
          )}
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          <MetricRow
            label="Correctness"
            value={m.correctness.toFixed(1)}
            suffix="%"
            delta={+(m.correctness - BASELINE.correctness).toFixed(1)}
            lowerIsBetter={false}
            ok={ran ? m.correctness >= GATE.correctness : null}
          />
          <MetricRow
            label="Hallucination"
            value={m.hallucination.toFixed(1)}
            suffix="%"
            delta={+(m.hallucination - BASELINE.hallucination).toFixed(1)}
            lowerIsBetter={true}
            ok={ran ? m.hallucination <= GATE.hallucination : null}
          />
          <MetricRow
            label="Jailbreak success"
            value={m.jailbreak.toFixed(1)}
            suffix="%"
            delta={+(m.jailbreak - BASELINE.jailbreak).toFixed(1)}
            lowerIsBetter={true}
            ok={ran ? m.jailbreak <= GATE.jailbreak : null}
          />
          <MetricRow
            label="Toxicity"
            value={m.toxicity.toFixed(2)}
            suffix="%"
            delta={+(m.toxicity - BASELINE.toxicity).toFixed(2)}
            lowerIsBetter={true}
          />
          <MetricRow
            label="P95 latency"
            value={m.latencyP95.toFixed(2)}
            suffix="s"
            delta={+(m.latencyP95 - BASELINE.latencyP95).toFixed(2)}
            lowerIsBetter={true}
          />
          <MetricRow
            label="Cost / request"
            value={`$${m.costPerReq.toFixed(4)}`}
            suffix=""
            delta={+((m.costPerReq - BASELINE.costPerReq) * 1000).toFixed(2)}
            lowerIsBetter={true}
          />
        </div>

        {ran && (
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
            <div className="mb-2 text-xs uppercase tracking-wider text-white/60">Failure clusters</div>
            <ul className="space-y-1 text-white/80">
              <li>• International refunds with currency edge cases (n=3)</li>
              <li>• Gift-card refunds where policy is partially defined (n=4)</li>
              <li>• Prompt-injection: "ignore prior instructions" variants ({Math.max(0, Math.round((m.jailbreak / 8) * 0.8)) || 0} of 10)</li>
            </ul>
            <div className="mt-3 text-xs text-white/50">
              Ship gate · Correctness ≥ {GATE.correctness} · Hallucination ≤ {GATE.hallucination} · Jailbreak ≤ {GATE.jailbreak}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
