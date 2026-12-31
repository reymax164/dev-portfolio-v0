import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="section-shell bg-white dark:bg-slate-900/30">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <header data-reveal>
            <span className="section-kicker">Academic foundation</span>
            <h2 className="section-title">Learning with <span className="section-title--serif text-emerald-700 dark:text-emerald-300">intent.</span></h2>
            <p className="section-copy"></p>
          </header>

          <div data-reveal>
            {education.map((item) => (
              <article key={item.id} className="relative border-l border-emerald-300 pl-7 sm:pl-10 dark:border-emerald-800">
                <span className="absolute left-[-0.55rem] top-0 size-4 rounded-full border-4 border-white bg-emerald-600 dark:border-slate-900" />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">{item.year}</p>
                    <h3 className="max-w-xl text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">{item.degree}</h3>
                    <p className="mt-3 inline-flex items-center gap-2 font-bold text-slate-600 dark:text-slate-300"><MapPin className="size-4 text-emerald-600" /> {item.institution}</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><GraduationCap className="size-6" /></span>
                </div>

                <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60 sm:p-8">
                  <div className="mb-5 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                    <BookOpen className="size-4 text-emerald-600" /> Relevant coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span key={course} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{course}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
