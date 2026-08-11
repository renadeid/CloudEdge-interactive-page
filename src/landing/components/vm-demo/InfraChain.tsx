import { Cloud, HardDrive, MapPin, Server, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface InfraChainProps {
  region: string;
  osLabel: string;
  sizeLabel: string;
  storageLabel: string;
  /** Nodes past this index render as not-yet-provisioned. */
  activeCount?: number;
}

/**
 * Vertical request path from the visitor to the instance's disk.
 * Rendered as a chain rather than a map so it stays legible inside the
 * narrow summary column, and reuses the page's routed-trace language.
 */
export default function InfraChain({
  region,
  osLabel,
  sizeLabel,
  storageLabel,
  activeCount = 5,
}: InfraChainProps) {
  const nodes: { icon: LucideIcon; title: string; detail: string }[] = [
    { icon: User, title: 'User', detail: 'Browser request' },
    { icon: Cloud, title: 'Edge network', detail: 'Nearest edge location' },
    { icon: MapPin, title: 'Region', detail: region },
    { icon: Server, title: 'Virtual machine', detail: `${osLabel} · ${sizeLabel}` },
    { icon: HardDrive, title: 'Storage', detail: storageLabel },
  ];

  return (
    <ol className="relative space-y-1.5">
      {nodes.map((node, index) => {
        const active = index < activeCount;
        const Icon = node.icon;
        const isLast = index === nodes.length - 1;

        return (
          <li key={node.title} className="relative flex items-start gap-2.5">
            {/* Connector to the next node — it runs from under this icon into
                the next one, which paints over the overlap. */}
            {!isLast ? (
              <span
                aria-hidden="true"
                className={`absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px transition-colors duration-300 ${
                  active ? 'bg-accent/30' : 'bg-line'
                }`}
              />
            ) : null}

            <span
              aria-hidden="true"
              className={`relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                active
                  ? 'border-accent/35 bg-accent-tint text-accent-text'
                  : 'border-line bg-canvas text-ink-faint'
              }`}
            >
              <Icon className="size-4" />
            </span>

            <div className="min-w-0 pt-1">
              <p
                className={`text-[0.8125rem] font-medium leading-snug transition-colors duration-300 ${
                  active ? 'text-ink' : 'text-ink-faint'
                }`}
              >
                {node.title}
              </p>
              <p className="truncate font-mono text-[0.6875rem] leading-tight text-ink-soft">
                {node.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
