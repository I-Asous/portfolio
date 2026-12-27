import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import {
  capabilities,
  certificates,
  highlights,
  projects,
  roles,
  splitName,
  splitRole,
} from 'app/lib/content'
import { Clock } from './clock'
import { Marquee } from './marquee'
import { SectionBar } from './section-bar'

const pad = (n: number) => String(n).padStart(2, '0')
const isExternal = (href: string) => !href.startsWith('/')

function SmartLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/* ------------------------------------------------------------------ hero */

const heroMeta: { k: string; v: ReactNode }[] = [
  { k: 'Role', v: 'Software engineer · AI & full-stack' },
  { k: 'School', v: 'B.S. Computer Science, CUNY Hunter' },
  { k: 'Now', v: 'Data Science Fellow, CUNY Tech Prep' },
  {
    k: 'Base',
    v: (
      <>
        New York, NY · <Clock />
      </>
    ),
  },
]

const ctas = [
  { href: '/#work', label: 'See the work', mark: '↓', primary: true },
  { href: '/resume.pdf', label: 'Résumé (PDF)', mark: '↓' },
  { href: 'https://github.com/I-Asous', label: 'GitHub', mark: '↗' },
  { href: '/information', label: 'README.md', mark: '→' },
]

export function Hero() {
  return (
    <section aria-label="Introduction" className="border-b-2 border-ink">
      <dl className="grid grid-cols-2 border-b-2 border-ink lg:grid-cols-4">
        {heroMeta.map((m, i) => (
          <div
            key={m.k}
            className={`label px-3 py-2 md:px-4 ${i % 2 === 0 ? 'border-r-2 border-ink' : ''} ${
              i < 2 ? 'border-b-2 border-ink lg:border-b-0' : ''
            } ${i === 1 ? 'lg:border-r-2' : ''}`}
          >
            <dt className="text-signal">{m.k}</dt>
            <dd className="mt-0.5">{m.v}</dd>
          </div>
        ))}
      </dl>

      <h1 className="overflow-hidden border-b-2 border-ink px-2 pt-[0.06em] text-[24vw] font-black uppercase leading-[0.8] tracking-[-0.065em] md:px-3 md:text-[14.6vw] md:whitespace-nowrap">
        Islam <br className="md:hidden" />
        Asous<span className="text-signal">.</span>
      </h1>

      <div className="grid md:grid-cols-12">
        <div className="border-b-2 border-ink p-4 md:col-span-8 md:border-r-2 md:border-b-0 md:p-6">
          <p className="title max-w-4xl text-[clamp(1.6rem,3.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            I take AI from research to real use: multi-agent pipelines,
            reinforcement-learning testbeds, and the auth, data and dashboards
            that put them in front of people.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-snug md:text-lg">
            CS student at Hunter College in New York. Software engineering
            intern at NYC DOT, research intern at Clemson&apos;s HATlab on an
            NSF-funded study, and a TA for 600+ students. I like a clear scope,
            a measurable result and a test suite that proves it.
          </p>
        </div>
        <nav aria-label="Start here" className="flex flex-col md:col-span-4">
          {ctas.map((c, i) => (
            <SmartLink
              key={c.label}
              href={c.href}
              className={`group flex flex-1 items-center justify-between gap-4 px-4 py-4 text-xl font-bold uppercase tracking-tight transition-colors md:px-6 md:text-2xl ${
                i < ctas.length - 1 ? 'border-b-2 border-ink' : ''
              } ${c.primary ? 'bg-signal text-paper hover:bg-ink' : 'hover:bg-ink hover:text-paper'}`}
            >
              <span>
                <span className="label mr-3 align-middle opacity-70">{pad(i + 1)}</span>
                {c.label}
              </span>
              <span className="transition-transform group-hover:translate-x-1">{c.mark}</span>
            </SmartLink>
          ))}
        </nav>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- ticker */

const focus = [
  'Multi-agent systems',
  'Reinforcement learning',
  'LLM evaluation',
  'TypeScript',
  'Python',
  'Postgres & RLS',
  'OAuth',
  'Realtime',
  'GIS',
  'Stakeholder delivery',
]

export function Ticker() {
  return (
    <Marquee
      run
      duration={70}
      repeat={2}
      separator={null}
      className="label border-b-2 border-ink bg-ink py-2.5 text-sm text-paper"
    >
      {focus.map((f) => (
        <span key={f}>
          {f}
          <span className="px-3 text-signal">✱</span>
        </span>
      ))}
    </Marquee>
  )
}

/* ------------------------------------------------------------ highlights */

export function Highlights() {
  return (
    <section aria-label="By the numbers" className="border-b-2 border-ink">
      <ul className="grid grid-cols-2 gap-[2px] bg-ink md:grid-cols-3 xl:grid-cols-6">
        {highlights.map((h) => {
          const body = (
            <>
              <p className="whitespace-nowrap text-[clamp(2.25rem,7vw,4rem)] font-black leading-none tracking-[-0.05em] tabular-nums md:text-[clamp(2.5rem,5.5vw,4.5rem)] xl:text-[3.3vw]">
                {h.value}
              </p>
              <p className="label mt-3 max-w-[22ch] normal-case leading-snug tracking-normal">
                {h.label}
              </p>
              {h.href && <span className="label mt-auto pt-4 text-signal group-hover:text-paper">Proof →</span>}
            </>
          )
          return (
            <li key={h.value} className="flex bg-paper">
              {h.href ? (
                <Link
                  href={h.href}
                  className="group flex w-full flex-col p-4 transition-colors hover:bg-signal hover:text-paper md:p-5"
                >
                  {body}
                </Link>
              ) : (
                <div className="flex w-full flex-col p-4 md:p-5">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ work */

export function Work() {
  return (
    <section id="work" aria-label="Selected work" className="scroll-mt-12">
      <SectionBar index="01" title="Selected work" aside={`(${pad(projects.length)})`} />

      {projects.map((project, i) => {
        const [title, context] = splitName(project.name)
        const caseHref = project.hasCaseStudy ? `/projects/${project.slug}` : null
        const rows: [string, ReactNode][] = [
          ['No.', `${pad(i + 1)} / ${pad(projects.length)}`],
          ['Context', context],
          ...(project.dateRange ? [['When', project.dateRange] as [string, ReactNode]] : []),
          ['Stack', project.tech.join(' / ')],
        ]

        return (
          <article key={project.slug} id={project.slug} className="scroll-mt-12 border-b-2 border-ink">
            <SmartLink
              href={caseHref ?? project.link?.href ?? '#'}
              className="group block border-b-2 border-ink transition-colors hover:bg-signal hover:text-paper"
            >
              <Marquee
                repeat={4}
                duration={28}
                className="py-[0.08em] text-[clamp(3rem,10vw,9rem)] font-black uppercase leading-[0.9] tracking-[-0.05em]"
              >
                {title}
              </Marquee>
            </SmartLink>

            <div className="grid md:grid-cols-12">
              <aside className="flex flex-col border-b-2 border-ink md:col-span-4 md:border-r-2 md:border-b-0 lg:col-span-3">
                <dl>
                  {rows.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5.5rem_1fr] border-b-2 border-ink">
                      <dt className="label border-r-2 border-ink px-3 py-2 text-signal">{k}</dt>
                      <dd className="label px-3 py-2 normal-case leading-snug tracking-normal">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-col">
                  {caseHref && (
                    <Link
                      href={caseHref}
                      className="label flex justify-between bg-ink px-3 py-3 text-paper transition-colors hover:bg-signal"
                    >
                      Read the case study <span>→</span>
                    </Link>
                  )}
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label flex justify-between border-t-2 border-ink px-3 py-3 transition-colors hover:bg-ink hover:text-paper"
                    >
                      {project.link.label} <span>↗</span>
                    </a>
                  )}
                </div>
              </aside>

              <div className="p-4 md:col-span-8 md:p-6 lg:col-span-9">
                <p className="title max-w-4xl text-[clamp(1.4rem,2.4vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
                  {project.tagline}
                </p>
                <div className={`mt-6 grid gap-6 ${project.media ? 'xl:grid-cols-2' : ''}`}>
                  <ol className={`grid gap-4 ${project.media ? '' : 'lg:grid-cols-3'}`}>
                    {project.description?.map((d, j) => (
                      <li key={j} className="flex gap-3 text-[15px] leading-snug md:text-base">
                        <span className="label shrink-0 pt-1 text-signal">{String.fromCharCode(97 + j)}/</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ol>
                  {project.media && (
                    <figure className="self-start border-2 border-ink">
                      <Image
                        src={project.media.src}
                        alt={project.media.alt}
                        width={project.media.width}
                        height={project.media.height}
                        unoptimized={project.media.src.endsWith('.gif')}
                        sizes="(min-width: 1280px) 40vw, (min-width: 768px) 66vw, 100vw"
                        className="block h-auto w-full"
                      />
                      <figcaption className="label border-t-2 border-ink px-3 py-2">
                        Fig. {pad(i + 1)} · {title}
                      </figcaption>
                    </figure>
                  )}
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}

/* ----------------------------------------------------------------- stack */

export function Stack() {
  return (
    <section id="stack" aria-label="Capabilities" className="scroll-mt-12 border-b-2 border-ink">
      <SectionBar index="02" title="Stack" aside="Tools → proof" />
      <div className="hidden grid-cols-12 border-b-2 border-ink md:grid">
        <span className="label col-span-3 border-r-2 border-ink px-4 py-2">Area</span>
        <span className="label col-span-6 border-r-2 border-ink px-4 py-2">Tools & practice</span>
        <span className="label col-span-3 px-4 py-2">Where to see it</span>
      </div>
      <ul>
        {capabilities.map((c, i) => (
          <li
            key={c.area}
            className={`grid md:grid-cols-12 ${i < capabilities.length - 1 ? 'border-b-2 border-ink' : ''}`}
          >
            <p className="flex items-baseline gap-3 border-b-2 border-ink px-4 py-3 text-xl font-bold uppercase leading-none tracking-tight md:col-span-3 md:border-r-2 md:border-b-0 md:text-2xl">
              <span className="label text-signal">{pad(i + 1)}</span>
              {c.area}
            </p>
            <p className="flex flex-wrap gap-1.5 px-4 py-3 md:col-span-6 md:border-r-2 md:border-ink">
              {c.tools.map((t) => (
                <span key={t} className="label border-2 border-ink px-2 py-1">
                  {t}
                </span>
              ))}
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 px-4 pb-3 md:col-span-3 md:py-3">
              {c.proof.map((p) => (
                <SmartLink
                  key={p.label}
                  href={p.href}
                  className="label underline decoration-2 underline-offset-4 hover:bg-signal hover:text-paper hover:no-underline"
                >
                  {p.label} {isExternal(p.href) ? '↗' : '→'}
                </SmartLink>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ vita */

export function Vita() {
  return (
    <section id="vita" aria-label="Vita" className="scroll-mt-12 border-b-2 border-ink">
      <SectionBar index="03" title="Vita" aside="Click a row to expand" />
      <ul>
        {roles.map((role, i) => {
          const [title, org] = splitRole(role.role)
          return (
            <li key={role.role} className={i < roles.length - 1 ? 'border-b-2 border-ink' : ''}>
              <details className="group/row">
                <summary className="grid cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 px-4 py-4 transition-colors hover:bg-ink hover:text-paper md:grid-cols-12">
                  <span className="label col-span-2 tabular-nums md:col-span-2">{role.dateRange}</span>
                  <span className="col-span-1 text-xl font-bold uppercase leading-none tracking-tight md:col-span-5 md:text-2xl">
                    {title}
                  </span>
                  <span className="col-span-1 text-base leading-tight md:col-span-4">{org}</span>
                  <span className="details-toggle col-start-2 row-start-2 justify-self-end text-2xl leading-none transition-transform md:col-span-1 md:col-start-auto md:row-start-auto">
                    +
                  </span>
                </summary>
                <div className="grid border-t-2 border-ink md:grid-cols-12">
                  <p className="label px-4 pt-3 text-signal md:col-span-2 md:py-4">{role.location}</p>
                  <ul className="space-y-2 px-4 pt-2 pb-4 md:col-span-9 md:py-4">
                    {role.description?.map((d) => (
                      <li key={d} className="flex max-w-4xl gap-3 leading-snug">
                        <span className="label pt-1 text-signal">→</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ---------------------------------------------------------- certificates */

export function Certificates() {
  return (
    <section id="certificates" aria-label="Certificates" className="scroll-mt-12 border-b-2 border-ink">
      <SectionBar index="04" title="Certs" aside={`(${pad(certificates.length)})`} />
      <ul>
        {certificates.map((cert, i) => {
          const row = (
            <>
              <span className="label tabular-nums md:col-span-2">{cert.date}</span>
              <span className="text-lg font-semibold leading-tight tracking-tight md:col-span-6">{cert.name}</span>
              <span className="label md:col-span-3">{cert.issuer}</span>
              <span className="hidden text-right md:col-span-1 md:block">{cert.link ? '↗' : ''}</span>
            </>
          )
          const cls = `grid gap-1 px-4 py-3 md:grid-cols-12 md:items-baseline md:gap-4 ${
            i < certificates.length - 1 ? 'border-b-2 border-ink' : ''
          }`
          return (
            <li key={cert.name}>
              {cert.link ? (
                <a
                  href={cert.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${cert.name}, ${cert.issuer}: ${cert.link.label}`}
                  className={`${cls} transition-colors hover:bg-ink hover:text-paper`}
                >
                  {row}
                </a>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* --------------------------------------------------------------- contact */

export function Contact() {
  return (
    <section aria-label="Contact" className="bg-signal text-paper">
      <Marquee
        run
        repeat={4}
        duration={30}
        separator="✱"
        className="border-b-2 border-ink py-[0.06em] text-[clamp(3.5rem,12vw,11rem)] font-black uppercase leading-[0.9] tracking-[-0.05em] [&_.text-signal]:text-ink"
      >
        Say hi
      </Marquee>
      <div className="grid md:grid-cols-12">
        <p className="title border-b-2 border-ink p-4 text-[clamp(1.4rem,2.6vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.025em] md:col-span-7 md:border-r-2 md:border-b-0 md:p-6">
          Hiring for software, AI or data roles? The résumé has everything you
          need to reach me, and the code is on GitHub.
        </p>
        <nav aria-label="Contact links" className="flex flex-col md:col-span-5">
          {[
            { href: '/resume.pdf', label: 'Résumé (PDF)', mark: '↓' },
            { href: 'https://github.com/I-Asous', label: 'GitHub', mark: '↗' },
            { href: '/check-in', label: 'Drop a pin', mark: '→' },
          ].map((c, i) => (
            <SmartLink
              key={c.label}
              href={c.href}
              className={`flex flex-1 items-center justify-between px-4 py-4 text-xl font-bold uppercase tracking-tight transition-colors hover:bg-ink md:px-6 md:text-2xl ${
                i < 2 ? 'border-b-2 border-ink' : ''
              }`}
            >
              {c.label}
              <span>{c.mark}</span>
            </SmartLink>
          ))}
        </nav>
      </div>
    </section>
  )
}
