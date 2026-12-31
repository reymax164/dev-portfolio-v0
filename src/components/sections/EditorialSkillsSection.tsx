import { Braces, Layers3, Wrench } from 'lucide-react';
import { skillCategories } from '../../data/portfolioData';

const categoryIcons = [Braces, Layers3, Layers3, Wrench, Layers3, Braces];

export function SkillsSection() {
  const primarySkills = ['TypeScript', 'React', 'Laravel', '.NET', 'PostgreSQL', 'Tailwind CSS'];

  return (
    <section id="skills" className="section-shell border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <header data-reveal>
            <span className="section-kicker">Technical toolkit</span>
            <h2 className="section-title">Built to be <span className="section-title--serif text-emerald-700 dark:text-emerald-300">versatile.</span></h2>
            <p className="section-copy">A full-stack foundation for building dependable products, from interface details to data and infrastructure.</p>
          </header>

          <div className="min-w-0" data-reveal>
            <div className="mb-10">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.17em] text-slate-400">Core stack</p>
              <div className="flex flex-wrap gap-3">
                {primarySkills.map((skill) => (
                  <span key={skill} className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-extrabold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">{skill}</span>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {skillCategories.map((category, index) => {
                const Icon = categoryIcons[index] ?? Wrench;
                return (
                  <div key={category.category} className="grid gap-4 py-6 sm:grid-cols-[13rem_1fr] sm:items-start">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"><Icon className="size-4" /></span>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{category.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {category.skills.map((skill, skillIndex) => (
                        <span key={skill.name}>
                          {skill.name}{skillIndex < category.skills.length - 1 && <span className="ml-2 text-emerald-500">/</span>}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
