import { nowList } from './site-data';

export function Now() {
  return (
    <section className="section-shell pt-10">
      <div className="card grid gap-8 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="pill inline-flex">What I&apos;m doing now</p>
          <h2 className="section-title mt-6">This section makes your portfolio feel alive.</h2>
          <p className="section-copy mt-4">
            Use it for your current focus, learning direction, or what you are building next.
          </p>
        </div>

        <ul className="space-y-4 text-lg leading-8 text-slate-300">
          {nowList.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
