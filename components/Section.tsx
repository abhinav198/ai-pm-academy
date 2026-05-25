import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="card">
      {eyebrow && (
        <div className="text-xs uppercase tracking-wider text-accent2">{eyebrow}</div>
      )}
      <h2 className="mt-1 text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/85">{children}</div>
    </section>
  );
}

export function PMCallout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm">
      <div className="mb-1 text-xs uppercase tracking-wider text-accent2">Why PMs care</div>
      <div className="text-white/90">{children}</div>
    </div>
  );
}

export function KeyTerm({ term, def }: { term: string; def: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <div className="text-sm font-semibold text-accent2">{term}</div>
      <div className="mt-0.5 text-sm text-white/80">{def}</div>
    </div>
  );
}
