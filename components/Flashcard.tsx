"use client";
import { useState } from "react";
import type { Card } from "@/lib/types";

export function Flashcard({ card }: { card: Card }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip-card mx-auto max-w-xl cursor-pointer ${flipped ? "flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      aria-label="flip card"
    >
      <div className="flip-inner min-h-[260px]">
        <div className="flip-face card flex min-h-[260px] flex-col items-center justify-center text-center">
          <div className="text-xs uppercase tracking-wider text-white/50">Question</div>
          <div className="mt-3 text-xl font-semibold">{card.q}</div>
          <div className="mt-6 text-xs text-white/50">Tap to flip ↺</div>
        </div>
        <div className="flip-face flip-back card flex min-h-[260px] flex-col justify-center">
          <div className="text-xs uppercase tracking-wider text-accent2">Answer</div>
          <div className="mt-2 text-base text-white/90">{card.a}</div>
          {card.examples && card.examples.length > 0 && (
            <ul className="mt-3 list-disc pl-5 text-xs text-white/60">
              {card.examples.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          )}
          <div className="mt-4 text-xs text-white/40">Tap to flip back ↺</div>
        </div>
      </div>
    </div>
  );
}
