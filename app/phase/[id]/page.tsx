import { PHASES } from "@/lib/content";
import { PhaseClient } from "./PhaseClient";

export function generateStaticParams() {
  return PHASES.map((p) => ({ id: p.id }));
}

export default function PhasePage({ params }: { params: { id: string } }) {
  return <PhaseClient id={params.id} />;
}
