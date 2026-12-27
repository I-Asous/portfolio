import Link from 'next/link'
import type { ReactNode } from 'react'
import { bio, certificates, projects, roles } from 'app/lib/content'

export const metadata = { title: 'README.md' }

const link = 'underline decoration-2 underline-offset-4 hover:bg-signal hover:text-paper hover:no-underline'

// Markdown syntax, kept visible but quiet.
function Md({ children }: { children: ReactNode }) {
  return <span className="text-signal">{children}</span>
}

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-10 mb-3 scroll-mt-16 font-bold uppercase">
      <Md>## </Md>
      {children}
    </h2>
  )
}

export default function Page() {
  const updated = new Date().toISOString().slice(0, 10)

  return (
    <div className="flex flex-1 flex-col">
      <div className="label flex items-stretch border-b-2 border-ink">
        <span className="bg-ink px-4 py-2 text-paper">README.md</span>
        <span className="border-r-2 border-ink px-4 py-2">text/markdown</span>
        <span className="hidden px-4 py-2 sm:block">Built {updated}</span>
        <a
          href="/resume.pdf"
          target="_blank"
          className="ml-auto border-l-2 border-ink px-4 py-2 hover:bg-ink hover:text-paper"
        >
          Raw: résumé.pdf ↓
        </a>
      </div>

      <article className="mx-auto w-full max-w-4xl px-4 py-10 font-mono text-[15px] leading-relaxed md:py-16">
        <h1 className="text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-none tracking-tight">
          <Md># </Md>Islam Asous
        </h1>

        <p className="mt-6">
          <Md>&gt; </Md>
          {bio}
        </p>

        <H2>Roles</H2>
        <ul className="space-y-3">
          {roles.map((role) => (
            <li key={role.role}>
              <Md>- </Md>
              <strong>{role.role}</strong>
              <br />
              <span className="pl-4 opacity-60">
                {role.dateRange}
                {role.location ? ` · ${role.location}` : ''}
              </span>
            </li>
          ))}
        </ul>

        <H2>Projects</H2>
        <ul className="space-y-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <Md>- </Md>
              {project.hasCaseStudy ? (
                <>
                  <Md>[</Md>
                  <Link href={`/projects/${project.slug}`} className={link}>
                    {project.name}
                  </Link>
                  <Md>](/projects/{project.slug})</Md>
                </>
              ) : (
                <strong>{project.name}</strong>
              )}
              <br />
              <span className="pl-4 opacity-60">
                <Md>`</Md>
                {project.tech.join(', ')}
                <Md>`</Md>
              </span>
            </li>
          ))}
        </ul>

        <H2 id="certificates">Certificates</H2>
        <ul className="space-y-3">
          {certificates.map((cert) => (
            <li key={cert.name}>
              <Md>- </Md>
              {cert.link ? (
                <a href={cert.link.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {cert.name}
                </a>
              ) : (
                cert.name
              )}
              <br />
              <span className="pl-4 opacity-60">
                {cert.issuer} · {cert.date}
              </span>
            </li>
          ))}
        </ul>

        <H2>Elsewhere</H2>
        <ul className="space-y-1">
          <li>
            <Md>- </Md>
            <a href="https://github.com/I-Asous" target="_blank" rel="noopener noreferrer" className={link}>
              github.com/I-Asous
            </a>
          </li>
          <li>
            <Md>- </Md>
            <a href="/resume.pdf" target="_blank" className={link}>
              résumé.pdf
            </a>
          </li>
          <li>
            <Md>- </Md>
            <Link href="/check-in" className={link}>
              check in
            </Link>
          </li>
        </ul>

        <p className="mt-12 opacity-60">
          <Md>&lt;!-- </Md>end of file<Md> --&gt;</Md>
        </p>
      </article>
    </div>
  )
}
