'use client'

import { useEffect, useState } from 'react'

export function Clock({ className = '' }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date().toString().toUpperCase())
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={`tabular-nums ${className}`} suppressHydrationWarning>
      {now ?? '\u00a0'}
    </span>
  )
}
