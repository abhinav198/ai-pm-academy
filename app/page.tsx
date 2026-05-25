import { DifficultySwitch } from "@/components/DifficultySwitch";
import { QuestMap } from "@/components/QuestMap";
import { ActiveQuest } from "@/components/ActiveQuest";
import { SimTiles } from "@/components/SimTiles";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, Abhinav 👋</h1>
        <p className="mt-1 text-sm text-white/60">
          Learn Generative AI and Agentic AI the way PMs actually use it — through quests, simulators, and ship gates. All 5 phases are unlocked: jump in anywhere.
        </p>
      </div>
      <Hero />
      <DifficultySwitch />
      <QuestMap />
      <ActiveQuest />
      <SimTiles />
    </div>
  );
}
