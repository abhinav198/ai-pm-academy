import { ALL_SCENARIOS } from "@/lib/content";
import { QuestClient } from "./QuestClient";

export function generateStaticParams() {
  return ALL_SCENARIOS.map((s) => ({ id: s.id }));
}

export default function QuestPage({ params }: { params: { id: string } }) {
  return <QuestClient id={params.id} />;
}
