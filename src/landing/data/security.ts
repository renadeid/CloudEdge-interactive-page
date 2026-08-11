import { Activity, KeyRound, Lock, ShieldHalf, type LucideIcon } from 'lucide-react';

export interface SecurityPillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SECURITY_PILLARS: readonly SecurityPillar[] = [
  {
    icon: KeyRound,
    title: 'Identity & access',
    description: 'Roles scoped per project, with SSO and enforced multi-factor sign-in.',
  },
  {
    icon: Lock,
    title: 'Encryption',
    description: 'AES-256 at rest, TLS 1.3 in transit, keys rotated on a schedule.',
  },
  {
    icon: ShieldHalf,
    title: 'Networking',
    description: 'Private networks per environment and stateful firewall policy by group.',
  },
  {
    icon: Activity,
    title: 'Monitoring',
    description: 'Every API call recorded, searchable, and exportable to your own SIEM.',
  },
];

export interface SecuritySignal {
  label: string;
  detail: string;
  tone: 'ok' | 'accent';
}

/** Live-looking states for the security panel. */
export const SECURITY_SIGNALS: readonly SecuritySignal[] = [
  { label: 'All systems operational', detail: '4 regions reporting', tone: 'ok' },
  { label: 'Firewall active', detail: '12 rules enforced', tone: 'ok' },
  { label: 'Encryption enabled', detail: 'AES-256 · TLS 1.3', tone: 'ok' },
  { label: 'Latest backup completed', detail: '14 minutes ago', tone: 'accent' },
  { label: 'No critical alerts', detail: 'past 30 days', tone: 'ok' },
];
