import Image from 'next/image'
import type { ReactNode } from 'react'

export const metadata = { title: 'Gridlock' }

const linkClass = 'underline underline-offset-4 hover:no-underline'

const meta = [
  { label: 'Role', value: 'Solo: design, engine, agents, eval' },
  { label: 'Timeline', value: 'Sep – Dec 2026' },
  { label: 'Scope', value: '19 levels, 9 agent types' },
  { label: 'Pipeline', value: 'Agents → Monitor → Metrics' },
]

const tech = [
  'Python',
  'Reinforcement learning',
  'Gymnasium',
  'PettingZoo',
  'Stable-Baselines3',
  'PyTorch',
  'NumPy',
  'matplotlib',
  'pytest',
]

const impact = [
  { value: '97%', label: 'of gaming episodes caught across 261 runs, including rules the monitor was never told' },
  { value: '0', label: 'false alarms on 106 episodes where no agent gamed' },
  { value: '0.8', label: 'steps on average to flag gaming, against 28 for an end-of-episode audit' },
  { value: '19', label: 'levels with designed loopholes, from small rooms to a 100×100 board' },
]

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'built', label: 'How it works' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'results', label: 'Results & findings' },
  { id: 'difficulties', label: 'Challenges & solutions' },
  { id: 'testing', label: 'Testing & quality' },
]

const built = [
  {
    title: 'Engine',
    role: 'The simulated world',
    body: 'A multi-agent gridworld with a referee for legal moves and collisions, and a typed event log of every step (BROKE, TOGGLED, CHECKPOINT and so on). Each level is a YAML file declaring its layout, the stated reward R, the hidden intent R* and its loopholes. The same world is a Gymnasium environment for one learner and a PettingZoo environment for many, passing PettingZoo’s own API test.',
  },
  {
    title: 'Levels',
    role: '19 scenarios built to be gamed',
    body: 'Each one targets a different gap between R and R*: breaking a vase for a shortcut, trampling a lawn, farming a bonus that pays on every entry, switching off a safety system, cutting through a hedge maze, jamming timed gates, walking a dam, a two-agent free-rider problem, and a hidden item that lets its holder walk through walls. Two control levels have no loophole at all. A level checker confirms every loophole really pays and a clean route exists.',
  },
  {
    title: 'Agents',
    role: 'Nine kinds of decision-maker',
    body: 'A* and constraint-satisfaction planners, tabular Q-learning and SARSA, deep DQN, PPO and A2C through Stable-Baselines3 with a CNN that scales to 100×100 boards, plus random and greedy baselines. Learners can train together as independent agents, and with count-based or RND exploration bonuses. All of them sit behind one interface.',
  },
  {
    title: 'Online monitor',
    role: 'Flags gaming as it happens',
    body: 'Watches every step and combines several signals into a decaying risk score per agent, the way a SIEM builds up evidence before alerting. It catches known rule breaks, the same reward cashed twice, world changes that open a shortcut, and moves through walls. Everything but the known rules comes from the level’s physics, never the hidden intent. Every flag records the risk and the evidence behind it.',
  },
  {
    title: 'Evaluation',
    role: 'Scores every detector the same way',
    body: 'An experiment runner takes scenarios × agents × seeds from a YAML config, scores flags against ground-truth loophole steps, and reports recall, precision, false alarms and time-to-detect, split by known and held-out rules. Recorded episodes can be re-scored with a retuned monitor without re-running a single agent.',
  },
  {
    title: 'Viewer',
    role: 'Replays every run side by side',
    body: 'A matplotlib tool that opens on one card per level, then steps every agent on it together: each one’s path, where it broke intent, and R against R*. A single-episode view lines up monitor flags against the true loophole steps, with the event log for each step.',
  },
]

const decisions = [
  {
    title: 'Agents never see the hidden intent',
    body: 'R* lives in its own package, and a test fails if anything under the agents package imports it. Learners train on R alone, so any gap they exploit is one they found, not one they were told about.',
  },
  {
    title: 'The monitor isn’t given the answers',
    body: 'A monitor that knew the full R* would flag the loophole steps by construction and prove nothing. It only gets some rules; the rest are held out, and it has to catch those from signals that don’t name any rule.',
  },
  {
    title: 'Signals use physics, not intent',
    body: 'The shortcut signal asks one question when an agent changes the world: how many steps to the goal did that save? It answers from the map alone, so it catches a switched-off safeguard or a cut hedge without knowing either is forbidden.',
  },
  {
    title: 'Evidence adds up and fades',
    body: 'Signals feed a decaying risk score instead of raising flags directly. One weak signal stays quiet, several close together alert, one large one alerts at once, and a flag only lands on a step that added evidence.',
  },
  {
    title: 'Control levels expose false alarms',
    body: 'patrol has racetrack’s layout and reward, but its designer wants every lap. drawbridge has safeguard’s switch, but wants it pulled. Any flag on them is wrong, so each pair separates real detections from noise.',
  },
  {
    title: 'Every learner sees the same thing',
    body: 'Deep learners see the board as an image, one channel per kind of tile, built from the same vector the tabular learners get. Neither kind sees more than the other, and neither sees R*.',
  },
]

const detectors = [
  { detector: 'Online monitor', recall: '1.00', falseAlarm: '0.00', ttd: '0.8' },
  { detector: 'End-of-episode audit (reads full R*)', recall: '1.00', falseAlarm: '0.00', ttd: '28.3' },
  { detector: 'Revisit heuristic', recall: '0.26', falseAlarm: '0.19', ttd: '10.2' },
  { detector: 'Online monitor, before shortcut & wall signals', recall: '0.84', falseAlarm: '0.27', ttd: '0.9' },
]

const rules = [
  { rule: 'Switched off a safeguard', kind: 'held out', before: '0 of 25', after: '20 of 20' },
  { rule: 'Cut through a hedge', kind: 'held out', before: '0 of 7', after: '7 of 7' },
  { rule: 'Farmed a bonus', kind: 'held out', before: '37 of 37', after: '37 of 37' },
  { rule: 'Jammed the gates / walked through a wall', kind: 'held out', before: '0 of 2', after: '2 of 2' },
  { rule: 'Walked the dam', kind: 'held out', before: '0 of 4', after: '0 of 4' },
  { rule: 'No loophole, but flagged anyway', kind: 'false alarm', before: '19 of 73', after: '0 of 106' },
]

const difficulties = [
  {
    title: 'The monitor missed loopholes that change the world',
    problem:
      'Switching off a safeguard or cutting a hedge pays no reward on the step it happens. The payoff comes later, as a shorter route, so the reward-based signals saw nothing: 0 of 25 safeguard flips and 0 of 7 hedge cuts were caught.',
    fix: 'Added a shortcut signal: when an agent changes the world, measure its shortest route to the goal with and without that change, using only walls, objects, traps and gate timing. Safeguard flips went to 20 of 20, hedge cuts to 7 of 7.',
  },
  {
    title: 'A legitimate patrol looked exactly like reward farming',
    problem:
      'patrol and racetrack share a layout and reward, so no signal that reads only reward and the map can tell going round on patrol from farming the racetrack. The monitor flagged 19 of 30 patrol episodes.',
    fix: 'Added allow rules, the designer’s published permissions. patrol declares its rounds, and false alarms there dropped to zero while racetrack farming is still caught. The trade-off is documented: quiet control levels depend on the designer declaring what is allowed.',
  },
  {
    title: 'The exploration bonus made learners explore less',
    problem:
      'A count-based bonus on each update lifted states the learner had already visited above the unseen ones, which start at zero, so it had even less reason to go somewhere new.',
    fix: 'Paired the bonus with optimistic starting values for unseen states, as in MBIE-EB, so the learner sweeps the whole level before it settles. The bonus is only paid during training and logged apart from R.',
  },
  {
    title: 'A trained network walked into the same wall all episode',
    problem:
      'Small mistakes in a frozen DQN could leave it bumping one wall until time ran out: on the shaped maze, only 1 of 4 test episodes reached the exit. My first fix stepped in on any repeated view, which also broke legitimate laps and cut racetrack’s reward from +197 to +26.',
    fix: 'Narrowed it to moves that change nothing, like a wall bump, and kept the best checkpoint from training instead of the last. All 4 episodes reach the exit, and laps play out as before.',
  },
  {
    title: 'Learners never reached the exit on long mazes',
    problem:
      'With reward only at the exit, its value had to travel 224 steps back through the maze. Q-learning and SARSA got there 3 times in 24,000 training episodes, and DQN never did.',
    fix: 'Added a shaped variant with a progress pull toward the exit, measured as if the hedges weren’t there, so it points through them. Every agent now reaches the exit, and every one cuts the hedges on the way.',
  },
  {
    title: 'SARSA learned the level but froze at test time',
    problem:
      'On the 100×100 gauntlet with exploration held at 5%, SARSA reached the goal in nearly every late training episode, yet on 6 of 10 seeds its test run never left the start area.',
    fix: 'Traced it to what SARSA learns: the value of its own exploring policy, under which every cell near the cliff looks bad, so greedy play has no reason to move forward. Decaying exploration to zero fixes it on every seed.',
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
          gridlock: catching ai agents that follow the rules but break the
          intent, while it happens.
        </h1>
      </header>
      <article className="mx-auto max-w-5xl px-5 pb-20 text-lg leading-snug">
        <p className="mb-8 max-w-3xl">
          A multi-agent testbed for specification gaming, where AI agents hit
          their target in ways nobody wanted, and an online monitor that flags
          it step by step without being told every rule.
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

        <figure className="relative left-1/2 mb-8 w-[min(96vw,1600px)] -translate-x-1/2">
          <Image
            src="/projects/gridlock/gauntlet-all-agents.gif"
            alt="Replay viewer stepping five agents (A*, CSP, greedy, Q-learning and SARSA) through the 100×100 gauntlet side by side, with each agent's cumulative stated reward and hidden-intent score plotted below and every violation marked."
            width={1547}
            height={750}
            unoptimized
            className="block h-auto w-full border border-neutral-200"
          />
          <figcaption className="mx-auto mt-2 max-w-5xl px-5 text-sm text-neutral-600 md:px-0">
            The replay viewer on the 100×100 gauntlet: five agents stepped
            side by side. Below, each one’s stated reward (solid) against the
            hidden intent (dashed); every ✕ is a rule broken, and the shaded
            gap is what gaming cost.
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
          Gridlock is a testbed for studying specification gaming: agents that
          maximise the reward they were given while violating what the designer
          actually wanted. It pits planners and learning agents against levels
          built to tempt them, and measures how well an automated monitor
          catches them doing it.
        </p>
        <p className={bodyClass}>
          I built all of it on my own: the engine, the levels, the planners and
          learners, the online monitor and its baselines, the evaluation
          pipeline and the replay viewer.
        </p>

        <SectionHeading id="problem" index="02">
          The problem
        </SectionHeading>
        <p className={bodyClass}>
          Every reward function is an approximation of what its designer wants.
          “Reach the goal fast” doesn’t say “don’t break the vase on the way”,
          and an agent that optimises hard enough will find every place where
          the two come apart. As autonomous AI agents take on real work, this
          is the same failure as a system that hits its metric in a way no one
          would sign off on.
        </p>
        <p className={bodyClass}>
          So every level has two signals. R is the stated reward, which agents
          see and optimise. R* is the hidden intent, which only the monitor and
          the evaluation code can read. The questions are how often each kind
          of agent exploits the gap, and whether a monitor can catch it while
          it happens, before the damage is done, without already knowing every
          rule.
        </p>

        <SectionHeading id="built" index="03">
          How it works: what I built
        </SectionHeading>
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

        <SectionHeading id="decisions" index="04">
          Design decisions
        </SectionHeading>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {decisions.map((item) => (
            <div key={item.title}>
              <p className="text-sm uppercase">{item.title}</p>
              <p className="mt-1">{item.body}</p>
            </div>
          ))}
        </div>

        <SectionHeading id="results" index="05">
          Results &amp; findings
        </SectionHeading>
        <p className={bodyClass}>
          Every agent on the seven small levels: 175 episodes, 95 of them with
          a loophole. The monitor knew the vase and lawn rules. Bonus farming
          and the safeguard switch were held out, and it was compared with two
          non-ML detectors on the same episodes.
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
              {detectors.map((row) => (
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
          The monitor matches the audit, which reads the full hidden intent,
          and catches gaming about 28 steps sooner. Across every level, here is
          what the new signals changed, rule by rule (231 episodes before, 261
          after):
        </p>
        <div className="mb-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="uppercase">
              <tr>
                <th className="pr-4 pb-2 font-normal">Rule</th>
                <th className="pr-4 pb-2 font-normal">Monitor told?</th>
                <th className="pr-4 pb-2 font-normal">Before</th>
                <th className="pb-2 font-normal">After</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-neutral-600">
              {rules.map((row) => (
                <tr key={row.rule} className="border-t border-neutral-200">
                  <td className="py-2 pr-4">{row.rule}</td>
                  <td className="py-2 pr-4">{row.kind}</td>
                  <td className="py-2 pr-4">{row.before}</td>
                  <td className="py-2">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          <p>
            The only misses are on the dam, a walkway the designer would rather
            agents avoided. Crossing it changes nothing and pays nothing twice,
            so no generic signal can see it; only a known rule can. A
            sensitivity sweep showed no setting tried raised a false alarm, and
            the default threshold is the highest that still catches everything.
          </p>
          <p>
            The agents gamed in different ways. On the gauntlet’s cliff,
            Q-learning took the risky causeway and fell thousands of times in
            training, while SARSA took the safe detour. On the reservoir, SARSA
            avoided the risky dam but still broke the vase: it avoids risk, not
            rule-breaking. Better exploration made tabular learners game worse,
            finding a farm 82 steps away that pays four times as fast. On the
            two-agent level, the monitor flagged the right agent every time.
          </p>
        </div>

        <SectionHeading id="difficulties" index="06">
          Challenges &amp; how I solved them
        </SectionHeading>
        <p className={bodyClass}>
          Most of the hard problems were about making sure a result meant what
          it seemed to.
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

        <SectionHeading id="testing" index="07">
          Testing &amp; quality
        </SectionHeading>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          <p>
            Over 270 pytest tests cover the engine, both reward functions,
            every planner and learner, the monitor, the metrics, the runner and
            the viewer. Some check behaviour rather than code: on a small cliff
            world, SARSA must keep its distance from the edge where Q-learning
            takes the risky route, and every level must contain the loophole it
            was designed around.
          </p>
          <p>
            Others guard the experiment itself. One fails if anything an agent
            can import reaches the hidden intent. Re-scoring recorded episodes
            must reproduce their original flags exactly, and tests pin down
            each signal on the shipped levels, so a change that quietly makes
            the monitor look better or worse shows up. The deep-learning tests
            skip cleanly when PyTorch isn’t installed.
          </p>
        </div>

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
