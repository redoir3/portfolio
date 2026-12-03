import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-medium tracking-widest uppercase">David A. Poirier</Link>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <Link href="/about" className="text-white">About</Link>
            <Link href="/work" className="hover:text-white transition">Work</Link>
            <Link href="/experience" className="hover:text-white transition">Experience</Link>
            <Link href="/research" className="hover:text-white transition">Research</Link>
            <Link href="/awards" className="hover:text-white transition">Awards</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-4xl font-light md:text-5xl">About</h1>
        <p className="mt-8 text-lg leading-relaxed text-zinc-300">
          As a decorated Eagle Scout, Academic All American Award Winner, Gene Kelly Award Nominee, public speaker, and Macy’s Thanksgiving Day Parade performer, my goal is to add measurable value to any organization I work with, and to see any project I undertake to its successful conclusion. This summer I built a product inventory system for a startup, coded an app called LocalScholar to help students pay for college, job-shadowed a pediatric emergency medicine physician, and interned with my local Chamber of Commerce.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-zinc-300">
          Energy, persistence, dedication, and determination are my operating system. Commitment to people and community are my values. I am especially interested in policy analyst and writing internships where I can apply rigorous analysis, clear communication, and practical problem-solving to complex issues.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-zinc-300">
          At Temple University I study Neuroscience and Management in the Honors Program (GPA 3.85, expected 2028). My work spans computational behavioral research, product development, and real-world business execution.
        </p>
        <p className="mt-8">
          <a href="https://daviread.substack.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">
            Read my writing on Substack →
          </a>
        </p>
      </main>
    </div>
  );
}
