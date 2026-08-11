import { useEffect, useState } from 'react';
import { Check, Cpu, HardDrive, Network, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import StatusDot from './primitives/StatusDot';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * The hero product visualization — a miniature CloudEdge console.
 *
 *   left  : the provisioning timeline, stage by stage
 *   right : the infrastructure that timeline is producing
 *
 * It is built from ordinary HTML nodes rather than one scaled SVG, so it
 * reflows with the layout instead of shrinking into illegibility, and every
 * colour comes from the theme tokens — the same scene serves light and dark
 * with no second implementation.
 *
 * The loop is a product statement, not decoration: a request arrives, each
 * plane is provisioned in turn, and the instance ends up running. Completed
 * stages keep their check marks, the active one pulses, and the connecting
 * line fills as the deployment moves down it. Under prefers-reduced-motion
 * the scene is held at its final, running state.
 */

interface Stage {
  id: string;
  title: string;
  detail: string;
  /** Milliseconds this stage stays active. */
  duration: number;
}

const STAGES: readonly Stage[] = [
  { id: 'request', title: 'User request', detail: 'POST /v2/instances', duration: 1200 },
  { id: 'provision', title: 'Provisioning', detail: 'Preparing resources…', duration: 1600 },
  { id: 'network', title: 'Networking', detail: 'Configuring VPC…', duration: 1600 },
  { id: 'storage', title: 'Storage', detail: 'Attaching volumes…', duration: 1600 },
  { id: 'running', title: 'VM running', detail: 'Finalizing setup', duration: 3400 },
];

const LAST_INDEX = STAGES.length - 1;

const RESOURCES: { id: string; label: string; value: string; icon: LucideIcon }[] = [
  { id: 'compute', label: 'Compute', value: '2 vCPU', icon: Cpu },
  { id: 'storage', label: 'Storage', value: '80 GB', icon: HardDrive },
  { id: 'network', label: 'Network', value: 'VPC', icon: Network },
];

interface HeroInfraSceneProps {
  className?: string;
}

export default function HeroInfraScene({ className = '' }: HeroInfraSceneProps) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  // One timer, re-armed per stage, so the loop cannot drift or stack up. It is
  // never armed under reduced motion, which holds the scene where it lands.
  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(
      () => setStep((prev) => (prev + 1) % STAGES.length),
      STAGES[step].duration,
    );
    return () => window.clearTimeout(timer);
  }, [step, reduced]);

  const index = reduced ? LAST_INDEX : step;
  const running = index === LAST_INDEX;
  /* Resources light up once their own stage has been passed. */
  const resourcesActive = index >= 2;
  const progress = Math.round((index / LAST_INDEX) * 100);

  return (
    <div className={`group relative ${className}`}>
      {/* Ambient wash — the only gradient behind the scene, kept weak enough
          that it reads as light on the card rather than a green tint. It
          bleeds sideways only where there is room: on a phone the card
          already spans the column, so the wash stays inside it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -inset-y-10 -z-10 rounded-[48px] bg-[radial-gradient(circle_at_50%_38%,rgb(99_210_151/0.1),transparent_65%)] sm:-inset-x-10"
      />

      <div className="@container overflow-hidden rounded-[18px] border border-line bg-surface shadow-panel transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-[3px] group-hover:shadow-raised">
        {/* Window chrome. Every size step below keys off the card's own width
            (@container), so the same component reads correctly at 340px on a
            phone and at 580px in the desktop hero. */}
        <div className="flex items-center gap-2.5 border-b border-line bg-canvas-sunk/50 px-3.5 py-2.5 @[30rem]:px-5 @[30rem]:py-3.5">
          <span
            aria-hidden="true"
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-accent text-on-accent @[30rem]:size-7"
          >
            <Server className="size-3.5 @[30rem]:size-4" />
          </span>
          <p className="truncate text-[0.8125rem] font-medium text-ink @[30rem]:text-[0.9375rem]">
            CloudEdge control plane
          </p>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ok-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-ok @[30rem]:px-2.5 @[30rem]:py-1 @[30rem]:text-[0.6875rem]">
            <StatusDot tone="ok" pulse />
            Live
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 p-3.5 @[26rem]:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] @[30rem]:gap-6 @[30rem]:p-5">
          {/* ------------------------------------- deployment timeline */}
          <ol className="relative" aria-label="Deployment timeline">
            {/* Track, and the fill that travels down it */}
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[10px] top-3 w-px bg-line @[30rem]:left-3"
            />
            <span
              aria-hidden="true"
              className="absolute left-[10px] top-3 w-px bg-accent/45 transition-[height] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] @[30rem]:left-3"
              style={{ height: `calc((100% - 1.5rem) * ${index / LAST_INDEX})` }}
            />

            {STAGES.map((stage, i) => {
              const complete = i < index;
              const active = i === index;

              return (
                <li
                  key={stage.id}
                  className="relative flex items-start gap-2.5 py-[5px] @[30rem]:gap-3 @[30rem]:py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-0.5 inline-flex size-[21px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 @[30rem]:size-6 ${
                      complete
                        ? 'border-accent-border bg-accent-tint text-accent-text'
                        : active
                          ? 'border-accent bg-accent text-on-accent'
                          : 'border-line bg-canvas text-ink-faint'
                    }`}
                  >
                    {complete ? (
                      <Check className="size-3 @[30rem]:size-3.5" strokeWidth={3} />
                    ) : active ? (
                      /* Sits on the accent fill, so it takes the on-accent
                         ink rather than a status colour. */
                      <span className="ce-pulse size-1.5 rounded-full bg-on-accent @[30rem]:size-2" />
                    ) : (
                      <StatusDot tone="idle" />
                    )}
                  </span>

                  <div className="min-w-0 pt-px">
                    <p
                      className={`truncate text-[0.75rem] font-medium leading-tight transition-colors duration-500 @[30rem]:text-[0.875rem] ${
                        complete || active ? 'text-ink' : 'text-ink-faint'
                      }`}
                    >
                      {stage.title}
                    </p>
                    <p className="truncate font-mono text-[0.625rem] leading-tight text-ink-soft @[30rem]:mt-0.5 @[30rem]:text-[0.75rem]">
                      {stage.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* --------------------------------------- infrastructure side.
              At the larger size the instance block is pushed to the bottom so
              the column ends level with the timeline beside it. */}
          <div className="flex flex-col">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.09em] text-ink-faint @[30rem]:text-[0.6875rem]">
              Infrastructure
            </p>

            <ul className="mt-2 grid grid-cols-3 gap-1.5 @[30rem]:mt-2.5 @[30rem]:gap-2.5">
              {RESOURCES.map((resource, i) => (
                <li key={resource.id}>
                  <div
                    className={`flex h-full flex-col items-center gap-0.5 rounded-control border px-1 py-2 text-center transition-[border-color,background-color,color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] @[30rem]:gap-1 @[30rem]:py-3 ${
                      resourcesActive
                        ? 'border-accent-border/70 bg-accent-tint'
                        : 'border-line bg-canvas'
                    }`}
                    style={{ transitionDelay: reduced ? undefined : `${i * 180}ms` }}
                  >
                    <resource.icon
                      aria-hidden="true"
                      className={`size-3.5 transition-colors duration-500 @[30rem]:size-[1.125rem] ${
                        resourcesActive ? 'text-accent-text' : 'text-ink-faint'
                      }`}
                      style={{ transitionDelay: reduced ? undefined : `${i * 180}ms` }}
                    />
                    <span className="text-[0.625rem] font-medium leading-tight text-ink @[30rem]:text-[0.75rem]">
                      {resource.label}
                    </span>
                    <span className="font-mono text-[0.5625rem] leading-tight text-ink-soft @[30rem]:text-[0.6875rem]">
                      {resource.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            {/* The instance those planes add up to */}
            <div className="mt-3 border-t border-line pt-2.5 @[30rem]:mt-auto @[30rem]:pt-3.5">
              <div className="flex items-center gap-2">
                <StatusDot tone={running ? 'ok' : 'accent'} pulse />
                <p className="font-mono text-[0.75rem] font-medium text-ink @[30rem]:text-[0.875rem]">
                  vm-01
                </p>
                <span
                  className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[0.5625rem] font-medium transition-colors duration-300 @[30rem]:px-2 @[30rem]:text-[0.6875rem] ${
                    running ? 'bg-ok-tint text-ok' : 'bg-accent-tint text-accent-text'
                  }`}
                >
                  {running ? <Check className="size-2.5" strokeWidth={3} aria-hidden="true" /> : null}
                  {running ? 'Running' : 'Provisioning'}
                </span>
              </div>

              <div
                className="mt-2 h-1 overflow-hidden rounded-full bg-line @[30rem]:mt-3 @[30rem]:h-1.5"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Instance vm-01 — ${running ? 'running' : 'provisioning'}`}
              >
                <div
                  className={`h-full rounded-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    running ? 'bg-accent' : 'bg-accent/55'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>

              <dl className="mt-2.5 grid grid-cols-3 gap-2 @[30rem]:mt-3.5">
                <Metric label="vCPU" value="2" live={running} />
                <Metric label="Memory" value="4 GB" live={running} />
                <Metric label="Region" value="eu-west-1" live={running} />
              </dl>
            </div>
          </div>
        </div>

        {/* The one line that states what just happened */}
        <p
          aria-live="polite"
          className="flex items-center gap-1.5 border-t border-line bg-canvas-sunk/40 px-3.5 py-2 font-mono text-[0.625rem] text-ink-soft @[30rem]:gap-2 @[30rem]:px-5 @[30rem]:py-3 @[30rem]:text-[0.75rem]"
        >
          {running ? (
            <>
              <Check className="size-3 shrink-0 text-ok" strokeWidth={3} aria-hidden="true" />
              <span className="truncate text-accent-text">
                vm-01 is running · health check passed
              </span>
            </>
          ) : (
            <>
              <StatusDot tone="accent" pulse />
              <span className="truncate">{STAGES[index].detail}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Instance metrics                                                    */
/* ------------------------------------------------------------------ */

interface MetricProps {
  label: string;
  value: string;
  live: boolean;
}

function Metric({ label, value, live }: MetricProps) {
  return (
    <div className="min-w-0">
      <dt className="truncate text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-ink-faint @[30rem]:text-[0.625rem]">
        {label}
      </dt>
      <dd
        className={`truncate font-mono text-[0.625rem] font-medium leading-tight transition-colors duration-500 @[30rem]:mt-0.5 @[30rem]:text-[0.8125rem] ${
          live ? 'text-ink' : 'text-ink-faint'
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
