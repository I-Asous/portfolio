import Image from 'next/image'
import type { ReactNode } from 'react'

export const metadata = { title: 'Chess Coach' }

// Brutalist take on the case-study template: exposed grid, heavy rules, hard
// offset shadows, monospace labels and one accent color borrowed from the
// app's own red ink.
const RED = '#d33a22'

const mono = 'font-mono text-xs uppercase tracking-wider'

const meta = [
  { label: 'Role', value: 'Full stack: coach, bots, 3D, online play, deploy' },
  { label: 'Team', value: '4 fellows, CUNY Tech Prep Cohort 12' },
  { label: 'Timeline', value: 'Sep – Nov 2026' },
  { label: 'Status', value: 'Live on Render' },
]

const tech = [
  'React 19',
  'Vite',
  'chess.js',
  'Three.js',
  'Web Workers',
  'FastAPI',
  'WebSockets',
  'python-chess',
  'Stockfish',
  'SQLite',
  'Docker',
]

const stats = [
  { value: '7', label: 'Classic bots, ~400 to ~3200' },
  { value: '3', label: '3D bots on 2 variants' },
  { value: '4', label: 'Lichess datasets' },
  { value: '0', label: 'LLM calls' },
]

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'built', label: 'What I built' },
  { id: 'grading', label: 'How a move is graded' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'difficulties', label: 'Difficulties & fixes' },
  { id: 'limits', label: 'Limits & next' },
]

const built = [
  {
    title: 'Coach Rook',
    body: 'After every move the coach grades it with Stockfish, then says why in plain language: what the move attacks, protects or develops, or what it leaves hanging. On a mistake it shows the opponent’s best reply and the move that was better. Pick up a piece and it tells you whether that’s the right piece to move. Stuck, and Hint names the best move and what it does.',
  },
  {
    title: 'Rule-based explanations',
    body: 'explain.py reads the board, not the engine. It finds hanging pieces (undefended, or attacked by something cheaper), forks, new threats, development, castling and fights for the center, and turns them into short phrases the coach joins into sentences.',
  },
  {
    title: 'Chat without a model',
    body: 'Questions like “who’s winning?”, “what opening is this?” or “what is a fork?” are matched to a topic by keyword and answered from the engine, the explanation rules and the datasets, so every answer is about the position on the board.',
  },
  {
    title: 'Seven practice bots',
    body: 'From Grub the Goblin (~400, random moves, grabs captures) to Ignis the Dragon (full-strength Stockfish). Ambrose the Monk plays straight out of the openings dataset until theory runs out. Each one has a hand-drawn SVG portrait.',
  },
  {
    title: 'Play a friend online',
    body: 'Create a room, send the link or a six-character code, and the game syncs live over a WebSocket with a chat both players and any watchers share. The server checks every move, refreshing reclaims your seat, and either player can ask for a rematch with colors swapped.',
  },
  {
    title: '3D chess',
    body: 'Two variants in a rotatable Three.js view: Raumschach, the 5×5×5 cube from 1907 with its corner-sliding Unicorn, and Skyscraper, our own 8×8×3 with the normal army on three stacked boards. Stockfish only knows 8×8, so they have their own rules engine and an alpha-beta bot that runs in a Web Worker.',
  },
  {
    title: 'Two looks',
    body: 'The default theme is one red ink on white paper, drawn as an exposed grid. The gallery theme swaps it for black and white caption strips over an abstract painting generated in the browser from a fixed seed, so it is the same painting every visit.',
  },
]

const grades = [
  { grade: 'Best', drop: '< 2, or engine’s pick', width: 4 },
  { grade: 'Good', drop: '< 10', width: 20 },
  { grade: 'Inaccuracy', drop: '10 – 20', width: 40 },
  { grade: 'Mistake', drop: '20 – 30', width: 60 },
  { grade: 'Blunder', drop: '≥ 30', width: 100 },
]

const decisions = [
  {
    title: 'The engine grades, the rules explain',
    body: 'Stockfish decides how good a move was. It can’t say why, so the reasons come from rules that read the board. The coach never claims a reason it can’t point to on the board.',
  },
  {
    title: 'No LLM, on purpose',
    body: 'The chat is keyword topics over the engine and datasets. It is free to run, answers the same way every time and can’t invent a tactic that isn’t there. An LLM can come later, on top of the facts these produce.',
  },
  {
    title: 'The server is the referee',
    body: 'In online games the browser only proposes moves. python-chess on the server checks turn, seat and legality, so editing the page can’t cheat.',
  },
  {
    title: 'Broadcast the whole room',
    body: 'Every change sends the full room state to everyone in it. Clients stay simple, and a reconnecting player needs no catch-up logic: the next message is the truth.',
  },
  {
    title: 'One container, one origin',
    body: 'FastAPI serves the API, the WebSockets and the built React app from one Docker image. No CORS, one deploy, and the health check is just the bot list.',
  },
  {
    title: 'Codes people can read aloud',
    body: 'Room codes skip 0, O, 1, I and L, so a code read over the phone or off a screen can’t be mistyped.',
  },
]

const difficulties = [
  {
    title: 'Stockfish won’t play badly enough',
    problem:
      'Stockfish’s strength limit stops at about 1320 Elo, so it couldn’t power the beginner bots.',
    fix: 'The three weakest bots ask Stockfish for its top 5 or 8 moves and pick one at random, weighted by how far each falls behind the best. A temperature in centipawns sets how sloppy they are. Grub skips the engine and just likes captures.',
  },
  {
    title: 'Centipawns misgrade won positions',
    problem:
      'Losing two pawns of advantage when you’re already up a queen changes nothing, but the same loss in an equal position decides the game. Raw centipawn loss treated them the same.',
    fix: 'Moves are graded by how much they lower the mover’s chance of winning, using the same logistic curve Lichess uses, so the grade tracks what the move did to the game.',
  },
  {
    title: 'The same position didn’t match across datasets',
    problem:
      'Openings, puzzles, evaluations and the masters explorer all store positions as FEN, but with different move counters, so identical positions looked different.',
    fix: 'Every dataset is keyed by the first four FEN fields (pieces, turn, castling, en passant) as python-chess writes them, so a position matches whichever source it came from.',
  },
  {
    title: 'The 3D bot froze the page',
    problem:
      'Searching a 5×5×5 board several moves deep on the main thread locked up the Three.js view while the bot thought.',
    fix: 'The bot runs in a Web Worker and deepens one ply at a time against a deadline, keeping the last search that finished. If time runs out mid-search it rewinds the board and plays the best move it already has.',
  },
  {
    title: 'A refresh lost your seat',
    problem:
      'Online games are tied to a WebSocket, so reloading the page made a new connection and the server saw a stranger.',
    fix: 'Each browser makes up a secret id and sends it on every connection, so a refresh reclaims the same seat. Chat uses a separate public id, so the secret never reaches the other players.',
  },
  {
    title: 'The datasets don’t fit the free tier',
    problem:
      'The local database is about 1 GB after trimming, too big to build or ship on Render’s free plan.',
    fix: 'It stays out of the image, and every dataset query returns nothing when its table is missing. The live coach falls back to Stockfish and the explanation rules, and the full experience runs locally after one build command.',
  },
]

const limits = [
  'Online games live in server memory and disappear on a restart. There are no accounts, just display names.',
  'The chat only understands the topics it has keywords for.',
  'Coach Rook doesn’t cover 3D games yet.',
  'Next: an LLM layer that phrases the facts the engine and rules already produce, rather than replacing them.',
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
    <div
      id={id}
      className="mt-20 mb-8 flex scroll-mt-8 items-stretch border-[3px] border-black"
    >
      <span
        className="flex w-16 shrink-0 items-center justify-center border-r-[3px] border-black text-2xl font-black tabular-nums sm:w-24 sm:text-4xl"
        style={{ backgroundColor: RED, color: '#fff' }}
      >
        {index}
      </span>
      <h2 className="flex-1 bg-black px-4 py-3 text-xl font-black uppercase leading-none tracking-tight text-white sm:text-3xl">
        {children}
      </h2>
    </div>
  )
}

function Figure({
  src,
  alt,
  index,
  caption,
}: {
  src: string
  alt: string
  index: string
  caption: string
}) {
  return (
    <figure className="my-10">
      <div
        className="border-[3px] border-black bg-white"
        style={{ boxShadow: `10px 10px 0 0 ${RED}` }}
      >
        <Image
          src={src}
          alt={alt}
          width={2000}
          height={1250}
          sizes="(min-width: 1024px) 960px, 100vw"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-5 flex border-[3px] border-black">
        <span className="shrink-0 bg-black px-3 py-2 font-mono text-xs uppercase text-white">
          Fig. {index}
        </span>
        <span className="px-3 py-2 text-sm leading-snug">{caption}</span>
      </figcaption>
    </figure>
  )
}

const bodyClass = 'mb-4'

export default function Page() {
  return (
    <div className="md:overflow-y-auto">
      <div className="mx-auto max-w-5xl px-5 pt-10 pb-24 md:pt-14">
        {/* Hero */}
        <header className="border-[3px] border-black">
          <div className="flex items-center justify-between border-b-[3px] border-black px-4 py-2">
            <span className={mono}>Case study</span>
            <span className={mono}>CUNY Tech Prep · C12</span>
          </div>
          <h1 className="px-4 pt-6 pb-4 text-[clamp(3rem,11vw,8.5rem)] font-black uppercase leading-[0.85] tracking-tighter">
            Chess
            <br />
            <span style={{ color: RED }}>Coach</span>
          </h1>
          <p className="border-t-[3px] border-black px-4 py-4 text-xl leading-snug sm:text-2xl">
            A place to play, practice and learn chess, with a coach that grades
            every move and explains it in plain language.
          </p>
        </header>

        <dl className="grid grid-cols-2 gap-[3px] border-x-[3px] border-b-[3px] border-black bg-black sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label} className="bg-white p-4">
              <dt className={mono}>{item.label}</dt>
              <dd className="mt-1 text-sm leading-snug">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-x-4 gap-y-1 border-x-[3px] border-b-[3px] border-black bg-black px-4 py-3 font-mono text-xs uppercase text-white">
          {tech.map((item) => (
            <span key={item}>/ {item}</span>
          ))}
        </div>

        <Figure
          src="/projects/chess-coach/coach.jpg"
          alt="Chess Coach mid-game: the coach panel grades each move and flags 3…Nf6 as a blunder that allows Qxf7#."
          index="01"
          caption="Coach Rook flags 3…Nf6 as a blunder, names the mate it allows (Qxf7#) and the move that was better (g6). The move list marks it ??."
        />

        <div className="grid grid-cols-2 gap-[3px] border-[3px] border-black bg-black sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="bg-white p-4">
              <p className="text-5xl font-black leading-none tabular-nums">
                {item.value}
              </p>
              <p className="mt-2 text-sm leading-snug">{item.label}</p>
            </div>
          ))}
        </div>

        <nav
          aria-label="On this page"
          className="mt-8 flex flex-wrap gap-2 font-mono text-xs uppercase"
        >
          {sections.map((section, i) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="border-2 border-black px-2 py-1 hover:bg-black hover:text-white"
            >
              {String(i + 1).padStart(2, '0')} {section.label}
            </a>
          ))}
        </nav>

        <article className="text-lg leading-snug">
          <SectionHeading id="overview" index="01">
            Overview
          </SectionHeading>
          <div className="max-w-2xl">
            <p className={bodyClass}>
              Chess Coach is our team project for the CUNY Tech Prep data
              science track. You can play the coach on your own, take on seven
              bots, invite a friend over a link, or try chess in three
              dimensions.
            </p>
            <p className={bodyClass}>
              It started as a Pygame board and grew into a React site on a
              FastAPI backend. I wrote the code across the stack: the board and
              coach, the explanation rules, the dataset pipeline, the bots, the
              online rooms, the 3D engine and its bot, both themes, and the
              Docker deploy.
            </p>
          </div>

          <SectionHeading id="problem" index="02">
            The problem
          </SectionHeading>
          <div className="max-w-2xl">
            <p className={bodyClass}>
              An engine will tell you a move lost 1.8 pawns. It won’t tell you
              that it left your knight undefended, or that your opponent now has
              a fork. Beginners need the second kind of feedback, and they need
              it right after the move, while the position is still in their
              head.
            </p>
            <p className={bodyClass}>
              So the goal was a coach that recommends the best move, says when a
              different piece would have been better, flags mistakes, and
              explains why, grounded in the position and in real game data
              rather than generated text.
            </p>
          </div>

          <SectionHeading id="built" index="03">
            What I built
          </SectionHeading>
          <div className="grid gap-[3px] border-[3px] border-black bg-black sm:grid-cols-2">
            {built.map((item, i) => (
              <div
                key={item.title}
                className={`bg-white p-5 ${
                  i === built.length - 1 && built.length % 2 === 1
                    ? 'sm:col-span-2'
                    : ''
                }`}
              >
                <p className="mb-2 flex items-baseline gap-3">
                  <span className="font-mono text-xs" style={{ color: RED }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-black uppercase tracking-tight">
                    {item.title}
                  </span>
                </p>
                <p className="text-base">{item.body}</p>
              </div>
            ))}
          </div>

          <Figure
            src="/projects/chess-coach/bot.jpg"
            alt="A game against Ambrose the Monk, the opening-book bot, with the coach praising each of White's moves."
            index="02"
            caption="Against Ambrose the Monk (~1800), who plays from the openings dataset until theory runs out. The coach reviews only your moves."
          />

          <Figure
            src="/projects/chess-coach/friend.jpg"
            alt="An online game between two players, with an invite link, a room code, the move list and a shared chat."
            index="03"
            caption="A live game over WebSockets. The room code avoids look-alike characters, and the server checks every move."
          />

          <Figure
            src="/projects/chess-coach/3d.jpg"
            alt="Raumschach, a 5 by 5 by 5 chess cube, rendered in Three.js as five stacked translucent boards."
            index="04"
            caption="Raumschach in Three.js: five stacked 5×5 boards, the Unicorn included. Drag to spin, scroll to zoom."
          />

          <SectionHeading id="grading" index="04">
            How a move is graded
          </SectionHeading>
          <div className="max-w-2xl">
            <p className={bodyClass}>
              Stockfish scores the best move and the move you played. Both
              scores go through the same win-chance curve Lichess uses, and the
              grade is how many percentage points of winning chance your move
              gave away.
            </p>
          </div>
          <div className="mt-6 border-[3px] border-black">
            <div className="grid grid-cols-[7.5rem_1fr] border-b-[3px] border-black bg-black font-mono text-xs uppercase text-white sm:grid-cols-[10rem_15rem_1fr]">
              <span className="px-3 py-2">Grade</span>
              <span className="px-3 py-2">Win chance lost</span>
              <span className="hidden px-3 py-2 sm:block">Scale</span>
            </div>
            {grades.map((row, i) => (
              <div
                key={row.grade}
                className={`grid grid-cols-[7.5rem_1fr] items-center sm:grid-cols-[10rem_15rem_1fr] ${
                  i < grades.length - 1 ? 'border-b-2 border-black' : ''
                }`}
              >
                <span className="px-3 py-2 text-sm font-black uppercase">
                  {row.grade}
                </span>
                <span className="px-3 py-2 font-mono text-sm tabular-nums">
                  {row.drop}
                </span>
                <span className="col-span-2 px-3 pb-3 sm:col-span-1 sm:py-2">
                  <span
                    className="block h-4 border-2 border-black"
                    style={{
                      width: `${row.width}%`,
                      backgroundColor: i === grades.length - 1 ? RED : '#000',
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 max-w-2xl">
            <p className={bodyClass}>
              Then the explanation is assembled. A good move gets its reasons. A
              bad one gets what it gave away, the opponent’s best reply, the
              better move and its reasons, any tactic from the puzzle set that
              was available, whether it left opening theory, and how often
              masters played it.
            </p>
          </div>

          <SectionHeading id="decisions" index="05">
            Design decisions
          </SectionHeading>
          <div className="border-t-[3px] border-black">
            {decisions.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 border-b-[3px] border-black py-4 sm:grid-cols-[16rem_1fr] sm:gap-6"
              >
                <p className="text-base font-black uppercase leading-tight tracking-tight">
                  {item.title}
                </p>
                <p className="text-base">{item.body}</p>
              </div>
            ))}
          </div>

          <Figure
            src="/projects/chess-coach/gallery.jpg"
            alt="The gallery theme: black and white panels and a chessboard over a colorful abstract painting."
            index="05"
            caption="The gallery theme. The painting is generated on a canvas from a fixed seed the first time the theme is used, so it costs nothing until someone asks for it."
          />

          <SectionHeading id="difficulties" index="06">
            Difficulties &amp; fixes
          </SectionHeading>
          <div className="space-y-6">
            {difficulties.map((item, index) => (
              <div key={item.title} className="border-[3px] border-black">
                <div className="flex items-stretch border-b-[3px] border-black">
                  <span className="flex w-12 shrink-0 items-center justify-center border-r-[3px] border-black font-mono text-sm tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="px-4 py-2 text-base font-black uppercase leading-tight tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="px-4 py-3 text-base">{item.problem}</p>
                <div className="flex border-t-2 border-dashed border-black">
                  <span
                    className="shrink-0 px-3 py-3 font-mono text-xs font-bold uppercase text-white"
                    style={{ backgroundColor: RED }}
                  >
                    Fix
                  </span>
                  <p className="px-4 py-3 text-base">{item.fix}</p>
                </div>
              </div>
            ))}
          </div>

          <SectionHeading id="limits" index="07">
            Limits &amp; next
          </SectionHeading>
          <ul className="max-w-2xl border-l-[6px] border-black pl-5">
            {limits.map((item) => (
              <li key={item} className="mb-3 text-base">
                <span className="mr-2 font-mono" style={{ color: RED }}>
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-16 grid border-[3px] border-black sm:grid-cols-2">
            <a
              href="https://chess-coach-kkzq.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b-[3px] border-black px-5 py-6 text-2xl font-black uppercase tracking-tight text-white hover:bg-black sm:border-r-[3px] sm:border-b-0"
              style={{ backgroundColor: RED }}
            >
              Play it live ↗
            </a>
            <a
              href="https://github.com/I-Asous/CUNYTechPrepC12"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-6 text-2xl font-black uppercase tracking-tight hover:bg-black hover:text-white"
            >
              View on GitHub ↗
            </a>
          </div>
          <p className="mt-3 font-mono text-xs uppercase text-neutral-600">
            Hosted on a free tier: the first load can take a minute while the
            server wakes up.
          </p>
        </article>
      </div>
    </div>
  )
}
