import { RangeField, SegmentedGroup, ToggleRow } from '../VmFormControls';
import { DISK_LIMITS, PRICING, STORAGE_TYPES } from '../../../data/vmDemo';
import type { FirewallRule, VmConfig } from '../../../hooks/useVmDemo';

interface StorageNetworkStepProps {
  config: VmConfig;
  isWindows: boolean;
  firewallRules: readonly FirewallRule[];
  onChange: (patch: Partial<VmConfig>) => void;
}

export default function StorageNetworkStep({
  config,
  isWindows,
  firewallRules,
  onChange,
}: StorageNetworkStepProps) {
  const remoteLabel = isWindows ? 'RDP access' : 'SSH access';
  const billableDisk = Math.max(0, config.diskGb - PRICING.includedDiskGb);

  return (
    /* Storage and network are independent choices, so on a wide console they
       sit side by side instead of stacking into one long scroll. Below the
       `wide` breakpoint the grid collapses back to the original column. */
    <div className="grid grid-cols-1 gap-5 wide:grid-cols-2 wide:items-start">
      {/* Storage */}
      <fieldset>
        <legend className="text-[0.9375rem] font-semibold leading-snug text-ink">Storage</legend>

        <div className="mt-2.5 space-y-3.5 rounded-card border border-line bg-surface p-3.5">
          <RangeField
            id="vm-disk"
            label="Boot disk size"
            value={config.diskGb}
            min={DISK_LIMITS.min}
            max={DISK_LIMITS.max}
            step={DISK_LIMITS.step}
            unit=" GB"
            onChange={(value) => onChange({ diskGb: value })}
          />

          <p className="font-mono text-[0.6875rem] text-ink-faint">
            First {PRICING.includedDiskGb} GB included
            {billableDisk > 0 ? ` · ${billableDisk} GB billed` : ''}
          </p>

          <div role="radiogroup" aria-label="Storage type" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {STORAGE_TYPES.map((type) => {
              const selected = type.id === config.storageType;
              return (
                <button
                  key={type.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange({ storageType: type.id })}
                  className={`rounded-lg border p-2.5 text-left transition-[background-color,border-color] duration-200 ${
                    selected
                      ? 'border-accent-border bg-accent-tint'
                      : 'border-line bg-surface hover:border-line-strong hover:bg-canvas/70'
                  }`}
                >
                  <span className="block text-[0.875rem] font-medium leading-snug text-ink">{type.name}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-soft">
                    {type.detail}
                  </span>
                  <span className="mt-1 block font-mono text-[0.6875rem] leading-tight text-ink-faint">
                    €{type.pricePerGb.toFixed(2)} / GB above {PRICING.includedDiskGb} GB
                  </span>
                </button>
              );
            })}
          </div>

          <ToggleRow
            checked={config.snapshots}
            onChange={(checked) => onChange({ snapshots: checked })}
            label="Automatic snapshots"
            description={`Scheduled backups of the boot volume. Adds €${PRICING.snapshots.toFixed(2)} per month.`}
          />

          {config.snapshots ? (
            <SegmentedGroup
              legend="Snapshot frequency"
              name="vm-snapshot-frequency"
              value={config.snapshotFrequency}
              options={[
                { value: 'daily', label: 'Daily' },
                { value: 'weekly', label: 'Weekly' },
              ]}
              onChange={(value) => onChange({ snapshotFrequency: value })}
            />
          ) : null}
        </div>
      </fieldset>

      {/* Network, with the rules it produces directly underneath */}
      <div className="space-y-5">
        <fieldset>
          <legend className="text-[0.9375rem] font-semibold leading-snug text-ink">Network</legend>

          <div className="mt-2.5 space-y-1.5">
            <ToggleRow
              checked={config.publicIp}
              onChange={(checked) => onChange({ publicIp: checked })}
              label="Public IPv4 address"
              description={`Reachable from the internet. Adds €${PRICING.publicIp.toFixed(2)} per month.`}
            />
            <ToggleRow
              checked={config.privateNetwork}
              onChange={(checked) => onChange({ privateNetwork: checked })}
              label="Private network"
              description="Places the instance on an isolated 10.24.0.0/16 network."
            />
            <ToggleRow
              checked={config.firewall}
              onChange={(checked) => onChange({ firewall: checked })}
              label="Basic firewall"
              description="Denies all inbound traffic except the rules below."
            />
            <ToggleRow
              checked={config.remoteAccess}
              onChange={(checked) => onChange({ remoteAccess: checked })}
              label={remoteLabel}
              description={
                isWindows ? 'Opens TCP 3389 for Remote Desktop.' : 'Opens TCP 22 for shell access.'
              }
            />
            <ToggleRow
              checked={config.allowHttp}
              onChange={(checked) => onChange({ allowHttp: checked })}
              label="Allow HTTP"
              description="Opens TCP 80. HTTPS on 443 stays open either way."
            />
          </div>
        </fieldset>

        {/* Firewall preview */}
        <div className="rounded-card border border-line bg-canvas/70 p-1">
          <p className="px-3 pb-1 pt-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-faint">
            Firewall rules preview
          </p>

          {config.firewall ? (
            <ul>
              {firewallRules.map((rule) => (
                <li
                  key={rule.name}
                  className="flex items-center justify-between gap-4 border-t border-line px-3 py-2"
                >
                  <span className="font-mono text-[0.8125rem] font-medium text-ink">{rule.name}</span>
                  <span className="font-mono text-[0.75rem] text-ink-soft">
                    {rule.protocol} {rule.port}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 border-t border-line px-3 py-2">
                <span className="font-mono text-[0.8125rem] text-ink-soft">All other inbound</span>
                <span className="rounded-full bg-canvas-sunk px-2 py-0.5 font-mono text-[0.6875rem] text-ink-soft">
                  Deny
                </span>
              </li>
            </ul>
          ) : (
            <p className="border-t border-line px-3 py-2.5 text-[0.8125rem] leading-snug text-warn">
              Firewall disabled — all inbound ports would be reachable.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
