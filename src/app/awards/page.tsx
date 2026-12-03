import Link from "next/link";
import Image from "next/image";

export default function Awards() {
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
            <Link href="/awards" className="text-white">Awards</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-4xl font-light md:text-5xl">Awards & Leadership</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <a href="https://www.facebook.com/GladeRunLakeConservancy/posts/635754288586336/" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-6 block">
            <p className="text-xs uppercase tracking-wider text-zinc-500">2023</p>
            <h3 className="mt-2 text-xl font-light">Eagle Scout</h3>
            <p className="mt-2 text-sm text-zinc-400">Led design and placement of 10 catfish spawning boxes for Glade Run Lake Conservancy.</p>
          </a>
          <a href="https://youtu.be/c3jilr3e4no" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-6 block overflow-hidden">
            <Image src="/macys-band.jpg" alt="Temple Diamond Marching Band in Macy's Thanksgiving Day Parade" width={400} height={300} className="mb-4 w-full rounded object-cover" />
            <p className="text-xs uppercase tracking-wider text-zinc-500">2025</p>
            <h3 className="mt-2 text-xl font-light">Macy’s Thanksgiving Day Parade</h3>
            <p className="mt-2 text-sm text-zinc-400">Performed with Temple University Diamond Marching Band.</p>
          </a>
          <div className="hover-lift border border-white/10 p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">2026</p>
            <h3 className="mt-2 text-xl font-light">Phi Mu Alpha Chapter Secretary</h3>
            <p className="mt-2 text-sm text-zinc-400">Led fundraising, recruitment, logistics, and bookkeeping.</p>
          </div>
          <div className="hover-lift border border-white/10 p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">2024</p>
            <h3 className="mt-2 text-xl font-light">NSDA Academic All-American</h3>
            <p className="mt-2 text-sm text-zinc-400">GPA 3.7+ with superior distinction in speaking. Gene Kelly Award Nominee (2023).</p>
          </div>
        </div>
      </main>
    </div>
  );
}
