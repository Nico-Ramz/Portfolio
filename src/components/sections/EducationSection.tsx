import { useLanguage } from '../../hooks/useLanguage';
import { EDUCATION, SKILL_CATEGORIES, UI_COPY } from '../../data/portfolioData';

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      aria-label={t(UI_COPY.educationSection.heading)}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:relative lg:top-auto lg:mx-auto lg:mb-8 lg:w-full lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-sm font-bold tracking-widest text-slate-200 uppercase">
          {t(UI_COPY.educationSection.heading)}
        </h2>
      </div>

      {/* Education Timeline */}
      <ol className="group/list space-y-8">
        {EDUCATION.map((edu) => (
          <li key={edu.id}>
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:!opacity-100">
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
              />

              <header className="z-10 mt-1 mb-2 font-mono text-xs font-semibold tracking-wide text-slate-500 uppercase sm:col-span-2">
                {t(edu.period)}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200 group-hover:text-teal-300 transition">
                  {t(edu.degree)}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {edu.institution} · <span className="text-teal-300">{t(edu.status)}</span>
                </p>
                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {t(edu.details)}
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {edu.tags.map((tag) => (
                    <li key={tag}>
                      <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                        {tag}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Clean Categorized Tech Stack */}
      <div className="mt-12 border-t border-slate-800 pt-8">
        <h3 className="mb-5 font-mono text-xs font-semibold tracking-widest text-slate-300 uppercase">
          {t(UI_COPY.educationSection.stackTitle)}
        </h3>

        <div className="space-y-4">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.id} className="grid gap-2 sm:grid-cols-8 sm:items-baseline">
              <span className="font-mono text-xs text-slate-500 sm:col-span-2">
                {t(category.title)}
              </span>
              <div className="flex flex-wrap gap-1.5 sm:col-span-6">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-slate-800/50 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
