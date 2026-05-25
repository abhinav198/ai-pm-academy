"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type Chunk = { id: string; text: string; topic: string };

const KB: Chunk[] = [
  { id: "k1", text: "Customers may request a refund within 30 days of purchase if the item is unused and in original packaging.", topic: "refund" },
  { id: "k2", text: "Refunds for digital downloads are not permitted once the file has been accessed.", topic: "refund" },
  { id: "k3", text: "Gift cards are non-refundable but may be reissued if defective at the time of sale.", topic: "refund" },
  { id: "k4", text: "International refunds are processed in the original currency; exchange-rate fluctuations are not reimbursed.", topic: "refund" },
  { id: "k5", text: "Shipping fees are non-refundable except where the carrier is at fault.", topic: "shipping" },
  { id: "k6", text: "Holiday returns purchased between Nov 15 and Dec 24 may be returned through Jan 31.", topic: "holiday" },
  { id: "k7", text: "Our office hours are Monday-Friday 9am-5pm Pacific.", topic: "support" },
  { id: "k8", text: "We accept Visa, Mastercard, AmEx, and PayPal for purchases over $5.", topic: "billing" },
  { id: "k9", text: "Loyalty members earn 2 points per dollar spent on eligible items.", topic: "loyalty" },
  { id: "k10", text: "Subscription products auto-renew unless canceled 24 hours before the billing date.", topic: "billing" },
];

const QUERIES: { q: string; gold: string[]; topic: string }[] = [
  { q: "Can I get a refund on a gift card?", gold: ["k3"], topic: "refund" },
  { q: "Holiday return policy?", gold: ["k6"], topic: "holiday" },
  { q: "Refund on a downloaded ebook?", gold: ["k2"], topic: "refund" },
  { q: "What payment methods do you take?", gold: ["k8"], topic: "billing" },
  { q: "International refund in USD?", gold: ["k4"], topic: "refund" },
];

function score(chunk: Chunk, q: string, topic: string) {
  // Deterministic but plausible "similarity"
  const qWords = q.toLowerCase().split(/\W+/).filter(Boolean);
  let s = 0;
  qWords.forEach((w) => {
    if (chunk.text.toLowerCase().includes(w)) s += 1;
  });
  if (chunk.topic === topic) s += 1.5;
  return s + (Math.sin(chunk.id.charCodeAt(1) + q.length) + 1) * 0.2;
}

export default function RAGPlayground() {
  const [qIdx, setQIdx] = useState(0);
  const [topK, setTopK] = useState(4);
  const [reranker, setReranker] = useState(true);
  const [noise, setNoise] = useState(0);
  const q = QUERIES[qIdx];

  const ranked = useMemo(() => {
    const noisy = [...KB];
    if (noise > 0) {
      for (let i = 0; i < noise; i++) {
        noisy.push({
          id: `n${i}`,
          text: `Unrelated marketing copy about feature ${i}.`,
          topic: "noise",
        });
      }
    }
    const scored = noisy
      .map((c) => ({ ...c, s: score(c, q.q, q.topic) + (c.topic === "noise" ? 0.6 : 0) }))
      .sort((a, b) => b.s - a.s);

    let top = scored.slice(0, Math.max(topK * 2, topK));
    if (reranker) {
      // rerank prefers exact-topic
      top = top.sort((a, b) => {
        const at = a.topic === q.topic ? 1 : 0;
        const bt = b.topic === q.topic ? 1 : 0;
        return bt - at || b.s - a.s;
      });
    }
    return top.slice(0, topK);
  }, [qIdx, topK, reranker, noise, q]);

  const hit = ranked.some((c) => q.gold.includes(c.id));
  const grounded = hit;

  const answer = grounded
    ? `Based on policy: ${KB.find((c) => q.gold.includes(c.id))!.text}`
    : "I don't have enough policy context to answer confidently. Escalating to a human.";

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">🔍 RAG Playground</div>
        <h1 className="mt-1 text-2xl font-bold">Tune retrieval, watch grounding</h1>
        <p className="mt-1 text-sm text-white/70">
          Pick a query, tune top-k / reranker / noise. See whether the right doc is retrieved and whether the answer is grounded.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <div>
            <label className="text-xs text-white/60">Query</label>
            <select
              value={qIdx}
              onChange={(e) => setQIdx(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 p-2 text-sm"
            >
              {QUERIES.map((q, i) => (
                <option key={i} value={i} className="bg-ink">
                  {q.q}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-white/60">Top-k</label>
              <span className="text-xs font-mono">{topK}</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={topK}
              onChange={(e) => setTopK(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={reranker}
              onChange={(e) => setReranker(e.target.checked)}
            />{" "}
            Reranker on
          </label>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-white/60">Noise docs in KB</label>
              <span className="text-xs font-mono">{noise}</span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              value={noise}
              onChange={(e) => setNoise(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
            <div className="font-semibold text-white/90">Try it</div>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Turn the reranker off. Watch precision drop with noise.</li>
              <li>Set top-k = 1 with noise = 10. The "wrong" doc often wins.</li>
              <li>Restore reranker, top-k = 4 — usually the right balance.</li>
            </ul>
          </div>
        </div>

        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-white/60">Retrieved chunks</div>
            <span className={`chip ${hit ? "tag-good" : "tag-bad"}`}>
              {hit ? "✓ Gold doc retrieved" : "✗ Gold doc missed"}
            </span>
          </div>
          <ul className="space-y-2">
            {ranked.map((c) => {
              const isGold = q.gold.includes(c.id);
              const isNoise = c.topic === "noise";
              return (
                <li
                  key={c.id}
                  className={`rounded-lg border p-2 text-sm ${
                    isGold
                      ? "border-good/40 bg-good/10"
                      : isNoise
                      ? "border-bad/40 bg-bad/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <div className="text-xs text-white/50">
                    {c.id} · {c.topic} · score {c.s.toFixed(2)}
                  </div>
                  <div>{c.text}</div>
                </li>
              );
            })}
          </ul>

          <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm">
            <div className="text-xs uppercase tracking-wider text-accent2">Agent answer</div>
            <div className="mt-1">{answer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
