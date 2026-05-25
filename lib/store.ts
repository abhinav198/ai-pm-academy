"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Difficulty } from "./types";

type State = {
  difficulty: Difficulty;
  xp: number;
  streak: number;
  completedLessons: Record<string, true>;
  completedBuilds: Record<string, true>;
  completedScenarios: Record<string, true>;
  badges: string[];
  setDifficulty: (d: Difficulty) => void;
  addXP: (n: number) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  completeBuild: (buildId: string, xp: number) => void;
  completeScenario: (id: string, xp: number, badge?: string) => void;
  reset: () => void;
};

export const useProgress = create<State>()(
  persist(
    (set) => ({
      difficulty: "moderate",
      xp: 0,
      streak: 1,
      completedLessons: {},
      completedBuilds: {},
      completedScenarios: {},
      badges: [],
      setDifficulty: (d) => set({ difficulty: d }),
      addXP: (n) => set((s) => ({ xp: s.xp + n })),
      completeLesson: (id, xp) =>
        set((s) =>
          s.completedLessons[id]
            ? s
            : { completedLessons: { ...s.completedLessons, [id]: true }, xp: s.xp + xp }
        ),
      completeBuild: (id, xp) =>
        set((s) =>
          s.completedBuilds[id]
            ? s
            : { completedBuilds: { ...s.completedBuilds, [id]: true }, xp: s.xp + xp }
        ),
      completeScenario: (id, xp, badge) =>
        set((s) => {
          if (s.completedScenarios[id]) return s;
          const badges = badge && !s.badges.includes(badge) ? [...s.badges, badge] : s.badges;
          return {
            completedScenarios: { ...s.completedScenarios, [id]: true },
            xp: s.xp + xp,
            badges,
          };
        }),
      reset: () =>
        set({
          difficulty: "moderate",
          xp: 0,
          streak: 1,
          completedLessons: {},
          completedBuilds: {},
          completedScenarios: {},
          badges: [],
        }),
    }),
    {
      name: "ai-pm-academy:v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export function levelFromXp(xp: number) {
  return Math.floor(xp / 300) + 1;
}
