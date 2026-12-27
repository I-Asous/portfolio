import Link from 'next/link'
import type { ReactNode } from 'react'

export function CaseHero({
  context,
  title,
  headline,
  lede,
}: {
  context: string
  title: string
  headline: ReactNode
  lede?: ReactNode
}) {
  return (
    <header className="px-5 pt-6 pb-12 md:px-8">
      <p className="label flex flex-wrap justify-between gap-x-6 gap-y-1">
        <Link href="/#work" className="hover:bg-ink hover:text-paper">
          ← Work
        </Link>
        <span>Case study · {context}</span>
      </p>
      <h1 className="mt-[8vh] text-[clamp(3.25rem,11vw,10.5rem)] font-semibold uppercase leading-[0.84] tracking-[-0.05em]">
        {title}
      </h1>
      <p className="title outline-text mt-3 max-w-6xl text-[clamp(2rem,5.2vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
        {headline}
      </p>
      {lede && <p className="mt-10 max-w-2xl text-lg leading-snug md:text-xl">{lede}</p>}
    </header>
  )
}

export function MetaGrid({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 border-t border-ink md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="border-b border-ink px-5 py-3 md:border-r md:px-8 md:last:border-r-0">
          <dt className="label">{item.label}</dt>
          <dd className="mt-1 leading-snug">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function StatGrid({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 border-b border-ink md:grid-cols-4">
      {items.map((item) => (
        <div key={item.value + item.label} className="px-5 py-6 md:px-8">
          <p className="whitespace-nowrap text-[clamp(2.75rem,5.5vw,5rem)] font-semibold leading-[0.85] tracking-[-0.05em] tabular-nums">
            {item.value}
          </p>
          <p className="mt-3 max-w-[26ch] text-sm leading-snug">{item.label}</p>
        </div>
      ))}
    </div>
  )
}

export function TechStrip({ items }: { items: string[] }) {
  return (
    <p className="label border-b border-ink px-5 py-3 leading-relaxed md:px-8">{items.join(' / ')}</p>
  )
}

export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="label mt-10 flex flex-wrap gap-x-5 gap-y-1">
      {sections.map((section, i) => (
        <a key={section.id} href={`#${section.id}`} className="hover:bg-ink hover:text-paper">
          {String(i + 1).padStart(2, '0')} {section.label}
        </a>
      ))}
    </nav>
  )
}

export function SectionHeading({
  id,
  index,
  children,
}: {
  id: string
  index: string
  children: ReactNode
}) {
  return (
    <div id={id} className="mt-20 mb-6 scroll-mt-16 border-t border-ink pt-3">
      <span className="label">{index}</span>
      <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,3.25rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
        {children}
      </h2>
    </div>
  )
}
