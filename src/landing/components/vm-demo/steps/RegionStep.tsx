import { MapPin } from 'lucide-react';

import StatusDot from '../../primitives/StatusDot';
import { SelectCard } from '../VmFormControls';
import { DEMO_REGIONS, type DemoRegionId } from '../../../data/vmDemo';

interface RegionStepProps {
  value: DemoRegionId;
  onChange: (id: DemoRegionId) => void;
}

export default function RegionStep({ value, onChange }: RegionStepProps) {
  return (
    <fieldset>
      <legend className="sr-only">Choose a region</legend>

      {/* Four across once the column is wide enough, two on tablet, one on phones. */}
      <div
        role="radiogroup"
        aria-label="Region"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 wide:grid-cols-4"
      >
        {DEMO_REGIONS.map((region) => {
          const selected = region.id === value;

          return (
            <SelectCard
              key={region.id}
              selected={selected}
              onSelect={() => onChange(region.id)}
              label={`${region.name}, ${region.location}, ${region.latencyMs} millisecond latency, ${region.zones} availability zones, ${region.status}`}
            >
              <div className="flex items-start gap-2 pr-5">
                <MapPin
                  className={`mt-px size-4 shrink-0 ${selected ? 'text-accent-text' : 'text-ink-faint'}`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{region.name}</p>
                  <p className="font-mono text-[0.6875rem] leading-tight text-ink-faint">{region.id}</p>
                </div>
              </div>

              <dl className="mt-2.5 space-y-1 border-t border-line pt-2.5">
                <div className="flex justify-between gap-2">
                  <dt className="text-[0.75rem] leading-tight text-ink-soft">Location</dt>
                  <dd className="font-mono text-[0.75rem] leading-tight text-ink">{region.location}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[0.75rem] leading-tight text-ink-soft">Latency</dt>
                  <dd className="font-mono text-[0.75rem] font-medium leading-tight text-ink">
                    {region.latencyMs} ms
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[0.75rem] leading-tight text-ink-soft">Zones</dt>
                  <dd className="font-mono text-[0.75rem] leading-tight text-ink">{region.zones}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[0.75rem] leading-tight text-ink-soft">Status</dt>
                  <dd className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-medium leading-tight text-ok">
                    <StatusDot tone="ok" />
                    {region.status}
                  </dd>
                </div>
              </dl>
            </SelectCard>
          );
        })}
      </div>
    </fieldset>
  );
}
