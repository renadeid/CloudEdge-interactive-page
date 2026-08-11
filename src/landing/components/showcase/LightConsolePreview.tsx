import type { CSSProperties, ReactNode } from 'react';
import {
  AppWindow,
  Bell,
  Clock,
  Database,
  Layers,
  LayoutDashboard,
  Network,
  Search,
  Settings,
  ShieldCheck,
} from 'lucide-react';

import type { ProductId } from '../../data/products';

/**
 * A light-theme replica of the CloudEdge Console, built from DOM.
 *
 * The product captures are dark PNGs; no amount of CSS makes their pixels
 * light, so light mode renders this instead of the screenshot. Dark mode
 * keeps the real captures — this component is never mounted there.
 *
 * Everything is sized in `cqw` against a container query, so one component
 * serves both the large preview and the 5 thumbnails: the whole console
 * scales with its box exactly the way a scaled screenshot would, with no
 * JS measurement and no second set of styles.
 *
 * Colours are the light-console palette and are intentionally literal
 * rather than themed — this tree only ever renders under `data-theme=light`.
 */

const PAGE = '#F8FAFC';
const SIDEBAR = '#F1F5F9';
const SURFACE = '#FFFFFF';
const SUNK = '#F8FAFC';
const BORDER = '#E2E8F0';
const INK = '#0F172A';
const SOFT = '#64748B';
const MUTED = '#94A3B8';

interface NavItem {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  /** Which product this row is the active one for. */
  owns?: ProductId;
}

const NAV: readonly (NavItem | { section: string })[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, owns: 'dashboard' },
  { id: 'applications', label: 'Applications', icon: AppWindow },
  { id: 'groups', label: 'Groups', icon: Layers },
  { id: 'services', label: 'Services', icon: Settings },
  { section: 'Security' },
  { id: 'security-hub', label: 'Security Hub', icon: ShieldCheck, owns: 'security-hub' },
  { id: 'gateway-firewall', label: 'Gateway Firewall', icon: Network, owns: 'gateway-firewall' },
  { section: 'Operations' },
  { id: 'scheduled-tasks', label: 'Scheduled Tasks', icon: Clock, owns: 'scheduled-tasks' },
  { id: 'backup', label: 'Backup', icon: Database, owns: 'backup' },
];

interface LightConsolePreviewProps {
  type: ProductId;
  /** Thumbnail density — drops the finest detail so it stays crisp. */
  compact?: boolean;
  className?: string;
}

export default function LightConsolePreview({
  type,
  compact = false,
  className = '',
}: LightConsolePreviewProps) {
  return (
    <div
      role="img"
      aria-label={`CloudEdge Console ${LABELS[type]} screen`}
      className={`relative size-full overflow-hidden ${className}`}
      style={{ containerType: 'inline-size', background: PAGE, color: INK }}
    >
      {/* ------------------------------------------------ top bar */}
      <div
        className="flex h-[6.6cqw] items-center gap-[1.6cqw] px-[1.8cqw]"
        style={{ background: SURFACE, borderBottom: `0.08cqw solid ${BORDER}` }}
      >
        <div className="flex shrink-0 items-center gap-[0.7cqw]">
          <span
            className="block size-[2.4cqw] rounded-[0.7cqw]"
            style={{ background: 'var(--color-accent)' }}
          />
          <span className="text-[1.55cqw] font-semibold tracking-[-0.01em]">CloudEdge</span>
        </div>

        <div
          className="flex h-[3cqw] min-w-0 flex-1 items-center gap-[0.7cqw] rounded-[0.8cqw] px-[1cqw]"
          style={{ background: SUNK, border: `0.08cqw solid ${BORDER}` }}
        >
          <Search className="size-[1.3cqw] shrink-0" style={{ color: MUTED }} />
          <span className="text-[1.25cqw]" style={{ color: MUTED }}>
            Search…
          </span>
        </div>

        {!compact ? (
          <div className="flex shrink-0 items-center gap-[1.2cqw]">
            <span className="text-[1.25cqw] font-medium" style={{ color: SOFT }}>
              Worldposta
            </span>
            <Bell className="size-[1.4cqw]" style={{ color: MUTED }} />
            <span className="flex items-center gap-[0.6cqw]">
              <span className="block size-[2cqw] rounded-full" style={{ background: BORDER }} />
              <span className="text-[1.25cqw] font-medium">Hello, Admin</span>
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex h-[calc(100%-6.6cqw)]">
        {/* ---------------------------------------------- sidebar */}
        <aside
          className="w-[19.5%] shrink-0 py-[1.2cqw]"
          style={{ background: SIDEBAR, borderRight: `0.08cqw solid ${BORDER}` }}
        >
          {NAV.map((entry) => {
            if ('section' in entry) {
              return (
                <p
                  key={entry.section}
                  className="px-[1.4cqw] pb-[0.5cqw] pt-[1.4cqw] text-[0.95cqw] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: MUTED }}
                >
                  {entry.section}
                </p>
              );
            }

            const active = entry.owns === type;
            const Icon = entry.icon;

            return (
              <div
                key={entry.id}
                className="mx-[0.7cqw] flex items-center gap-[0.9cqw] rounded-[0.7cqw] px-[0.9cqw] py-[0.65cqw]"
                style={
                  active
                    ? { background: 'var(--color-accent)', color: 'var(--color-on-accent)' }
                    : { color: SOFT }
                }
              >
                <Icon className="size-[1.35cqw] shrink-0" />
                <span
                  className="truncate text-[1.2cqw]"
                  style={{ fontWeight: active ? 600 : 500 }}
                >
                  {entry.label}
                </span>
              </div>
            );
          })}
        </aside>

        {/* ---------------------------------------------- content */}
        <main
          className="min-w-0 flex-1 overflow-hidden p-[1.9cqw]"
          style={{ background: SURFACE }}
        >
          {type === 'dashboard' ? <DashboardScreen compact={compact} /> : null}
          {type === 'security-hub' ? <SecurityScreen compact={compact} /> : null}
          {type === 'gateway-firewall' ? <FirewallScreen compact={compact} /> : null}
          {type === 'scheduled-tasks' ? <TasksScreen compact={compact} /> : null}
          {type === 'backup' ? <BackupScreen compact={compact} /> : null}
        </main>
      </div>
    </div>
  );
}

const LABELS: Record<ProductId, string> = {
  dashboard: 'dashboard',
  'security-hub': 'Security Hub',
  'gateway-firewall': 'Gateway Firewall',
  'scheduled-tasks': 'Scheduled Tasks',
  backup: 'Backup Jobs',
};

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function Crumbs({ trail, compact }: { trail: string[]; compact: boolean }) {
  if (compact) return null;
  return (
    <p className="mb-[1.2cqw] flex items-center gap-[0.5cqw] text-[1.1cqw]" style={{ color: MUTED }}>
      {trail.map((step, i) => (
        <span key={step} className="flex items-center gap-[0.5cqw]">
          {i > 0 ? <span>›</span> : null}
          <span style={i === trail.length - 1 ? { color: INK, fontWeight: 600 } : undefined}>
            {step}
          </span>
        </span>
      ))}
    </p>
  );
}

function ScreenTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-[1.5cqw] flex items-start justify-between gap-[1.5cqw]">
      <div className="min-w-0">
        <h4 className="text-[2.3cqw] font-bold tracking-[-0.02em]">{title}</h4>
        {subtitle ? (
          <p className="mt-[0.35cqw] text-[1.2cqw]" style={{ color: SOFT }}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 gap-[0.8cqw]">{action}</div> : null}
    </div>
  );
}

function GreenButton({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center rounded-[0.7cqw] px-[1.1cqw] py-[0.65cqw] text-[1.15cqw] font-semibold"
      style={{ background: 'var(--color-accent)', color: 'var(--color-on-accent)' }}
    >
      {children}
    </span>
  );
}

function GhostButton({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center rounded-[0.7cqw] px-[1.1cqw] py-[0.65cqw] text-[1.15cqw] font-medium"
      style={{ background: SURFACE, border: `0.08cqw solid ${BORDER}`, color: SOFT }}
    >
      {children}
    </span>
  );
}

function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      className="min-w-0 rounded-[0.9cqw] p-[1.1cqw]"
      style={{ background: SURFACE, border: `0.08cqw solid ${BORDER}`, ...style }}
    >
      {children}
    </div>
  );
}

function StatCard({
  label,
  value,
  unit,
  bar,
  foot,
  barColor = 'var(--color-accent)',
}: {
  label: string;
  value: string;
  unit?: string;
  bar?: number;
  foot?: string;
  barColor?: string;
}) {
  return (
    <Card style={{ background: SUNK }}>
      <p
        className="truncate text-[0.95cqw] font-semibold uppercase tracking-[0.08em]"
        style={{ color: SOFT }}
      >
        {label}
      </p>
      <p className="mt-[0.5cqw] text-[2.5cqw] font-bold leading-none tracking-[-0.02em]">
        {value}
        {unit ? (
          <span className="text-[1.1cqw] font-medium" style={{ color: SOFT }}>
            {' '}
            {unit}
          </span>
        ) : null}
      </p>
      {bar !== undefined ? (
        <span
          className="mt-[0.8cqw] block h-[0.55cqw] w-full overflow-hidden rounded-full"
          style={{ background: BORDER }}
        >
          <span
            className="block h-full rounded-full"
            style={{ width: `${bar}%`, background: barColor }}
          />
        </span>
      ) : null}
      {foot ? (
        <p className="mt-[0.55cqw] text-[0.95cqw] font-medium" style={{ color: SOFT }}>
          {foot}
        </p>
      ) : null}
    </Card>
  );
}

function Badge({ tone, children }: { tone: 'ok' | 'bad' | 'info' | 'idle'; children: ReactNode }) {
  const tones = {
    ok: { background: '#EAFAF1', color: '#147047' },
    bad: { background: '#FDEFEE', color: '#B93B31' },
    info: { background: '#EEF3FD', color: '#2563C9' },
    idle: { background: SUNK, color: SOFT },
  } as const;

  return (
    <span
      className="inline-flex items-center rounded-full px-[0.7cqw] py-[0.25cqw] text-[0.95cqw] font-semibold"
      style={tones[tone]}
    >
      {children}
    </span>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className="relative block h-[1.5cqw] w-[2.8cqw] rounded-full"
      style={{ background: on ? 'var(--color-accent)' : BORDER }}
    >
      <span
        className="absolute top-[0.2cqw] block size-[1.1cqw] rounded-full"
        style={{ background: SURFACE, left: on ? 'calc(100% - 1.3cqw)' : '0.2cqw' }}
      />
    </span>
  );
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[0.9cqw]" style={{ border: `0.08cqw solid ${BORDER}` }}>
      <div
        className="grid items-center gap-[1cqw] px-[1.1cqw] py-[0.7cqw]"
        style={{
          background: SUNK,
          borderBottom: `0.08cqw solid ${BORDER}`,
          gridTemplateColumns: `2fr repeat(${head.length - 1}, 1fr)`,
        }}
      >
        {head.map((cell) => (
          <span
            key={cell}
            className="truncate text-[0.9cqw] font-semibold uppercase tracking-[0.07em]"
            style={{ color: MUTED }}
          >
            {cell}
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}

function Row({ cells, columns }: { cells: ReactNode[]; columns: number }) {
  return (
    <div
      className="grid items-center gap-[1cqw] px-[1.1cqw] py-[0.85cqw]"
      style={{
        borderTop: `0.08cqw solid ${BORDER}`,
        gridTemplateColumns: `2fr repeat(${columns - 1}, 1fr)`,
        background: SURFACE,
      }}
    >
      {cells.map((cell, i) => (
        <span key={i} className="truncate text-[1.1cqw]" style={{ color: i === 0 ? INK : SOFT }}>
          {cell}
        </span>
      ))}
    </div>
  );
}

function Donut({ value, caption }: { value: number; caption: string }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 100 100" className="size-[9cqw]">
        <circle cx="50" cy="50" r={r} fill="none" stroke={BORDER} strokeWidth="11" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
          transform="rotate(-90 50 50)"
        />
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="24"
          fontWeight="700"
          fill={INK}
        >
          {value}%
        </text>
      </svg>
      <p className="mt-[0.4cqw] text-[1cqw]" style={{ color: SOFT }}>
        {caption}
      </p>
    </div>
  );
}

function UsageRow({ name, cpu, mem, disk }: { name: string; cpu: number; mem: number; disk: number }) {
  const bars = [
    { label: 'CPU', value: cpu, color: '#F59E0B' },
    { label: 'MEM', value: mem, color: '#3B82F6' },
    { label: 'DISK', value: disk, color: 'var(--color-accent)' },
  ];

  return (
    <div className="mt-[0.9cqw]">
      <div className="flex items-center gap-[0.6cqw]">
        <span className="block size-[0.7cqw] rounded-full" style={{ background: 'var(--color-accent)' }} />
        <span className="truncate text-[1.15cqw] font-semibold">{name}</span>
      </div>
      {bars.map((bar) => (
        <div key={bar.label} className="mt-[0.4cqw] flex items-center gap-[0.7cqw]">
          <span className="w-[3.2cqw] shrink-0 text-[0.9cqw]" style={{ color: MUTED }}>
            {bar.label}
          </span>
          <span
            className="block h-[0.5cqw] flex-1 overflow-hidden rounded-full"
            style={{ background: BORDER }}
          >
            <span
              className="block h-full rounded-full"
              style={{ width: `${bar.value}%`, background: bar.color }}
            />
          </span>
          <span className="w-[2.4cqw] shrink-0 text-right text-[0.9cqw]" style={{ color: SOFT }}>
            {bar.value}%
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Screens                                                             */
/* ------------------------------------------------------------------ */

function DashboardScreen({ compact }: { compact: boolean }) {
  return (
    <>
      <ScreenTitle
        title="CloudEdge Console"
        action={
          compact ? null : (
            <>
              <GreenButton>+ Create VM</GreenButton>
              <GhostButton>Custom Dashboard</GhostButton>
            </>
          )
        }
      />

      <div className="grid grid-cols-4 gap-[1cqw]">
        <StatCard label="CPU cores" value="45" unit="/ 64" bar={70} foot="70% utilized" barColor="#F59E0B" />
        <StatCard label="Memory" value="182" unit="/ 256 GB" bar={71} foot="71% utilized" barColor="#3B82F6" />
        <StatCard label="Storage" value="1456" unit="/ 2048" bar={71} foot="71% utilized" />
        <StatCard label="Active VMs" value="12" unit="/ 18" bar={67} foot="Uptime 99.8%" />
      </div>

      <div className="mt-[1.2cqw] grid grid-cols-[1.9fr_1fr] gap-[1cqw]">
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[1.3cqw] font-semibold">Top VMs by Resource Usage</p>
            <span className="text-[1cqw] font-medium" style={{ color: 'var(--color-accent-text)' }}>
              View All VMs
            </span>
          </div>
          <UsageRow name="k8s-worker-node-a" cpu={74} mem={94} disk={61} />
          {!compact ? <UsageRow name="prod-web-server-01" cpu={83} mem={70} disk={48} /> : null}
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[1.3cqw] font-semibold">Security Score</p>
            <Badge tone="ok">ACTIVE</Badge>
          </div>
          <div className="mt-[0.6cqw]">
            <Donut value={87} caption="Active threats: 2" />
          </div>
        </Card>
      </div>
    </>
  );
}

function SecurityScreen({ compact }: { compact: boolean }) {
  return (
    <>
      <Crumbs trail={['Home', 'Security Hub']} compact={compact} />

      <ScreenTitle
        title="Security Hub"
        subtitle="Centralized security monitoring and management."
        action={compact ? null : <GreenButton>Security Hub Enabled</GreenButton>}
      />

      {!compact ? (
        <div
          className="mb-[1.2cqw] flex gap-[1.6cqw]"
          style={{ borderBottom: `0.08cqw solid ${BORDER}` }}
        >
          {['Overview', 'Event Logs', 'Signatures', 'Settings'].map((tab, i) => (
            <span
              key={tab}
              className="pb-[0.6cqw] text-[1.15cqw]"
              style={
                i === 0
                  ? {
                      color: 'var(--color-accent-text)',
                      fontWeight: 600,
                      boxShadow: `inset 0 -0.2cqw 0 var(--color-accent)`,
                    }
                  : { color: SOFT }
              }
            >
              {tab}
            </span>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-4 gap-[1cqw]">
        <StatCard label="Threats blocked (24h)" value="1,428" />
        <StatCard label="Signatures active" value="12,540" />
        <StatCard label="Critical alerts" value="12" />
        <StatCard label="Security policies" value="8" />
      </div>

      <div className="mt-[1.2cqw] grid grid-cols-[1.9fr_1fr] gap-[1cqw]">
        <Card>
          <p className="text-[1.3cqw] font-semibold">Threats Over Time (7d)</p>
          <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="mt-[0.8cqw] h-[7cqw] w-full">
            <defs>
              <linearGradient id="ce-threat-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 40, 60].map((y) => (
              <line key={y} x1="0" y1={y} x2="300" y2={y} stroke={BORDER} strokeWidth="1" />
            ))}
            <path
              d="M0 62 L50 54 L100 58 L150 38 L200 44 L250 22 L300 14 L300 80 L0 80 Z"
              fill="url(#ce-threat-fill)"
            />
            <polyline
              points="0,62 50,54 100,58 150,38 200,44 250,22 300,14"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Card>

        <Card>
          <p className="text-[1.3cqw] font-semibold">Threats by Severity</p>
          <div className="mt-[0.6cqw] flex items-center gap-[0.9cqw]">
            <svg viewBox="0 0 100 100" className="size-[6.6cqw] shrink-0">
              {[
                { color: 'var(--color-accent)', len: 45, off: 0 },
                { color: '#3B82F6', len: 28, off: 45 },
                { color: '#F59E0B', len: 17, off: 73 },
                { color: '#B93B31', len: 10, off: 90 },
              ].map((seg) => (
                <circle
                  key={seg.color}
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="13"
                  strokeDasharray={`${(seg.len / 100) * 2 * Math.PI * 38} ${2 * Math.PI * 38}`}
                  strokeDashoffset={`${-(seg.off / 100) * 2 * Math.PI * 38}`}
                  transform="rotate(-90 50 50)"
                />
              ))}
            </svg>
            {!compact ? (
              <div className="min-w-0">
                {[
                  { label: 'Low', color: 'var(--color-accent)' },
                  { label: 'Medium', color: '#3B82F6' },
                  { label: 'High', color: '#F59E0B' },
                  { label: 'Critical', color: '#B93B31' },
                ].map((item) => (
                  <p key={item.label} className="flex items-center gap-[0.5cqw] text-[1cqw]" style={{ color: SOFT }}>
                    <span className="block size-[0.7cqw] rounded-full" style={{ background: item.color }} />
                    {item.label}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        </Card>
      </div>
    </>
  );
}

function FirewallScreen({ compact }: { compact: boolean }) {
  const head = compact
    ? ['Name', 'Applied to', 'Service', 'Action']
    : ['Name', 'Source', 'Destination', 'Applied to', 'Service', 'Action'];

  const rows: { name: string; src: string; dst: string; to: string; svc: string; action: ReactNode }[] = [
    { name: 'Drop Invalid States', src: 'Any', dst: 'Any', to: 'Tier1-Gate…', svc: 'Any', action: <Badge tone="bad">DROP</Badge> },
    { name: 'Allow Web Inbound', src: 'Any', dst: 'Web-VIP', to: 'Tier1-Gate…', svc: 'HTTPS', action: <Badge tone="ok">ALLOW</Badge> },
    { name: 'Allow App to DB Outbound', src: 'App-Subnet', dst: 'DB-Subnet…', to: 'Tier1-Gate…', svc: 'MySQL', action: <Badge tone="ok">ALLOW</Badge> },
    { name: 'Deny All Other Outbound', src: 'Any', dst: 'Any', to: 'Tier1-Gate…', svc: 'Any', action: <Badge tone="bad">DROP</Badge> },
  ];

  return (
    <>
      <Crumbs trail={['Home', 'Gateway Firewall']} compact={compact} />
      <ScreenTitle
        title="Gateway Firewall"
        subtitle={compact ? undefined : 'Policies applied to the Tier-1 gateway.'}
        action={compact ? null : <GreenButton>+ Add Policy</GreenButton>}
      />

      <div className="mb-[0.9cqw] flex items-center gap-[0.8cqw]">
        <span className="text-[1.2cqw] font-semibold">Default Tier1 Rules</span>
        <Badge tone="idle">3 Rules</Badge>
        <Badge tone="ok">Success</Badge>
      </div>

      <Table head={head}>
        {rows.map((row) => (
          <Row
            key={row.name}
            columns={head.length}
            cells={
              compact
                ? [row.name, row.to, row.svc, row.action]
                : [row.name, row.src, row.dst, row.to, row.svc, row.action]
            }
          />
        ))}
      </Table>
    </>
  );
}

function TasksScreen({ compact }: { compact: boolean }) {
  const head = compact
    ? ['Action / Group', 'Object', 'Time']
    : ['Action / Group', 'Recurring', 'Object', 'Type', 'Recurring time'];

  return (
    <>
      <ScreenTitle
        title="Scheduled Tasks"
        subtitle={compact ? undefined : 'Automate routine operations by scheduling tasks to run at specific times.'}
        action={compact ? null : <GreenButton>+ Create Task</GreenButton>}
      />

      <div className="mb-[0.9cqw] flex items-center gap-[0.8cqw]">
        <Toggle on />
        <span className="text-[1.2cqw] font-semibold">Nightly Operations</span>
        <Badge tone="idle">2 Tasks</Badge>
      </div>

      <Table head={head}>
        <Row
          columns={head.length}
          cells={
            compact
              ? ['Stop VM', 'All Dev VMs', '02:00 UTC']
              : ['Stop VM', 'Yes', 'All Dev VMs', 'Virtual Machine', '02:00 UTC']
          }
        />
        <Row
          columns={head.length}
          cells={
            compact
              ? ['Create Snapshot', 'sql-database-main', '04:00 UTC']
              : ['Create Snapshot', 'Yes', 'sql-database-main', 'Database', '04:00 UTC']
          }
        />
      </Table>

      <div className="mt-[0.9cqw] flex items-center gap-[0.8cqw]">
        <Toggle on={false} />
        <span className="text-[1.2cqw] font-semibold" style={{ color: SOFT }}>
          Maintenance Scripts
        </span>
        <Badge tone="idle">1 Task</Badge>
      </div>
    </>
  );
}

function BackupScreen({ compact }: { compact: boolean }) {
  const head = compact
    ? ['Name', 'High priority', 'Reservation']
    : ['Name', 'Description', 'Is high priority', 'Reservation'];

  return (
    <>
      <Crumbs trail={['Home', 'Backup', 'Jobs']} compact={compact} />
      <ScreenTitle
        title="Backup Jobs"
        subtitle={compact ? undefined : 'Manage and monitor your backup jobs.'}
        action={compact ? null : <GreenButton>+ Create Job</GreenButton>}
      />

      <Table head={head}>
        <Row
          columns={head.length}
          cells={
            compact
              ? ['Nightly Database Backup', <Toggle key="t" on />, 'VDC1']
              : [
                  'Nightly Database Backup',
                  'Full backup of main database.',
                  <Toggle key="t" on />,
                  'VDC1',
                ]
          }
        />
        <Row
          columns={head.length}
          cells={
            compact
              ? ['Weekly File Server Backup', <Toggle key="t2" on={false} />, 'VDC2']
              : [
                  'Weekly File Server Backup',
                  'Incremental backup of user files.',
                  <Toggle key="t2" on={false} />,
                  'VDC2',
                ]
          }
        />
      </Table>

      {!compact ? (
        <div className="mt-[1.2cqw] grid grid-cols-3 gap-[1cqw]">
          <StatCard label="Protected VMs" value="18" />
          <StatCard label="Restore points" value="642" />
          <StatCard label="Last run" value="02:14" unit="UTC" />
        </div>
      ) : null}
    </>
  );
}
