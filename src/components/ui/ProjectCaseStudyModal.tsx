import { CheckCircle2, ExternalLink, Lock, Monitor, Shield, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { UI_COPY } from '../../data/portfolioData';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GitHubIcon } from './BrandIcons';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { t } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeShot = project.screenshots[activeShotIndex] ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0f172a] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-400/10 px-3 py-0.5 font-mono text-xs font-medium text-teal-300">
                {t(project.contextTag)}
              </span>
              <span className="font-mono text-xs text-slate-500">{project.year}</span>
              {project.isPrivateRepo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {t(UI_COPY.projectsSection.privateBadge)}
                </span>
              )}
            </div>
            <h3
              id={`modal-title-${project.id}`}
              className="text-2xl font-bold tracking-tight text-slate-100"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{t(project.subtitle)}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.projectsSection.modal.close)}
            className="rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-400 transition hover:border-slate-600 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          {/* Interactive Screenshot Gallery */}
          {activeShot && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  {t(UI_COPY.projectsSection.modal.screenshotsTitle)}
                </h4>

                {project.screenshots.length > 1 && (
                  <div className="flex items-center gap-2">
                    {project.screenshots.map((shot, idx) => {
                      const isActive = idx === activeShotIndex;
                      const Icon = shot.kind === 'mobile' ? Smartphone : Monitor;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveShotIndex(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                            isActive
                              ? 'border-teal-300/50 bg-teal-400/15 text-teal-300'
                              : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{shot.kind === 'mobile' ? 'PWA Móvil' : 'Panel Web'}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-700/70 bg-slate-950/90 p-3 sm:p-4">
                <div className="flex justify-center">
                  <img
                    src={activeShot.src}
                    alt={t(activeShot.alt)}
                    className={
                      activeShot.kind === 'mobile'
                        ? 'max-h-[460px] w-auto rounded-xl border border-slate-700 shadow-2xl'
                        : 'max-h-[460px] w-full rounded-lg border border-slate-800 object-contain'
                    }
                  />
                </div>
                <p className="mt-3 text-center font-mono text-xs text-slate-400">
                  {t(activeShot.caption)}
                </p>
              </div>
            </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-xl border border-slate-800 bg-slate-800/40 px-3 py-2.5 text-center"
              >
                <div className="font-mono text-sm font-semibold text-teal-300 sm:text-base">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {t(metric.label)}
                </div>
              </div>
            ))}
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                {t(UI_COPY.projectsSection.modal.problemTitle)}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t(project.problem)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                {t(UI_COPY.projectsSection.modal.solutionTitle)}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t(project.solution)}
              </p>
            </div>
          </div>

          {/* Architecture Flow */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              {t(UI_COPY.projectsSection.modal.architectureTitle)}
            </h4>
            <ArchitectureDiagram nodes={project.architectureFlow} />
          </div>

          {/* Security Highlights */}
          <div className="rounded-xl border border-teal-400/25 bg-teal-950/20 p-5">
            <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-teal-300 uppercase">
              <Shield className="h-4 w-4" aria-hidden="true" />
              {t(UI_COPY.projectsSection.modal.securityTitle)}
            </h4>
            <ul className="space-y-2.5">
              {project.securityHighlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-300"
                    aria-hidden="true"
                  />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Highlights */}
          <ul className="space-y-2">
            {project.engineeringHighlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div>
            <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {t(UI_COPY.projectsSection.modal.stackTitle)}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-teal-400/10 px-3 py-1 font-mono text-xs font-medium text-teal-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t(UI_COPY.projectsSection.viewRepo)}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-3.5 py-2 font-mono text-xs text-slate-400">
              <Lock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {t(UI_COPY.projectsSection.privateBadge)}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            {t(UI_COPY.projectsSection.modal.close)}
          </button>
        </div>
      </div>
    </div>
  );
}
