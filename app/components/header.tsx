import Link from 'next/link'

function Smiley({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.5" />
      <path d="M7 8.2v.6M12 8.2v.6" strokeLinecap="square" strokeWidth="1.8" />
      <path d="M6.8 12c1.6 1.8 4.8 1.8 6.4 0" strokeLinecap="square" />
    </svg>
  )
}

const cell =
  'flex items-center border-l-2 border-ink px-3 transition-colors hover:bg-ink hover:text-paper md:px-4'

const sections = [
  { href: '/#work', label: 'Work', n: '01' },
  { href: '/#stack', label: 'Stack', n: '02' },
  { href: '/#vita', label: 'Vita', n: '03' },
  { href: '/#certificates', label: 'Certs', n: '04' },
  { href: '/#guestbook', label: 'Guestbook', n: '05' },
]

export function Header() {
  return (
    <header className="label sticky top-0 z-40 flex h-12 shrink-0 items-stretch border-b-2 border-ink bg-paper">
      <Link
        href="/"
        className="flex items-center gap-2 px-3 text-sm font-bold tracking-tight hover:bg-ink hover:text-paper md:px-4"
      >
        <span className="inline-block size-3 bg-signal" aria-hidden="true" />
        Islam Asous
      </Link>

      <nav aria-label="Sections" className="ml-auto flex items-stretch">
        {sections.map((s) => (
          <Link key={s.href} href={s.href} className={`${cell} hidden lg:flex`}>
            <span className="mr-1.5 text-signal">{s.n}</span>
            {s.label}
          </Link>
        ))}
        <Link href="/information" className={`${cell} hidden sm:flex`}>
          README.md
        </Link>
        <a
          href="/resume.pdf"
          target="_blank"
          className={`${cell} bg-signal text-paper hover:bg-ink`}
        >
          Résumé ↓
        </a>
        <Link
          href="/check-in"
          aria-label="Check in"
          title="Say hi: drop a pin"
          className={`${cell} group`}
        >
          <Smiley className="w-5 transition-transform group-hover:rotate-12" />
        </Link>
      </nav>
    </header>
  )
}
