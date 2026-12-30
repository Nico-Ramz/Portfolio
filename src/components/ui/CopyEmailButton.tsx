import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE, UI_COPY } from '../../data/portfolioData';

interface CopyEmailButtonProps {
  variant?: 'primary' | 'subtle';
}

export function CopyEmailButton({ variant = 'subtle' }: CopyEmailButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const baseStyles =
    variant === 'primary'
      ? 'inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-teal-300/50 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300'
      : 'inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-800/60 px-3 py-1 font-mono text-xs text-slate-300 transition hover:border-teal-300/50 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300';

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={baseStyles}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
          <span className="text-teal-300">{t(UI_COPY.sidebar.copied)}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>{t(UI_COPY.sidebar.copyEmail)}</span>
        </>
      )}
    </button>
  );
}
