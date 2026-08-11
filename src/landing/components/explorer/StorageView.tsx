import { Archive, HardDrive, Server } from 'lucide-react';

import ExplorerFrame, { FrameMeter, FrameRows } from './ExplorerFrame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSceneLoop } from '../../hooks/useSceneLoop';

/** Storage: the volume is attached to the workload, the snapshot comes off the volume. */

const DURATIONS = [3000, 3400] as const;

export default function StorageView() {
  const reduced = useReducedMotion();
  const loop = useSceneLoop(DURATIONS, !reduced);
  const snapshotting = !reduced && loop === 1;

  return (
    <ExplorerFrame
      route="/storage/vol-01"
      status="healthy"
      flowing={!reduced}
      nodes={[
        { id: 'vm', icon: Server, label: 'vm-01', meta: 'compute', active: true },
        { id: 'volume', icon: HardDrive, label: 'vol-01', meta: '/dev/vdb', active: true },
        {
          id: 'snapshot',
          icon: Archive,
          label: 'Snapshots',
          meta: 'object storage',
          active: snapshotting,
        },
      ]}
      stats={[
        { label: 'Capacity', value: '120 GB' },
        { label: 'Volume health', value: 'Healthy', tone: 'ok' },
        { label: 'Snapshot', value: snapshotting ? 'Copying' : 'Daily 02:00' },
        { label: 'Durability', value: '11 nines' },
      ]}
    >
      <div className="space-y-3.5">
        <FrameMeter label="vol-01 capacity" value="48 / 120 GB" percent={40} />

        <FrameRows
          title="Protection"
          rows={[
            {
              label: 'Latest snapshot',
              value: snapshotting ? 'copying' : '02:00',
              tone: snapshotting ? 'info' : 'ok',
            },
            { label: 'Retention', value: '30 days', tone: 'idle' },
            { label: 'Attachment', value: 'hot attach', tone: 'ok' },
          ]}
        />
      </div>
    </ExplorerFrame>
  );
}
