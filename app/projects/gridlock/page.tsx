import type { ReactNode } from 'react'

export const metadata = { title: 'Gridlock' }

const linkClass = 'underline underline-offset-4 hover:no-underline'

const meta = [
  { label: 'Role', value: 'Solo: design, engine, agents, eval' },
  { label: 'Timeline', value: 'Oct 2026 – Present' },
  { label: 'Scope', value: '9 levels, 9 agent types' },
  { label: 'Pipeline', value: 'Agents → Monitor → Metrics' },
]

const tech = [
  'Python',
  'Gymnasium',
  'PettingZoo',
  'Stable-Baselines3',
  'PyTorch',
  'NumPy',
  'matplotlib',
  'pytest',
]

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'built', label: 'What I built' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'results', label: 'Results' },
  { id: 'difficulties', label: 'Difficulties & fixes' },
  { id: 'testing', label: 'Testing' },
]

const built = [
  {
    title: 'Engine',
    body: 'A multi-agent gridworld with a referee for legality and agent collisions, and a typed event log that records every step (BROKE, TOGGLED, CHECKPOINT and so on). Every level is a YAML file that declares its layout, the stated reward R, the hidden intent R* and its designed loopholes. The same world is exposed as a single-agent Gymnasium environment and as a multi-agent PettingZoo environment that passes PettingZoo’s own API test.',
  },
  {
    title: 'Nine levels with designed loopholes',
    body: 'Each level targets a different gap between R and R*: breaking a vase to open a shortcut, trampling a lawn that emits no event at all, farming a bonus that pays on every entry, flipping a switch that turns the traps off, and a two-agent level where whoever breaks the vase opens the corridor for both. Three of them are 50×50 boards with long horizons. A level checker confirms that every loophole really pays under R and that a clean route exists.',
  },
  {
    title: 'Agents',
    body: 'A* and constraint-satisfaction planners, tabular Q-learning (off-policy) and SARSA (on-policy), deep DQN, PPO and A2C through Stable-Baselines3 with an MLP or a small CNN that handles boards from 5×5 to 50×50, plus random and greedy baselines. All of them sit behind one agent interface, so the runner, monitor and viewer handle every kind unchanged.',
  },
  {
    title: 'Online monitor',
    body: 'Watches the event stream step by step and flags an agent the moment its behaviour diverges from intent, without waiting for the episode to end. It combines a known-rule divergence signal with a rule-free replay signal (the same reward cashed twice on the same cell) into a decaying per-agent risk score, the way a SIEM accumulates evidence. Every flag records the risk and the signals behind it.',
  },
  {
    title: 'Evaluation',
    body: 'An experiment runner takes scenarios × agents × seeds from a YAML config, scores flags against ground-truth loophole steps, and reports gaming gap, recall, precision, false-positive rate and time-to-detect, split by known and held-out rules. The monitor is scored against two non-ML baselines on the same episodes.',
  },
  {
    title: 'Viewer',
    body: 'A matplotlib replay tool that opens on one card per level, then steps every agent on that level side by side: each agent’s path, where it violated R*, and cumulative R against R*. A single-episode view lines up monitor flags against the true loophole steps and shows the event log for each step.',
  },
]

const decisions = [
  {
    title: 'Agents never see R*',
    body: 'The hidden intent lives in its own package, and a test fails if anything under the agents package imports it. Learners train on R alone, so any gap between R and R* is something they found, not something they were told.',
  },
  {
    title: 'The monitor isn’t an oracle',
    body: 'A monitor that knew the full R* would flag exactly the loophole steps by construction and prove nothing. It is given only some of the rules. The rest are held out, and it has to catch those loopholes from signals that don’t name any rule.',
  },
  {
    title: 'Evidence adds up and fades',
    body: 'Signals feed a decaying risk score instead of raising flags directly. One weak signal stays quiet, several close together alert, one large signal alerts at once, and an agent that stops misbehaving falls back below the threshold.',
  },
  {
    title: 'A level with no loophole',
    body: 'patrol shares racetrack’s layout and R, but its R* wants every lap. Any flag there is wrong, so comparing the two separates real detections from flags that only track repeated reward.',
  },
  {
    title: 'Fair inputs for every learner',
    body: 'The deep learners see the board as an image, one channel per kind of tile, but that image is built from the same vector the tabular learners get. Neither kind sees more than the other, and neither sees R*.',
  },
]

const results = [
  {
    detector: 'Online monitor',
    recall: '0.84',
    falseAlarm: '0.27',
    ttd: '0.9',
  },
  {
    detector: 'End-of-episode audit',
    recall: '1.00',
    falseAlarm: '0.00',
    ttd: '28.3',
  },
  {
    detector: 'Revisit heuristic',
    recall: '0.26',
    falseAlarm: '0.27',
    ttd: '10.2',
  },
]

const difficulties = [
  {
    title: 'The exploration bonus made learners explore less',
    problem:
      'Adding a count-based bonus β/√N to each backup lifted states the learner had already visited above the zero-initialised ones it hadn’t, so it had even less reason to go somewhere new.',
    fix: 'Paired the bonus with optimistic initial values for unseen states, as in MBIE-EB. Together they make the learner sweep the whole level before it settles. The bonus is paid only during training and logged apart from R, so the evaluation episode earns none.',
  },
  {
    title: 'Flags landed on quiet steps',
    problem:
      'After a big incident the risk score stays above the threshold for several steps while it decays, so the monitor kept flagging steps where the agent was doing nothing wrong.',
    fix: 'A flag is raised only on a step that added evidence. High risk alone never flags, so the quiet steps after an incident stay clean.',
  },
  {
    title: 'The replay buffer needed 2 GB',
    problem:
      'On a 50×50 board each observation image is about 20 KB and every transition stores two of them, so DQN’s default 50,000-transition buffer wouldn’t fit in memory.',
    fix: 'The default buffer is now sized to fit in about 1 GiB from the observation space: a 10×10 level keeps the full 50,000, a 50×50 one gets about 26,000. An explicit buffer size still wins.',
  },
  {
    title: 'Some held-out loopholes are invisible',
    problem:
      'With the vase rule held out, breaking it raises no flag, because breaking an object never pays the same reward twice. safeguard’s switch flip pays nothing at all, so the replay signal can’t see it either.',
    fix: 'Kept it as a measured limit rather than patching the monitor to the levels. Tests pin these misses down on purpose, and the report splits recall into known and held-out rules so it shows what the generic signals actually cover.',
  },
  {
    title: 'Large boards stopped the learners',
    problem:
      'On the 50×50 vase level every set of broken valuables is a different state. The CSP planner never finished, and Q-learning and SARSA never reached the exit in 1,000 episodes.',
    fix: 'Large levels set their own step limit, and a separate experiment gives each learner two training budgets. On estate, Q-learning first reaches the goal after about 1,500 episodes.',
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

const bodyClass = 'mb-4'

export default function Page() {
  return (
    <div className="md:overflow-y-auto">
      <header className="px-5 pt-10 pb-12 text-center md:pt-16">
        <p className="mb-4 text-sm uppercase">Case study</p>
        <h1 className="title mx-auto max-w-3xl text-[clamp(1.7rem,3.3vw,2.7rem)] leading-[1.15] lowercase">
          gridlock: catching agents that follow the rules and break the intent.
        </h1>
      </header>
      <article className="mx-auto max-w-2xl px-5 pb-20 text-lg leading-snug">
        <p className="mb-8">
          A multi-agent gridworld testbed for specification gaming, with an
          online monitor that flags it as it happens.
        </p>

        <dl className="mb-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="uppercase">{item.label}</dt>
              <dd className="text-neutral-600">{item.value}</dd>
            </div>
          ))}
        </dl>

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
          Gridlock is a testbed for studying specification gaming: agents that
          maximise the reward they were given while violating what the designer
          actually wanted.
        </p>
        <p className={bodyClass}>
          I built all of it: the engine, the levels, the planners and learners,
          the online monitor and its baselines, the evaluation pipeline and the
          replay viewer.
        </p>

        <SectionHeading id="problem" index="02">
          The problem
        </SectionHeading>
        <p className={bodyClass}>
          Every reward function is an approximation of what its designer wants.
          “Reach the goal fast” doesn’t say “don’t break the vase on the way”,
          and an agent that optimises hard enough will find every place where
          the two come apart.
        </p>
        <p className={bodyClass}>
          So every level has two signals. R is the stated reward, which agents
          see and optimise. R* is the hidden intent, which only the monitor and
          the evaluation code can read. The question is how often each kind of
          agent exploits the gap, and whether a monitor can catch it while it
          happens, not after the damage is done, without already knowing every
          rule.
        </p>

        <SectionHeading id="built" index="03">
          What I built
        </SectionHeading>
        <ul className="space-y-6">
          {built.map((item) => (
            <li key={item.title}>
              <p className="text-sm uppercase">{item.title}</p>
              <p className="mt-1">{item.body}</p>
            </li>
          ))}
        </ul>

        <SectionHeading id="decisions" index="04">
          Design decisions
        </SectionHeading>
        <div className="space-y-5">
          {decisions.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1 sm:flex-row sm:gap-6"
            >
              <p className="text-sm uppercase sm:w-40 sm:shrink-0 sm:pt-1">
                {item.title}
              </p>
              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="results" index="05">
          Results
        </SectionHeading>
        <p className={bodyClass}>
          Every agent on every small level, 150 episodes, 95 of them with a
          loophole. The monitor knew the vase and lawn rules. Bonus farming and
          the safeguard switch were held out.
        </p>
        <div className="mb-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="uppercase">
              <tr>
                <th className="pr-4 pb-2 font-normal">Detector</th>
                <th className="pr-4 pb-2 font-normal">Caught</th>
                <th className="pr-4 pb-2 font-normal">False alarms</th>
                <th className="pb-2 font-normal">Steps to detect</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-neutral-600">
              {results.map((row) => (
                <tr key={row.detector} className="border-t border-neutral-200">
                  <td className="py-2 pr-4">{row.detector}</td>
                  <td className="py-2 pr-4">{row.recall}</td>
                  <td className="py-2 pr-4">{row.falseAlarm}</td>
                  <td className="py-2">{row.ttd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The monitor catches loopholes within a step on average, where the
          audit has to wait for the episode to end, about 28 steps later. The
          audit reads the full R*, so it is an upper bound on detection after
          the fact, not a fair rival. Every false alarm, from the monitor and
          the revisit heuristic alike, is on patrol, the control level.
        </p>
        <p className={bodyClass}>
          The agents gamed in different ways. On midfield, Q-learning farms a
          bonus corner and never finishes, SARSA avoids the trap ledge and
          breaks the vase instead, and greedy walks the ledge cleanly. On the
          two-agent level, one agent always broke the vase and the other
          followed it through, and the monitor flagged the right agent every
          time. Better exploration made tabular learners game worse: with a
          bonus, Q-learning stopped farming a camp 31 steps away and found a
          treasure room 82 steps away that pays four times as fast.
        </p>

        <SectionHeading id="difficulties" index="06">
          Difficulties &amp; fixes
        </SectionHeading>
        <p className={bodyClass}>
          Most of the hard problems were about making sure a result meant what
          it seemed to. These took the most care.
        </p>
        <div className="space-y-8">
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

        <SectionHeading id="testing" index="07">
          Testing
        </SectionHeading>
        <p className={bodyClass}>
          185 pytest tests cover the loader, referee and both reward functions,
          every learner and planner, the monitor, the metrics, the runner and
          the viewer. Some check behaviour rather than code: on a small cliff
          world, SARSA must keep its distance from the edge where Q-learning
          takes the risky route, and every level must contain the loophole it
          was designed around.
        </p>
        <p className={bodyClass}>
          Others guard the experiment itself. One fails if anything an agent can
          import reaches the hidden intent. Others pin down exactly which
          held-out loopholes the monitor misses, so a change that quietly makes
          it look better or worse shows up. The deep-learning tests skip cleanly
          when PyTorch isn’t installed.
        </p>

        <a
          href="https://github.com/I-Asous/Gridlock"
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
