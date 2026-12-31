import { ArrowDownRight, ArrowRight, FileText, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { homeData } from '../../data/portfolioData';

export function HomeSection() {
  return (
    <section id="home" className="tech-grid relative flex min-h-[min(56rem,100svh)] items-center overflow-hidden pt-28 pb-16 md:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_75%_20%,rgba(52,211,153,0.16),transparent_38%)]" />
      <div className="site-container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div data-reveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Open to OJT opportunities
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Software developer · Batangas, Philippines
            </p>
            <h1 className="max-w-4xl text-[clamp(3.7rem,9vw,7.5rem)] leading-[0.82] font-black tracking-[-0.075em] text-slate-950 dark:text-white">
              John Maxine
              <span className="mt-2 block font-display font-normal italic tracking-[-0.06em] text-emerald-700 dark:text-emerald-300">Reyes.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl dark:text-slate-300">
              I strive to build practical web and mobile experiences with a focus on clean architecture, maintainable systems, and the people who use them.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="primary-button">
                Explore my work <ArrowRight className="size-4" />
              </a>
              <a href={homeData.resumeUrl} target="_blank" rel="noreferrer" className="secondary-button">
                Resume <FileText className="size-4" />
              </a>
              <a href={homeData.coverLetterUrl} target="_blank" rel="noreferrer" className="secondary-button">
                Cover letter <FileText className="size-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-sm font-bold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-emerald-600" /> Batangas, PH
              </span>
              <a href={homeData.socialLinks.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white" aria-label="GitHub profile">
                <FaGithub className="size-4" /> GitHub
              </a>
              <a href={homeData.socialLinks.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white" aria-label="LinkedIn profile">
                <FaLinkedin className="size-4" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none" data-reveal>
            <div className="hero-orbit absolute -top-6 -right-5 z-10 rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl shadow-slate-900/10 dark:border-emerald-800 dark:bg-slate-900">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-slate-400">Current focus</p>
              <p className="mt-1 font-bold text-slate-950 dark:text-white">Machine Learning</p>
            </div>
            <div className="relative overflow-hidden rounded-4xl bg-slate-900 shadow-2xl shadow-emerald-950/20">
              <img
                src={homeData.avatarUrl}
                alt="Portrait of John Maxine Reyes"
                className="aspect-4/5 w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Developer mindset</p>
                  <p className="mt-1 max-w-60 font-display text-2xl italic">Never Stop Learning.</p>
                </div>
                <ArrowDownRight className="size-6 text-emerald-200" />
              </div>
            </div>
            <div className="absolute -left-7 -bottom-7 -z-10 h-44 w-44 rounded-full bg-emerald-300/40 blur-2xl dark:bg-emerald-700/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
