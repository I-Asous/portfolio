'use client'

import Link from 'next/link'
import { links } from 'app/lib/content'
import { Clock } from './clock'

const item = 'px-1.5 py-0.5 hover:bg-ink hover:text-paper'

export function Header() {
  return (
    <header className="label sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-ink bg-paper px-3 py-2.5 md:px-6">
      <Link href="/" className={`${item} text-sm font-semibold normal-case tracking-tight`}>
        Islam Asous
      </Link>
      <Clock className="hidden truncate lg:block" />
      <nav aria-label="Main" className="flex items-center gap-1 md:gap-3">
        <Link href="/" className={item}>
          Index
        </Link>
        <Link href="/information" className={`${item} hidden sm:inline`}>
          README.md
        </Link>
        <a href={links.resume} target="_blank" className={item}>
          Résumé ↓
        </a>
        <Link href="/check-in" aria-label="Check in" title="Say hi: drop a pin" className={item}>
          ☺
        </Link>
      </nav>
    </header>
  )
}
