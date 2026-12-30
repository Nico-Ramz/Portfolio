import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE, PROJECTS, UI_COPY } from '../../data/portfolioData';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { GitHubIcon } from '../ui/BrandIcons';
import { ProjectCaseStudyModal } from '../ui/ProjectCaseStudyModal';
import { ProjectThumbnail } from '../ui/ProjectThumbnail';

export function ProjectsSection() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="projects"
      aria-label={t(UI_COPY.projectsSection.heading)}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:relative lg:top-auto lg:mx-auto lg:mb-8 lg:w-full lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-sm font-bold tracking-widest text-slate-200 uppercase">
          {t(UI_COPY.projectsSection.heading)}
        </h2>
      </div>

      <ul className="group/list space-y-10">
        {PROJECTS.map((project) => (
          <li key={project.id} className="mb-10">
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:!opacity-100">
              {/* Hover glass background (Brittany Chiang effect) */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
              />

              {/* Left: Real Screenshot / Visual Preview */}
              <div className="z-10 sm:col-span-3 sm:mt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${project.title} — ${t(UI_COPY.projectsSection.viewCaseStudy)}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
                >
                  <ProjectThumbnail project={project} />
                </button>
              </div>

              {/* Right: Project Details */}
              <div className="z-10 sm:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-teal-300/90">
                    {t(project.contextTag)}
                  </span>
                  <span className="font-mono text-xs text-slate-500">· {project.year}</span>
                  {project.isPrivateRepo && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                      {t(UI_COPY.projectsSection.privateBadge)}
                    </span>
                  )}
                </div>

                <h3 className="mt-1 font-medium leading-snug text-slate-200">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group/link inline-flex items-baseline text-left text-base font-semibold leading-tight text-slate-200 transition hover:text-teal-300 focus-visible:text-teal-300"
                  >
                    <span>
                      {project.title}
                      <span className="font-normal text-slate-400">
                        {' '}
                        — {t(project.subtitle)}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {t(project.summary)}
                </p>

                {/* Action links */}
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-teal-300 transition hover:text-teal-200"
                  >
                    <span>{t(UI_COPY.projectsSection.viewCaseStudy)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition hover:text-teal-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>{t(UI_COPY.projectsSection.viewRepo)}</span>
                    </a>
                  )}
                </div>

                {/* Tech pills */}
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                        {tech}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Brittany Chiang signature archive link */}
      <div className="mt-10">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center font-semibold leading-tight text-slate-200 transition hover:text-teal-300"
        >
          <span className="border-b border-transparent pb-px transition group-hover:border-teal-300">
            {t(UI_COPY.projectsSection.viewMoreArchive)}
          </span>
          <ArrowRight
            className="ml-1.5 inline-block h-4 w-4 shrink-0 transition-transform group-hover:translate-x-2"
            aria-hidden="true"
          />
        </a>
      </div>

      <ProjectCaseStudyModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
