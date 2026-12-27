import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col">
      <p
        aria-hidden="true"
        className="overflow-hidden border-b-2 border-ink px-2 text-[42vw] font-black leading-[0.8] tracking-[-0.08em] md:text-[34vw]"
      >
        4<span className="text-signal">0</span>4
      </p>
      <div className="grid flex-1 md:grid-cols-12">
        <h1 className="border-b-2 border-ink p-4 text-[clamp(1.6rem,3.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:col-span-8 md:border-r-2 md:border-b-0 md:p-6">
          This page doesn&apos;t exist.
        </h1>
        <Link
          href="/"
          className="flex items-center justify-between bg-signal px-4 py-4 text-2xl font-bold uppercase tracking-tight text-paper hover:bg-ink md:col-span-4 md:px-6"
        >
          Back home <span>←</span>
        </Link>
      </div>
    </section>
  )
}
