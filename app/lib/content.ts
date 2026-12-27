export const bio =
  "i'm islam, a nyc-based computer science student at hunter college. i'm a data science fellow with cuny tech prep, and i was a software engineering intern at nyc dot, a research intern (REU) at clemson, and a teaching assistant. i'm into authentication flows, research data, and helping 600+ students survive computer theory, architecture, and DSA/OOP. I also did visual merchandising and floor sets at the north face and aritzia, including launch displays for collaborations with comme des garçons, aimé leon dore, cecilie bahnsen, and more."

export type Role = {
  dateRange: string
  role: string
  location?: string
  description?: string[]
  bullets?: string[]
}

export const roles: Role[] = [
  {
    dateRange: 'Aug – Dec 2026',
    role: 'Software Engineer Intern @ NYC Department of Transportation',
    location: 'Remote',
    description: [
      'Scoping and delivering a minimum viable product against a formal project scope and change-order process, translating stakeholder requirements into defined deliverables and timelines.',
      'Collecting and analyzing data to inform application requirements and track project progress.',
      'Communicating progress through written status reports and oral presentations to leadership, practicing stakeholder management and technical communication.'
    ],
  },
  {
    dateRange: 'Jun – Dec 2026',
    role: 'Software Engineer REU @ HATlab, Clemson University',
    location: 'Remote',
    description: [
      'Debugged and maintained an authentication-tracking browser extension (WXT, Vue 3, TypeScript, Dexie.js) supporting NSF-funded research (Award #2521037, $650K) into usability gaps and authentication-fatigue-driven password reuse, capturing real-world authentication metrics across enterprise and AI-crowdsourcing platforms.',
      'Built a real-time broadcast notification system from scratch (Vue 3, Pinia, Supabase Realtime) enabling admins to push instant announcements to authenticated dashboard users, enforcing role-based access control via Postgres Row-Level Security.',
      'Embedded Claude Code into an agentic full-stack development workflow spanning implementation, test authoring, cross-repository debugging (Supabase permissions, OAuth redirects, CI issues), and PR review: iterating on prompts and AI-generated output to accelerate feature delivery while maintaining 90%+ test coverage.'
    ],
  },
  {
    dateRange: 'Fall 2026',
    role: 'Undergraduate Researcher @ Visualization and Virtuality Lab, CUNY Hunter',
    location: 'New York, NY',
    description: [
      'Conducting applied research within the Visualization and Virtual Reality Lab, contributing to ongoing experiments in visualization and virtual environment systems with a focus in Natural Language Processing.',
    ],
  },
  {
    dateRange: 'May 2026 – Present',
    role: 'Data Science Fellow @ CUNY Tech Prep',
    location: 'New York, NY',
    description: [
      'Selected as 1 of 200 Fellows for the competitive CUNY Tech Prep Data Science track, a year-long program placing top students from across the CUNY system into technical roles.',
      'Advancing proficiency in Python, machine learning, SQL, and end-to-end data analysis through intensive project-based curriculum.',
    ],
  },
  {
    dateRange: 'Aug 2025 – Dec 2026',
    role: 'Teaching Assistant @ CUNY Hunter Computer Science Department',
    location: 'New York, NY',
    description: [
      'Supported 600+ students across Computer Architecture I & II, Computer Theory, and Object-Oriented Programming/Data Structures & Algorithms through weekly review sessions and hosted office hours.',
      'Co-designed quizzes, midterms, and finals for courses enrolling 150–300+ students; reduced grading turnaround by implementing automated evaluation tools in collaboration with faculty.',
    ],
  },
]

export type Project = {
  slug: string
  hasCaseStudy?: boolean
  dateRange: string
  name: string
  tagline: string
  tech: string[]
  description?: string[]
  link?: { href: string; label: string }
  site?: string
  media?: { src: string; alt: string; width: number; height: number }
  stat?: { value: string; label: string }
}

export const projects: Project[] = [
  {
    slug: 'sisyphus',
    stat: { value: '$650K', label: 'NSF award behind the study this dashboard serves' },
    hasCaseStudy: true,
    dateRange: '',
    name: 'Project Sisyphus - HATLab, Clemson University',
    tagline:
      'Analytics for an NSF-funded study on how people actually authenticate.',
    tech: [
      'Vue 3',
      'TypeScript',
      'Supabase',
      'Postgres RLS',
      'TanStack Query',
      'Cloudflare Workers',
    ],
    description: [
      'Built a read-only analytics dashboard over auth-event telemetry collected by Chronos, a companion browser extension — participant coverage, event trends, and automated data-quality checks for an NSF-funded human-factors study (Award #2521037) into secure-authentication usability.',
      'Replaced magic-link sign-in with Google OAuth and moved access control into Postgres Row-Level Security itself (domain + allowlist gate), closing a gap where aggregation views were reading past RLS under definer privileges.',
      'Shipped a live notification and admin-announcement system on Supabase Realtime, and iterated 13 SQL migrations building out filterable, indexed rollup views so every page stays thin on the client.',
    ],
    link: {
      href: 'https://www.nsf.gov/awardsearch/show-award/?AWD_ID=2521037',
      label: 'NSF Award #2521037',
    },
  },
  {
    slug: 'token-watching',
    stat: { value: '96%', label: 'of meaning-changing rewrites caught by the validator' },
    hasCaseStudy: true,
    dateRange: 'Aug – Dec 2026',
    name: 'Token Watching - Capstone, CUNY Hunter',
    tagline:
      'A Chrome extension and MCP server that shows what a prompt costs and trims its wasted tokens in ChatGPT and Claude. I own the agents.',
    tech: ['Python', 'Anthropic API', 'Tiktoken', 'spaCy', 'Pydantic', 'MCP', 'Multi-agent pipeline'],
    description: [
      'Designed a multi-agent pipeline (Auditor → Optimizer → Validator, plus an offline Overseer) where most prompts never need an LLM call. On 1,000 test prompts, free checks alone cut 12% of tokens in ~16 ms each.',
      'Built the Optimizer to return sentence-level edits, not full rewrites, so it pays only for what it changes. Local checks protect code, numbers, URLs and negations.',
      'Built the Validator to name each requirement a rewrite lost. It catches 96% of meaning-changing rewrites and wrongly rejects 5% of good ones.',
      'Built the Overseer, a daily job that learns from the Validator’s mistakes and keeps a lesson only if accuracy holds.',
    ],
    media: {
      src: '/projects/token-watching/pipeline-flow.gif',
      alt: 'One prompt moving through the Token Watching pipeline: auditor, local rewrite and gate run free, then the optimizer and validator run on Claude.',
      width: 1200,
      height: 675,
    },
  },
  {
    slug: 'gridlock',
    stat: { value: '97%', label: 'of gaming episodes caught live, with zero false alarms' },
    hasCaseStudy: true,
    dateRange: 'Sep – Dec 2026',
    name: 'Gridlock - Multi-Agent Specification-Gaming Testbed',
    tagline:
      'A multi-agent gridworld that measures when agents follow the stated rules but break the designer’s intent.',
    tech: ['Reinforcement learning', 'Stable-Baselines3', 'Gymnasium', 'PettingZoo', 'A* search', 'Constraint satisfaction'],
    description: [
      'Built a multi-agent gridworld for measuring specification gaming (agents that satisfy the stated reward while violating hidden designer intent), with 19 levels of designed loopholes up to 100×100 and Gymnasium and PettingZoo interfaces.',
      'Pitted nine agent types against them, from A* and constraint-satisfaction planners to Q-learning, SARSA, DQN, PPO and A2C, and found that better exploration made tabular learners game worse.',
      'Built an online monitor that flags gaming as it happens without being told every rule: 97% of gaming episodes caught across 261 runs, no false alarms, and about 28 steps sooner than an end-of-episode audit.',
    ],
    media: {
      src: '/projects/gridlock/gauntlet-all-agents.gif',
      alt: 'Replay viewer stepping five agents through the 100×100 gauntlet side by side, with stated reward and hidden intent plotted below.',
      width: 1547,
      height: 750,
    },
  },
  {
    slug: 'chess-coach',
    stat: { value: '7', label: 'practice bots, from ~400 to ~3200 Elo' },
    hasCaseStudy: true,
    dateRange: 'Nov 2026',
    name: 'Chess Coach - CUNY Tech Prep, Cohort 12',
    tagline:
      'A chess site with a coach that grades every move and explains why, in plain language.',
    tech: ['React', 'Three.js', 'FastAPI', 'WebSockets', 'python-chess', 'Stockfish', 'SQLite', 'Docker'],
    description: [
      'Built a move coach that grades each move by the drop in win chance (Stockfish, Lichess curve) and explains it with board-reading rules: hanging pieces, forks, threats, development, plus tactics, opening theory and master stats from four Lichess datasets.',
      'Shipped seven practice bots from ~400 to ~3200, weighted sampling over Stockfish’s top moves below its 1320 Elo floor, and server-validated online games over WebSockets with live chat and seat reclaim on refresh.',
      'Wrote a 3D chess rules engine for two variants (5×5×5 Raumschach and an 8×8×3 variant of our own) with an alpha-beta bot in a Web Worker, deployed as one Docker container on Render.',
    ],
    link: {
      href: 'https://chess-coach-kkzq.onrender.com',
      label: 'Play it live',
    },
    media: {
      src: '/projects/chess-coach/coach.jpg',
      alt: 'Chess Coach mid-game: the coach panel grades each move and flags 3…Nf6 as a blunder that allows Qxf7#.',
      width: 2000,
      height: 1250,
    },
  },
  {
    slug: 'where-assets-can-stand',
    stat: { value: '5', label: 'boroughs mapped for wind exposure' },
    dateRange: 'Oct 2026',
    name: 'Where Assets Can Stand - NYC Department of Transportation',
    tagline:
      'A citywide wind load map that shows where NYC DOT can safely place bus shelters, kiosks, and street furniture.',
    tech: ['GIS', 'Python', 'Georeferencing', 'Buffer analysis', 'NYC Building Code §1609'],
    description: [
      'Digitizing the wind exposure categories of the NYC Building Code (§1609.4.3) across all five boroughs: georeferencing the code figures, tracing the shoreline, and assigning Exposure B, C, or D to each segment.',
      'Building distance-from-shoreline zones (600 / 1,500 / 2,600 / 5,000 ft) and classifying every building footprint with the code’s 20× height rule.',
      'Overlaying existing and proposed street assets against their rated wind load capacity to flag high-exposure placements, delivered as GIS layers DOT staff can combine with other datasets.',
    ],
    site: 'https://where-assets-can-stand.onrender.com/',
    link: {
      href: 'https://github.com/I-Asous/Where-Assets-can-Stand',
      label: 'View on GitHub',
    },
    media: {
      src: '/projects/where-assets-can-stand/check.jpg',
      alt: 'The Where Assets Can Stand map: Exposure D zones and inland D/C line traced along the NYC shoreline, with bus stops flagged in, at the edge of, or near Exposure D.',
      width: 2000,
      height: 1250,
    },
  },
]

export type Certificate = {
  date: string
  name: string
  issuer: string
  link?: { href: string; label: string }
}

export const certificates: Certificate[] = [
  {
    date: 'Dec 2026',
    name: 'Fundamentals of Generative AI',
    issuer: 'AWS',
    link: {
      href: '/certificates/aws-fundamentals-of-generative-ai.pdf',
      label: 'View certificate',
    },
  },
  {
    date: 'Fall 2026',
    name: 'AI201: Applications of AI Engineering (Honors)',
    issuer: 'CodePath',
    link: {
      href: '/certificates/codepath-ai201.pdf',
      label: 'View certificate',
    },
  },
  {
    date: 'Nov 2026',
    name: 'AI Fluency: Framework & Foundations',
    issuer: 'Claude Academy',
    link: {
      href: 'https://academy.claude.com/verify/72dbf428fd79d8d035ab3ab10967dd28',
      label: 'Verify credential',
    },
  },
  {
    date: 'Jul 2026',
    name: 'Social and Behavioral Responsible Conduct of Research',
    issuer: 'CITI Program',
    link: {
      href: 'https://www.citiprogram.org/verify/?w2dbf57a6-1c5e-425e-9a0a-aef42fe86247-78102814',
      label: 'Verify credential',
    },
  },
  {
    date: 'Jul 2026',
    name: 'Human Subjects Protections: Group 1 Investigators Conducting Social and Behavioral Science Research (SBR)',
    issuer: 'CITI Program · Clemson University',
    link: {
      href: 'https://www.citiprogram.org/verify/?w246c4753-1418-48bf-b506-c55db2c65e82-78084148',
      label: 'Verify credential',
    },
  },
]


export function splitName(name: string): [string, string] {
  const [title, ...rest] = name.split(' - ')
  return [title.replace(/^Project /, ''), rest.join(' - ')]
}

export function splitRole(role: string): [string, string] {
  const [title, ...rest] = role.split(' @ ')
  return [title, rest.join(' @ ')]
}

export const highlights: { value: string; label: string; href?: string }[] = [
  {
    value: '97%',
    label: 'of specification-gaming episodes caught live, zero false alarms',
    href: '/projects/gridlock',
  },
  {
    value: '96%',
    label: 'of meaning-changing prompt rewrites caught by the validator agent',
    href: '/projects/token-watching',
  },
  {
    value: '600+',
    label: 'students supported as a TA across architecture, theory & DSA',
  },
  {
    value: '90%+',
    label: 'test coverage held while shipping research features with AI tooling',
  },
  {
    value: '1 of 200',
    label: 'fellows selected for the CUNY Tech Prep data science track',
  },
  {
    value: '$650K',
    label: 'NSF-funded authentication study I build software for',
    href: '/projects/sisyphus',
  },
]

export const capabilities: {
  area: string
  tools: string[]
  proof: { label: string; href: string }[]
}[] = [
  {
    area: 'AI & agents',
    tools: ['Anthropic API', 'MCP', 'Multi-agent pipelines', 'Claude Code', 'spaCy', 'Tiktoken', 'Pydantic'],
    proof: [{ label: 'Token Watching', href: '/projects/token-watching' }],
  },
  {
    area: 'ML & reinforcement learning',
    tools: ['PyTorch', 'Stable-Baselines3', 'Gymnasium', 'PettingZoo', 'DQN / PPO / A2C', 'A* & CSP'],
    proof: [{ label: 'Gridlock', href: '/projects/gridlock' }],
  },
  {
    area: 'Full-stack',
    tools: ['TypeScript', 'Vue 3', 'React', 'FastAPI', 'WebSockets', 'Three.js', 'TanStack Query'],
    proof: [
      { label: 'Sisyphus', href: '/projects/sisyphus' },
      { label: 'Chess Coach', href: '/projects/chess-coach' },
    ],
  },
  {
    area: 'Data, cloud & security',
    tools: ['Postgres & RLS', 'Supabase Realtime', 'OAuth', 'SQL', 'Cloudflare Workers', 'Docker', 'GIS'],
    proof: [
      { label: 'Sisyphus', href: '/projects/sisyphus' },
      { label: 'Where Assets Can Stand', href: 'https://github.com/I-Asous/Where-Assets-can-Stand' },
    ],
  },
  {
    area: 'Delivery',
    tools: ['MVP scoping', 'Change-order process', 'Status reports to leadership', 'Stakeholder requirements', 'Teaching & enablement'],
    proof: [{ label: 'NYC DOT', href: '/#experience' }, { label: 'Hunter TA', href: '/#experience' }],
  },
]

export const links = {
  resume: '/resume.pdf',
  github: 'https://github.com/I-Asous',
  linkedin: 'https://www.linkedin.com/in/islam-asous',
}

export const blurb =
  "i'm islam, a nyc based computer science student at hunter college and data science fellow. i'm a former software engineer intern & REU, and a teaching assistant for a few courses.\n\ni'm interested in taking ai from research to real use, especially multi-agent systems and reinforcement learning, and in helping people understand it."

export const degree = 'B.A. Computer Science, minor in Mathematics · Hunter College (CUNY) · Dec 2026'
