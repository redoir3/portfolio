import Link from "next/link";

export default function Research() {
  const skills = ["Next.js", "Supabase", "DeepLabCut", "R", "Product", "Sales", "Research", "Policy Analysis"];
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-sm font-medium tracking-widest uppercase">David A. Poirier</Link>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/work" className="hover:text-white transition">Work</Link>
            <Link href="/experience" className="hover:text-white transition">Experience</Link>
            <Link href="/research" className="text-white">Research</Link>
            <Link href="/awards" className="hover:text-white transition">Awards</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-4xl font-light md:text-5xl">Research & Skills</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="border border-white/20 px-4 py-1.5 text-sm text-zinc-300 transition hover:border-blue-500 hover:text-white">{skill}</span>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-zinc-400">Behavioral analysis · Rodent models · Computational modeling · Next.js · Supabase · Prompt engineering · Policy writing</p>
        <p className="mt-4 text-sm text-zinc-500">BA Neuroscience / Management · Temple University (Honors, 3.85) · Expected 2028</p>
      </main>
    </div>
  );
}
