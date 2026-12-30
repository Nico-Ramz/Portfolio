import { Mail } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import { CopyEmailButton } from '../ui/CopyEmailButton';

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" aria-label={t(UI_COPY.contactSection.heading)} className="mb-16">
      <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-6">
        <h2 className="text-sm font-bold tracking-widest text-slate-200 uppercase">
          {t(UI_COPY.contactSection.heading)}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {t(UI_COPY.contactSection.text)}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-200"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.contactSection.sendEmail)}</span>
          </a>

          <CopyEmailButton variant="primary" />
        </div>
      </div>

      {/* Minimalist Colophon Footer */}
      <footer className="mt-14 max-w-md pb-8 text-xs leading-relaxed text-slate-500">
        <p>
          {t(UI_COPY.footer.colophon)}{' '}
          <span className="text-slate-400">{PROFILE.fullName}</span>.
        </p>
      </footer>
    </section>
  );
}
