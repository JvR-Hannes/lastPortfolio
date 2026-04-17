import { portfolio } from "./site-data";

export function Hero() {
  return (
    <section className="section-shell flex min-h-[88vh] items-center pt-24">
      <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="pill inline-flex">Available for opportunities</p>

          <p className="mt-6 text-sm uppercase tracking-[0.25em] text-slate-400">
            {portfolio.location}
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {portfolio.name}
          </h1>

          <p className="mt-6 text-xl font-medium text-slate-200 sm:text-2xl">
            {portfolio.title}
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {portfolio.subtitle}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-400">
            {portfolio.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 ease-out hover:scale-[1.03] hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              View Projects
            </a>

            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition duration-200 ease-out hover:border-white/30 hover:bg-white/5 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              GitHub
            </a>

            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition duration-200 ease-out hover:border-white/30 hover:bg-white/5 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="card p-6 lg:p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
            Current focus
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <p className="text-sm text-slate-400">Building now</p>
              <p className="mt-2 text-base font-medium text-white">
                Business websites, ecommerce experiences, and practical web apps
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <p className="text-sm text-slate-400">Core stack</p>
              <p className="mt-2 text-base font-medium text-white">
                TypeScript, React, Next.js, Tailwind CSS
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <p className="text-sm text-slate-400">Growing into</p>
              <p className="mt-2 text-base font-medium text-white">
                C#, .NET, ASP.NET, full-stack development
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <p className="text-2xl font-semibold text-white">2026</p>
              <p className="mt-1 text-sm text-slate-400">
                Current flagship work
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20">
              <p className="text-2xl font-semibold text-white">11+</p>
              <p className="mt-1 text-sm text-slate-400">Projects deployed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
