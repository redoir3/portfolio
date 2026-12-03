import Image from "next/image";

export default function Home() {
  const skills = ["Next.js", "Supabase", "DeepLabCut", "R", "Product", "Sales", "Research"];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      {/* Nav */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-sm font-medium tracking-widest uppercase">David A. Poirier</span>
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#work" className="hover:text-white transition">Work</a>
            <a href="#experience" className="hover:text-white transition">Experience</a>
            <a href="#research" className="hover:text-white transition">Research</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-6 py-32 md:py-48">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-end gap-16 md:grid-cols-[1.4fr_0.6fr]">
            <div className="fade-up">
              <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
                Neuroscience · Product · Business
              </p>
              <h1 className="text-5xl font-light leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                Turning insight<br />into products<br />and results.
              </h1>
              <p className="mt-10 max-w-lg text-lg text-zinc-400">
                Temple University student combining lab rigor with the ability to ship AI-powered products and drive real business outcomes.
              </p>
              <div className="mt-12 flex gap-6">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-white"
                >
                  View work
                  <span className="transition group-hover:translate-x-1">→</span>
                </a>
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

      {/* About */}
      <section id="about" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500">About</h2>
          <p className="mt-8 max-w-3xl text-2xl leading-relaxed text-zinc-300 md:text-3xl">
            I study addiction, memory, and behavior while building products that reduce real-world friction. Lab-trained analysis meets shipped software and business execution.
          </p>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500">Selected Work</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <a href="https://scholar-link-rh799gjcw-localscholarshiplink-s-projects.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-8 block">
              <p className="text-xs uppercase tracking-wider text-zinc-500">2026</p>
              <h3 className="mt-4 text-3xl font-light">LocalScholar</h3>
              <p className="mt-4 text-zinc-400">
                AI-powered scholarship matching app (Next.js, Supabase, Vercel). Live product that reduces decision friction in educational funding.
              </p>
              <span className="mt-6 inline-block text-sm text-blue-400">View live →</span>
            </a>
            <article className="hover-lift border border-white/10 p-8">
              <p className="text-xs uppercase tracking-wider text-zinc-500">2026</p>
              <h3 className="mt-4 text-3xl font-light">Embrago Inventory</h3>
              <p className="mt-4 text-zinc-400">
                AI-assisted inventory system for a clothing startup. Improved logistics and decision support for small-to-medium operations.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500">Experience</h2>
          <div className="mt-12 space-y-12">
            <div className="hover-lift border-b border-white/10 pb-8">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Pittsburgh North Regional Chamber of Commerce</span>
                <span>2026</span>
              </div>
              <h3 className="mt-2 text-2xl font-light">Intern</h3>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Acquired 5+ new members through outreach and sales for a chamber serving 800+ businesses. Supported economic development.
              </p>
            </div>
            <div className="hover-lift border-b border-white/10 pb-8">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Wimmer Lab, Temple University</span>
                <span>2025–Present</span>
              </div>
              <h3 className="mt-2 text-2xl font-light">Undergraduate Research Assistant</h3>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Neural, epigenetic, and behavioral mechanisms of addiction and memory. DeepLabCut and R for behavioral analysis.
              </p>
            </div>
            <div className="hover-lift border-b border-white/10 pb-8">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Alpha, Austin, TX</span>
                <span>2025</span>
              </div>
              <h3 className="mt-2 text-2xl font-light">AlphaX Intern</h3>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Plasma-enhanced CVD systems for graphene production with applications in biosensors and neurotechnology.
              </p>
            </div>
            <div className="hover-lift border-b border-white/10 pb-8">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Allegheny County</span>
                <span>2024</span>
              </div>
              <h3 className="mt-2 text-2xl font-light">Special Events Coordinator Intern</h3>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Planning, logistics, and execution of public events. Community outreach and stakeholder engagement.
              </p>
            </div>
            <div className="hover-lift pb-8">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Fox Chapel Golf Club</span>
                <span>2021–2024</span>
              </div>
              <h3 className="mt-2 text-2xl font-light">Caddy (A+ Rated)</h3>
              <p className="mt-3 max-w-2xl text-zinc-400">
                Improved hospitality for members; developed thorough knowledge of golf operations and guest service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500">Research & Skills</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="border border-white/20 px-4 py-1.5 text-sm text-zinc-300 transition hover:border-blue-500 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-zinc-400">
            Behavioral analysis · Rodent models · Computational modeling · Next.js · Supabase · Prompt engineering
          </p>
          <p className="mt-4 text-sm text-zinc-500">
            BA Neuroscience / Management · Temple University (Honors, 3.85) · Expected 2028
          </p>
        </div>
      </section>

      {/* Awards */}
      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500">Awards & Leadership</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <a href="https://www.facebook.com/GladeRunLakeConservancy/posts/635754288868336/" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-6 block">
              <p className="text-xs uppercase tracking-wider text-zinc-500">2023</p>
              <h3 className="mt-2 text-xl font-light">Eagle Scout</h3>
              <p className="mt-2 text-sm text-zinc-400">Led design and placement of 10 catfish spawning boxes for Glade Run Lake Conservancy.</p>
            </a>
            <a href="https://youtu.be/c3jilr3e4no" target="_blank" rel="noopener noreferrer" className="hover-lift border border-white/10 p-6 block">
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
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10 px-6 py-32 text-center">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-5xl font-light md:text-6xl">Let’s talk.</h2>
          <p className="mt-6 text-zinc-400">Open to product, consulting, tech, and research roles.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm">
            <a href="mailto:dpoirier1224@gmail.com" className="border-b border-transparent hover:border-white transition">
              dpoirier1224@gmail.com
            </a>
            <a href="https://github.com/redoir3" target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:border-white transition">
              GitHub
            </a>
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
