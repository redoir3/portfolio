import Link from "next/link";

export default function Experience() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-medium tracking-widest uppercase">David A. Poirier</Link>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/work" className="hover:text-white transition">Work</Link>
            <Link href="/experience" className="text-white">Experience</Link>
            <Link href="/research" className="hover:text-white transition">Research</Link>
            <Link href="/awards" className="hover:text-white transition">Awards</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-4xl font-light md:text-5xl">Experience</h1>
        <div className="mt-12 space-y-12">
          <div className="hover-lift border-b border-white/10 pb-8">
            <div className="flex justify-between text-sm text-zinc-500"><span>Pittsburgh North Regional Chamber of Commerce</span><span>2026</span></div>
            <h3 className="mt-2 text-2xl font-light">Intern</h3>
            <p className="mt-3 max-w-2xl text-zinc-400">Acquired 5+ new members through outreach and sales for a chamber serving 800+ businesses. Supported economic development.</p>
          </div>
          <div className="hover-lift border-b border-white/10 pb-8">
            <div className="flex justify-between text-sm text-zinc-500"><span>Wimmer Lab, Temple University</span><span>2025–Present</span></div>
            <h3 className="mt-2 text-2xl font-light">Undergraduate Research Assistant</h3>
            <p className="mt-3 max-w-2xl text-zinc-400">Neural, epigenetic, and behavioral mechanisms of addiction and memory. DeepLabCut and R for behavioral analysis.</p>
          </div>
          <div className="hover-lift border-b border-white/10 pb-8">
            <div className="flex justify-between text-sm text-zinc-500"><span>Alpha, Austin, TX</span><span>2025</span></div>
            <h3 className="mt-2 text-2xl font-light">AlphaX Intern</h3>
            <p className="mt-3 max-w-2xl text-zinc-400">Plasma-enhanced CVD systems for graphene production with applications in biosensors and neurotechnology.</p>
          </div>
          <div className="hover-lift border-b border-white/10 pb-8">
            <div className="flex justify-between text-sm text-zinc-500"><span>Allegheny County</span><span>2024</span></div>
            <h3 className="mt-2 text-2xl font-light">Special Events Coordinator Intern</h3>
            <p className="mt-3 max-w-2xl text-zinc-400">Planning, logistics, and execution of public events. Community outreach and stakeholder engagement.</p>
          </div>
          <div className="hover-lift pb-8">
            <div className="flex justify-between text-sm text-zinc-500"><span>Fox Chapel Golf Club</span><span>2021–2024</span></div>
            <h3 className="mt-2 text-2xl font-light">Caddy (A+ Rated)</h3>
            <p className="mt-3 max-w-2xl text-zinc-400">Improved hospitality for members; developed thorough knowledge of golf operations and guest service.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
