import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { CERTIFICATIONS, UI_COPY } from '../../data/portfolioData';

export function SecuritySection() {
  const { t } = useLanguage();

  return (
    <section
      id="security"
      aria-label={t(UI_COPY.securitySection.heading)}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:relative lg:top-auto lg:mx-auto lg:mb-8 lg:w-full lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-sm font-bold tracking-widest text-slate-200 uppercase">
          {t(UI_COPY.securitySection.heading)}
        </h2>
      </div>

      <p className="mb-8 text-sm leading-relaxed text-slate-400">
        {t(UI_COPY.securitySection.intro)}
      </p>

      {/* Certifications list in Brittany Chiang Experience row layout */}
      <ol className="group/list space-y-8">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.id}>
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:!opacity-100">
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
              />

              <header className="z-10 mt-1 mb-2 font-mono text-xs font-semibold tracking-wide text-slate-500 uppercase sm:col-span-2">
                {t(cert.statusLabel)}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200 group-hover:text-teal-300 transition">
                  {t(cert.title)}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {t(cert.issuer)}
                </p>
                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {t(cert.focus)}
                </p>

                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Security topics">
                  {cert.tags.map((tag) => (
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

      {/* Applied Security in Code strip */}
      <div className="mt-10 rounded-lg border border-slate-800 bg-slate-800/30 p-4">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-slate-300">
          <ShieldCheck className="h-4 w-4 text-teal-300" aria-hidden="true" />
          <span>{t(UI_COPY.securitySection.practiceLabel)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {UI_COPY.securitySection.practiceTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
