import { ArrowUpRight } from 'lucide-react';
import { homeData } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
            Available for opportunities
          </p>
          <p className="max-w-xl text-3xl font-bold tracking-tight text-slate-950 md:text-4xl dark:text-white">
            Let&apos;s build something useful, thoughtful, and maintainable.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-slate-600 dark:text-slate-300">
          <a href={homeData.socialLinks.github} target="_blank" rel="noreferrer" className="text-link">
            GitHub <ArrowUpRight className="size-4" />
          </a>
          <a href={homeData.socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-link">
            LinkedIn <ArrowUpRight className="size-4" />
          </a>
          <a href="#home" className="text-link">
            Back to top <ArrowUpRight className="size-4 -rotate-45" />
          </a>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
          <p>{homeData.firstName} {homeData.lastName} · {homeData.role}</p>
          <p>© {new Date().getFullYear()} · Designed and built with React.</p>
        </div>
      </div>
    </footer>
  );
}
