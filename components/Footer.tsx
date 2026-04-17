import { portfolio } from './site-data';

export function Footer() {
  return (
    <footer className="section-shell pt-8">
      <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {portfolio.name}. Built with Next.js.</p>
        <a href="#top" className="transition hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}
