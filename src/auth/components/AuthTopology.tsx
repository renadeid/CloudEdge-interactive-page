import { useEffect, useState } from 'react';
import { Check, Cpu, HardDrive, MousePointer2, Network, Server, ShieldCheck } from 'lucide-react';

import StatusDot from '../../landing/components/primitives/StatusDot';
import { FanBus, VerticalLink } from '../../landing/components/primitives/FlowConnectors';
import { useReducedMotion } from '../../landing/hooks/useReducedMotion';

/**
 * The product visual beside the sign-in card.
 *
 *     you → control plane → compute · storage · network · security → vm-01
 *
 * Same construction as every other scene on the site: ordinary HTML nodes
 * joined by the shared 1px connector primitives, every colour read from a
 * theme token, so one implementation serves light and dark and the whole
 * thing reflows instead of scaling like an image.
 *
 * The loop is a slow product statement rather than decoration — a request
 * arrives, the control plane wakes, the four resource planes light in turn,
 * and the instance moves provisioning → health check → running before the
 * cycle rests and repeats. Under prefers-reduced-motion no timer is ever
 * armed and the scene is held at its finished, running state.
 */

interface SceneStep {
  id: string;
  duration: number;
}

const SCENE: readonly SceneStep[] = [
  { id: 'request', duration: 1100 },
  { id: 'control', duration: 1500 },
  { id: 'provision', duration: 3600 },
  { id: 'check', duration: 2100 },
  { id: 'running', duration: 4600 },
];

const RUNNING_INDEX = SCENE.length - 1;

/** The four phases named on the rail across the top of the panel. */
const PHASES = ['User request', 'Control plane', 'Provision', 'Running'] as const;

/** Scene step → phase on the rail. Provisioning and health check share one. */
const PHASE_OF_STEP = [0, 1, 2, 2, 3];

const RESOURCES = [
  { id: 'compute', label: 'Compute', icon: Cpu, detail: '2 vCPU' },
  { id: 'storage', label: 'Storage', icon: HardDrive, detail: '80 GB' },
  { id: 'network', label: 'Network', icon: Network, detail: 'VPC' },
  { id: 'security', label: 'Security', icon: ShieldCheck, detail: 'TLS 1.3' },
] as const;

/** Instance state, progress and tone for each step of the loop. */
const VM_STATE = [
  { label: 'Queued', progress: 0, tone: 'idle' },
  { label: 'Scheduling', progress: 14, tone: 'info' },
  { label: 'Provisioning', progress: 66, tone: 'accent' },
  { label: 'Health check', progress: 92, tone: 'info' },
  { label: 'Running', progress: 100, tone: 'ok' },
] as const;

const TONE_CHIP = {
  idle: 'bg-canvas-sunk text-ink-soft',
  info: 'bg-info-tint text-info',
  accent: 'bg-accent-tint text-accent-text',
  ok: 'bg-ok-tint text-ok',
} as const;

interface AuthTopologyProps {
  /** `compact` drops the resource planes — the small-screen density. */
  variant?: 'full' | 'compact';
  className?: string;
}

export default function AuthTopology({ variant = 'full', className = '' }: AuthTopologyProps) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  // One timer, re-armed per step, so the loop can neither drift nor stack up.
  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(
      () => setStep((prev) => (prev + 1) % SCENE.length),
      SCENE[step].duration,
    );
    return () => window.clearTimeout(timer);
  }, [step, reduced]);

  // Reduced motion shows the outcome rather than the journey to it.
  const index = reduced ? RUNNING_INDEX : step;
  const planeActive = index >= 1;
  const resourcesActive = index >= 2;
  const running = index === RUNNING_INDEX;
  const vm = VM_STATE[index];
  const phase = PHASE_OF_STEP[index];

  return (
    <div className={`group relative ${className}`}>
      {/* The one ambient wash behind the panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(58%_52%_at_50%_16%,var(--color-accent-tint),transparent_72%)]"
      />

      <div className="overflow-hidden rounded-card border border-line bg-surface shadow-panel transition-shadow duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:shadow-raised">
        {/* Console chrome */}
        <div className="flex items-center gap-2.5 border-b border-line bg-canvas-sunk/50 px-4 py-3">
          <span aria-hidden="true" className="flex shrink-0 gap-1.5">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
          </span>

          <p className="min-w-0 truncate font-mono text-[0.6875rem] text-ink-soft">
            console.cloudedge.com/eu-west-1/topology
          </p>

          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ok-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-ok">
            <StatusDot tone="ok" pulse />
            live
          </span>
        </div>

        {/* Phase rail — the sentence the animation is spelling out */}
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 border-b border-line px-3 py-2.5">
          {PHASES.map((name, i) => (
            <li key={name} className="flex items-center gap-1.5">
              {i > 0 ? (
                <span
                  aria-hidden="true"
                  className={`h-px w-3 transition-colors duration-500 sm:w-4 ${
                    i <= phase ? 'bg-accent/60' : 'bg-line-strong'
                  }`}
                />
              ) : null}

              <span
                aria-current={i === phase ? 'step' : undefined}
                className={`rounded-pill px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.06em] transition-colors duration-500 ${
                  i === phase
                    ? 'bg-accent-tint text-accent-text'
                    : i < phase
                      ? 'text-ink-soft'
                      : 'text-ink-faint'
                }`}
              >
                {name}
              </span>
            </li>
          ))}
        </ol>

        <div className="px-4 py-4 sm:px-5">
          {/* --------------------------------------------- request */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-canvas px-2.5 py-1 font-mono text-[0.6875rem] text-ink-soft">
              <MousePointer2 className="size-3 text-accent-text" aria-hidden="true" />
              POST /v2/instances
            </span>
          </div>

          <VerticalLink height={22} active flowing={!reduced} />

          {/* --------------------------------------- control plane */}
          <div
            className={`rounded-control border px-3.5 py-3 transition-[border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              planeActive
                ? 'border-accent-border bg-accent-tint shadow-hairline'
                : 'border-line bg-canvas'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
                  planeActive ? 'bg-accent text-on-accent' : 'bg-canvas-sunk text-ink-faint'
                }`}
              >
                <Server className="size-3.5" />
              </span>

              <div className="min-w-0">
                <p className="text-[0.8125rem] font-semibold text-ink">CloudEdge control plane</p>
                <p className="mt-0.5 font-mono text-[0.625rem] text-ink-soft">
                  region eu-west-1 · api/v2
                </p>
              </div>

              <span
                className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.625rem] font-medium transition-colors duration-500 ${
                  planeActive ? 'bg-accent text-on-accent' : 'bg-canvas-sunk text-ink-faint'
                }`}
              >
                {planeActive ? 'active' : 'idle'}
              </span>
            </div>
          </div>

          {/* ------------------------------- resource planes */}
          {variant === 'full' ? (
            <>
              <FanBus columns={4} direction="down" active={resourcesActive} flowing={!reduced} />

              <ul className="grid grid-cols-4 gap-2">
                {RESOURCES.map((resource, i) => (
                  <li key={resource.id}>
                    <div
                      className={`flex h-full flex-col items-center gap-1 rounded-control border px-1.5 py-2.5 text-center transition-[border-color,background-color,color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        resourcesActive
                          ? 'border-accent-border/70 bg-accent-tint'
                          : 'border-line bg-canvas'
                      }`}
                      style={{ transitionDelay: reduced ? undefined : `${i * 200}ms` }}
                    >
                      <resource.icon
                        aria-hidden="true"
                        className={`size-4 transition-colors duration-500 ${
                          resourcesActive ? 'text-accent-text' : 'text-ink-faint'
                        }`}
                        style={{ transitionDelay: reduced ? undefined : `${i * 200}ms` }}
                      />
                      <span className="text-[0.6875rem] font-medium text-ink">{resource.label}</span>
                      <span className="font-mono text-[0.625rem] text-ink-soft">
                        {resource.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <FanBus columns={4} direction="up" active={resourcesActive} flowing={!reduced} />
            </>
          ) : (
            <VerticalLink height={22} active={planeActive} flowing={!reduced} />
          )}

          {/* ------------------------------------------------ vm */}
          <div
            className={`relative rounded-control border bg-surface px-3.5 py-3 transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              running ? 'border-accent-border shadow-hairline' : 'border-line'
            }`}
          >
            {/* One soft ring the moment the instance turns healthy */}
            {running ? (
              <span
                aria-hidden="true"
                className="ce-halo pointer-events-none absolute inset-0 rounded-control ring-1 ring-accent"
              />
            ) : null}

            <div className="flex items-center gap-2.5">
              <StatusDot tone={running ? 'ok' : 'idle'} pulse={running} />
              <p className="font-mono text-[0.8125rem] font-medium text-ink">vm-01</p>

              <span
                className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[0.625rem] font-medium transition-colors duration-300 ${
                  TONE_CHIP[vm.tone]
                }`}
              >
                {running ? <Check className="size-2.5" strokeWidth={3} aria-hidden="true" /> : null}
                {vm.label}
              </span>
            </div>

            <div
              className="mt-2.5 h-1 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuenow={vm.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Instance vm-01 — ${vm.label}`}
            >
              <div
                className={`h-full rounded-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  running ? 'bg-accent' : 'bg-accent/55'
                }`}
                style={{ width: `${vm.progress}%` }}
              />
            </div>

            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5">
              <Metric label="vCPU" value="2" live={running} />
              <Metric label="Memory" value="4 GB" live={running} />
              <Metric label="Status" value={vm.label} live={running} />
            </dl>
          </div>

          {/* The one line that says what just happened */}
          <p aria-live="polite" className="mt-3.5 text-center font-mono text-[0.6875rem] text-ink-soft">
            {running ? (
              <span className="text-accent-text">vm-01 healthy · serving traffic in eu-west-1</span>
            ) : (
              `${vm.label.toLowerCase()} · vm-01 …`
            )}
          </p>
        </div>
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
      <dt className="truncate text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-ink-faint">
        {label}
      </dt>
      <dd
        className={`mt-0.5 truncate font-mono text-[0.6875rem] font-medium transition-colors duration-500 ${
          live ? 'text-ink' : 'text-ink-faint'
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
