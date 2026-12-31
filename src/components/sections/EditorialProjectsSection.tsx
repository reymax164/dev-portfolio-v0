import { Activity, ArrowUpRight } from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import { homeData, projects } from '../../data/portfolioData';
import { ProjectCard } from '../EditorialProjectCard';

const calendarTheme = {
  light: ['#e2e8f0', '#a7f3d0', '#6ee7b7', '#10b981', '#047857'],
  dark: ['#1e293b', '#064e3b', '#047857', '#10b981', '#6ee7b7'],
};

export function ProjectsSection({ isDarkMode }: { isDarkMode: boolean }) {
  const username = homeData.socialLinks.github.replace(/\/$/, '').split('/').pop() || '';
  const [featuredProject, ...supportingProjects] = projects;

  return (
    <section id="projects" className="section-shell bg-slate-50 dark:bg-slate-950">
      <div className="site-container">
        <header className="section-header" data-reveal>
          <span className="section-kicker">Selected work</span>
          <h2 className="section-title">Projects that solve <span className="section-title--serif text-emerald-700 dark:text-emerald-300">real problems.</span></h2>
          <p className="section-copy">A focused collection of applications that turn complex requirements into clear, maintainable experiences.</p>
        </header>

        <div className="space-y-8">
          {featuredProject && <ProjectCard project={featuredProject} featured />}
          {supportingProjects.length > 0 && (
            <div className="grid gap-8 lg:grid-cols-2">
              {supportingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
              <div className="surface-card flex min-h-56 flex-col justify-between p-8" data-reveal>
                <div>
                  <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Activity className="size-5" /></span>
                  <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Always learning, always building.</h3>
                  <p className="mt-3 max-w-md leading-7 text-slate-600 dark:text-slate-300">Follow my repositories for experiments, coursework, and the next systems I am taking from idea to implementation.</p>
                </div>
                <a href={homeData.socialLinks.github} target="_blank" rel="noreferrer" className="text-link mt-8 self-start">Explore GitHub <ArrowUpRight className="size-4" /></a>
              </div>
            </div>
          )}
        </div>

        <div className="surface-card mt-12 overflow-hidden" data-reveal>
          <div className="flex flex-col gap-3 border-b border-slate-200 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8 dark:border-slate-800">
            <div>
              <span className="section-kicker mb-2">GitHub Activity</span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Contributions</h3>
            </div>
            <a href={homeData.socialLinks.github} target="_blank" rel="noreferrer" className="text-link text-sm">View @{username} <ArrowUpRight className="size-4" /></a>
          </div>
          <div className="overflow-x-auto p-5 sm:p-8" tabIndex={0} aria-label="GitHub contribution calendar">
            <div className="min-w-max text-slate-500 dark:text-slate-400">
              <GitHubCalendar
                username={username}
                colorScheme={isDarkMode ? 'dark' : 'light'}
                theme={calendarTheme}
                errorMessage="Contribution activity is temporarily unavailable."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
