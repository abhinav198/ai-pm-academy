"use client";
import Link from "next/link";
import { useState } from "react";
import { Section, PMCallout, KeyTerm } from "@/components/Section";
import {
  SkillStackDiagram,
  NinetySecondEvalAnswer,
  EvalStackDiagram,
  Timeline309090,
  AgentVsWorkflowDiagram,
} from "@/components/Diagrams";

type Q = {
  category: string;
  question: string;
  framework: string;
  answer: string;
};

const QUESTIONS: Q[] = [
  {
    category: "Product Sense",
    question: "How would you improve [a popular AI product]? E.g., 'how would you improve ChatGPT for enterprise users?'",
    framework: "Users → Jobs → Gaps → Solutions → Prioritize → Measure",
    answer:
      "I'd start by narrowing 'enterprise users' to a clear persona — say, the IT admin who owns rollout. Their jobs are (1) keep data safe, (2) prove ROI to finance, (3) reduce support load. Today the gaps are: no fine-grained data controls, weak audit logs, and no usage analytics tied to outcomes. I'd prioritize (1) data classification + DLP integration, (2) admin dashboard with cost-per-team and intervention recommendations. Success metrics: % enterprise deployments that survive year 2, admin NPS, and cost-per-resolved-task trending down. Evals matter here too — admins need to see grounded answers with citations or they won't approve broader rollout.",
  },
  {
    category: "AI System Design",
    question: "Design an AI agent that triages customer support tickets.",
    framework: "Goals → Constraints → Architecture → Evals → Rollout → Risks",
    answer:
      "Goal: route + draft a response for 80% of tickets, escalate the rest. Constraints: <$0.05/ticket, P95 <5s, no auto-actions on refunds. Architecture: classifier model decides intent → routing rules send to (a) FAQ RAG agent for known questions, (b) account lookup agent for status questions, (c) human queue for the rest. Memory: per-customer recent interactions for context. Evals: offline golden set of 500 labeled tickets stratified by intent + language; online: % escalations, customer thumbs, agent edit-rate of drafts. Ship gate: 90% routing accuracy, <2% jailbreak success on red-team set. Rollout: shadow mode 2 weeks → 5% → 50% → 100%, with kill switch. Risks: hallucinated policy, prompt injection through user inputs, drift as product changes.",
  },
  {
    category: "Evals",
    question: "How would you evaluate the AI feature you just designed?",
    framework: "Define good → Build dataset → Pick eval methods → Ship gate → Online loop",
    answer:
      "Three steps. (1) Write the rubric: for ticket triage, 'good' means correct intent, factually grounded answer, professional tone, no policy violations — each scored 1–5 with anchors. (2) Build a 500-case golden set: real tickets (anonymized), known edge cases, last quarter's prod incidents, 10 prompt-injection attacks. Stratify by intent and language. Version it. (3) Combine eval methods: deterministic checks first (citation present? schema valid?), then Llama Guard for safety, then LLM-as-Judge for the rubric — calibrated against 100 human labels. Ship gate is numeric: correctness ≥85%, hallucination ≤10%, jailbreak ≤2%. Online: thumbs, escalation rate, edit rate, retention at 30 days. Every prod incident → a new golden case forever.",
  },
  {
    category: "Strategy",
    question: "We have $2M and 6 months to build an AI feature. What do you build?",
    framework: "Where is AI defensible? → Find moat → De-risk fast",
    answer:
      "First filter: where do we own data, distribution, or workflow that competitors don't? Pure 'add AI to existing product' rarely defends; 'AI on top of our proprietary data' often does. Second filter: what's the smallest scoped feature that proves the value and creates a flywheel (data → better evals → better model → more usage)? With $2M I'd budget 60% on the user-facing feature, 25% on evals + guardrails infra (this is the moat), 15% on data instrumentation. 6 months: month 1 prototype + golden set, month 2–3 closed beta with 5 customers, month 4–5 hardening + GA, month 6 measure & iterate. The deliverable that matters at month 6: not the demo, but a working eval pipeline and improving online metrics.",
  },
  {
    category: "Metrics",
    question: "How do you measure success of an AI assistant?",
    framework: "Activity → Quality → Outcome → Cost",
    answer:
      "Four tiers. (1) Activity: usage frequency, sessions, prompts per user — necessary but vanity alone. (2) Quality: thumbs, edit rate, escalation rate, completion rate, eval scores on a golden set. (3) Outcome: did the user accomplish their job faster/better? Compare to control. Examples: time-to-resolution for support, code merged per week for coding assistants. (4) Cost: $/active user, $/successful outcome — this is what makes AI features sustainable. A useful 'north star' is outcome / cost — utility per dollar. Trap to avoid: optimizing thumbs without watching outcome or cost.",
  },
  {
    category: "Trade-offs",
    question: "Your model is hallucinating 15%. Cost to fix is high. Do you ship?",
    framework: "Severity × Reversibility × Detection cost → Decision",
    answer:
      "Depends on three factors. (1) Severity of the hallucination — financial advice ≠ recipe suggestion. (2) Reversibility — can the user catch it or does it propagate? (3) Cost of NOT shipping — competitor advantage, learning loss. If the hallucinations are reversible and detectable by users (e.g., creative writing), ship with a 'this can be wrong' affordance and instrument heavily. If they're high-stakes (refunds, medical), don't ship — instead constrain scope until the rate drops. Concretely: I'd ship to 5% with strong guardrails (RAG + LLM-as-Judge + HITL for irreversible actions) and a kill switch, while tightening the eval set to drive the rate down. Don't trade trust for speed.",
  },
  {
    category: "Behavioral",
    question: "Tell me about a time you shipped an AI feature that failed.",
    framework: "Situation → Decision → Failure → What you measured → What you'd change",
    answer:
      "Concrete failures are gold. Pick one where (a) you can articulate the hypothesis, (b) you measured the result, (c) you learned something specific. Anti-pattern: 'it failed because the model wasn't good enough.' Show ownership: 'I underestimated the eval set diversity — we tested on English support tickets but launched globally; Spanish accuracy was 40%. I should have stratified by language from day one.' End with what you do differently now — that's what they're really listening for.",
  },
  {
    category: "Guardrails / Safety",
    question: "A user found a way to make your agent leak its system prompt. What do you do?",
    framework: "Contain → Diagnose → Patch → Prevent recurrence",
    answer:
      "Immediate: rotate any secrets that might have been exposed, ship an output filter that scrubs known system-prompt strings (deterministic gate, ships in hours). Diagnose: how did they do it? Most prompt-injection works because untrusted text gets executed as instructions. Patch: separate trusted instructions from untrusted data (XML tags, role separation), add Llama Guard on inputs, never put secrets in the system prompt — fetch them server-side. Prevent: add this attack to the red-team eval suite forever, run it on every release. Communicate: tell the team the failure mode and the architectural fix, not just 'we patched it.'",
  },
];

const FRAMEWORKS = [
  {
    name: "The AI PM Eval Stack",
    summary: "When asked 'how would you evaluate?' walk through these layers top-to-bottom.",
    layers: [
      "Define 'good' — written rubric with 1–5 anchors",
      "Build dataset — golden set + red-team set, versioned",
      "Pick methods — heuristic → classifier → LLM-as-Judge → human",
      "Ship gate — hard numeric thresholds",
      "Online loop — thumbs, edits, escalations, outcomes",
      "Calibrate — judges vs. humans on a slice",
      "Stratify — segment, language, intent",
      "Incident → eval — every prod failure becomes a permanent test case",
    ],
  },
  {
    name: "Agent vs Workflow Decision",
    summary: "When the interviewer asks 'should this be an agent?', use this.",
    layers: [
      "Are the steps known and structured? → Workflow.",
      "Open-ended goal, messy inputs, many paths? → Agent.",
      "High-stakes / irreversible? → Workflow OR Agent + HITL.",
      "Hybrid: Agent plans, deterministic services execute.",
    ],
  },
  {
    name: "AI Feature Risk Triangle",
    summary: "Quickly assess any AI feature before scoping.",
    layers: [
      "Hallucination risk — how bad if the model is wrong?",
      "Reversibility — can the user / system recover?",
      "Detectability — will anyone notice when it's wrong?",
      "If all three are bad, you need HITL + heavy evals before you ship.",
    ],
  },
  {
    name: "Build vs Buy vs Wrap",
    summary: "AI infra is moving fast — don't build what frontier labs will give you for free.",
    layers: [
      "Build: only what's your proprietary data, workflow, or UX moat",
      "Buy: vector DB, eval tooling, guardrails libraries, model API",
      "Wrap: model APIs — never train a base model from scratch",
      "Revisit quarterly — what you built last year may be free now",
    ],
  },
];

export default function InterviewPrep() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>

      <div className="card bg-gradient-to-br from-gold/20 via-panel to-accent2/10">
        <div className="text-xs uppercase tracking-wider text-gold">🎯 Interview Prep</div>
        <h1 className="mt-1 text-3xl font-bold">AI PM Interview Prep</h1>
        <p className="mt-2 text-sm text-white/85">
          What hiring managers actually screen for, the frameworks that give you structured answers,
          and 8 high-signal practice questions with model answers. Inspired by{" "}
          <a
            href="https://www.youtube.com/@growproduct"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-gold underline-offset-2"
          >
            Aakash Gupta's "Grow Product" channel
          </a>{" "}
          — watch his AI PM playlist for hours of deeper coverage.
        </p>
      </div>

      <Section eyebrow="The lay of the land" title="What AI PM interviews actually test">
        <p>
          AI PM interviews evaluate the same core PM skills (product sense, strategy, execution,
          metrics, communication) <i>plus</i> a thick layer of AI-specific judgment. The bar is
          NOT "can you write a prompt." It's:
        </p>
        <ul className="list-disc pl-5">
          <li><b>Do you know when AI is the right answer</b> — and when it's not.</li>
          <li><b>Can you reason about evals</b> — the single highest-signal area.</li>
          <li><b>Do you understand the cost / latency / quality trade-offs</b> in production.</li>
          <li><b>Can you design with safety</b> — guardrails, HITL, prompt injection.</li>
          <li><b>Are you fluent in the architecture</b> — LLM, RAG, agents, MCP, multi-agent.</li>
          <li><b>Do you connect AI to outcomes</b> — retention, revenue, time-saved — not just demos.</li>
        </ul>
        <PMCallout>
          You don't need to write code. You DO need to be specific. "We'd evaluate it" is a fail.
          "We'd build a 500-case golden set stratified by intent, run LLM-as-Judge against this
          rubric, calibrate against 100 human labels, ship gate at 85% correctness" is a pass.
        </PMCallout>
      </Section>

      <Section eyebrow="Skill stack" title="The 7 capabilities every AI PM is screened on">
        <SkillStackDiagram />
        <div className="grid gap-2 md:grid-cols-2">
          <KeyTerm term="1. Foundations fluency" def="LLM mechanics, tokens, context, embeddings, transformers — enough to debate technical trade-offs." />
          <KeyTerm term="2. Prompt + RAG craft" def="When to use which technique. Can debug a bad answer back to retrieval or prompt issue." />
          <KeyTerm term="3. Agentic systems" def="Tool calling, memory, MCP, multi-agent patterns. Knows when NOT to use an agent." />
          <KeyTerm term="4. Evals discipline" def="Golden sets, LLM-as-Judge, online + offline, red-team, stratification, ship gates." />
          <KeyTerm term="5. AI UX" def="Intent capture, streaming/async, HITL, failure UX, explainability. Knows agent UX is different." />
          <KeyTerm term="6. Cost + latency math" def="Token math, caching wins, model routing, latency budgets. Can ballpark $/active user." />
          <KeyTerm term="7. Trust & safety" def="Prompt injection, jailbreak, PII, layered guardrails. Knows architecture beats prompts." />
        </div>
      </Section>

      <Section eyebrow="Frameworks" title="Frameworks that buy you 30 seconds to think">
        <p>
          The best PM interview answers feel structured. Memorize 2–3 of these and use them to
          scaffold any answer.
        </p>
        <AgentVsWorkflowDiagram />
        <div className="grid gap-3 md:grid-cols-2">
          {FRAMEWORKS.map((f) => (
            <div key={f.name} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-sm font-semibold text-accent2">{f.name}</div>
              <div className="mt-1 text-xs text-white/60">{f.summary}</div>
              <ol className="mt-2 list-decimal pl-5 text-sm text-white/85">
                {f.layers.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Evals deep-dive" title="Why evals is the question that decides the interview">
        <p>
          In the past 12 months, "tell me how you'd evaluate this AI feature" has become the
          single most predictive question in AI PM hiring. Reason: it's almost impossible to fake.
          Either you've shipped AI with real measurement, or you'll wave your hands.
        </p>
        <NinetySecondEvalAnswer />
        <EvalStackDiagram />
        <div className="rounded-xl border border-accent/30 bg-accent/10 p-3">
          <div className="text-xs uppercase tracking-wider text-accent2">The complete eval answer in 90 seconds (full script)</div>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-white/90">
            <li>
              <b>Rubric.</b> "Good" = correctness vs source docs, policy compliance, tone,
              non-hallucination. Score 1–5 with explicit anchors. Written down — not vibes.
            </li>
            <li>
              <b>Dataset.</b> 500-case golden set: real (anonymized) prompts, known edge cases,
              every past prod failure, 10–20 adversarial prompts. Versioned, stratified by
              segment + language + intent.
            </li>
            <li>
              <b>Methods, cheap to expensive.</b> (a) deterministic checks (schema, citation
              present, length); (b) classifier guardrails (Llama Guard); (c) LLM-as-Judge
              against the rubric; (d) human review on the slice judges struggle with.
            </li>
            <li>
              <b>Calibration.</b> Run the judge against ~100 human-labeled cases. Only trust the
              judge where it agrees ≥85% with humans. Re-calibrate quarterly.
            </li>
            <li>
              <b>Ship gate.</b> Hard numeric thresholds that block release. E.g., correctness ≥85,
              hallucination ≤10, jailbreak ≤2. Non-negotiable.
            </li>
            <li>
              <b>Online loop.</b> Thumbs, edit rate, escalations, completion, retention. Compare
              against a deterministic baseline where possible.
            </li>
            <li>
              <b>Day-2 ops.</b> Every prod incident becomes a permanent golden case. Red-team
              monthly. RAG indexes refreshed on a cron.
            </li>
            <li>
              <b>Stratify.</b> Aggregate scores hide regressions in segments. Always look at the
              slice level — language, customer tier, intent.
            </li>
          </ol>
        </div>
        <p>
          Want to feel it? Use the{" "}
          <Link href="/sim/eval" className="underline">Eval Lab</Link> to run the refund agent
          through interventions until it passes the ship gate. The Lab is the same loop a real
          AI PM owns at work.
        </p>
        <PMCallout>
          If you have nothing else to drill before an AI PM interview, drill this answer. Say it
          out loud until you can do it in 90 seconds without notes.
        </PMCallout>
      </Section>

      <Section eyebrow="Practice" title="8 high-signal questions with model answers">
        <p className="text-xs text-white/60">
          Click a question to reveal the framework + a strong sample answer. Try yours out loud
          first — the practice matters more than reading.
        </p>
        <div className="space-y-2">
          {QUESTIONS.map((q, i) => {
            const open = openIdx === i;
            return (
              <div key={i} className="rounded-xl border border-white/10 bg-white/5">
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-start justify-between gap-3 p-3 text-left"
                >
                  <div>
                    <div className="text-xs uppercase tracking-wider text-accent2">{q.category}</div>
                    <div className="mt-0.5 text-sm font-medium">{q.question}</div>
                  </div>
                  <span className="text-white/40">{open ? "▾" : "▸"}</span>
                </button>
                {open && (
                  <div className="border-t border-white/10 p-3 text-sm text-white/85">
                    <div className="mb-2 rounded-lg bg-black/30 p-2 text-xs">
                      <span className="font-semibold text-accent2">Framework:</span> {q.framework}
                    </div>
                    <div className="text-white/90">{q.answer}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="30 / 60 / 90" title="The 30-60-90 day plan question">
        <p>
          A common closing question: "If we hired you tomorrow, what would your first 90 days look
          like as our AI PM?" A strong answer has three moves:
        </p>
        <Timeline309090 />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs uppercase tracking-wider text-accent2">Days 0–30 · Learn</div>
            <ul className="mt-2 list-disc pl-5 text-sm">
              <li>Talk to 15 customers (5 power, 5 mid, 5 churned)</li>
              <li>Audit the current AI stack + eval pipeline</li>
              <li>Read every prod incident from the last 6 months</li>
              <li>Run the product end-to-end as a user</li>
              <li>Write one POV doc by day 30</li>
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs uppercase tracking-wider text-accent2">Days 31–60 · Diagnose</div>
            <ul className="mt-2 list-disc pl-5 text-sm">
              <li>Identify the 3 biggest quality / cost / latency gaps</li>
              <li>Strengthen the golden set (every incident becomes a case)</li>
              <li>Define the ship gate that doesn't exist yet</li>
              <li>Align eng + design on the top 1–2 bets</li>
              <li>Ship 1 quick win that shows the loop works</li>
            </ul>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs uppercase tracking-wider text-accent2">Days 61–90 · Deliver</div>
            <ul className="mt-2 list-disc pl-5 text-sm">
              <li>Ship the top bet behind a flag, with online evals</li>
              <li>Stand up weekly eval review with eng + research</li>
              <li>Establish a red-team cadence</li>
              <li>Write the 6-month roadmap with measurable bets</li>
              <li>Present the plan + early results to leadership</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Behavioral" title="Behavioral questions specific to AI PM">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <b>"Tell me about a time you shipped an AI feature that failed."</b> Pick a real one.
            Own the diagnosis. End with what you'd do differently — show you'd add evals, not just
            "use a better model."
          </li>
          <li>
            <b>"Disagreement with eng about a model choice / architecture."</b> Show that you
            anchor on user evidence and cost/latency math, not opinion. Always credit the eng's
            concern.
          </li>
          <li>
            <b>"How do you stay current with AI?"</b> Be specific. Name newsletters, podcasts,
            specific frameworks. <i>Aakash Gupta's channel</i>, <i>Latent Space podcast</i>,{" "}
            <i>Anthropic + OpenAI docs</i>, building one prototype a month. "I read Twitter" is a
            fail.
          </li>
          <li>
            <b>"Walk me through the AI feature you're most proud of."</b> Use the
            problem → bet → architecture → evals → result structure. Have at least one numeric
            outcome.
          </li>
        </ul>
      </Section>

      <Section eyebrow="Watch out" title="AI PM interview anti-patterns to avoid">
        <ul className="list-disc space-y-1 pl-5">
          <li>Saying "we'd just use GPT-5 / Claude" without architecture, evals, or cost reasoning.</li>
          <li>Conflating prompt engineering with product strategy.</li>
          <li>Promising "100% accuracy" — instant credibility loss.</li>
          <li>Treating evals as a QA afterthought instead of a PM-owned discipline.</li>
          <li>Designing flashy UI without thinking about latency, failure, or HITL.</li>
          <li>Ignoring cost-per-active-user. Frontier models can vaporize a unit economics story.</li>
          <li>Citing exotic agent frameworks (CrewAI, LangGraph) without explaining why.</li>
          <li>Hand-waving on data: "we'd train it on our data" with no plan for labeling/curation/refresh.</li>
        </ul>
      </Section>

      <Section eyebrow="Resources" title="Where to drill further">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <a href="https://www.youtube.com/@growproduct" target="_blank" rel="noreferrer" className="underline">
              Aakash Gupta — "Grow Product" YouTube
            </a>{" "}
            (AI PM frameworks, interview prep, career strategy — bingeable).
          </li>
          <li>
            <a href="https://www.deeplearning.ai/short-courses/" target="_blank" rel="noreferrer" className="underline">
              DeepLearning.AI short courses
            </a>{" "}
            (RAG, agents, evals — free).
          </li>
          <li>
            <a href="https://docs.anthropic.com" target="_blank" rel="noreferrer" className="underline">
              Anthropic docs
            </a>{" "}
            on tool use, MCP, prompting — primary source.
          </li>
          <li>
            <Link href="/sim/eval" className="underline">Eval Lab</Link> — drill the eval mindset
            until it's automatic.
          </li>
          <li>
            <Link href="/basics" className="underline">Basics primer</Link> — refresh foundations
            before the screen.
          </li>
        </ul>
      </Section>

      <div className="card text-center">
        <div className="text-sm text-white/70">
          You've got this. Practice the eval answer out loud 10 times before your next screen.
        </div>
      </div>
    </div>
  );
}
