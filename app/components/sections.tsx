import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import {
  blurb,
  capabilities,
  certificates,
  links,
  projects,
  roles,
  splitName,
  splitRole,
} from 'app/lib/content'
import { Clock } from './clock'
import { Donut } from './donut'

const isExternal = (href: string) => !href.startsWith('/') && !href.startsWith('#')
const pad = (n: number) => String(n).padStart(2, '0')
const gutter = 'px-5 md:px-8'

const poster = 'text-[13.5vw] lg:text-[6.7vw]'

function SmartLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  if (isExternal(href) || href.endsWith('.pdf')) {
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

const button =
  'label inline-flex items-center gap-3 border border-ink bg-ink px-4 py-3 text-paper hover:bg-paper hover:text-ink'
const buttonGhost = 'label inline-flex items-center gap-3 border border-ink px-4 py-3 hover:bg-ink hover:text-paper'

const textLink = 'underline decoration-1 underline-offset-[0.2em] hover:bg-ink hover:text-paper hover:no-underline'

function Title({ n, children, id }: { n: number; children: string; id: string }) {
  return (
    <div className={`${gutter} flex items-start justify-between gap-4 border-t border-ink pt-4`}>
      <h2
        id={id}
        className={`outline-text scroll-mt-4 font-semibold leading-[0.9] tracking-[-0.045em] ${poster}`}
      >
        {children}
      </h2>
      <span className="label pt-2">{pad(n)}</span>
    </div>
  )
}

export function Work() {
  return (
    <section aria-labelledby="work">
      <Title n={1} id="work">
        Work
      </Title>
      <div className="mt-8">
        {projects.map((project, i) => {
          const [title, context] = splitName(project.name)
          const caseHref = project.hasCaseStudy ? `/projects/${project.slug}` : null
          return (
            <article
              key={project.slug}
              id={project.slug}
              aria-labelledby={`${project.slug}-title`}
              className="scroll-mt-14 border-t border-ink"
            >
              <p className={`${gutter} label flex justify-between gap-4 border-b border-ink py-2.5`}>
                <span className="shrink-0">
                  {pad(i + 1)}&nbsp;/&nbsp;{pad(projects.length)}
                </span>
                <span className="truncate text-right">
                  {context}
                  {project.dateRange ? ` · ${project.dateRange}` : ''}
                </span>
              </p>
              <div
                className={`${gutter} mx-auto grid max-w-[96rem] items-start gap-x-12 gap-y-10 py-14 md:grid-cols-12 md:py-20`}
              >
                <div className="md:col-span-6 lg:col-span-7 xl:col-span-8">
                  {project.stat && (
                    <>
                      <p className="text-[clamp(4.5rem,10vw,9rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
                        {project.stat.value}
                      </p>
                      <p className="mt-4 max-w-[26ch] text-lg leading-snug md:text-xl">{project.stat.label}</p>
                    </>
                  )}
                  {project.media && (
                    <figure className="mt-10">
                      <Image
                        src={project.media.src}
                        alt={project.media.alt}
                        width={project.media.width}
                        height={project.media.height}
                        unoptimized={project.media.src.endsWith('.gif')}
                        sizes="(min-width: 1280px) 65vw, (min-width: 768px) 55vw, 100vw"
                        className="block h-auto w-full border border-ink"
                      />
                      <figcaption className="label mt-2">
                        Fig. {pad(i + 1)} · {title}
                      </figcaption>
                    </figure>
                  )}
                </div>

                <div className="md:col-span-6 lg:col-span-5 xl:col-span-4">
                  <h3
                    id={`${project.slug}-title`}
                    className="text-[clamp(2.5rem,4vw,3.75rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
                  >
                    {title}
                  </h3>
                  <p className="mt-5 text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight">{project.tagline}</p>
                  {project.description && (
                    <ul className="mt-8 space-y-3 leading-relaxed">
                      {project.description.map((d) => (
                        <li key={d} className="grid grid-cols-[1.5rem_1fr]">
                          <span aria-hidden="true">—</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="label mt-8 leading-relaxed text-neutral-500">{project.tech.join(' / ')}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {caseHref && (
                      <Link href={caseHref} className={button}>
                        Read the case study <span aria-hidden="true">→</span>
                      </Link>
                    )}
                    {project.site && (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={caseHref ? buttonGhost : button}
                      >
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link.href} target="_blank" rel="noopener noreferrer" className={buttonGhost}>
                        {project.link.label} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section aria-labelledby="experience">
      <Title n={2} id="experience">
        Experience
      </Title>
      <ul className="mt-8 mb-16">
        {roles.map((role) => {
          const [title, org] = splitRole(role.role)
          return (
            <li key={role.role} className="border-t border-ink">
              <details>
                <summary className={`${gutter} grid cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-4 hover:bg-ink hover:text-paper`}>
                  <span className="label">{role.dateRange}</span>
                  <span className="details-toggle row-span-3 self-center text-2xl font-light transition-transform">+</span>
                  <span className="text-xl font-semibold leading-tight tracking-tight">{title}</span>
                  <span className="text-base">
                    {org}
                    {role.location ? ` · ${role.location}` : ''}
                  </span>
                </summary>
                <ul className={`${gutter} max-w-2xl space-y-2 pb-5 leading-snug`}>
                  {role.description?.map((d) => (
                    <li key={d} className="grid grid-cols-[1.25rem_1fr]">
                      <span aria-hidden="true">–</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function Stack() {
  return (
    <section aria-labelledby="stack">
      <Title n={3} id="stack">
        Stack
      </Title>
      <ul className="mt-8 mb-16">
        {capabilities.map((c) => (
          <li key={c.area} className={`${gutter} border-t border-ink py-4`}>
            <p className="text-xl font-semibold tracking-tight">{c.area}</p>
            <p className="mt-1 max-w-xl leading-snug">{c.tools.join(', ')}</p>
            <p className="label mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {c.proof.map((p) => (
                <SmartLink key={p.label} href={p.href} className={textLink}>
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

export function Certificates() {
  return (
    <section aria-labelledby="certificates">
      <Title n={4} id="certificates">
        Certificates
      </Title>
      <ul className="mt-8 mb-16">
        {certificates.map((cert) => (
          <li key={cert.name} className="border-t border-ink">
            {cert.link ? (
              <a
                href={cert.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${gutter} grid grid-cols-[1fr_auto] gap-x-4 py-4 hover:bg-ink hover:text-paper`}
              >
                <span className="leading-snug">{cert.name}</span>
                <span aria-hidden="true">↗</span>
                <span className="label mt-1">
                  {cert.issuer} · {cert.date}
                </span>
              </a>
            ) : (
              <div className={`${gutter} py-4`}>
                <p className="leading-snug">{cert.name}</p>
                <p className="label mt-1">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function About() {
  return (
    <section aria-label="About">
      <p className="sr-only">{blurb}</p>
      <div aria-hidden="true" className="relative h-[78svh] min-h-[440px] overflow-hidden">
        <p className="label absolute top-4 right-5 max-w-[60%] text-right md:right-8 lg:hidden">
          <Clock />
        </p>
        <Donut className="absolute top-1/2 left-[73%] h-auto w-[46%] sm:h-[42%] sm:w-auto lg:w-auto -translate-x-1/2 -translate-y-1/2 lg:left-[54%] lg:h-[80%]" />
        <p
          className="drift absolute top-[10%] left-[5%] w-[46%] lg:top-[14%] lg:left-[7%] lg:w-[33%] text-[clamp(0.9rem,1.9vw,1.85rem)] whitespace-pre-line font-medium leading-[1.15] tracking-tight"
          style={{ '--from': '38deg', '--to': '56deg' } as CSSProperties}
        >
          {blurb}
        </p>
        <p
          className="drift absolute bottom-[9%] left-[5%] w-[44%] lg:right-[7%] lg:bottom-[20%] lg:left-auto lg:w-[29%] text-[clamp(0.85rem,1.7vw,1.6rem)] whitespace-pre-line font-medium leading-[1.15] tracking-tight"
          style={{ '--from': '-50deg', '--to': '-66deg', '--tilt': '3deg', '--flip': '-1' } as CSSProperties}
        >
          {blurb}
        </p>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section aria-labelledby="contact">
      <h2 id="contact" className="sr-only">
        Contact
      </h2>
      <nav aria-label="Contact" className="border-t border-ink">
        {[
          { href: links.resume, label: 'Résumé', mark: '↓' },
          { href: links.linkedin, label: 'LinkedIn', mark: '↗' },
          { href: links.github, label: 'GitHub', mark: '↗' },
          { href: '/check-in', label: 'Drop a pin', mark: '→' },
        ].map((c) => (
          <SmartLink
            key={c.label}
            href={c.href}
            className={`${gutter} flex items-baseline justify-between border-b border-ink py-4 text-3xl font-semibold tracking-tight last:border-b-0 hover:bg-ink hover:text-paper md:text-4xl`}
          >
            {c.label}
            <span>{c.mark}</span>
          </SmartLink>
        ))}
      </nav>
    </section>
  )
}
