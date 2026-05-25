"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { findLesson, findPhase } from "@/lib/content";
import { Flashcard } from "@/components/Flashcard";
import { BuildChallenge } from "@/components/BuildChallenge";
import { useProgress } from "@/lib/store";

export function LessonClient({ phaseId, lessonId }: { phaseId: string; lessonId: string }) {
  const phase = findPhase(phaseId);
  const lesson = findLesson(phaseId, lessonId);

  const [idx, setIdx] = useState(0);
  const [rated, setRated] = useState<Record<number, "easy" | "ok" | "hard">>({});
  const completeLesson = useProgress((s) => s.completeLesson);
  const done = useProgress((s) => (lesson ? !!s.completedLessons[lesson.id] : false));
  const cards = lesson?.cards || [];
  const last = idx >= cards.length - 1;

  const tally = useMemo(() => {
    const r = Object.values(rated);
    return {
      easy: r.filter((x) => x === "easy").length,
      ok: r.filter((x) => x === "ok").length,
      hard: r.filter((x) => x === "hard").length,
    };
  }, [rated]);

  useEffect(() => {
    if (
      lesson &&
      Object.keys(rated).length === cards.length &&
      cards.length > 0 &&
      !done
    ) {
      completeLesson(lesson.id, lesson.xp);
    }
  }, [rated, cards.length, lesson, done, completeLesson]);

  if (!phase || !lesson) {
    return (
      <div className="card">
        <p>Lesson not found.</p>
        <Link href="/" className="btn btn-ghost mt-3">← Back</Link>
      </div>
    );
  }

  const allRated = Object.keys(rated).length === cards.length;

  function rate(v: "easy" | "ok" | "hard") {
    setRated((r) => ({ ...r, [idx]: v }));
    if (!last) setIdx((i) => i + 1);
  }

  return (
    <div className="space-y-5">
      <Link href={`/phase/${phase.id}`} className="text-xs text-white/60 hover:text-white">
        ← {phase.title}
      </Link>

      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-accent2">
              Phase {phase.num} · Lesson
            </div>
            <h1 className="mt-1 text-xl font-bold">{lesson.title}</h1>
            <div className="text-sm text-white/60">{lesson.summary}</div>
          </div>
          <div className="text-xs text-white/60">
            Card {Math.min(idx + 1, cards.length)} / {cards.length}
          </div>
        </div>
        <div className="mt-3 progress">
          <span style={{ width: `${(Object.keys(rated).length / cards.length) * 100}%` }} />
        </div>
      </div>

      {!allRated && (
        <>
          <Flashcard card={cards[idx]} />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => rate("easy")} className="btn">😎 I knew it · +15</button>
            <button onClick={() => rate("ok")} className="btn">🤔 Almost · +8</button>
            <button onClick={() => rate("hard")} className="btn">😅 Nope · +3</button>
          </div>
          {idx > 0 && (
            <div className="text-center">
              <button onClick={() => setIdx((i) => Math.max(0, i - 1))} className="btn btn-ghost text-xs">
                ← Previous card
              </button>
            </div>
          )}
        </>
      )}

      {allRated && (
        <div className="card text-center">
          <div className="text-2xl">🎉 Lesson complete</div>
          <div className="mt-1 text-sm text-white/60">
            +{lesson.xp} XP · Knew it: {tally.easy} · Almost: {tally.ok} · Tough: {tally.hard}
          </div>

          <div className="mt-5 flex flex-col items-center gap-2">
            {lesson.build && <a href="#build" className="btn btn-primary">🛠 Try the Build Challenge</a>}
            {lesson.scenario && (
              <Link href={`/quest/${lesson.scenario.id}`} className="btn btn-primary">
                ⚔ Play the Scenario · +{lesson.scenario.reward} XP
              </Link>
            )}
            <Link href={`/phase/${phase.id}`} className="btn btn-ghost">← Back to phase</Link>
          </div>
        </div>
      )}

      {lesson.build && (
        <div id="build">
          <BuildChallenge challenge={lesson.build} />
        </div>
      )}
    </div>
  );
}
