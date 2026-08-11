import { Check, Loader2 } from 'lucide-react';

import type { DeployStage } from '../../data/vmDemo';

interface DeploymentProgressProps {
  stages: readonly DeployStage[];
  stageIndex: number;
  progress: number;
  title?: string;
}

export default function DeploymentProgress({
  stages,
  stageIndex,
  progress,
  title = 'Provisioning instance',
}: DeploymentProgressProps) {
  const current = stages[stageIndex];

  return (
    <div className="rounded-card border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas-sunk/60 px-5 py-3">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-soft">
          Deployment console
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-accent-text">
          <Loader2 className="size-3 animate-spin" aria-hidden="true" />
          working
        </span>
      </div>

      <div className="px-5 py-4">
        {/* Progress bar — the single live region for the whole sequence */}
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[0.875rem] font-medium text-ink">{title}</p>
          <p className="font-mono text-[0.875rem] font-semibold text-accent-text tabular-nums">{progress}%</p>
        </div>

        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={title}
        >
          <div
            className={`h-full rounded-full bg-accent transition-[width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              progress < 100 ? 'ce-shimmer' : ''
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <p aria-live="polite" className="sr-only">
          {current ? `${title} — ${progress}%. ${current.label}.` : ''}
        </p>

        <ol className="mt-5 space-y-0.5">
          {stages.map((stage, index) => {
            const done = index < stageIndex || progress === 100;
            const active = index === stageIndex && progress < 100;

            return (
              <li key={stage.id} className="flex items-center gap-3 py-1.5">
                <span aria-hidden="true" className="inline-flex size-5 shrink-0 items-center justify-center">
                  {done ? (
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-ok-tint text-ok">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                  ) : active ? (
                    <Loader2 className="size-4 animate-spin text-accent-text" />
                  ) : (
                    <span className="size-1.5 rounded-full bg-line-strong" />
                  )}
                </span>

                <span
                  className={`text-[0.8125rem] transition-colors duration-300 ${
                    done ? 'text-ink' : active ? 'font-medium text-accent-text' : 'text-ink-faint'
                  }`}
                >
                  {stage.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
