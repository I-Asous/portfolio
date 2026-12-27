import type { ReactNode } from 'react'

// Numbered, oversized section title on a full-width rule.
export function SectionBar({
  index,
  title,
  aside,
  id,
}: {
  index: string
  title: string
  aside?: ReactNode
  id?: string
}) {
  return (
    <div id={id} className="flex items-stretch border-b-2 border-ink">
      <span className="label flex w-12 shrink-0 items-start justify-center bg-ink pt-3 text-paper md:w-16">
        {index}
      </span>
      <h2 className="px-3 pt-3 pb-2 text-[clamp(2.5rem,8vw,7.5rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] md:px-4">
        {title}
      </h2>
      {aside && <span className="label ml-auto self-end px-3 pb-2 md:px-4">{aside}</span>}
    </div>
  )
}
