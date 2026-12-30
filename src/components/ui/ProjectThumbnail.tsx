import { Lock, Scissors } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import type { ProjectCaseStudy } from '../../types/portfolio';

interface ProjectThumbnailProps {
  project: ProjectCaseStudy;
}

export function ProjectThumbnail({ project }: ProjectThumbnailProps) {
  const { t } = useLanguage();

  const desktopShot = project.screenshots.find((s) => s.kind === 'desktop');
  const mobileShot = project.screenshots.find((s) => s.kind === 'mobile');

  if (desktopShot) {
    return (
      <div className="relative overflow-visible">
        <div className="overflow-hidden rounded border-2 border-slate-200/10 bg-slate-950 transition group-hover:border-slate-200/30">
          <img
            src={desktopShot.src}
            alt={t(desktopShot.alt)}
            loading="lazy"
            className="aspect-video w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Optional overlaid mobile PWA thumbnail (GeoControl) */}
        {mobileShot && (
          <div className="absolute -right-2 -bottom-2 w-12 overflow-hidden rounded-md border-2 border-slate-900 bg-slate-950 shadow-xl ring-1 ring-teal-300/30 sm:w-14">
            <img
              src={mobileShot.src}
              alt={t(mobileShot.alt)}
              loading="lazy"
              className="aspect-[9/16] w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    );
  }

  // Fallback schematic preview for private client project (CANISOL)
  return (
    <div className="flex aspect-video w-full flex-col justify-between rounded border-2 border-slate-200/10 bg-slate-950/80 p-3 transition group-hover:border-slate-200/30">
      <div className="flex items-center justify-between text-slate-500">
        <Scissors className="h-4 w-4 text-teal-300/80" aria-hidden="true" />
        <Lock className="h-3.5 w-3.5 text-amber-300/80" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-3 gap-1">
        <div className="col-span-2 h-4 rounded-sm border border-teal-400/25 bg-teal-400/10" />
        <div className="h-4 rounded-sm border border-slate-700 bg-slate-800/80" />
        <div className="h-3 rounded-sm border border-slate-700 bg-slate-800/60" />
        <div className="col-span-2 h-3 rounded-sm border border-sky-400/20 bg-sky-400/10" />
      </div>
      <span className="font-mono text-[10px] text-slate-400">
        Private Client · Auto-Cut
      </span>
    </div>
  );
}
