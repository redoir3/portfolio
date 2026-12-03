import Link from "next/link";

export default function Work() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-medium tracking-widest uppercase">David A. Poirier</Link>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/work" className="text-white">Work</Link>
            <Link href="/experience" className="hover:text-white transition">Experience</Link>
            <Link href="/research" className="hover:text-white transition">Research</Link>
            <Link href="/awards" className="hover:text-white transition">Awards</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-4xl font-light md:text-5xl">Selected Work</h1>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <a href="https://scholar-link-rh799gjcw-localscholarshiplink-s-projects.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-8 block">
            <p className="text-xs uppercase tracking-wider text-zinc-500">2026</p>
            <h3 className="mt-4 text-3xl font-light">LocalScholar</h3>
            <p className="mt-4 text-zinc-400">AI-powered scholarship matching app (Next.js, Supabase, Vercel). Live product that reduces decision friction in educational funding.</p>
            <span className="mt-6 inline-block text-sm text-blue-400">View live →</span>
          </a>
          <article className="hover-lift border border-white/10 p-8">
            <p className="text-xs uppercase tracking-wider text-zinc-500">2026</p>
            <h3 className="mt-4 text-3xl font-light">Embrago Inventory</h3>
            <p className="mt-4 text-zinc-400">AI-assisted inventory system for a clothing startup. Improved logistics and decision support for small-to-medium operations.</p>
          </article>
        </div>
      </main>
    </div>
  );
}
