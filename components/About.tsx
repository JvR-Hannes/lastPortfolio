import { portfolio } from "./site-data";

export function About() {
  return (
    <section id="about" className="section-shell pt-20">
      <p className="pill inline-flex">About</p>

      <h2 className="section-title mt-6">
        From retail operations to building real-world web applications.
      </h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-lg leading-8 text-slate-300">
            I’m a South African frontend developer focused on building practical
            web applications, ecommerce experiences, and business websites. My
            journey into software development started alongside a full-time
            career in retail management, where I developed strong
            problem-solving, responsibility, and customer-focused thinking.
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            As I transitioned into development, I focused on building real-world
            projects rather than just tutorials. This led to creating business
            websites, progressive web applications, and interactive tools using
            modern technologies like TypeScript, React, and Next.js.
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            I approach development with a practical mindset — focusing on
            usability, clarity, and building solutions that actually serve users
            and businesses. My goal is to continue growing into a full-stack
            developer while building real, production-ready applications.
          </p>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <p className="text-sm text-slate-400">Background</p>
            <p className="mt-2 text-base font-medium text-white">
              Retail management, operations, and customer-focused problem
              solving
            </p>
          </div>

          <div className="card p-5">
            <p className="text-sm text-slate-400">What I build</p>
            <p className="mt-2 text-base font-medium text-white">
              Business websites, ecommerce platforms, and practical web
              applications
            </p>
          </div>

          <div className="card p-5">
            <p className="text-sm text-slate-400">Core technologies</p>
            <p className="mt-2 text-base font-medium text-white">
              TypeScript, React, Next.js, Tailwind CSS
            </p>
          </div>

          <div className="card p-5">
            <p className="text-sm text-slate-400">Currently growing into</p>
            <p className="mt-2 text-base font-medium text-white">
              C#, .NET, ASP.NET, and full-stack development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
