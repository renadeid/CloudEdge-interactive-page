import { useId, useState } from 'react';
import {
  Activity,
  ExternalLink,
  Gauge,
  LayoutDashboard,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Square,
  TerminalSquare,
} from 'lucide-react';

import ConfirmDialog from './ConfirmDialog';
import SimulatedTerminal from './SimulatedTerminal';
import VmActivityLog from './VmActivityLog';
import VmMetrics from './VmMetrics';
import VmOverview from './VmOverview';
import StatusDot from '../primitives/StatusDot';
import CtaButton from '../primitives/CtaButton';
import { CONSOLE_ROUTE } from '../../../lib/routes';
import type { DemoPhase, VmDemo } from '../../hooks/useVmDemo';

type TabId = 'overview' | 'terminal' | 'metrics' | 'activity';

const TABS: { id: TabId; label: string; icon: typeof Activity }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'terminal', label: 'Terminal', icon: TerminalSquare },
  { id: 'metrics', label: 'Metrics', icon: Gauge },
  { id: 'activity', label: 'Activity', icon: Activity },
];

const STATUS_LABEL: Partial<Record<DemoPhase, string>> = {
  running: 'Running',
  stopping: 'Stopping',
  stopped: 'Stopped',
  starting: 'Starting',
  restarting: 'Restarting',
  rebuilding: 'Rebuilding',
};

const formatUptime = (seconds: number) => {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
};

interface VmSuccessPanelProps {
  demo: VmDemo;
}

export default function VmSuccessPanel({ demo }: VmSuccessPanelProps) {
  const [tab, setTab] = useState<TabId>('overview');
  const [confirmRebuild, setConfirmRebuild] = useState(false);
  const baseId = useId();

  const { phase, config, region, os, cpu, ramGb, instance, metrics, uptime, activity, isWindows } = demo;
  if (!instance) return null;

  const running = phase === 'running';
  const busy = phase === 'stopping' || phase === 'starting' || phase === 'restarting';
  const stopped = phase === 'stopped';
  const statusLabel = STATUS_LABEL[phase] ?? 'Running';

  // The six facts that answer "what did I just get?" without a tab change.
  const headerStats = [
    { label: 'Public IP', value: instance.publicIp ?? 'Not assigned' },
    { label: 'Private IP', value: instance.privateIp },
    { label: 'vCPU', value: String(cpu) },
    { label: 'Memory', value: `${ramGb} GB` },
    {
      label: 'Storage',
      value: `${config.diskGb} GB ${config.storageType === 'nvme' ? 'NVMe' : 'SSD'}`,
    },
    { label: 'Uptime', value: running ? formatUptime(uptime) : '—' },
  ];

  const terminalCtx = {
    hostname: instance.hostname,
    instanceName: config.name,
    privateIp: instance.privateIp,
    publicIp: instance.publicIp,
    osBanner: os.banner,
    osKernel: os.kernel,
    region: region.id,
    cpu,
    ramGb,
    diskGb: config.diskGb,
    usedDiskGb: metrics?.diskGb ?? 9.4,
    usedRamGb: metrics?.memGb ?? 1.1,
  };

  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-panel">
      {/* Status header */}
      <div className="border-b border-line px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.6875rem] font-medium ${
                  running
                    ? 'bg-ok-tint text-ok'
                    : stopped
                      ? 'bg-canvas-sunk text-ink-soft'
                      : 'bg-accent-tint text-accent-text'
                }`}
              >
                <StatusDot tone={running ? 'ok' : stopped ? 'idle' : 'accent'} pulse={running || busy} />
                {statusLabel}
              </span>
              <span className="font-mono text-[0.6875rem] text-ink-faint">{region.id}</span>
            </div>

            <h3 className="mt-3 text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">
              {running ? 'Your CloudEdge VM is running' : `Instance ${statusLabel.toLowerCase()}`}
            </h3>
            <p className="mt-1.5 font-mono text-[0.8125rem] text-ink-soft">{config.name}</p>
          </div>

          <p className="rounded-control bg-ok-tint px-3 py-2 text-[0.8125rem] text-ok">
            You have completed the same core flow used in a real cloud platform.
          </p>
        </div>

        {/* Announce every state change once */}
        <p aria-live="polite" className="sr-only">
          Instance {config.name} is {statusLabel}.
        </p>

        {/* One grouped strip rather than six separate boxes. The 1px rules
            are the grid's own gap, so they stay exact at 2, 3 and 6 columns
            without any per-cell border bookkeeping. */}
        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-control border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {headerStats.map((stat) => (
            <div key={stat.label} className="bg-canvas px-3.5 py-3">
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-faint">
                {stat.label}
              </dt>
              <dd className="mt-1 truncate font-mono text-[0.8125rem] font-medium text-ink tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Console tabs */}
      <div role="tablist" aria-label="Instance console" className="flex gap-1 border-b border-line px-2 pt-2">
        {TABS.map((item) => {
          const selected = tab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                event.preventDefault();
                const i = TABS.findIndex((t) => t.id === tab);
                const nextIndex =
                  event.key === 'ArrowRight' ? (i + 1) % TABS.length : (i - 1 + TABS.length) % TABS.length;
                setTab(TABS[nextIndex].id);
                document.getElementById(`${baseId}-tab-${TABS[nextIndex].id}`)?.focus();
              }}
              className={`inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-t-lg border-b-2 px-2 text-[0.75rem] font-medium transition-colors duration-200 sm:flex-none sm:px-4 sm:text-[0.8125rem] ${
                selected
                  ? 'border-accent bg-accent-tint text-accent-text'
                  : 'border-transparent text-ink-soft hover:bg-canvas-sunk hover:text-ink'
              }`}
            >
              <Icon className="hidden size-3.5 shrink-0 sm:block" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${tab}`}
        aria-labelledby={`${baseId}-tab-${tab}`}
        className="ce-swap p-5 sm:p-6"
        key={tab}
      >
        {tab === 'overview' ? (
          <VmOverview demo={demo} statusLabel={statusLabel} running={running} />
        ) : null}

        {tab === 'terminal' ? (
          <SimulatedTerminal
            /* A new OS or instance name is a new session, not a mutation. */
            key={`${isWindows ? 'windows' : 'linux'}-${config.name}`}
            ctx={terminalCtx}
            family={isWindows ? 'windows' : 'linux'}
            enabled={running}
          />
        ) : null}

        {tab === 'metrics' && metrics ? (
          <VmMetrics metrics={metrics} ramGb={ramGb} diskGb={config.diskGb} live={running} />
        ) : null}

        {tab === 'activity' ? <VmActivityLog entries={activity} /> : null}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4 sm:px-6">
        {running || busy ? (
          <button
            type="button"
            onClick={demo.stopVm}
            disabled={busy}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas disabled:opacity-45 sm:flex-none"
          >
            <Square className="size-4" aria-hidden="true" />
            Stop VM
          </button>
        ) : (
          <button
            type="button"
            onClick={demo.startVm}
            disabled={busy}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-on-accent transition-colors duration-200 hover:bg-accent-strong disabled:opacity-45 sm:flex-none"
          >
            <Play className="size-4" aria-hidden="true" />
            Start VM
          </button>
        )}

        <button
          type="button"
          onClick={demo.restartVm}
          disabled={!running}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas disabled:opacity-45 sm:flex-none"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Restart VM
        </button>

        <button
          type="button"
          onClick={() => setConfirmRebuild(true)}
          disabled={busy}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas disabled:opacity-45 sm:flex-none"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Rebuild Demo
        </button>

        <button
          type="button"
          onClick={demo.createAnother}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas sm:flex-none"
        >
          <Plus className="size-4" aria-hidden="true" />
          Create Another VM
        </button>

        <CtaButton to={CONSOLE_ROUTE} variant="secondary" className="flex-1 sm:flex-none">
          Open Full Console
          <ExternalLink className="size-4" aria-hidden="true" />
        </CtaButton>
      </div>

      <ConfirmDialog
        open={confirmRebuild}
        title="Rebuild the demo instance?"
        description="The simulated instance is released and provisioned again from your current configuration. Nothing outside this page is affected."
        confirmLabel="Rebuild"
        onConfirm={() => {
          setConfirmRebuild(false);
          demo.rebuild();
        }}
        onCancel={() => setConfirmRebuild(false)}
      />
    </div>
  );
}
