import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col px-5 pt-6 pb-16 md:px-8">
      <p aria-hidden="true" className="text-[40vw] font-semibold leading-[0.8] tracking-[-0.07em] md:text-[32vw]">
        4<span className="outline-text">0</span>4
      </p>
      <h1 className="outline-text mt-4 text-[clamp(2rem,5.2vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
        This page doesn&apos;t exist.
      </h1>
      <Link href="/" className="label mt-10 w-max border border-ink px-3 py-2 hover:bg-ink hover:text-paper">
        ← Back to the index
      </Link>
    </section>
  )
}
