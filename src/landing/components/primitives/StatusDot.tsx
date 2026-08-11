type Tone = 'ok' | 'accent' | 'info' | 'warn' | 'idle';

const tones: Record<Tone, string> = {
  ok: 'bg-ok',
  accent: 'bg-accent',
  info: 'bg-info',
  warn: 'bg-warn',
  idle: 'bg-ink-faint',
};

interface StatusDotProps {
  tone?: Tone;
  /** Adds the calm two-step pulse. Held still under reduced motion. */
  pulse?: boolean;
  delay?: number;
  className?: string;
}

/** Small state indicator shared by the console, security panel and footer. */
export default function StatusDot({
  tone = 'ok',
  pulse = false,
  delay = 0,
  className = '',
}: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-1.5 shrink-0 rounded-full ${tones[tone]} ${
        pulse ? 'ce-pulse' : ''
      } ${className}`}
      style={pulse && delay ? ({ '--pulse-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    />
  );
}
