import type { StoryStep } from '../data/story';

const STATE_CHIP = {
  ok: 'bg-ok-tint text-ok',
  accent: 'bg-accent-tint text-accent-text',
  idle: 'bg-canvas-sunk text-ink-soft',
} as const;

interface StorySceneProps {
  step: StoryStep;
  index: number;
  total: number;
  isActive: boolean;
}

/** One stage of the deployment sequence, with its miniature interface. */
export default function StoryScene({ step, index, total, isActive }: StorySceneProps) {
  return (
    <article
      aria-roledescription="slide"
      aria-label={`Step ${index + 1} of ${total}: ${step.heading}`}
      aria-hidden={!isActive}
      className={`size-full rounded-card border p-5 transition-[opacity,transform,border-color,background-color] duration-300 ease-out sm:p-6 ${
        isActive
          ? 'border-line-strong bg-surface opacity-100'
          : 'border-line bg-surface/70 opacity-45 scale-[0.97]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg font-mono text-[0.8125rem] font-semibold transition-colors duration-300 ${
            isActive ? 'bg-accent text-on-accent' : 'bg-canvas-sunk text-ink-faint'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
            {step.heading}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{step.explanation}</p>

      {/* Miniature product interface */}
      <div className="mt-4 rounded-card border border-line bg-canvas/70 p-1">
        <p className="px-3 pb-1 pt-2 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-faint">
          {step.preview.title}
        </p>

        <dl>
          {step.preview.rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 border-t border-line px-3 py-2"
            >
              <dt className="font-mono text-[0.75rem] text-ink-soft">{row.label}</dt>
              <dd>
                {row.state ? (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[0.6875rem] font-medium ${
                      STATE_CHIP[row.state]
                    }`}
                  >
                    {row.value}
                  </span>
                ) : (
                  <span className="font-mono text-[0.8125rem] font-medium text-ink">
                    {row.value}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        {typeof step.preview.progress === 'number' ? (
          <div className="border-t border-line px-3 py-3">
            <div
              className="h-1.5 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuenow={step.preview.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${step.heading} progress`}
            >
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out"
                style={{ width: isActive ? `${step.preview.progress}%` : '0%' }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
