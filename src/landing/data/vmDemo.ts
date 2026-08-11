/**
 * Configuration data for the "Create your first CloudEdge VM" simulation.
 *
 * Everything here describes a frontend-only demo. No value is a commercial
 * quote and nothing is sent anywhere.
 *
 * Regions are declared separately from `data/regions.ts` on purpose: the
 * global-footprint section shows peering latency between CloudEdge regions,
 * while the demo shows latency as a visitor would experience it, so the
 * numbers legitimately differ.
 */

/* ------------------------------------------------------------------ */
/* Regions                                                             */
/* ------------------------------------------------------------------ */

export type DemoRegionId = 'eu-west-1' | 'me-central-1' | 'us-east-1' | 'ap-southeast-1';

export interface DemoRegion {
  id: DemoRegionId;
  name: string;
  location: string;
  latencyMs: number;
  zones: number;
  status: 'Operational';
}

export const DEMO_REGIONS: readonly DemoRegion[] = [
  { id: 'eu-west-1', name: 'Europe West', location: 'Frankfurt', latencyMs: 18, zones: 3, status: 'Operational' },
  { id: 'me-central-1', name: 'Middle East', location: 'Riyadh', latencyMs: 24, zones: 3, status: 'Operational' },
  { id: 'us-east-1', name: 'US East', location: 'Virginia', latencyMs: 92, zones: 4, status: 'Operational' },
  { id: 'ap-southeast-1', name: 'Asia Pacific', location: 'Singapore', latencyMs: 138, zones: 3, status: 'Operational' },
];

/* ------------------------------------------------------------------ */
/* Operating systems                                                   */
/* ------------------------------------------------------------------ */

export type OsId = 'ubuntu-24-04' | 'debian-12' | 'rocky-9' | 'windows-2025';
export type OsFamily = 'linux' | 'windows';

export interface OsOption {
  id: OsId;
  name: string;
  version: string;
  arch: string;
  /**
   * One short line for the selection card — around forty characters, so four
   * cards sit in a single row without the longest copy setting the height.
   */
  description: string;
  family: OsFamily;
  /** Letter mark shown in the card tile — deliberately not a brand logo. */
  mark: string;
  /** Tailwind classes for the tile, drawn from the existing palette. */
  tile: string;
  /** Shown in the simulated terminal banner. */
  banner: string;
  kernel: string;
}

export const OS_OPTIONS: readonly OsOption[] = [
  {
    id: 'ubuntu-24-04',
    name: 'Ubuntu',
    version: '24.04 LTS',
    arch: 'x86_64',
    description: 'LTS image, optimized for cloud workloads.',
    family: 'linux',
    mark: 'U',
    tile: 'bg-accent-tint text-accent-text',
    banner: 'Ubuntu 24.04 LTS',
    kernel: '6.8.0-31-generic',
  },
  {
    id: 'debian-12',
    name: 'Debian',
    version: '12',
    arch: 'x86_64',
    description: 'Stable, minimal Linux base image.',
    family: 'linux',
    mark: 'D',
    tile: 'bg-info-tint text-info',
    banner: 'Debian GNU/Linux 12 (bookworm)',
    kernel: '6.1.0-21-amd64',
  },
  {
    id: 'rocky-9',
    name: 'Rocky Linux',
    version: '9',
    arch: 'x86_64',
    description: 'Enterprise-compatible RHEL rebuild.',
    family: 'linux',
    mark: 'R',
    tile: 'bg-ok-tint text-ok',
    banner: 'Rocky Linux 9.4 (Blue Onyx)',
    kernel: '5.14.0-427.el9.x86_64',
  },
  {
    id: 'windows-2025',
    name: 'Windows Server',
    version: '2025',
    arch: 'x86_64',
    description: 'Windows workloads and .NET services.',
    family: 'windows',
    mark: 'W',
    tile: 'bg-canvas-sunk text-ink',
    banner: 'Windows Server 2025 Datacenter',
    kernel: '10.0.26100',
  },
];

/* ------------------------------------------------------------------ */
/* Machine sizes                                                       */
/* ------------------------------------------------------------------ */

export type PlanId = 'starter' | 'general' | 'performance' | 'compute-pro' | 'custom';

export interface Plan {
  id: Exclude<PlanId, 'custom'>;
  name: string;
  cpu: number;
  ram: number;
  price: number;
  workload: string;
  recommended?: boolean;
}

export const PLANS: readonly Plan[] = [
  { id: 'starter', name: 'Starter', cpu: 1, ram: 2, price: 6, workload: 'Testing and small services' },
  { id: 'general', name: 'General', cpu: 2, ram: 4, price: 12, workload: 'Web apps and development', recommended: true },
  { id: 'performance', name: 'Performance', cpu: 4, ram: 8, price: 24, workload: 'Production APIs and databases' },
  { id: 'compute-pro', name: 'Compute Pro', cpu: 8, ram: 16, price: 48, workload: 'Compute-heavy workloads' },
];

export const CUSTOM_LIMITS = { cpuMin: 1, cpuMax: 16, ramMin: 2, ramMax: 64 } as const;

/* ------------------------------------------------------------------ */
/* Storage and network                                                 */
/* ------------------------------------------------------------------ */

export type StorageTypeId = 'ssd' | 'nvme';

export interface StorageType {
  id: StorageTypeId;
  name: string;
  detail: string;
  /** Price per GB per month above the included allowance. */
  pricePerGb: number;
}

export const STORAGE_TYPES: readonly StorageType[] = [
  { id: 'ssd', name: 'Standard SSD', detail: 'Balanced throughput for general workloads', pricePerGb: 0.05 },
  { id: 'nvme', name: 'Premium NVMe', detail: 'Low latency for databases and heavy I/O', pricePerGb: 0.12 },
];

export const DISK_LIMITS = { min: 20, max: 500, step: 10 } as const;

/* ------------------------------------------------------------------ */
/* Pricing inputs — illustrative only                                  */
/* ------------------------------------------------------------------ */

export const PRICING = {
  /** Reproduces every plan price exactly: 1/2→6, 2/4→12, 4/8→24, 8/16→48. */
  perCpu: 3,
  perRamGb: 1.5,
  includedDiskGb: 40,
  windowsLicence: 10,
  snapshots: 2,
  publicIp: 1,
} as const;

/* ------------------------------------------------------------------ */
/* Deployment stages — total ≈ 8.6s                                    */
/* ------------------------------------------------------------------ */

export interface DeployStage {
  id: string;
  label: string;
  /** Milliseconds. */
  duration: number;
  /** Activity-log entry written when the stage completes. */
  event: string;
}

export const DEPLOY_STAGES: readonly DeployStage[] = [
  { id: 'create', label: 'Creating instance', duration: 1000, event: 'Instance record created' },
  { id: 'compute', label: 'Allocating compute', duration: 1400, event: 'Compute capacity allocated' },
  { id: 'storage', label: 'Attaching storage', duration: 1400, event: 'Boot volume attached' },
  { id: 'network', label: 'Configuring network', duration: 1300, event: 'Network interface configured' },
  { id: 'security', label: 'Applying security', duration: 1200, event: 'Firewall policy applied' },
  { id: 'health', label: 'Health check', duration: 1500, event: 'Health check passed' },
  { id: 'ready', label: 'Instance running', duration: 800, event: 'CloudEdge agent connected' },
];

/** Shortened replay used by "Rebuild instance". */
export const REBUILD_STAGES: readonly DeployStage[] = [
  { id: 'release', label: 'Releasing existing instance', duration: 700, event: 'Existing instance released' },
  { id: 'storage', label: 'Recreating boot volume', duration: 900, event: 'Boot volume recreated' },
  { id: 'boot', label: 'Starting virtual machine', duration: 1000, event: 'Instance started' },
  { id: 'health', label: 'Health check', duration: 800, event: 'Health check passed' },
];

/* ------------------------------------------------------------------ */
/* Wizard steps                                                        */
/* ------------------------------------------------------------------ */

/**
 * Four stages are shown to the visitor, but only the first three are pages
 * they navigate — Deploy is a state the wizard enters, not somewhere you
 * click to. `STEP_COUNT` is therefore the navigable count, and the deploy
 * marker is rendered from the last entry.
 */
export const WIZARD_STEPS = [
  { id: 'configuration', label: 'Configuration', short: 'Configure' },
  { id: 'resources', label: 'Resources', short: 'Resources' },
  { id: 'review', label: 'Review', short: 'Review' },
  { id: 'deploy', label: 'Deploy', short: 'Deploy' },
] as const;

export const STEP_COUNT = WIZARD_STEPS.length - 1;

/* ------------------------------------------------------------------ */
/* Instance-name validation                                            */
/* ------------------------------------------------------------------ */

export const DEFAULT_INSTANCE_NAME = 'cloudedge-demo-01';
const NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

export function validateInstanceName(value: string): string | null {
  if (value.length < 3 || value.length > 32) {
    return 'Use between 3 and 32 characters.';
  }
  if (!NAME_PATTERN.test(value)) {
    return 'Use lowercase letters, numbers, and hyphens only, starting with a letter.';
  }
  return null;
}
