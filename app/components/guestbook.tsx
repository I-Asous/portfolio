'use client'

import { STARTER_DRAWING } from 'app/lib/starter-drawing'
import { DrawingImage, DrawingPad, useDrawingBoard } from './drawing'
import { SectionBar } from './section-bar'

const MAX_SHOWN = 11

const btn =
  'label border-2 border-ink px-3 py-2 transition-colors hover:bg-ink hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink'

export function Guestbook() {
  const board = useDrawingBoard()
  const drawings = board.drawings.length
    ? board.drawings.slice(0, MAX_SHOWN)
    : [STARTER_DRAWING]

  return (
    <section id="guestbook" aria-label="Guestbook" className="scroll-mt-12 border-b-2 border-ink">
      <SectionBar index="05" title="Guestbook" aside="Leave a drawing" />

      {board.isDrawing && (
        <div className="grid border-b-2 border-ink md:grid-cols-12">
          <div className="flex items-center justify-center border-b-2 border-ink bg-[repeating-linear-gradient(0deg,transparent_0_23px,#0a0a0a14_23px_24px),repeating-linear-gradient(90deg,transparent_0_23px,#0a0a0a14_23px_24px)] p-4 md:col-span-7 md:border-r-2 md:border-b-0 md:p-8">
            <DrawingPad
              strokes={board.strokes}
              onChange={board.setStrokes}
              className="aspect-[4/5] h-auto max-h-[60vh] w-full max-w-md border-2 border-ink bg-paper"
            />
          </div>
          <div className="flex flex-col gap-5 p-4 md:col-span-5 md:p-6">
            <p className="text-2xl font-bold uppercase leading-none tracking-tight">
              Draw anything. <br />
              Sign it. Pin it.
            </p>
            <label className="label flex items-center gap-2">
              Drawn by [
              <input
                type="text"
                value={board.author}
                onChange={(e) => board.setAuthor(e.target.value)}
                placeholder="initials"
                autoFocus
                className="w-24 border-b-2 border-ink bg-transparent text-center uppercase outline-none placeholder:text-neutral-400"
              />
              ]
            </label>
            {/* Honeypot: hidden from people, tempting to bots. */}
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
              <p role="alert" className="label bg-ink px-3 py-2 text-paper">
                {board.error}
              </p>
            )}
            <div className="mt-auto flex flex-wrap gap-2">
              <button onClick={board.undo} disabled={!board.strokes.length} className={btn}>
                Undo
              </button>
              <button onClick={board.clear} disabled={!board.strokes.length} className={btn}>
                Clear
              </button>
              <button onClick={board.cancel} className={btn}>
                Cancel
              </button>
              <button
                onClick={board.submit}
                disabled={board.submitting}
                className="label border-2 border-ink bg-signal px-3 py-2 text-paper transition-colors hover:bg-ink disabled:opacity-50"
              >
                {board.submitting ? 'Pinning…' : 'Pin it →'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Each cell draws its own right and bottom rule; the wrapper clips the
          outermost ones so an unfilled last row stays white. */}
      <div className="overflow-hidden">
        <ul className="-mr-[2px] -mb-[2px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 [&>li]:border-r-2 [&>li]:border-b-2 [&>li]:border-ink">
          <li className="bg-paper">
            <button
              onClick={board.isDrawing ? board.cancel : board.start}
              className="flex h-full min-h-56 w-full flex-col justify-between bg-signal p-4 text-left text-paper transition-colors hover:bg-ink"
            >
              <span className="label">{board.isDrawing ? 'Drawing…' : 'Your turn'}</span>
              <span className="text-5xl font-black leading-none">{board.isDrawing ? '×' : '+'}</span>
              <span className="text-2xl font-bold uppercase leading-none tracking-tight">
                {board.isDrawing ? 'Close pad' : 'Draw one'}
              </span>
            </button>
          </li>
          {drawings.map((d, i) => (
            <li key={'id' in d ? String(d.id) : `starter-${i}`} className="bg-paper">
              <figure className="flex h-full flex-col">
                <DrawingImage
                  strokes={d.strokes}
                  label={`Drawing by ${d.author}`}
                  className="aspect-[4/5] h-auto w-full p-3"
                />
                <figcaption className="label mt-auto border-t-2 border-ink px-3 py-2">
                  Drawn by [{d.author}]
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
