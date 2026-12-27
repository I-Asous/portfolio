import Link from 'next/link'

export function Footer() {
  return (
    <footer className="label mt-auto grid grid-cols-1 border-t-2 border-ink sm:grid-cols-3">
      <p className="border-b-2 border-ink px-4 py-3 sm:border-b-0 sm:border-r-2">
        © 2025–{new Date().getFullYear()} Islam Asous · New York, NY
      </p>
      <p className="border-b-2 border-ink px-4 py-3 sm:border-b-0 sm:border-r-2">
        Next.js · Tailwind CSS · Vercel · Set in Geist
      </p>
      <div className="flex">
        <a
          href="https://github.com/I-Asous"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 border-r-2 border-ink px-4 py-3 hover:bg-ink hover:text-paper"
        >
          GitHub ↗
        </a>
        <Link
          href="/check-in"
          className="flex-1 border-r-2 border-ink px-4 py-3 hover:bg-ink hover:text-paper"
        >
          Check in
        </Link>
        <a href="#main" className="flex-1 px-4 py-3 hover:bg-ink hover:text-paper">
          Top ↑
        </a>
      </div>
    </footer>
  )
}
