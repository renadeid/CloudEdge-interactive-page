import { Activity, BellRing, ScrollText, Server } from 'lucide-react';

import ExplorerFrame, { FrameActivity, FrameRows } from './ExplorerFrame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSceneLoop } from '../../hooks/useSceneLoop';

/** Monitoring: the running instance emits metrics, logs and — only if it needs to — alerts. */

const DURATIONS = [2600, 2600, 2600, 2600] as const;

const SAMPLES = [
  { cpu: '34%', memory: '61%' },
  { cpu: '41%', memory: '62%' },
  { cpu: '29%', memory: '60%' },
  { cpu: '37%', memory: '63%' },
] as const;

export default function MonitoringView() {
  const reduced = useReducedMotion();
  const loop = useSceneLoop(DURATIONS, !reduced);
  const sample = SAMPLES[reduced ? 0 : loop];

  return (
    <ExplorerFrame
      route="/monitoring/vm-01"
      status="healthy"
      flowing={!reduced}
      nodes={[
        { id: 'vm', icon: Server, label: 'vm-01', meta: 'running', active: true },
        { id: 'metrics', icon: Activity, label: 'Metrics', meta: 'every 15s', active: true },
        { id: 'logs', icon: ScrollText, label: 'Logs', meta: 'streamed', active: true },
        { id: 'alerts', icon: BellRing, label: 'Alerts', meta: 'none firing', active: false },
      ]}
      stats={[
        { label: 'CPU', value: sample.cpu },
        { label: 'Memory', value: sample.memory },
        { label: 'Health', value: 'Healthy', tone: 'ok' },
        { label: 'Alerts', value: 'None firing', tone: 'ok' },
      ]}
    >
      <div className="space-y-3.5">
        <FrameActivity label="CPU utilisation" value={sample.cpu} />

        <FrameRows
          title="Recent events"
          rows={[
            { label: 'Health check passed', value: '2m ago', tone: 'ok' },
            { label: 'Autoscale evaluated', value: '14m ago', tone: 'idle' },
          ]}
        />
      </div>
    </ExplorerFrame>
  );
}
