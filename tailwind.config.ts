import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1020",
        panel: "#121933",
        panel2: "#1a2347",
        accent: "#7c5cff",
        accent2: "#22d3ee",
        gold: "#f5c451",
        good: "#22c55e",
        warn: "#f59e0b",
        bad: "#ef4444",
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,92,255,0.4), 0 12px 40px -10px rgba(124,92,255,0.45)",
      },
      backgroundImage: {
        grid:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
export default config;
