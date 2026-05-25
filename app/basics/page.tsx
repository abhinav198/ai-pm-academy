import Link from "next/link";
import { Section, PMCallout, KeyTerm } from "@/components/Section";
import {
  LLMMechanicsDiagram,
  RAGPipelineDiagram,
  AgentLoopDiagram,
  MCPDiagram,
  EvalStackDiagram,
  AgentVsWorkflowDiagram,
} from "@/components/Diagrams";

export const metadata = { title: "Basics · AI PM Academy" };

export default function BasicsPage() {
  return (
    <div className="space-y-6">
      <Link href="/" className="text-xs text-white/60 hover:text-white">← Map</Link>

      <div className="card bg-gradient-to-br from-accent/15 via-panel to-accent2/10">
        <div className="text-xs uppercase tracking-wider text-accent2">📘 Primer</div>
        <h1 className="mt-1 text-3xl font-bold">Generative AI & Agentic AI — the PM primer</h1>
        <p className="mt-2 text-sm text-white/80">
          Everything a PM needs to be dangerous in the next AI roadmap meeting. Plain language, with
          "why PMs care" callouts. Inspired by the curriculum themes from{" "}
          <a
            href="https://www.youtube.com/@growproduct"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-accent2 underline-offset-2"
          >
            Aakash Gupta's "Grow Product" YouTube channel
          </a>{" "}
          — recommended viewing for any PM going deeper into AI.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <a href="#gen-ai" className="chip">Gen AI</a>
          <a href="#llm" className="chip">LLM in 5 min</a>
          <a href="#tokens" className="chip">Tokens & context</a>
          <a href="#embed" className="chip">Embeddings & RAG</a>
          <a href="#prompt" className="chip">Prompting</a>
          <a href="#agents" className="chip">Agents</a>
          <a href="#tools" className="chip">Tool calling</a>
          <a href="#mcp" className="chip">MCP</a>
          <a href="#multiagent" className="chip">Multi-agent</a>
          <a href="#evals" className="chip">Evals</a>
        </div>
      </div>

      <Section eyebrow="Part 1" title="What is Generative AI?" >
        <div id="gen-ai" />
        <p>
          <b>Traditional ML</b> takes input → predicts a label or number ("is this email spam?",
          "what's the churn risk?"). It's <i>discriminative</i>: it picks from a finite set.
        </p>
        <p>
          <b>Generative AI</b> takes input → produces new content (text, image, code, audio).
          It's not picking from your data — it's generating something that looks like the
          patterns in its training data. That's both the magic and the risk.
        </p>
        <p>
          A <b>Large Language Model (LLM)</b> is a Generative AI model specialized in text.
          The big breakthrough since 2022: LLMs follow natural-language instructions well
          enough to replace whole UI flows.
        </p>
        <LLMMechanicsDiagram />
        <PMCallout>
          Anywhere you see a screen that asks the user to fill out a form, pick from a menu, or
          translate their goal into your taxonomy — Gen AI lets you skip that step. The bar moved
          from "make the form less painful" to "remove the form."
        </PMCallout>
      </Section>

      <Section eyebrow="Part 2 · How an LLM works" title="The 5-minute LLM" >
        <div id="llm" />
        <p>
          An LLM is, at heart, a <b>next-token predictor</b>. Given a sequence of tokens, it
          outputs a probability distribution over the next token. Sample one. Append. Repeat.
          That's it. The "intelligence" is in the trillion-ish parameters that score those
          distributions.
        </p>
        <div className="grid gap-2 md:grid-cols-3">
          <KeyTerm term="Pre-training" def="Self-supervised learning on huge web/text data. Where the bulk of capability comes from. Costs millions of dollars." />
          <KeyTerm term="Fine-tuning" def="Further training on a curated dataset to specialize behavior or domain knowledge." />
          <KeyTerm term="RLHF" def="Reinforcement Learning from Human Feedback. Humans rank outputs; the model is tuned to prefer human-preferred answers. This is what makes ChatGPT 'helpful'." />
        </div>
        <PMCallout>
          You almost never need to fine-tune. Try prompting + RAG first. Fine-tune only when you
          have stable labeled data <i>and</i> a behavior prompting can't reach (tone, format,
          domain language).
        </PMCallout>
      </Section>

      <Section eyebrow="Part 3" title="Tokens, context, and cost" >
        <div id="tokens" />
        <p>
          A <b>token</b> is the unit an LLM processes — about 3–4 characters of English or ¾ of a
          word. Billing and limits are in tokens, not words. "Product manager" is ~3 tokens; "PM" is
          1 token; "kubernetesification" is many.
        </p>
        <p>
          A <b>context window</b> is the max tokens (input + output) the model can attend to in a
          single call. Modern models: 100K–2M tokens. But "fits" ≠ "uses well" — LLMs lose track
          of facts buried in the middle of long contexts (the "lost in the middle" problem).
        </p>
        <p>
          Cost ≈ (input tokens × input price) + (output tokens × output price). Output tokens are
          usually 3–5× more expensive than input. Trim outputs first.
        </p>
        <PMCallout>
          When your eng team says "we need a bigger context window," push back. Larger isn't free
          (cost + latency + lost-in-the-middle). The fix is usually better retrieval (RAG), not
          more context.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 4" title="Embeddings, vector DBs & RAG" >
        <div id="embed" />
        <p>
          An <b>embedding</b> is a vector (list of numbers) that represents the meaning of a piece
          of text. Texts with similar meaning have vectors close in space. "Refund my order" and
          "I want my money back" land near each other; "cancel my subscription" lives nearby; "what
          time is it" is far away.
        </p>
        <p>
          A <b>vector database</b> stores embeddings and supports fast nearest-neighbour search
          (Pinecone, Weaviate, pgvector, etc.).
        </p>
        <p>
          <b>RAG (Retrieval-Augmented Generation)</b> is the most important pattern in production
          AI. At query time: embed the user's question → search the vector DB for the most
          relevant chunks → stuff them into the prompt → let the LLM answer grounded in those
          docs.
        </p>
        <pre className="rounded-lg bg-black/30 p-3 font-mono text-xs leading-relaxed">
{`User Q  →  [embed]  →  vector search  →  top-k chunks
                                            │
                                            ▼
                          (chunks + Q)  →  LLM  →  Answer + citations`}
        </pre>
        <RAGPipelineDiagram />
        <p>
          RAG failure modes a PM should know: <b>retrieval miss</b> (right doc not returned),
          <b> retrieval noise</b> (irrelevant docs distract the LLM), <b>chunking issues</b>
          (answer split across two chunks), <b>citation hallucination</b> (model invents a source
          URL), and <b>stale index</b> (your docs changed; the embeddings didn't).
        </p>
        <PMCallout>
          Almost every enterprise AI use case is RAG. Fluency in "what's in the chunk?" is a
          PM superpower — it lets you debug bad answers in seconds.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 5" title="Prompting: the closest thing to a PRD for an LLM" >
        <div id="prompt" />
        <p>
          A prompt is the entire input you hand the LLM — system instructions, user input, retrieved
          docs, examples, conversation history. Treat it like spec + UX copy + safety policy
          combined.
        </p>
        <div className="grid gap-2 md:grid-cols-3">
          <KeyTerm term="Zero-shot" def="Just an instruction. Cheap; good for tasks the model already knows." />
          <KeyTerm term="Few-shot" def="2–8 input → output examples. Locks down format and edge cases." />
          <KeyTerm term="Chain-of-Thought" def="'Think step by step.' Improves reasoning; costs more output tokens." />
        </div>
        <p>
          Patterns worth knowing: <b>role + task + format + constraints + examples</b>;{" "}
          <b>structured output</b> (JSON schemas); <b>self-critique</b> ("review your answer and
          improve it"); <b>ReAct</b> ("think, act with a tool, observe, repeat").
        </p>
        <PMCallout>
          When a feature isn't working, 80% of the time the answer is prompt + RAG, not a bigger
          model. Prompts are your highest-leverage iteration loop.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 6 · Now Agentic" title="What makes something an 'agent'?" >
        <div id="agents" />
        <p>
          A <b>chatbot</b> takes one message, returns one message. An <b>agent</b> is an LLM in a
          loop that plans, uses tools, observes results, and iterates toward a goal. It can take
          actions in the world.
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          <KeyTerm term="Brain" def="The LLM that does reasoning and decides what to do next." />
          <KeyTerm term="Planning" def="Decomposing the goal into steps. Sometimes explicit ('write a plan first'), sometimes emergent (ReAct loop)." />
          <KeyTerm term="Memory" def="Short-term = current conversation. Long-term = vector store of past sessions, facts, user preferences." />
          <KeyTerm term="Tools" def="APIs the agent can call: search, code execution, database queries, internal services." />
        </div>
        <AgentLoopDiagram />
        <p>
          Common agent patterns: <b>ReAct</b> (Reason+Act loop), <b>Plan-and-Execute</b> (plan
          first, then execute steps), <b>Reflexion</b> (self-critique between iterations),{" "}
          <b>Hierarchical</b> (manager agent delegates to specialist agents).
        </p>
        <AgentVsWorkflowDiagram />
        <PMCallout>
          "Agent vs. workflow" is the most important architectural question a PM weighs in on. Use
          deterministic workflows when steps are known. Reach for an agent when the goal is
          open-ended and the inputs are messy.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 7" title="Tool calling (the moment 'AI' becomes 'software')" >
        <div id="tools" />
        <p>
          <b>Function calling</b> (or "tool calling") is how an LLM decides to invoke an API. You
          give the model a list of tools as JSON schemas with descriptions. When relevant, it
          responds with a structured request: <code>{`{ tool: "lookup_order", args: { id: 99 } }`}</code>
          . <i>Your code</i> executes the tool and returns the result. The LLM continues.
        </p>
        <p>
          Tool descriptions are part of your product surface. Write them like UX copy: clear,
          action-oriented, with crisp constraints. The model will use a tool exactly as well as
          you describe it.
        </p>
        <PMCallout>
          A weak tool description is the #1 reason agents misbehave. Treat your tool catalog like
          your nav IA — naming, grouping, and constraints matter.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 8" title="Model Context Protocol (MCP)" >
        <div id="mcp" />
        <p>
          <b>MCP</b> is an open protocol (introduced by Anthropic, now widely adopted) that
          standardizes how AI agents connect to data sources, tools, and dev environments. Think
          USB-C for AI.
        </p>
        <p>
          A <b>server</b> exposes <i>resources</i> (data) and <i>tools</i> (actions) plus auth and
          permissions. A <b>client</b> (Claude Desktop, Cursor, your app) discovers and calls
          them. Once your tool/data is an MCP server, any compliant agent can use it.
        </p>
        <MCPDiagram />
        <p>
          Why this matters: the painful part of agent integration was always bespoke connectors.
          MCP makes integrations swappable, permissions auditable, and customer "bring your own
          tools" actually feasible.
        </p>
        <PMCallout>
          MCP is the right answer to "how do we let our enterprise customers extend the agent?"
          Get familiar — it's quickly becoming table stakes.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 9" title="Multi-agent systems" >
        <div id="multiagent" />
        <p>
          One agent does everything? Often less reliable than several specialists. Common shapes:
        </p>
        <ul className="list-disc pl-5">
          <li><b>Hierarchical:</b> manager → specialist workers (researcher, writer, critic).</li>
          <li><b>Sequential pipeline:</b> output of one agent feeds the next.</li>
          <li><b>Debate / critic:</b> two agents argue or critique each other to improve quality.</li>
        </ul>
        <p>
          Frameworks PMs hear about: <b>CrewAI</b> (opinionated role-based crews),{" "}
          <b>LangGraph</b> (explicit graph of nodes for complex flows), <b>AutoGen</b>{" "}
          (conversational multi-agent).
        </p>
        <PMCallout>
          Multi-agent is powerful but expensive. Default to a single well-prompted agent. Add a
          second agent only when you can name what its prompt would be and what handoff signal
          triggers it.
        </PMCallout>
      </Section>

      <Section eyebrow="Part 10 · How AI PMs ship safely" title="Evals: the heart of AI PM craft" >
        <div id="evals" />
        <p>
          You can't ship what you can't measure. AI features have open-ended outputs, so QA is
          fundamentally different from classic software. <b>Evals</b> are the discipline of
          measuring AI quality systematically.
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          <KeyTerm term="Golden set" def="Versioned dataset of representative inputs (real prompts, edge cases, past failures). Treated like code." />
          <KeyTerm term="Offline eval" def="Run on the golden set before each release. Catches regressions in CI." />
          <KeyTerm term="Online eval" def="Measured in production (thumbs, escalations, edits, completion). Catches real-world drift." />
          <KeyTerm term="LLM-as-Judge" def="Use a strong LLM to score outputs against a rubric. Cheaper than humans; calibrate against human labels." />
          <KeyTerm term="Red-team set" def="Adversarial prompts (prompt injection, jailbreak, PII probing). Track success rate over time." />
          <KeyTerm term="Heuristic checks" def="Cheap deterministic rules — schema valid? citation present? length sane? Run these first." />
        </div>
        <EvalStackDiagram />
        <p>
          PM responsibilities around evals (the part that makes you an AI PM, not just a PM near
          AI):
        </p>
        <ul className="list-disc pl-5">
          <li>Define what "good" means — a written rubric, not vibes.</li>
          <li>Own the golden set: build it, version it, refresh it after incidents.</li>
          <li>Set <b>ship gates</b>: hard numeric thresholds that block a release.</li>
          <li>Stratify scores by segment, language, intent — aggregate hides real regressions.</li>
          <li>Connect evals to business metrics — accuracy without retention/CSAT isn't a win.</li>
        </ul>
        <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm">
          <div className="text-xs uppercase tracking-wider text-accent2">Hands-on</div>
          <div className="mt-1">
            Try <Link href="/sim/eval" className="underline">the Eval Lab</Link> to feel the loop:
            toggle interventions, watch correctness/hallucination/jailbreak move, pass the ship
            gate. Phase 4 of the journey has 6 lessons that go deeper.
          </div>
        </div>
        <PMCallout>
          In AI PM interviews, "tell me how you'd evaluate this" is the single highest-signal
          question. Have a structured answer ready: rubric → dataset → online + offline → ship
          gate.
        </PMCallout>
      </Section>

      <Section eyebrow="Where to go next" title="Keep learning" >
        <ul className="list-disc pl-5">
          <li>
            <a href="https://www.youtube.com/@growproduct" target="_blank" rel="noreferrer" className="underline">
              Aakash Gupta — "Grow Product" YouTube
            </a>{" "}
            — strong AI PM frameworks, interview prep, and career strategy. Highly recommended.
          </li>
          <li>
            Anthropic's docs on{" "}
            <a href="https://docs.anthropic.com" target="_blank" rel="noreferrer" className="underline">
              tool use and MCP
            </a>{" "}
            — read the actual primary source for agents.
          </li>
          <li>
            Build something this weekend — try{" "}
            <Link href="/phase/p5" className="underline">Phase 5: Proof of Work</Link>.
          </li>
          <li>
            Drill the eval mindset in <Link href="/sim/eval" className="underline">Eval Lab</Link>{" "}
            and prep for interviews in{" "}
            <Link href="/interview" className="underline">Interview Prep</Link>.
          </li>
        </ul>
      </Section>
    </div>
  );
}
