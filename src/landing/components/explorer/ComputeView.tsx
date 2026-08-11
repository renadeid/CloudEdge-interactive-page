import { Cpu, Server, Terminal } from 'lucide-react';

import ExplorerFrame, { FrameMeter, FrameRows } from './ExplorerFrame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSceneLoop } from '../../hooks/useSceneLoop';

/** Compute: a request becomes a running instance. */

const DURATIONS = [2200, 2800, 4200] as const;

const STATES = [
  { label: 'Creating', percent: 24 },
  { label: 'Provisioning', percent: 71 },
  { label: 'Running', percent: 100 },
] as const;

export default function ComputeView() {
  const reduced = useReducedMotion();
  const loop = useSceneLoop(DURATIONS, !reduced);
  const step = reduced ? STATES.length - 1 : loop;
  const running = step === STATES.length - 1;

  return (
    <ExplorerFrame
      route="/compute/vm-01"
      status={running ? 'running' : 'provisioning'}
      flowing={!reduced}
      nodes={[
        { id: 'request', icon: Terminal, label: 'User request', meta: 'POST /instances', active: true },
        { id: 'plane', icon: Server, label: 'Control plane', meta: 'eu-west-1', active: step >= 1 },
        { id: 'vm', icon: Cpu, label: 'vm-01', meta: 'instance', active: running },
      ]}
      stats={[
        { label: 'vCPU', value: '2' },
        { label: 'Memory', value: '4 GB' },
        { label: 'Region', value: 'eu-west-1' },
        {
          label: 'Status',
          value: STATES[step].label,
          tone: running ? 'ok' : 'ink',
        },
      ]}
    >
      <FrameMeter
        label={running ? 'Instance ready' : `${STATES[step].label} instance`}
        value={`${STATES[step].percent}%`}
        percent={STATES[step].percent}
      />

      <FrameRows
        title="Provisioning"
        rows={[
          {
            label: 'Compute allocated',
            value: step >= 1 ? 'done' : 'working',
            tone: step >= 1 ? 'ok' : 'info',
          },
          {
            label: 'Boot volume attached',
            value: step >= 1 ? 'done' : 'queued',
            tone: step >= 1 ? 'ok' : 'idle',
          },
          {
            label: 'Health check',
            value: running ? 'passed' : 'pending',
            tone: running ? 'ok' : 'idle',
          },
        ]}
      />
    </ExplorerFrame>
  );
}
