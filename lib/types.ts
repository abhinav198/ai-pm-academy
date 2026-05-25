export type Difficulty = "basic" | "moderate" | "advanced";

export type Card = {
  q: string;
  a: string;
  examples?: string[];
};

export type Choice = { id: string; label: string };

export type Question =
  | {
      kind: "mcq";
      stem: string;
      choices: Choice[];
      correctId: string;
      explain: string;
    }
  | {
      kind: "multi";
      stem: string;
      choices: Choice[];
      correctIds: string[];
      explain: string;
    }
  | {
      kind: "text";
      stem: string;
      placeholder: string;
      sampleAnswer: string;
    };

export type Scenario = {
  id: string;
  title: string;
  difficulty: Difficulty;
  setup: string;
  reward: number;
  badge?: string;
  questions: Question[];
};

export type BuildOption = { id: string; label: string; correct: boolean };
export type BuildField = {
  id: string;
  label: string;
  options: BuildOption[];
};

export type BuildChallenge = {
  id: string;
  title: string;
  goal: string;
  fields: BuildField[];
  testPrompts: string[];
  expectedChecks: string[];
  reward: number;
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  cards: Card[];
  build?: BuildChallenge;
  scenario?: Scenario;
  xp: number;
};

export type Phase = {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  summary: string;
  concepts: string[];
  lessons: Lesson[];
  boss?: Scenario;
};
