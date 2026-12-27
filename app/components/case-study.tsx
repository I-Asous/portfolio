import Link from 'next/link'
import type { ReactNode } from 'react'

// Shared building blocks for the /projects/* case studies, so every one of
// them reads as part of the same site.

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
    <header className="border-b-2 border-ink">
      <div className="label flex items-stretch border-b-2 border-ink">
        <span className="whitespace-nowrap bg-ink px-3 py-2 text-paper md:px-4">Case study</span>
        <span className="border-r-2 border-ink px-3 py-2 md:px-4">{context}</span>
        <Link
          href="/#work"
          className="ml-auto whitespace-nowrap border-l-2 border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-paper md:px-4"
        >
          ← All work
        </Link>
      </div>
      <h1 className="title border-b-2 border-ink px-2 pt-[0.08em] text-[clamp(3.25rem,12.5vw,12rem)] font-black uppercase leading-[0.8] tracking-[-0.06em] md:px-3">
        {title}
        <span className="text-signal">.</span>
      </h1>
      <div className="grid md:grid-cols-12">
        <p
          className={`title p-4 text-[clamp(1.5rem,2.8vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:p-6 ${
            lede ? 'border-b-2 border-ink md:col-span-8 md:border-r-2 md:border-b-0' : 'md:col-span-12'
          }`}
        >
          {headline}
        </p>
        {lede && <p className="p-4 text-lg leading-snug md:col-span-4 md:p-6">{lede}</p>}
      </div>
    </header>
  )
}

export function MetaGrid({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-[2px] border-b-2 border-ink bg-ink md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-paper px-4 py-3">
          <dt className="label text-signal">{item.label}</dt>
          <dd className="mt-1 text-sm leading-snug">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function StatGrid({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-[2px] border-b-2 border-ink bg-ink md:grid-cols-4">
      {items.map((item) => (
        <div key={item.value + item.label} className="bg-paper p-4 md:p-5">
          <p className="whitespace-nowrap text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-[-0.05em] tabular-nums">
            {item.value}
          </p>
          <p className="mt-2 text-sm leading-snug">{item.label}</p>
        </div>
      ))}
    </div>
  )
}

export function TechStrip({ items }: { items: string[] }) {
  return (
    <ul className="label flex flex-wrap gap-x-4 gap-y-1 border-b-2 border-ink bg-ink px-4 py-3 text-paper">
      {items.map((item) => (
        <li key={item}>
          <span className="text-signal">/</span> {item}
        </li>
      ))}
    </ul>
  )
}

export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="label mt-10 flex flex-wrap gap-2">
      {sections.map((section, i) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="border-2 border-ink px-2 py-1 transition-colors hover:bg-ink hover:text-paper"
        >
          <span className="text-signal">{String(i + 1).padStart(2, '0')}</span> {section.label}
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
    <div id={id} className="mt-20 mb-8 flex scroll-mt-16 items-stretch border-2 border-ink">
      <span className="flex w-14 shrink-0 items-center justify-center border-r-2 border-ink bg-signal text-2xl font-black tabular-nums text-paper sm:w-20 sm:text-3xl">
        {index}
      </span>
      <h2 className="flex-1 bg-ink px-4 py-3 text-xl font-black uppercase leading-none tracking-tight text-paper sm:text-3xl">
        {children}
      </h2>
    </div>
  )
}
