'use client'

import { useEffect, useState } from 'react'

// Add as many as you like: one is picked at random on each visit
const QUOTES: { text: string; author: string }[] = [
  { text: 'my garden lady says the future is now.', author: 'Smino' },
  // { text: 'another quote here', author: 'Someone' },
]

const HOLD_MS = 2800 // how long the quote stays on screen
const FADE_MS = 800 // how long the overlay takes to fade out
const STORAGE_KEY = 'intro-seen'

type Phase = 'show' | 'leaving' | 'done'

export function Intro() {
  const [phase, setPhase] = useState<Phase>('show')
  // Picked on the client so the server and browser don't disagree
  const [quote, setQuote] = useState<(typeof QUOTES)[number] | null>(null)

  // Start the countdown (or bail out if it already played this session)
  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setPhase('done')
      return
    }
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setPhase('leaving'), reduce ? 1500 : HOLD_MS)
    return () => clearTimeout(t)
  }, [])

  // Let people skip with any key
  useEffect(() => {
    if (phase !== 'show') return
    const skip = () => setPhase('leaving')
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [phase])

  // After the fade, unmount and remember it played
  useEffect(() => {
    if (phase !== 'leaving') return
    const t = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setPhase('done')
    }, FADE_MS)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      id="intro"
      role="presentation"
      onClick={() => setPhase('leaving')}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-white px-8 transition-opacity ease-out ${
        phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {quote && (
        <figure className="intro-quote max-w-xl text-center">
          <blockquote className="title text-2xl tracking-tight md:text-4xl">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-sm text-neutral-500 md:text-base">
            {quote.author}
          </figcaption>
        </figure>
      )}
    </div>
  )
}
