import { SelectCard, RangeField } from '../VmFormControls';
import { CUSTOM_LIMITS, PLANS, PRICING, type PlanId } from '../../../data/vmDemo';
import { formatEur } from '../../../lib/vmPricing';

interface MachineSizeStepProps {
  planId: PlanId;
  customCpu: number;
  customRam: number;
  onSelectPlan: (id: PlanId) => void;
  onCustomChange: (patch: { customCpu?: number; customRam?: number }) => void;
}

export default function MachineSizeStep({
  planId,
  customCpu,
  customRam,
  onSelectPlan,
  onCustomChange,
}: MachineSizeStepProps) {
  const isCustom = planId === 'custom';
  const customPrice = customCpu * PRICING.perCpu + customRam * PRICING.perRamGb;

  return (
    <fieldset>
      <legend className="sr-only">Choose a machine size</legend>

      <div
        role="radiogroup"
        aria-label="Machine size"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 wide:grid-cols-4"
      >
        {PLANS.map((plan) => {
          const selected = plan.id === planId;

          return (
            <SelectCard
              key={plan.id}
              selected={selected}
              onSelect={() => onSelectPlan(plan.id)}
              label={`${plan.name}, ${plan.cpu} vCPU, ${plan.ram} gigabytes RAM, ${formatEur(
                plan.price,
              )} per month. ${plan.workload}`}
            >
              {/* The badge sits beside the name while there is room and drops
                  onto its own line in the four-across layout, rather than
                  squeezing the vCPU line into a wrap. */}
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 pr-5">
                <div>
                  <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{plan.name}</p>
                  <p className="whitespace-nowrap font-mono text-[0.75rem] leading-tight text-ink-soft">
                    {plan.cpu} vCPU · {plan.ram} GB
                  </p>
                </div>
                {plan.recommended ? (
                  <span className="shrink-0 rounded-full bg-ok-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-ok">
                    Recommended
                  </span>
                ) : null}
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-line pt-2.5">
                <p className="text-[0.8125rem] leading-snug text-ink-soft">{plan.workload}</p>
                <p className="shrink-0 whitespace-nowrap font-mono text-[0.875rem] font-semibold text-ink">
                  {formatEur(plan.price)}
                  <span className="font-normal text-ink-faint">/mo</span>
                </p>
              </div>
            </SelectCard>
          );
        })}
      </div>

      {/* Custom sizing */}
      <div
        className={`mt-2.5 rounded-card border p-3.5 transition-[background-color,border-color] duration-200 ${
          isCustom ? 'border-accent-border bg-accent-tint' : 'border-line bg-surface'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[0.9375rem] font-semibold leading-snug text-ink">Custom configuration</p>
            <p className="text-[0.8125rem] leading-snug text-ink-soft">
              Size the instance exactly, between {CUSTOM_LIMITS.cpuMin}–{CUSTOM_LIMITS.cpuMax} vCPU and{' '}
              {CUSTOM_LIMITS.ramMin}–{CUSTOM_LIMITS.ramMax} GB.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlan(isCustom ? 'general' : 'custom')}
            aria-pressed={isCustom}
            className={`min-h-10 shrink-0 rounded-lg border px-4 text-sm font-medium transition-colors duration-200 ${
              isCustom
                ? 'border-accent bg-accent text-on-accent hover:bg-accent-strong'
                : 'border-line-strong bg-surface text-ink hover:border-accent-border hover:bg-accent-tint hover:text-accent-text'
            }`}
          >
            {isCustom ? 'Using custom' : 'Use custom'}
          </button>
        </div>

        {isCustom ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <RangeField
              id="vm-custom-cpu"
              label="vCPU"
              value={customCpu}
              min={CUSTOM_LIMITS.cpuMin}
              max={CUSTOM_LIMITS.cpuMax}
              onChange={(value) => onCustomChange({ customCpu: value })}
            />
            <RangeField
              id="vm-custom-ram"
              label="Memory"
              value={customRam}
              min={CUSTOM_LIMITS.ramMin}
              max={CUSTOM_LIMITS.ramMax}
              step={2}
              unit=" GB"
              onChange={(value) => onCustomChange({ customRam: value })}
            />

            <p className="font-mono text-[0.8125rem] text-ink-soft sm:col-span-2">
              Compute estimate{' '}
              <span className="font-semibold text-ink">{formatEur(customPrice)}</span> / month
            </p>
          </div>
        ) : null}
      </div>
    </fieldset>
  );
}
