import { Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import type { SectionId } from '../../hooks/useActiveSection';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { CopyEmailButton } from '../ui/CopyEmailButton';

interface SidebarProps {
  activeSection: SectionId;
}

export function Sidebar({ activeSection }: SidebarProps) {
  const { lang, setLang, t } = useLanguage();

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'about', label: t(UI_COPY.nav.about) },
    { id: 'projects', label: t(UI_COPY.nav.projects) },
    { id: 'security', label: t(UI_COPY.nav.security) },
    { id: 'education', label: t(UI_COPY.nav.education) },
  ];

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        {/* Top bar: Language switcher + availability */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            <span>{t(UI_COPY.sidebar.availability)}</span>
          </span>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex rounded-md border border-slate-700/80 bg-slate-800/60 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`rounded px-2 py-0.5 transition ${
                lang === 'es'
                  ? 'bg-teal-400/20 font-semibold text-teal-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-2 py-0.5 transition ${
                lang === 'en'
                  ? 'bg-teal-400/20 font-semibold text-teal-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Name & Primary Engineering Title */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="#" className="hover:text-white transition">
            {PROFILE.shortName}
          </a>
        </h1>

        <h2 className="mt-3 text-lg font-medium tracking-tight text-teal-300 sm:text-xl">
          {t(UI_COPY.sidebar.primaryRole)}
        </h2>

        <p className="mt-1 font-mono text-xs tracking-wide text-slate-300">
          {t(UI_COPY.sidebar.secondaryRole)}
        </p>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base">
          {t(UI_COPY.sidebar.pitch)}
        </p>

        {/* Brittany Chiang signature vertical indicator nav */}
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-12 w-max space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center py-2.5"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-16 bg-slate-200'
                          : 'w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold tracking-widest uppercase transition-colors ${
                        isActive
                          ? 'text-slate-200'
                          : 'text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Socials & Direct Contact */}
      <div className="mt-8 space-y-4 lg:mt-0">
        <ul className="flex flex-wrap items-center gap-4" aria-label="Social media and contact">
          <li>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="block text-slate-400 transition hover:text-teal-300"
            >
              <GitHubIcon className="h-6 w-6" />
            </a>
          </li>
          <li>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="block text-slate-400 transition hover:text-teal-300"
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              title={PROFILE.email}
              className="block text-slate-400 transition hover:text-teal-300"
            >
              <Mail className="h-6 w-6" aria-hidden="true" />
            </a>
          </li>
          <li>
            <CopyEmailButton variant="subtle" />
          </li>
        </ul>

        <p className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-teal-400/80" aria-hidden="true" />
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.email}</span>
        </p>
      </div>
    </header>
  );
}
