import Image from "next/image";

export default function Home() {
  const skills = [
    { name: "Next.js", color: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300" },
    { name: "Supabase", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300" },
    { name: "DeepLabCut", color: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300" },
    { name: "R", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300" },
    { name: "Product", color: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" },
    { name: "Sales", color: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300" },
  ];

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="bg-gradient-to-r from-sky-600 to-violet-600 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
            David A. Poirier
          </span>
          <div className="hidden gap-6 text-sm font-medium sm:flex">
            <a href="#about" className="hover:text-sky-600 dark:hover:text-sky-400">About</a>
            <a href="#work" className="hover:text-sky-600 dark:hover:text-sky-400">Work</a>
            <a href="#experience" className="hover:text-sky-600 dark:hover:text-sky-400">Experience</a>
            <a href="#research" className="hover:text-sky-600 dark:hover:text-sky-400">Research</a>
            <a href="#contact" className="hover:text-sky-600 dark:hover:text-sky-400">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-violet-50 py-20 md:py-28 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Neuroscience · Product · Business
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Turning scientific insight and AI into products and results.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                Temple University student (Neuroscience / Management) who combines lab-trained rigor with the ability to ship real products and drive business outcomes.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="rounded-full bg-gradient-to-r from-sky-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-md transition hover:shadow-lg hover:brightness-110"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                >
                  Get in touch
                </a>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <Image
                src="/DavidPoirierCareerPhoto.jpeg"
                alt="David A. Poirier"
                width={360}
                height={360}
                className="rounded-2xl object-cover shadow-xl ring-4 ring-white/50 dark:ring-zinc-800"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">About</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            I study the mechanisms of addiction, memory, and behavior while building AI-powered products that solve practical problems. My work spans computational analysis in the lab, product development (Next.js, Supabase, Vercel), and hands-on business execution—from acquiring members for a regional chamber of commerce to coordinating public events.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            This combination of scientific rigor, technical shipping ability, and real-world impact is what I bring to product, consulting, tech, and research roles.
          </p>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-gradient-to-b from-zinc-50 to-white py-20 dark:from-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Selected Work</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="card-hover rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-3 h-1.5 w-16 rounded-full bg-gradient-to-r from-sky-500 to-violet-500" />
              <h3 className="text-xl font-semibold">LocalScholar</h3>
              <p className="mt-1 text-sm text-zinc-500">Founder / Developer · 2026</p>
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
                Designed and launched an AI-powered web app (Next.js, Supabase, Vercel) that matches students with local, attainable scholarships. Reduced decision friction in educational funding with a live product.
              </p>
            </article>
            <article className="card-hover rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-3 h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
              <h3 className="text-xl font-semibold">Embrago Inventory System</h3>
              <p className="mt-1 text-sm text-zinc-500">Developer · 2026</p>
              <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
                Built an AI-assisted inventory management system for a clothing startup. Handled logistics and merchandising workflows to improve tracking and decision support for a small-to-medium business.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
          <div className="mt-10 space-y-8">
            <div className="card-hover rounded-xl border border-zinc-100 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">Intern — Pittsburgh North Regional Chamber of Commerce</h3>
              <p className="text-sm text-sky-600 dark:text-sky-400">May 2026 – August 2026</p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Acquired 5+ new members through targeted outreach, sales pitches, and relationship building for a chamber serving 800+ businesses. Supported economic development and community advocacy.
              </p>
            </div>
            <div className="card-hover rounded-xl border border-zinc-100 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">Undergraduate Research Assistant — Wimmer Lab, Temple University</h3>
              <p className="text-sm text-violet-600 dark:text-violet-400">2025 – Present</p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Investigate neural, epigenetic, and behavioral mechanisms of addiction and memory using rodent models. Train and refine computational programs in DeepLabCut and R for behavioral scoring and analysis.
              </p>
            </div>
            <div className="card-hover rounded-xl border border-zinc-100 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">AlphaX Intern — Alpha, Austin, TX</h3>
              <p className="text-sm text-emerald-600 dark:text-emerald-400">January 2025 – May 2025</p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Researched and constructed plasma-enhanced CVD systems for graphene production. Collaborated on materials process development with applications in biosensors and neurotechnology interfaces.
              </p>
            </div>
            <div className="card-hover rounded-xl border border-zinc-100 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">Special Events Coordinator Intern — Allegheny County</h3>
              <p className="text-sm text-amber-600 dark:text-amber-400">May 2024 – August 2024</p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Coordinated planning, logistics, and execution of public events. Engaged citizens and stakeholders to support community outreach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Skills */}
      <section id="research" className="bg-gradient-to-b from-violet-50/50 to-white py-20 dark:from-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Research & Skills</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className={`rounded-full px-3 py-1 text-sm font-medium transition hover:scale-105 ${skill.color}`}
              >
                {skill.name}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-medium text-violet-700 dark:text-violet-400">Neuroscience & Research</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Behavioral analysis, rodent models, DeepLabCut, R, addiction/memory neuroscience, causal inference principles, computational modeling.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-sky-700 dark:text-sky-400">AI & Product</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Next.js, Supabase, Vercel, prompt engineering, AEO/GEO/SEO, shipping live AI-powered web applications.
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            Education: BA Neuroscience / Management, Temple University (Honors, GPA 3.85, Expected 2028)
          </p>
        </div>
      </section>

      {/* Awards */}
      <section className="border-t border-zinc-200 bg-white py-16 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Awards & Leadership</h2>
          <ul className="mt-6 space-y-2 text-zinc-600 dark:text-zinc-400">
            <li>• Chapter Secretary, Phi Mu Alpha Sinfonia (2026) — fundraising, recruitment, logistics</li>
            <li>• Eagle Scout (2023) — led design and placement of 10 catfish spawning boxes</li>
            <li>• Macy’s Thanksgiving Day Parade Performer (2025) — Temple Diamond Marching Band</li>
            <li>• NSDA Academic All-American (2024); Gene Kelly Award Nominee (2023)</li>
          </ul>
        </div>
      </section>

      {/* Writing */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-16 dark:from-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Writing</h2>
          <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Selected essays and analysis on neuroscience, product, and decision-making. Full pieces live on Substack.
          </p>
          <a
            href="https://substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-amber-700 underline hover:text-amber-800 dark:text-amber-400"
          >
            Read on Substack →
          </a>
          <p className="mt-2 text-xs text-zinc-500">(Replace the link with your actual Substack URL)</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-zinc-200 bg-white py-20 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Open to product, consulting, tech, and research opportunities.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="mailto:dpoirier1224@gmail.com" className="text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
              dpoirier1224@gmail.com
            </a>
            <a href="https://github.com/redoir3" target="_blank" rel="noopener noreferrer" className="text-violet-600 underline hover:text-violet-700 dark:text-violet-400">
              GitHub
            </a>
            <span>Philadelphia, PA</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
        © 2026 David A. Poirier
      </footer>
    </div>
  );
}
