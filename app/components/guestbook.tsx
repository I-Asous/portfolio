'use client'

import { STARTER_DRAWING } from 'app/lib/starter-drawing'
import { DrawingImage, DrawingPad, useDrawingBoard } from './drawing'

const MAX_SHOWN = 8

const small =
  'label border border-ink px-2.5 py-1.5 hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink'

export function Guestbook() {
  const board = useDrawingBoard()
  const drawings = board.drawings.length
    ? board.drawings.slice(0, MAX_SHOWN)
    : [STARTER_DRAWING]

  return (
    <section aria-labelledby="guestbook">
      <div className="flex items-start justify-between gap-4 border-t border-ink px-5 pt-4 md:px-8">
        <h2
          id="guestbook"
          className="outline-text scroll-mt-4 text-[13.5vw] font-semibold leading-[0.9] tracking-[-0.045em] lg:text-[6.7vw]"
        >
          Guestbook
        </h2>
        <span className="label pt-2">05</span>
      </div>

      <div className="mt-8 mb-16 border-t border-ink px-5 pt-5 md:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="max-w-md leading-snug">
            Leave a drawing, sign it with your initials, and it stays on the wall.
          </p>
          {!board.isDrawing && (
            <button onClick={board.start} className="label bg-ink px-3 py-2 text-paper hover:bg-paper hover:text-ink hover:outline hover:outline-1">
              Draw one +
            </button>
          )}
        </div>

        {board.isDrawing && (
          <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,18rem)_1fr]">
            <DrawingPad
              strokes={board.strokes}
              onChange={board.setStrokes}
              className="aspect-[4/5] h-auto w-full border border-ink"
            />
            <div className="flex flex-col gap-4">
              <label className="label flex items-center gap-2">
                Drawn by [
                <input
                  type="text"
                  value={board.author}
                  onChange={(e) => board.setAuthor(e.target.value)}
                  placeholder="initials"
                  autoFocus
                  className="w-20 border-b border-ink bg-transparent text-center uppercase outline-none placeholder:text-neutral-400"
                />
                ]
              </label>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={board.website}
                onChange={(e) => board.setWebsite(e.target.value)}
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />
              {board.error && (
                <p role="alert" className="label">
                  {board.error}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <button onClick={board.undo} disabled={!board.strokes.length} className={small}>
                  Undo
                </button>
                <button onClick={board.clear} disabled={!board.strokes.length} className={small}>
                  Clear
                </button>
                <button onClick={board.cancel} className={small}>
                  Cancel
                </button>
                <button
                  onClick={board.submit}
                  disabled={board.submitting}
                  className="label bg-ink px-2.5 py-1.5 text-paper disabled:opacity-50"
                >
                  {board.submitting ? 'Pinning…' : 'Pin it →'}
                </button>
              </div>
            </div>
          </div>
        )}

        <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {drawings.map((d, i) => (
            <li key={'id' in d ? String(d.id) : `starter-${i}`}>
              <figure>
                <DrawingImage
                  strokes={d.strokes}
                  label={`Drawing by ${d.author}`}
                  className="aspect-[4/5] h-auto w-full border border-ink"
                />
                <figcaption className="label mt-1.5">[{d.author}]</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
