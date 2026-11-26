import { AlertCircle, Info, RotateCw, ShieldCheck } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  hint?: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export function ErrorBanner({ message, hint, onRetry, onDismiss }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-sm text-rose-200"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-medium text-rose-100">{message}</p>
          {hint && <p className="text-xs text-rose-300/90">{hint}</p>}
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-100 hover:bg-rose-500/30 transition-colors whitespace-nowrap"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-xs font-medium text-rose-300 hover:text-white underline shrink-0"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}

interface WorkspaceModeBannerProps {
  demoLabel: string | null;
  onClearDemo?: () => void;
}

export function WorkspaceModeBanner({
  demoLabel,
  onClearDemo,
}: WorkspaceModeBannerProps) {
  return (
    <div className="mb-6 space-y-2.5">
      <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0B1222] px-4 py-3 text-xs text-slate-300">
        <Info className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
        <p>
          <span className="font-semibold text-slate-100">
            Standalone Interactive Demo:{' '}
          </span>
          All career matches, skill gap analyses, roadmaps, resume rewrites, and assistant replies are clearly labelled sample/demo outputs generated locally in your browser—no API keys or backend required.
        </p>
      </div>

      {demoLabel && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-sky-500/35 bg-sky-950/25 px-4 py-3 text-xs text-sky-200">
          <div className="flex items-start gap-2.5">
            <Info className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
            <p>
              <span className="font-semibold text-sky-100">{demoLabel}: </span>
              All details currently shown are fictional sample placeholders for testing.
            </p>
          </div>
          {onClearDemo && (
            <button
              type="button"
              onClick={onClearDemo}
              className="rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-100 hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0"
            >
              Clear Demo &amp; Start Fresh
            </button>
          )}
        </div>
      )}
    </div>
  );
}

interface ResponsibleAiBannerProps {
  text: string;
}

export function ResponsibleAiBanner({ text }: ResponsibleAiBannerProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0B1222] px-4 py-3.5 text-xs text-slate-400 leading-relaxed">
      <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
      <p>
        <span className="font-semibold text-slate-200">Demo &amp; Guidance Notice: </span>
        {text}
      </p>
    </div>
  );
}
