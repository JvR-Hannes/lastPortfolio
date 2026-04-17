import { portfolio } from './site-data';

export function Contact() {
  return (
    <section id="contact" className="section-shell pt-10">
      <div className="card p-8 sm:p-10">
        <p className="pill inline-flex">Contact</p>
        <h2 className="section-title mt-6">Let&apos;s build the next version of this together.</h2>
        <p className="section-copy">
          Update the links below with your real contact details, then we can refine the copy, visuals, and project case studies.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={`mailto:${portfolio.email}`}
            className="rounded-full bg-violet-500 px-6 py-3 font-medium text-white transition hover:bg-violet-400"
          >
            Email me
          </a>
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 font-medium text-white transition hover:border-white/30 hover:bg-white/5"
          >
            GitHub
          </a>
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 font-medium text-white transition hover:border-white/30 hover:bg-white/5"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
