import { Check } from 'lucide-react';

import { STEP_COUNT, WIZARD_STEPS } from '../../data/vmDemo';

interface WizardProgressProps {
  step: number;
  maxStep: number;
  onSelect: (index: number) => void;
  disabled?: boolean;
  /** Lights the final Deploy marker while the sequence is running. */
  deploying?: boolean;
}

/**
 * The four-stage rail: 01 Configuration, 02 Resources, 03 Review, 04 Deploy.
 * Completed stages are clickable, stages not yet reached stay locked, and
 * Deploy is a state marker rather than a destination.
 */
export default function WizardProgress({
  step,
  maxStep,
  onSelect,
  disabled = false,
  deploying = false,
}: WizardProgressProps) {
  return (
    <nav aria-label="Configuration steps">
      <ol className="flex items-stretch gap-1.5">
        {WIZARD_STEPS.map((item, index) => {
          const isDeployMarker = index === STEP_COUNT;
          const isCurrent = isDeployMarker ? deploying : index === step && !deploying;
          const isComplete = isDeployMarker ? false : index < maxStep || deploying;
          const isReachable = !isDeployMarker && index <= maxStep && !disabled;

          const number = String(index + 1).padStart(2, '0');
          const content = (
            <>
              <span
                aria-hidden="true"
                className={`block h-[3px] w-full rounded-full transition-colors duration-300 ${
                  isCurrent
                    ? 'bg-accent'
                    : isComplete
                      ? 'bg-accent/45'
                      : 'bg-line-strong'
                }`}
              />

              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`inline-flex size-[18px] shrink-0 items-center justify-center rounded-full font-mono text-[0.5625rem] font-semibold transition-colors duration-300 ${
                    isCurrent
                      ? 'bg-accent text-on-accent'
                      : isComplete
                        ? 'bg-accent/15 text-accent-text'
                        : 'bg-canvas-sunk text-ink-faint'
                  }`}
                >
                  {isComplete ? <Check className="size-2.5" strokeWidth={3} /> : number}
                </span>

                <span
                  className={`hidden truncate text-[0.75rem] font-medium transition-colors duration-300 sm:block ${
                    isCurrent ? 'text-ink' : isComplete ? 'text-ink-soft' : 'text-ink-faint'
                  }`}
                >
                  {item.short}
                </span>
              </span>
            </>
          );

          return (
            <li key={item.id} className="min-w-0 flex-1">
              {isDeployMarker ? (
                <p
                  aria-current={isCurrent ? 'step' : undefined}
                  className="flex min-h-10 w-full min-w-0 flex-col justify-center gap-1.5 px-1 py-1"
                >
                  <span className="sr-only">{`Stage 4 of 4: ${item.label}`}</span>
                  {content}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => isReachable && onSelect(index)}
                  disabled={!isReachable}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Step ${index + 1} of ${WIZARD_STEPS.length}: ${item.label}${
                    isComplete ? ' (completed)' : ''
                  }`}
                  className={`flex min-h-10 w-full min-w-0 flex-col justify-center gap-1.5 rounded-control px-1 py-1 transition-colors duration-200 ${
                    isReachable ? 'cursor-pointer hover:bg-canvas-sunk/70' : 'cursor-not-allowed'
                  }`}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
