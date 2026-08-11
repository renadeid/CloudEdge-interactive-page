import type { ActivityEntry } from '../../hooks/useVmDemo';

interface VmActivityLogProps {
  entries: readonly ActivityEntry[];
}

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export default function VmActivityLog({ entries }: VmActivityLogProps) {
  if (entries.length === 0) {
    return <p className="text-[0.875rem] text-ink-soft">No activity recorded yet.</p>;
  }

  return (
    <ol className="relative space-y-0">
      {entries.map((entry, index) => {
        const isLast = index === entries.length - 1;

        return (
          <li key={entry.id} className="relative flex gap-3 pb-4 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute left-[5px] top-3 h-full w-px bg-line"
              />
            ) : null}

            <span
              aria-hidden="true"
              className={`relative z-10 mt-1.5 size-2.5 shrink-0 rounded-full border-2 border-surface ${
                isLast ? 'bg-accent' : 'bg-ok'
              }`}
            />

            <div className="min-w-0 flex-1">
              <p className="text-[0.8125rem] text-ink">{entry.label}</p>
              <time
                dateTime={entry.at.toISOString()}
                className="mt-0.5 block font-mono text-[0.6875rem] text-ink-faint"
              >
                {formatTime(entry.at)}
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
