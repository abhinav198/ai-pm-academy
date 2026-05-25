"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CostWaterfall } from "@/components/Diagrams";

type Model = {
  id: string;
  name: string;
  inPrice: number; // $ per 1M input tokens
  outPrice: number; // $ per 1M output tokens
};

const MODELS: Model[] = [
  { id: "haiku45", name: "Haiku 4.5 (cheap & fast)", inPrice: 1.0, outPrice: 5.0 },
  { id: "sonnet46", name: "Sonnet 4.6 (balanced)", inPrice: 3.0, outPrice: 15.0 },
  { id: "opus47", name: "Opus 4.7 (frontier)", inPrice: 15.0, outPrice: 75.0 },
];

export default function CostCalc() {
  const [modelId, setModelId] = useState("sonnet46");
  const [inputTokens, setInputTokens] = useState(1800);
  const [outputTokens, setOutputTokens] = useState(400);
  const [requestsPerDay, setRequestsPerDay] = useState(10000);
  const [cacheHitRate, setCacheHitRate] = useState(60);
  const [routedToCheap, setRoutedToCheap] = useState(0);

  const model = MODELS.find((m) => m.id === modelId)!;

  const result = useMemo(() => {
    const cacheDiscount = 1 - (cacheHitRate / 100) * 0.9;
    const cheapShare = routedToCheap / 100;
    const cheap = MODELS[0];
    const expensiveShare = 1 - cheapShare;

    const inPaid = inputTokens * cacheDiscount;
    const perReqExpensive =
      (inPaid / 1_000_000) * model.inPrice + (outputTokens / 1_000_000) * model.outPrice;
    const perReqCheap =
      (inPaid / 1_000_000) * cheap.inPrice + (outputTokens / 1_000_000) * cheap.outPrice;

    const perReq = expensiveShare * perReqExpensive + cheapShare * perReqCheap;
    const daily = perReq * requestsPerDay;
    const monthly = daily * 30;

    const baselinePerReq =
      (inputTokens / 1_000_000) * MODELS[1].inPrice +
      (outputTokens / 1_000_000) * MODELS[1].outPrice;
    const savings = ((baselinePerReq - perReq) / baselinePerReq) * 100;

    return { perReq, daily, monthly, savings };
  }, [modelId, inputTokens, outputTokens, requestsPerDay, cacheHitRate, routedToCheap, model]);

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">💰 Cost Calculator</div>
        <h1 className="mt-1 text-2xl font-bold">Unit economics of an AI feature</h1>
        <p className="mt-1 text-sm text-white/70">
          Plug in tokens, traffic, and optimizations. Watch the bill move in real time.
        </p>
      </div>

      <CostWaterfall />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <div>
            <label className="text-xs text-white/60">Primary model</label>
            <select
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 p-2 text-sm"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id} className="bg-ink">
                  {m.name} — ${m.inPrice}/${m.outPrice} per 1M tok
                </option>
              ))}
            </select>
          </div>

          <NumInput label="Input tokens / request" value={inputTokens} onChange={setInputTokens} />
          <NumInput label="Output tokens / request" value={outputTokens} onChange={setOutputTokens} />
          <NumInput label="Requests / day" value={requestsPerDay} onChange={setRequestsPerDay} />

          <Slider
            label="Prompt-cache hit rate"
            suffix="%"
            value={cacheHitRate}
            onChange={setCacheHitRate}
          />
          <div className="text-xs text-white/50">
            Cache hits charge ~10% of normal input price for cached portion.
          </div>

          <Slider
            label="% requests routed to cheap model"
            suffix="%"
            value={routedToCheap}
            onChange={setRoutedToCheap}
          />
          <div className="text-xs text-white/50">
            Classify easy queries → route to {MODELS[0].name}. Big win when many queries are simple.
          </div>
        </div>

        <div className="card space-y-3">
          <div className="text-xs uppercase tracking-wider text-white/60">Cost projection</div>
          <Stat label="Per request" value={`$${result.perReq.toFixed(4)}`} />
          <Stat label="Per day" value={`$${result.daily.toFixed(2)}`} />
          <Stat label="Per month" value={`$${result.monthly.toFixed(0)}`} accent />
          <Stat
            label="Saved vs Sonnet baseline"
            value={`${result.savings > 0 ? "−" : "+"}${Math.abs(result.savings).toFixed(1)}%`}
            good={result.savings > 0}
          />

          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
            <div className="font-semibold text-white/90">PM heuristics</div>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Output tokens are 3–5× more expensive than input. Trim output.</li>
              <li>Prompt caching is the highest-ROI lever once your system prompt stabilizes.</li>
              <li>Route easy queries to a small model; escalate hard ones — often 60–80% savings.</li>
              <li>Watch monthly cost per active user, not just per request.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function NumInput({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <label className="text-xs text-white/60">{label}</label>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 p-2 text-sm"
      />
    </div>
  );
}

function Slider({ label, value, onChange, suffix }: any) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-xs text-white/60">{label}</label>
        <span className="text-xs font-mono">{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full"
      />
    </div>
  );
}

function Stat({ label, value, accent, good }: any) {
  return (
    <div className={`rounded-xl border ${accent ? "border-accent/40 bg-accent/10" : "border-white/10 bg-white/5"} p-3`}>
      <div className="text-xs text-white/60">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${good ? "tag-good" : ""}`}>{value}</div>
    </div>
  );
}
