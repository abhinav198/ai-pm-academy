import "./globals.css";
import type { Metadata } from "next";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "AI PM Academy",
  description: "A game-like way for Product Managers to learn Generative AI and Agentic AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <TopBar />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 py-10 text-xs text-white/40">
          AI PM Academy · v1 · simulators run on deterministic mocks
        </footer>
      </body>
    </html>
  );
}
