import { Info } from 'lucide-react';

import { SelectCard } from '../VmFormControls';
import { OS_OPTIONS, PRICING, type OsId } from '../../../data/vmDemo';

interface OperatingSystemStepProps {
  value: OsId;
  onChange: (id: OsId) => void;
}

export default function OperatingSystemStep({ value, onChange }: OperatingSystemStepProps) {
  const selectedOs = OS_OPTIONS.find((os) => os.id === value);

  return (
    <fieldset>
      <legend className="sr-only">Choose an operating system</legend>

      {/* Same rhythm as the region row: four across on desktop, two on tablet. */}
      <div
        role="radiogroup"
        aria-label="Operating system"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 wide:grid-cols-4"
      >
        {OS_OPTIONS.map((os) => {
          const selected = os.id === value;

          return (
            <SelectCard
              key={os.id}
              selected={selected}
              onSelect={() => onChange(os.id)}
              label={`${os.name} ${os.version}, ${os.arch}. ${os.description}`}
            >
              <div className="flex items-start gap-2.5 pr-5">
                <span
                  aria-hidden="true"
                  className={`inline-flex size-9 shrink-0 items-center justify-center rounded-control font-mono text-[0.9375rem] font-semibold ${os.tile}`}
                >
                  {os.mark}
                </span>

                <div className="min-w-0">
                  <p className="text-[0.875rem] font-semibold leading-snug text-ink">
                    {os.name} {os.version}
                  </p>
                  <p className="font-mono text-[0.6875rem] leading-tight text-ink-faint">{os.arch}</p>
                </div>
              </div>

              <p className="mt-2.5 border-t border-line pt-2.5 text-[0.8125rem] leading-snug text-ink-soft">
                {os.description}
              </p>
            </SelectCard>
          );
        })}
      </div>

      {selectedOs?.family === 'windows' ? (
        <p className="mt-2.5 flex items-start gap-2 rounded-lg border border-warn/25 bg-warn-tint px-3 py-2 text-[0.75rem] leading-snug text-warn">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          Windows Server licensing adds €{PRICING.windowsLicence.toFixed(2)} per month to the estimate,
          and remote access switches from SSH to RDP.
        </p>
      ) : null}
    </fieldset>
  );
}
