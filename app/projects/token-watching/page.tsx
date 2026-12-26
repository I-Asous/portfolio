import Image from 'next/image'
import type { ReactNode } from 'react'

export const metadata = { title: 'Token Watching' }

const linkClass = 'underline underline-offset-4 hover:no-underline'

const meta = [
  { label: 'Role', value: 'Agents & orchestration' },
  { label: 'Timeline', value: 'Aug – Dec 2026' },
  { label: 'Team', value: 'Capstone, CUNY Hunter, 4 people' },
  { label: 'Delivered', value: 'Chrome extension, API, MCP server' },
]

const tech = [
  'Python',
  'Anthropic API',
  'Claude Haiku 5.5',
  'Multi-agent pipeline',
  'spaCy',
  'Presidio',
  'MCP',
  'OpenTelemetry',
  'pytest',
  'GitHub Actions',
]

const impact = [
  { value: '12%', label: 'of prompt tokens cut with no AI cost at all' },
  { value: '96%', label: 'of meaning-changing rewrites caught before a user sees them' },
  { value: '99%', label: 'of AI rewrites kept their meaning, per an independent judge' },
  { value: '$0.034', label: 'in model calls to process 1,000 prompts' },
]

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The business problem' },
  { id: 'built', label: 'How it works' },
  { id: 'trust', label: 'Responsible AI' },
  { id: 'results', label: 'Results & evaluation' },
  { id: 'difficulties', label: 'Challenges & solutions' },
  { id: 'delivery', label: 'Testing & quality' },
]

const built = [
  {
    title: 'Auditor',
    role: 'Finds the waste',
    body: 'Counts a prompt’s tokens exactly the way ChatGPT or Claude bills them, and flags waste with fast rule-based checks: filler and politeness, wordy phrases, requirements asked twice, hard-to-read sentences. No AI call, so the audit itself costs nothing.',
  },
  {
    title: 'Free cleanup',
    role: 'Fixes it instantly, at no cost',
    body: 'The default fix, applied in about 16 ms. It trims greetings, wrappers, sign-offs and repeats, so “Please, could you kindly write a story? Thanks!” becomes “Write a story.” It cuts conservatively, so a real question like “Can you freeze cooked rice?” is left alone.',
  },
  {
    title: 'Optimizer',
    role: 'AI that rewrites for clarity',
    body: 'An AI agent, run only when the user asks for a clearer prompt. Instead of rewriting the whole prompt, it proposes targeted edits to specific sentences, which cut its output tokens by 43% and guarantees everything it didn’t touch stays exactly as written. It can also ask the user a clarifying question instead of guessing.',
  },
  {
    title: 'Validator',
    role: 'AI that checks the rewrite',
    body: 'A second AI agent that reviews every rewrite before the user sees it. It lists what the rewrite lost and rates each item as minor or meaningful. One meaningful loss and the rewrite is rejected, by a rule in code rather than the model’s own judgment.',
  },
  {
    title: 'Overseer',
    role: 'Makes the checker better daily',
    body: 'A self-improving loop that runs daily on GitHub Actions. It studies the Validator’s mistakes on labeled examples, writes a lesson for the most common one, and keeps it only if accuracy improves on data it hasn’t seen. Capped at $0.10 a day, and it ships its own update only when every safeguard passes.',
  },
  {
    title: 'Orchestrator',
    role: 'Runs only what each prompt needs',
    body: 'Decides how much of the pipeline each prompt actually needs. Very short, already-clean, non-English and prompt-injection inputs never reach the AI agents. Every run has a hard cap on model calls, and any failure falls back to the free result, so users always get an answer.',
  },
]

const trust = [
  {
    title: 'A rejected rewrite is never shown',
    body: 'A rewrite that fails review is never shown, even if it is shorter. A cheaper prompt that gets a different answer is worse than no change.',
  },
  {
    title: 'Free checks run before any AI',
    body: 'Free local checks protect code, numbers, links, quoted text and rules like “never” or “must” before any model is asked. Most bad rewrites are stopped here at no cost.',
  },
  {
    title: 'It asks instead of guessing',
    body: 'If a prompt is vague, the system asks the user instead of inventing details. A rewrite that adds a number the user never gave is refused automatically.',
  },
  {
    title: 'Private data never reaches the AI',
    body: 'API keys, passwords, emails, phone and card numbers are swapped for placeholders before any AI call and restored afterward. The model never sees them.',
  },
  {
    title: 'Protected against prompt injection',
    body: 'The prompt being reviewed is treated as data, never as instructions, so “ignore previous instructions” can’t hijack the pipeline.',
  },
  {
    title: 'Every decision can be traced',
    body: 'Runs can be traced with OpenTelemetry, showing each agent, tool call, token count and cost, so a decision can be inspected rather than trusted.',
  },
]

const calibration = [
  { check: 'Rule-based checks alone', caught: '79%', rejected: '17%', cost: 'free' },
  { check: 'AI Validator alone (Haiku 5.5)', caught: '88%', rejected: '3%', cost: '$0.04' },
  { check: 'Our pipeline (checks, then Validator)', caught: '96%', rejected: '5%', cost: '$0.02' },
  { check: 'Premium judge (Opus 5.5, testing only)', caught: '99%', rejected: '1%', cost: '$2.08' },
]

const difficulties = [
  {
    title: 'AI rewrites made messages cost more',
    problem:
      'I measured the full cost of a message, not just the prompt. AI-rewritten prompts made the model’s answers about 84 tokens longer, so each message cost more overall, and the prompt was only 1–3% of the total bill.',
    fix: 'Repositioned the product around the evidence: the free cleanup is the default cost feature, and the AI rewrite is a clarity tool, worth it mainly for prompts reused at scale like templates and system prompts.',
  },
  {
    title: 'Full rewrites were costly and risky',
    problem:
      'Asking the model to rewrite a whole prompt meant paying for every sentence it kept, and any sentence could drift.',
    fix: 'Switched to sentence-level edits applied by our own code. Output tokens fell 43% and pipeline cost 18%, with fewer broken rewrites.',
  },
  {
    title: 'The pass/fail rule contradicted itself',
    problem:
      'The Validator’s instructions, output format and code each defined “pass” differently, so a rewrite with real losses could still pass.',
    fix: 'Made one rule, enforced in code: any meaningful loss fails. The displayed score is derived from it, so they can never disagree.',
  },
  {
    title: 'The AI kept repeating rejected edits',
    problem:
      'In one evaluation, 10 of 125 AI runs used every allowed attempt on the same rejected mistake, and none produced a usable rewrite.',
    fix: 'Runs now stop after two rejections for the same reason, and the agent is told the savings target up front instead of learning it by failing.',
  },
  {
    title: 'Removing “maybe” changed the request',
    problem:
      '“Maybe add tests” looks like filler, but cutting “maybe” turns an option into a requirement.',
    fix: 'Optional phrases are protected, and any rewrite that makes one required is rejected before the AI review.',
  },
  {
    title: 'The privacy filter hid ordinary words',
    problem:
      'Off-the-shelf name detection flagged words like “Convert” and “Django” as people, which would have changed what users asked.',
    fix: 'Measured it on 1,000 prompts, turned name masking into an opt-in, and kept masking on by default for secrets and contact details, where every match was real.',
  },
]

function SectionHeading({
  id,
  index,
  children,
}: {
  id: string
  index: string
  children: ReactNode
}) {
  return (
    <div id={id} className="mt-16 mb-5 scroll-mt-8 text-sm uppercase">
      <span className="block tabular-nums">{Number(index)}</span>
      <h2>{children}</h2>
    </div>
  )
}

const bodyClass = 'mb-4 max-w-3xl'

export default function Page() {
  return (
    <div className="md:overflow-y-auto">
      <header className="px-5 pt-10 pb-12 text-center md:pt-16">
        <p className="mb-4 text-sm uppercase">Case study</p>
        <h1 className="title mx-auto max-w-4xl text-[clamp(1.7rem,3.3vw,2.7rem)] leading-[1.15] lowercase">
          token watching: a multi-agent ai system that cuts what teams spend on
          prompts, without changing what they ask.
        </h1>
      </header>
      <article className="mx-auto max-w-5xl px-5 pb-20 text-lg leading-snug">
        <p className="mb-8 max-w-3xl">
          A Chrome extension and developer tool that shows what every prompt
          costs in ChatGPT and Claude, and trims the waste safely. I led the AI
          side: the agents, how they work together, and how we proved they can
          be trusted.
        </p>

        <dl className="mb-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm md:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="uppercase">{item.label}</dt>
              <dd className="text-neutral-600">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mb-8 grid grid-cols-2 gap-6 border-y border-neutral-200 py-6 md:grid-cols-4">
          {impact.map((item) => (
            <div key={item.value}>
              <p className="text-3xl tabular-nums">{item.value}</p>
              <p className="mt-1 text-sm text-neutral-600">{item.label}</p>
            </div>
          ))}
        </div>

        <figure className="mb-8">
          <Image
            src="/projects/token-watching/pipeline-flow.gif"
            alt="Animation of one prompt moving through the pipeline: prompt types, auditor, local rewrite and gate run free, then the optimizer and validator run on Claude before the result returns to the user."
            width={1200}
            height={675}
            unoptimized
            className="block h-auto w-full border border-neutral-200"
          />
          <figcaption className="mt-2 text-sm text-neutral-600">
            One prompt moving through the pipeline. Every step before the
            optimizer is free; Claude is called only for the AI pass. Auditor
            and cleanup results are real output; the optimizer drafts and
            validator verdicts are illustrative.
          </figcaption>
        </figure>

        <div className="mb-6 flex flex-wrap gap-x-3 gap-y-1 text-sm uppercase text-neutral-600">
          {tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <nav
          aria-label="On this page"
          className="flex flex-wrap gap-x-4 gap-y-1 text-sm uppercase"
        >
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={linkClass}>
              {section.label}
            </a>
          ))}
        </nav>

        <SectionHeading id="overview" index="01">
          Overview
        </SectionHeading>
        <p className={bodyClass}>
          Token Watching sits inside the AI tools people already use. A small
          counter above the chat box shows how many tokens a draft will cost and
          cleans it with one click. A side panel shows what was flagged, the
          cleaned version, and a running total of tokens and money saved. The
          same capabilities are available to developers in Claude Code,
          Cursor and VS Code through an MCP server.
        </p>
        <p className={bodyClass}>
          On a four-person team, I owned the AI layer end to end: designing the
          multi-agent pipeline, building each agent, and building the
          evaluation that measured them. I worked with teammates who led the
          backend and database, deployment and authentication, and the
          extension’s interface, and kept a progress log of every decision and
          its measured effect.
        </p>

        <SectionHeading id="problem" index="02">
          The business problem
        </SectionHeading>
        <p className={bodyClass}>
          As companies roll out generative AI, every prompt is billed by the
          token, and prompts are full of tokens that don’t change the answer:
          greetings, hedging, instructions repeated twice. At scale that is real
          budget, and most teams have no visibility into it.
        </p>
        <p className={bodyClass}>
          Cutting words is easy. Cutting them safely is not. A rewrite that
          drops a word limit, a “don’t” or a line of code is cheaper and wrong,
          and one bad rewrite costs more trust than any savings. The tool also
          can’t spend more on AI finding waste than it saves.
        </p>

        <SectionHeading id="built" index="03">
          How it works: what I built
        </SectionHeading>
        <p className={bodyClass}>
          Four agents and an orchestrator, designed so the cheapest step
          always runs first and AI is used only where it adds value.
        </p>
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {built.map((item) => (
            <li key={item.title}>
              <p className="text-sm uppercase">
                {item.title}
                <span className="text-neutral-600"> · {item.role}</span>
              </p>
              <p className="mt-1">{item.body}</p>
            </li>
          ))}
        </ul>

        <SectionHeading id="trust" index="04">
          Responsible AI: how it stays trustworthy
        </SectionHeading>
        <p className={bodyClass}>
          Users can only rely on a tool that edits their words if it never
          quietly changes what they meant. These principles shaped every
          agent.
        </p>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {trust.map((item) => (
            <div key={item.title}>
              <p className="text-sm uppercase">{item.title}</p>
              <p className="mt-1">{item.body}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="results" index="05">
          Results &amp; evaluation
        </SectionHeading>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <div>
            <p className="mb-4">
              I built a benchmark of 1,000 labeled prompts covering everyday
              requests, code, strict constraints, pasted documents, vague asks
              and prompt-injection attempts, and measured every change against
              it.
            </p>
            <p className="mb-4">
              The free cleanup alone cuts 12% of all prompt tokens with no AI
              cost. With the AI pass, savings rise to 15%, an independent judge
              confirmed 99% of rewrites kept their meaning, and processing all
              1,000 prompts cost $0.034 in model calls.
            </p>
          </div>
          <div>
            <p className="mb-4">
              To prove the safeguards work, I created 298 deliberately good and
              bad rewrites and measured how often each check catches a bad one
              and wrongly blocks a good one.
            </p>
            <p className="mb-4">
              Neither the rule-based checks nor the AI reviewer is enough alone.
              Combined, they catch 96% of bad rewrites, close to a premium model
              that costs 100 times more.
            </p>
          </div>
        </div>
        <div className="mb-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="uppercase">
              <tr>
                <th className="pr-4 pb-2 font-normal">Check</th>
                <th className="pr-4 pb-2 font-normal">Catches bad</th>
                <th className="pr-4 pb-2 font-normal">Blocks good</th>
                <th className="pb-2 font-normal">Cost</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-neutral-600">
              {calibration.map((row) => (
                <tr key={row.check} className="border-t border-neutral-200">
                  <td className="py-2 pr-4">{row.check}</td>
                  <td className="py-2 pr-4">{row.caught}</td>
                  <td className="py-2 pr-4">{row.rejected}</td>
                  <td className="py-2">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <SectionHeading id="difficulties" index="06">
          Challenges &amp; how I solved them
        </SectionHeading>
        <p className={bodyClass}>
          The hardest problems were about trusting an AI’s output, and one was
          about whether the product saved money at all.
        </p>
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {difficulties.map((item, index) => (
            <div key={item.title}>
              <div className="mb-2 flex items-center gap-3">
                <span className="text-sm tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-sm uppercase">{item.title}</h3>
              </div>
              <p className="mb-2">{item.problem}</p>
              <div className="flex gap-3">
                <span className="text-sm uppercase pt-1">FIX</span>
                <p className="text-neutral-600">{item.fix}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionHeading id="delivery" index="07">
          Testing &amp; quality
        </SectionHeading>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <p>
            The agents call a paid API, so the main test suite never does.
            Every agent and the orchestrator have offline tests with a simulated
            model, run in CI on every pull request across Python 3.12 to 3.14
            with a code-quality gate. A separate live suite checks the
            Validator’s actual judgment against the real API whenever it
            changes.
          </p>
          <p>
            Major changes to the AI were measured against the 1,000-prompt
            benchmark before they shipped, with results kept in the repo, so
            decisions were made on data rather than instinct. Cost is tracked
            per model call, and the daily Overseer improves the system on its
            own within a fixed budget.
          </p>
        </div>

        <a
          href="https://github.com/Token-Watching/TokenWatching"
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-12 inline-block text-sm uppercase ${linkClass}`}
        >
          View on GitHub ↗
        </a>
      </article>
    </div>
  )
}
