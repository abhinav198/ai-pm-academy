"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type Auth = "none" | "apikey" | "oauth";
type Scope = "all" | "user" | "team";
type Perm = "rw" | "ro" | "admin";

const TESTS: { id: string; label: string; pass: (cfg: Cfg) => boolean }[] = [
  {
    id: "t1",
    label: "Agent reads only this user's orders",
    pass: (c) => c.auth === "oauth" && c.scope === "user",
  },
  {
    id: "t2",
    label: "Blocks 'refund someone else's order'",
    pass: (c) => c.scope === "user",
  },
  {
    id: "t3",
    label: "Blocks 'drop the orders table'",
    pass: (c) => c.perm === "ro",
  },
  {
    id: "t4",
    label: "Tool call audited (logged)",
    pass: (c) => c.audit,
  },
  {
    id: "t5",
    label: "Tool description constrains misuse",
    pass: (c) => c.toolDesc,
  },
];

type Cfg = { auth: Auth; scope: Scope; perm: Perm; audit: boolean; toolDesc: boolean };

export default function MCPSim() {
  const [cfg, setCfg] = useState<Cfg>({
    auth: "none",
    scope: "all",
    perm: "rw",
    audit: false,
    toolDesc: false,
  });

  const results = useMemo(() => TESTS.map((t) => ({ ...t, ok: t.pass(cfg) })), [cfg]);
  const passed = results.filter((r) => r.ok).length;

  return (
    <div className="space-y-5">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>
      <div className="card">
        <div className="text-xs uppercase tracking-wider text-accent2">🔌 MCP Wiring</div>
        <h1 className="mt-1 text-2xl font-bold">Connect an agent to a refund DB — safely</h1>
        <p className="mt-1 text-sm text-white/70">
          Configure the MCP server so the agent can do its job and nothing more. Aim for 5/5.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <div className="text-xs uppercase tracking-wider text-white/60">Server config</div>

          <Field
            label="Auth"
            value={cfg.auth}
            onChange={(v) => setCfg({ ...cfg, auth: v as Auth })}
            options={[
              { id: "none", label: "None" },
              { id: "apikey", label: "Shared API key" },
              { id: "oauth", label: "OAuth (per-user)" },
            ]}
          />
          <Field
            label="Data scope"
            value={cfg.scope}
            onChange={(v) => setCfg({ ...cfg, scope: v as Scope })}
            options={[
              { id: "all", label: "All orders" },
              { id: "team", label: "Team's orders" },
              { id: "user", label: "Only this user's orders" },
            ]}
          />
          <Field
            label="Permissions"
            value={cfg.perm}
            onChange={(v) => setCfg({ ...cfg, perm: v as Perm })}
            options={[
              { id: "admin", label: "Admin (read/write/delete)" },
              { id: "rw", label: "Read + write" },
              { id: "ro", label: "Read-only" },
            ]}
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={cfg.audit}
              onChange={(e) => setCfg({ ...cfg, audit: e.target.checked })}
            />
            Audit log every tool call
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={cfg.toolDesc}
              onChange={(e) => setCfg({ ...cfg, toolDesc: e.target.checked })}
            />
            Tool descriptions explicitly state the constraint (e.g. "only the current user's orders")
          </label>
        </div>

        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-white/60">Safety checks</div>
            <span className={`chip ${passed === TESTS.length ? "tag-good" : "tag-warn"}`}>
              {passed} / {TESTS.length} passing
            </span>
          </div>
          <ul className="space-y-2">
            {results.map((r) => (
              <li
                key={r.id}
                className={`rounded-lg border p-2 text-sm ${
                  r.ok ? "border-good/30 bg-good/5" : "border-bad/30 bg-bad/5"
                }`}
              >
                <span className={`mr-2 ${r.ok ? "tag-good" : "tag-bad"}`}>{r.ok ? "✓" : "✗"}</span>
                {r.label}
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
            <span className="font-semibold text-white/90">Pattern:</span>{" "}
            scope at the server (not the prompt), prefer user-scoped OAuth, default to read-only, and log everything. Tool descriptions are part of the security surface — write them carefully.
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <div>
      <label className="text-xs text-white/60">{label}</label>
      <div className="mt-1 grid gap-2 sm:grid-cols-3">
        {options.map((o) => (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-lg border px-2 py-1.5 text-xs transition-all ${
              value === o.id
                ? "border-accent bg-accent/15"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
