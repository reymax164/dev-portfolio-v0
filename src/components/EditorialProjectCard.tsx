import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  if (featured) {
    return (
      <article className="surface-card group grid overflow-hidden lg:grid-cols-[1.2fr_0.8fr]" data-reveal>
        <div className="relative min-h-72 overflow-hidden bg-slate-950 lg:min-h-[31rem]">
          <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 border-b border-white/10 bg-slate-950/90 px-4 py-3 backdrop-blur">
            <span className="size-2.5 rounded-full bg-rose-400" />
            <span className="size-2.5 rounded-full bg-amber-300" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-slate-400">Featured build</span>
          </div>
          <img src={project.image} alt={`${project.title} interface preview`} className="size-full object-cover pt-10 transition-transform duration-700 group-hover:scale-[1.025]" />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-10">
          <div>
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">01 · Featured project</span>
              <span className="text-sm font-semibold text-slate-400">{project.dateRange}</span>
            </div>
            <h3 className="max-w-lg text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl dark:text-white">{project.title}</h3>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">Built with</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{technology}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="primary-button text-sm">
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="secondary-button text-sm" aria-label={`View code for ${project.title}`}>
                <FaGithub className="size-4" /> View code
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-card group overflow-hidden" data-reveal>
      <div className="relative h-72 overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <img src={project.image} alt={`${project.title} interface preview`} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className="p-7">
        <div className="mb-4 flex items-center justify-between text-xs font-extrabold uppercase tracking-[0.14em]">
          <span className="text-emerald-700 dark:text-emerald-300">Supporting work</span>
          <span className="text-slate-400">{project.dateRange}</span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{project.title}</h3>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span key={technology} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{technology}</span>
          ))}
        </div>
        <div className="mt-7 flex gap-5 text-sm">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">Live demo <ArrowUpRight className="size-4" /></a>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-link text-slate-500 dark:text-slate-300">Source code <FaGithub className="size-4" /></a>}
        </div>
      </div>
    </article>
  );
}
