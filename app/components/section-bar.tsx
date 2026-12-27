import type { ReactNode } from 'react'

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
    <div id={id} className="flex items-start justify-between gap-4 border-b border-ink px-5 pt-6 pb-4 md:px-8">
      <h2 className="outline-text text-[clamp(3rem,11vw,10rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
        {title}
      </h2>
      <span className="label shrink-0 pt-2 text-right">
        {index}
        {aside && (
          <>
            <br />
            {aside}
          </>
        )}
      </span>
    </div>
  )
}
