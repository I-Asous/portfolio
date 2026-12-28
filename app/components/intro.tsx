'use client'

import { useEffect, useState, type CSSProperties } from 'react'

const QUOTES: { text: string; author: string }[] = [
  { text: 'my garden lady says the future is now.', author: 'Smino' },
  { text: 'Cuéntame, ¿qué ha sido de ti?', author: 'LATIN MAFIA' },
  { text: 'Grab an oolong tea, then jump in this thing', author: 'Larry June' },
  { text: 'Close your eyes and tell me where that place is where we go', author: 'Flower.far' },
  { text: 'Asi cantando vivo feliz. Yo no he nacido para sufrir', author: 'Los Kjarkas' },
  { text: 'Erica said I never changed. Its the lifestyles of the insane', author: 'Freddie Gibbs' },
  { text: 'Tell me more, I cant stay this long on the same topic', author: 'Joji' },
  { text: 'You can stay tied', author: 'Aries' },
  { text: 'De todo lo que presenti. Ya no me queda nada', author: 'Lido Pimienta' },
  { text: 'The lone gunman, muffle the shotty with an old onion', author: 'Action Bronson' },
  { text: 'Busy looking obsessed, I dont even look back', author: 'Rema' },
  { text: 'From your head to your toe. Everything you see is what ya know', author: 'BEAM' },
  { text: 'You were someone cruel, moonlight', author: 'Cosima' },
  { text: 'Bend my heart, bend my eye, but I wont break', author: 'Smino' },
  { text: 'You owe me you and you know whats best for me', author: 'Col3trane' },
  { text: 'Atleast I got new material, Ive been running out', author: 'Aftertheparty' },
  { text: 'Cant even find amazement, everythin been watered down', author: 'Sybyr' },
  { text: 'I cant smell the flowers. Felt empty now for hours', author: 'Greentea Peng' },
  { text: 'Lately Ive been, lately Ive been thinking bout a go again', author: 'Smino' },
  { text: 'Didnt even focus on my interests', author: 'Samm Henshaw' },
  { text: 'Picture paint, Rembrandts', author: 'Dreamville' },
  { text: 'The sun controls the moon. The moon controls the waves', author: 'Towkio' },
  { text: 'Best tie your shoe. I make all your dreams and nightmares come true', author: 'EARTHGANG' },
  { text: 'Could that be the change Id like to see?', author: 'Samm Henshaw' },
  { text: 'Twist the pressure like a pinky promise', author: 'Bas' },
  { text: 'Road that you take isnt narrow', author: 'Wale the Sage' },
  { text: 'Even my mama thinks that my mind is gone', author: 'Coolio' },
  { text: 'Things change, people change. Love grows, come and go', author: 'EARTHGANG' },
  { text: 'Im throwing in my chips. I guess I tend to push my luck', author: 'Khai Dreams' },
  { text: 'I gave everything and got nothing back', author: 'JID' },
  { text: 'If you never knew what you wanted, how could you know what youre missing?', author: 'sophie meiers' },
  { text: 'Me miran mal y me tratan bien', author: 'Milo J' },
  { text: 'Dont you dare look at me that way', author: 'Laufey' },
  { text: 'If its my last dance underneath the moonlight', author: 'Action Bronson' },
  { text: 'It was a stormy winter. I watched the city burn', author: 'Yebba' },
  { text: 'And ever since I can remember, thats just the way it hurts', author: 'Yebba' },
  { text: 'Is this a bad time? Remember what happened last time?', author: 'Lil Tecca' },
  { text: 'Por que mais uma canção pra você', author: 'Mariana Froes' },
  { text: 'Ill go back to', author: 'Amy Winehouse' },
  { text: '3 in the morning the ceiling is my view', author: 'Kid Cudi' },
  { text: 'One more good time', author: 'Smino' },
  { text: 'Hey there, you looking for a brighter season', author: 'XXXTENTACION' },
  { text: 'Let me water my plants', author: 'Larry June' },
  { text: 'Youll be amazed, like the first time you seen snow', author: 'Action Bronson' },
  { text: 'There was lots to be grateful for, Im sure you would say', author: 'Col3trane' },
  { text: 'Running for the cheese, definition of the rat race', author: 'Smino' },
  { text: 'To the storm my soul digest', author: 'Wale the Sage' },
  { text: 'Always back and forth, I never asked for more', author: 'Aftertheparty' },
  { text: 'Goodbye, no use leading with our chins. This is where our story ends.', author: 'Russ' },
  { text: 'But before you walk away, I sincerely want to say', author: 'Russ' },
  { text: 'Highlights in the limelight', author: 'Joji' },
  { text: 'Can move my mood along', author: 'Tom Misch' },
  { text: 'The waves bring clarity', author: 'Tom Misch' },
  { text: 'Reality is really hard to see', author: 'MELODOWNZ' },
  { text: 'But never have no fear, Im always back again', author: 'Greentea Peng' },
  { text: 'New watch the colors just spoke to me', author: 'Smino' },
  { text: 'I left a couple oranges and a heart, that was that', author: 'Larry June' },
  { text: 'They whisper in the night', author: 'Joji' },
  { text: 'I want a better you, I want a better me', author: 'KILLY' },
  { text: 'Wont stop, whats that?', author: 'Cordae' },
  { text: 'Me, you and the bottom', author: 'Aries' },
  { text: 'I cant really see, Ive been in 2D', author: 'Letoa' },
  { text: 'Yeah, I left on a quest for serenity', author: 'Col3trane' },
  { text: 'Understand why, probably just a habit', author: 'Aries' },
  { text: 'No fear, no shame, matter of fact, lets get this straight', author: 'EARTHGANG' },
  { text: 'Said the burdens more than yours to bear ', author: 'Samm Henshaw' },
  { text: 'Wandering the streets all through the night', author: 'Phum Viphurit' },
  { text: 'I thought that we were doing it again', author: 'Garbriel Garzon-Montano' },
  { text: 'We on a quest with the tribe', author: 'Sheck Wes' },
  { text: 'Go home now, SAYONARA', author: 'Aries' },
  { text: 'And my mind on my vision, my mind on my mission', author: 'Towkio' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },
  // { text: ' ', author: '' },



]

const HOLD_MS = 2500
const FADE_MS = 800
const LAST_QUOTE_KEY = 'intro-last-quote'

type Phase = 'show' | 'leaving' | 'done'

function pickQuote() {
  let last: string | null = null
  try {
    last = localStorage.getItem(LAST_QUOTE_KEY)
  } catch {}
  const pool = QUOTES.length > 1 ? QUOTES.filter((q) => q.text !== last) : QUOTES
  const quote = pool[Math.floor(Math.random() * pool.length)]
  try {
    localStorage.setItem(LAST_QUOTE_KEY, quote.text)
  } catch {}
  return quote
}

export function Intro() {
  const [phase, setPhase] = useState<Phase>('show')
  const [quote, setQuote] = useState<(typeof QUOTES)[number] | null>(null)

  useEffect(() => {
    setQuote(pickQuote())
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setPhase('leaving'), reduce ? 1500 : HOLD_MS)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (phase !== 'show') return
    const skip = () => setPhase('leaving')
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [phase])

  useEffect(() => {
    if (phase !== 'leaving') return
    const t = setTimeout(() => setPhase('done'), FADE_MS)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      id="intro"
      role="presentation"
      onClick={() => setPhase('leaving')}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col bg-paper text-ink transition-opacity ease-out ${
        phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="label flex justify-between border-b border-ink px-4 py-3">
        <span>On repeat</span>
        <span>Click or press any key</span>
      </div>
      <div className="flex flex-1 items-center px-4 md:px-10">
        {quote && (
          <figure className="intro-quote max-w-6xl">
            <blockquote className="title text-[clamp(2.25rem,6.2vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="outline-text mt-4 text-[clamp(2rem,5vw,5rem)] font-semibold leading-none tracking-[-0.04em]">
              {quote.author}
            </figcaption>
          </figure>
        )}
      </div>
      <div className="h-px bg-neutral-200">
        <div
          className="intro-progress h-full bg-ink"
          style={{ '--intro-hold': `${HOLD_MS}ms` } as CSSProperties}
        />
      </div>
    </div>
  )
}
