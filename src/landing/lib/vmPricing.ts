import { PRICING, STORAGE_TYPES, type StorageTypeId } from '../data/vmDemo';

export interface PriceInput {
  cpu: number;
  ramGb: number;
  diskGb: number;
  storageType: StorageTypeId;
  isWindows: boolean;
  snapshots: boolean;
  publicIp: boolean;
}

export interface PriceBreakdown {
  compute: number;
  storage: number;
  licence: number;
  snapshots: number;
  publicIp: number;
  total: number;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

/**
 * Illustrative monthly estimate for the demo. Not a commercial quote.
 *
 * Compute uses a per-vCPU / per-GB rate that reproduces every listed plan
 * price exactly, so the named plans and custom mode stay consistent.
 */
export function calculatePrice(input: PriceInput): PriceBreakdown {
  const compute = input.cpu * PRICING.perCpu + input.ramGb * PRICING.perRamGb;

  const billableDisk = Math.max(0, input.diskGb - PRICING.includedDiskGb);
  const perGb = STORAGE_TYPES.find((type) => type.id === input.storageType)?.pricePerGb ?? 0;
  const storage = billableDisk * perGb;

  const licence = input.isWindows ? PRICING.windowsLicence : 0;
  const snapshots = input.snapshots ? PRICING.snapshots : 0;
  const publicIp = input.publicIp ? PRICING.publicIp : 0;

  return {
    compute: round2(compute),
    storage: round2(storage),
    licence: round2(licence),
    snapshots: round2(snapshots),
    publicIp: round2(publicIp),
    total: round2(compute + storage + licence + snapshots + publicIp),
  };
}

export const formatEur = (value: number) =>
  `€${value.toLocaleString('en-IE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
