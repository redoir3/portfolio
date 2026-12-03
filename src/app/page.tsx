import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-medium tracking-widest uppercase">David A. Poirier</Link>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/work" className="hover:text-white transition">Work</Link>
            <Link href="/experience" className="hover:text-white transition">Experience</Link>
            <Link href="/research" className="hover:text-white transition">Research</Link>
            <Link href="/awards" className="hover:text-white transition">Awards</Link>
            <Link href="/#contact" className="hover:text-white transition">Contact</Link>
          </div>
        </nav>
      </header>

      <section className="relative px-6 py-32 md:py-48">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-end gap-16 md:grid-cols-[1.4fr_0.6fr]">
            <div className="fade-up">
              <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
                Neuroscience · Product · Business · Policy
              </p>
              <h1 className="text-5xl font-light leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                Turning insight<br />into products<br />and results.
              </h1>
              <p className="mt-10 max-w-lg text-lg text-zinc-400">
                Temple University student combining lab rigor with the ability to ship AI-powered products and drive real business outcomes.
              </p>
              <div className="mt-12 flex gap-6">
                <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-white">
                  View work <span className="transition group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
            <div className="flex justify-end">
              <Image
                src="/DavidPoirierCareerPhoto.jpeg"
                alt="David A. Poirier"
                width={420}
                height={520}
                className="h-auto w-full max-w-sm rounded-lg object-cover opacity-90"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-3xl text-xl leading-relaxed text-zinc-300">
            As a decorated Eagle Scout, Academic All American Award Winner, Gene Kelly Award Nominee, public speaker, and Macy’s Thanksgiving Day Parade performer, my goal is to add measurable value to any organization I work with, and to see any project I undertake to its successful conclusion. Energy, persistence, dedication, and determination are my operating system. Commitment to people and community are my values.
          </p>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 px-6 py-32 text-center">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-5xl font-light md:text-6xl">Let’s talk.</h2>
          <p className="mt-6 max-w-2xl mx-auto text-zinc-400">
            Open to product, consulting, tech, research, and policy analyst / writing internships where I can combine rigorous analysis with clear communication.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm">
            <a href="mailto:dpoirier1224@gmail.com" className="border-b border-transparent hover:border-white transition">dpoirier1224@gmail.com</a>
            <a href="https://www.linkedin.com/in/david-poirier-77b597362" target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:border-white transition">LinkedIn</a>
            <a href="https://github.com/redoir3" target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:border-white transition">GitHub</a>
            <span className="text-zinc-500">Philadelphia, PA</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-600">
        © 2026 David A. Poirier
      </footer>
    </div>
  );
}
