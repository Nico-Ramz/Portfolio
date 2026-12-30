import { ArrowRight, Database, Layers, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import type { ArchitectureNode } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
}

const ACCENT_MAP = {
  sky: {
    border: 'border-sky-400/25 bg-sky-950/25',
    badge: 'text-sky-300 bg-sky-400/10 border-sky-400/20',
    icon: Layers,
  },
  teal: {
    border: 'border-teal-400/30 bg-teal-950/25',
    badge: 'text-teal-300 bg-teal-400/10 border-teal-400/20',
    icon: ShieldCheck,
  },
  slate: {
    border: 'border-slate-700 bg-slate-800/40',
    badge: 'text-slate-300 bg-slate-800 border-slate-700',
    icon: Database,
  },
} as const;

export function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
      {nodes.map((node, idx) => {
        const theme = ACCENT_MAP[node.accent ?? 'slate'];
        const Icon = theme.icon;

        return (
          <div key={node.id} className="contents">
            <div
              className={`flex h-full flex-col justify-between rounded-lg border p-4 ${theme.border}`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${theme.badge}`}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {t(node.layer)}
                  </span>
                </div>
                <h4 className="font-mono text-sm font-semibold text-slate-100">
                  {node.title}
                </h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {t(node.details)}
              </p>
            </div>

            {idx < nodes.length - 1 && (
              <div
                className="flex items-center justify-center py-0.5 text-slate-500 md:py-0"
                aria-hidden="true"
              >
                <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
