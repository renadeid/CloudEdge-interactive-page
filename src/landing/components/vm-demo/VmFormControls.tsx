import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

/**
 * Small control set shared by the wizard steps. Kept together because each
 * piece is a few lines and they are only ever used by this demo.
 */

/* ------------------------------ SelectCard ----------------------------- */

interface SelectCardProps {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  /** Accessible name, used when the visible content is mostly data. */
  label: string;
  className?: string;
}

/** Radio-style card used for regions, operating systems and machine sizes. */
export function SelectCard({ selected, onSelect, children, label, className = '' }: SelectCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      onClick={onSelect}
      className={`ce-lift relative w-full rounded-card border p-3.5 text-left ${
        selected
          ? 'border-accent-border bg-accent-tint shadow-hairline'
          : 'border-line bg-surface hover:border-line-strong'
      } ${className}`}
    >
      {selected ? (
        <span
          aria-hidden="true"
          className="absolute right-2.5 top-2.5 inline-flex size-[18px] items-center justify-center rounded-full bg-accent text-on-accent"
        >
          <Check className="size-3" strokeWidth={3} />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/* ------------------------------ ToggleRow ------------------------------ */

interface ToggleRowProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

/** Switch-style checkbox with a supporting line of copy. */
export function ToggleRow({ checked, onChange, label, description, disabled = false }: ToggleRowProps) {
  return (
    <label
      className={`flex items-start justify-between gap-4 rounded-card border px-3.5 py-2.5 transition-colors duration-200 ${
        disabled
          ? 'cursor-not-allowed border-line bg-canvas-sunk/40 opacity-60'
          : 'cursor-pointer border-line bg-surface hover:border-line-strong'
      }`}
    >
      <span className="min-w-0">
        <span className="block text-[0.875rem] font-medium leading-snug text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-soft">{description}</span>
        ) : null}
      </span>

      <span className="relative mt-0.5 shrink-0">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span
          aria-hidden="true"
          className="block h-6 w-10 rounded-full bg-line-strong transition-colors duration-200 peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-[240ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] peer-checked:translate-x-4 dark:bg-slate-200"
        />
      </span>
    </label>
  );
}

/* ----------------------------- SegmentedGroup -------------------------- */

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedGroupProps<T extends string> {
  legend: string;
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
  name: string;
}

/** Compact two-or-three-way choice rendered as a radio group. */
export function SegmentedGroup<T extends string>({
  legend,
  value,
  options,
  onChange,
  name,
}: SegmentedGroupProps<T>) {
  return (
    <fieldset>
      <legend className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-faint">
        {legend}
      </legend>
      <div className="mt-2 inline-flex flex-wrap gap-1 rounded-lg border border-line bg-canvas/70 p-1">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label
              key={option.value}
              className={`cursor-pointer rounded-md px-3 py-2 text-[0.8125rem] font-medium transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                selected ? 'bg-surface text-accent-text shadow-sm' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <input
                type="radio"
                name={name}
                className="sr-only"
                checked={selected}
                onChange={() => onChange(option.value)}
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* ------------------------------ RangeField ----------------------------- */

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

/** Labelled slider with a live mono readout. */
export function RangeField({ id, label, value, min, max, step = 1, unit = '', onChange }: RangeFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.875rem] font-medium text-ink">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[0.8125rem] font-semibold text-accent-text">
          {value}
          {unit}
        </output>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-accent"
      />

      <div className="mt-1 flex justify-between font-mono text-[0.625rem] text-ink-faint">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}
