export function Footer() {
  return (
    <footer className="label mt-auto flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-ink px-3 py-2.5 md:px-6">
      <span>© 2025–{new Date().getFullYear()} Islam Asous</span>
      <span>New York, NY</span>
      <a href="#main" className="hover:bg-ink hover:text-paper">
        Top ↑
      </a>
    </footer>
  )
}
