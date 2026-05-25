import { PHASES } from "@/lib/content";
import { LessonClient } from "./LessonClient";

export function generateStaticParams() {
  return PHASES.flatMap((p) =>
    p.lessons.map((l) => ({ phaseId: p.id, lessonId: l.id }))
  );
}

export default function LessonPage({
  params,
}: {
  params: { phaseId: string; lessonId: string };
}) {
  return <LessonClient phaseId={params.phaseId} lessonId={params.lessonId} />;
}
