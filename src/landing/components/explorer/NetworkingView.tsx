import { Globe, Network, Scale, Server } from 'lucide-react';

import ExplorerFrame, { FrameActivity, FrameRows } from './ExplorerFrame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSceneLoop } from '../../hooks/useSceneLoop';

/**
 * Networking: what reaches the instance, and by which route. Nothing here
 * is provisioning — the fabric is always on, so every link stays live and
 * only the throughput figure moves.
 */

const DURATIONS = [2400, 2400, 2400] as const;

const THROUGHPUT = ['412 req/s', '468 req/s', '395 req/s'] as const;

export default function NetworkingView() {
  const reduced = useReducedMotion();
  const loop = useSceneLoop(DURATIONS, !reduced);
  const throughput = THROUGHPUT[reduced ? 0 : loop];

  return (
    <ExplorerFrame
      route="/network/lb-01"
      status="healthy"
      flowing={!reduced}
      nodes={[
        { id: 'internet', icon: Globe, label: 'Internet', meta: 'inbound', active: true },
        { id: 'lb', icon: Scale, label: 'Load balancer', meta: '203.0.113.10', active: true },
        { id: 'vpc', icon: Network, label: 'Private net', meta: '10.24.0.0/16', active: true },
        { id: 'vm', icon: Server, label: 'vm-01', meta: '10.24.8.11', active: true },
      ]}
      stats={[
        { label: 'Public IP', value: '203.0.113.10' },
        { label: 'Private IP', value: '10.24.8.11' },
        { label: 'Throughput', value: throughput },
        { label: 'Targets', value: 'Healthy 2 / 2', tone: 'ok' },
      ]}
    >
      <FrameActivity label="Inbound traffic" value={throughput} />

      <FrameRows
        title="Balancer targets"
        rows={[
          { label: 'vm-01 · 10.24.8.11', value: 'healthy', tone: 'ok' },
          { label: 'vm-02 · 10.24.8.12', value: 'healthy', tone: 'ok' },
        ]}
      />
    </ExplorerFrame>
  );
}
