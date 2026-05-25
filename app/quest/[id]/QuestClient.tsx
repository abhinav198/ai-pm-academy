"use client";
import Link from "next/link";
import { findScenario } from "@/lib/content";
import { ScenarioRunner } from "@/components/ScenarioRunner";

export function QuestClient({ id }: { id: string }) {
  const scenario = findScenario(id);
  if (!scenario) {
    return (
      <div className="card">
        <p>Quest not found.</p>
        <Link href="/" className="btn btn-ghost mt-3">← Back</Link>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <ScenarioRunner scenario={scenario} />
    </div>
  );
}
