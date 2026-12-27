import type { CSSProperties, ReactNode } from 'react'

// A full-width band that repeats its text edge to edge. The track holds two
// identical halves and slides by -50%, so the loop has no seam. It sits still
// until its .group parent is hovered, unless `run` is set.
export function Marquee({
  children,
  repeat = 6,
  run = false,
  duration = 40,
  className = '',
  separator = '✱',
}: {
  children: ReactNode
  repeat?: number
  run?: boolean
  duration?: number
  className?: string
  separator?: ReactNode
}) {
  const half = Array.from({ length: repeat }, (_, i) => (
    <span key={i} className="flex shrink-0 items-center">
      <span className="px-[0.25em]">{children}</span>
      {separator && <span className="px-[0.25em] text-signal">{separator}</span>}
    </span>
  ))

  return (
    <div
      className={`overflow-hidden whitespace-nowrap ${run ? 'marquee-run' : ''} ${className}`}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      <div className="marquee-track flex w-max" aria-hidden="true">
        {half}
        {half}
      </div>
      <span className="sr-only">{children}</span>
    </div>
  )
}
