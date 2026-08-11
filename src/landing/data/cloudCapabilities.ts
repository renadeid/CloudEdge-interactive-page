import {
  Activity,
  Cpu,
  HardDrive,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export type CloudCapabilityId =
  | 'compute'
  | 'storage'
  | 'networking'
  | 'security'
  | 'monitoring';

export interface CloudCapability {
  id: CloudCapabilityId;
  icon: LucideIcon;
  name: string;
  /** Two or three lines. The accordion is a summary, not the explanation. */
  description: string;
  /** The one live figure shown beside the description when expanded. */
  metric: { label: string; value: string };
}

/**
 * The five services the control plane manages. Order follows the order a
 * workload acquires them: it needs a machine, then disk, then a route in,
 * then a policy, and only then is there anything to watch.
 */
export const CLOUD_CAPABILITIES: readonly CloudCapability[] = [
  {
    id: 'compute',
    icon: Cpu,
    name: 'Compute',
    description:
      'Launch right-sized instances from a shape, a region and an image. CloudEdge places them, wires them up and reports healthy when they can take traffic.',
    metric: { label: 'Typical boot', value: '< 60s' },
  },
  {
    id: 'storage',
    icon: HardDrive,
    name: 'Storage',
    description:
      'Block volumes attach and detach without downtime, and snapshots are taken from the volume — so your data outlives the instance that created it.',
    metric: { label: 'Durability', value: '11 nines' },
  },
  {
    id: 'networking',
    icon: Network,
    name: 'Networking',
    description:
      'Every environment gets its own private network. You decide what reaches the internet, and the load balancer only sends traffic to healthy targets.',
    metric: { label: 'Health checks', value: 'from 5s' },
  },
  {
    id: 'security',
    icon: ShieldCheck,
    name: 'Security',
    description:
      'Identity, firewall policy and encryption are attached to the group rather than the machine, so a new instance inherits the right rules on join.',
    metric: { label: 'Audit history', value: '365 days' },
  },
  {
    id: 'monitoring',
    icon: Activity,
    name: 'Monitoring',
    description:
      'Metrics, logs and alerts come from the same control plane that provisioned the resource — no agent to install and nothing to wire up yourself.',
    metric: { label: 'Metric interval', value: '15s' },
  },
];
