import {
  Clock,
  Database,
  Gauge,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

/**
 * The five console surfaces the showcase steps through.
 *
 * `image` points at a real capture of the CloudEdge Console, cropped to the
 * application area — no browser or OS chrome. Every file is the same
 * 1520×684, so the showcase frame and the thumbnails share one aspect ratio
 * and nothing is ever stretched or letterboxed.
 */

export const SHOT_WIDTH = 1520;
export const SHOT_HEIGHT = 684;

export type ProductId =
  | 'dashboard'
  | 'security-hub'
  | 'gateway-firewall'
  | 'scheduled-tasks'
  | 'backup';

export interface ProductSurface {
  id: ProductId;
  name: string;
  icon: LucideIcon;
  description: string;
  features: readonly string[];
  cta: string;
  /** Shown in the preview frame's console toolbar. */
  consoleUrl: string;
  image: string;
  alt: string;
}

export const PRODUCTS: readonly ProductSurface[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Get a real-time overview of your infrastructure and resource usage.',
    features: ['Resource utilization', 'Top performing VMs', 'Security score', 'System health'],
    cta: 'Open Dashboard',
    consoleUrl: 'console.cloudedge.io/dashboard',
    image: '/screenshots/dashboard.png',
    alt: 'CloudEdge Console dashboard showing CPU, memory, storage and active VM usage alongside top VMs by resource usage and a security score.',
  },
  {
    id: 'security-hub',
    name: 'Security Hub',
    icon: ShieldCheck,
    description: 'Monitor threats, events and your security posture in real time.',
    features: ['Threat detection', 'Event logs', 'Security policies', 'Compliance overview'],
    cta: 'Open Security Hub',
    consoleUrl: 'console.cloudedge.io/security',
    image: '/screenshots/security-hub.png',
    alt: 'CloudEdge Security Hub showing threats blocked, active signatures, critical alerts and security policies, with threats over time and by severity.',
  },
  {
    id: 'gateway-firewall',
    name: 'Gateway Firewall',
    icon: Network,
    description: 'Configure gateway rules and protect your network from one control plane.',
    features: ['Firewall rules', 'Traffic control', 'NAT management', 'Secure-by-default policies'],
    cta: 'Open Gateway Firewall',
    consoleUrl: 'console.cloudedge.io/network/firewall',
    image: '/screenshots/gateway-firewall.png',
    alt: 'CloudEdge Gateway Firewall showing a policy rule table with allow and drop rules across gateway tiers.',
  },
  {
    id: 'scheduled-tasks',
    name: 'Scheduled Tasks',
    icon: Clock,
    description: 'Automate routine operations with scheduled tasks and scripts.',
    features: ['Automated tasks', 'Recurring schedules', 'Maintenance scripts', 'Operational efficiency'],
    cta: 'Open Scheduled Tasks',
    consoleUrl: 'console.cloudedge.io/tasks',
    image: '/screenshots/scheduled-tasks.png',
    alt: 'CloudEdge Scheduled Tasks showing nightly operations including stop VM and create snapshot, plus maintenance scripts.',
  },
  {
    id: 'backup',
    name: 'Backup',
    icon: Database,
    description: 'Manage backup jobs and restore operations with confidence.',
    features: ['Backup jobs', 'Restore points', 'Data protection', 'Disaster recovery'],
    cta: 'Open Backup Jobs',
    consoleUrl: 'console.cloudedge.io/backup',
    image: '/screenshots/backup.png',
    alt: 'CloudEdge Backup Jobs listing a nightly database backup and a weekly file server backup with priority toggles and reservations.',
  },
];

export interface TrustPoint {
  icon: LucideIcon;
  title: string;
  detail: string;
}

export const TRUST_POINTS: readonly TrustPoint[] = [
  {
    icon: ShieldCheck,
    title: 'Enterprise-grade security',
    detail: 'Built with security at every layer.',
  },
  { icon: Globe2, title: 'Global infrastructure', detail: 'Deploy across 4+ regions worldwide.' },
  { icon: Gauge, title: 'High performance', detail: '99.99% uptime SLA.' },
  { icon: Lock, title: 'Zero-trust architecture', detail: 'Secure by design, secure by default.' },
  { icon: LifeBuoy, title: '24/7 expert support', detail: 'Support when you need us.' },
];
