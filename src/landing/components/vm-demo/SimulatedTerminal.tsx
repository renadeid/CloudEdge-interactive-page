import { useEffect, useRef, useState } from 'react';
import { CornerDownLeft } from 'lucide-react';

import {
  LINUX_COMMANDS,
  WINDOWS_COMMANDS,
  runCommand,
  type TerminalContext,
} from '../../data/vmTerminal';

interface Line {
  id: number;
  text: string;
  tone: 'prompt' | 'output' | 'system';
}

interface SimulatedTerminalProps {
  ctx: TerminalContext;
  family: 'linux' | 'windows';
  /** Input is disabled while the instance is not running. */
  enabled: boolean;
}

/**
 * A terminal-shaped view over canned strings. No command is ever executed —
 * `runCommand` only formats text from the demo's own state.
 */
export default function SimulatedTerminal({ ctx, family, enabled }: SimulatedTerminalProps) {
  // Seeded at mount rather than in an effect. The parent keys this component
  // on the OS and instance name, so a change remounts it with a fresh session.
  const [lines, setLines] = useState<Line[]>(() => [
    { id: 0, text: `${ctx.instanceName} login: demo`, tone: 'prompt' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const nextId = useRef(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const bannerTimer = useRef<number | null>(null);

  const prompt = family === 'windows' ? `PS C:\\Users\\demo>` : `demo@${ctx.instanceName}:~$`;

  const append = (entries: { text: string; tone: Line['tone'] }[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => {
        nextId.current += 1;
        return { id: nextId.current, ...entry };
      }),
    ]);
  };

  // The login line is already on screen; the banner lands a beat later, the
  // way a real session prints its MOTD after authenticating.
  useEffect(() => {
    bannerTimer.current = window.setTimeout(() => {
      append([
        { text: `Welcome to ${ctx.osBanner}`, tone: 'system' },
        { text: 'System status: healthy', tone: 'system' },
        { text: `Private IP: ${ctx.privateIp}`, tone: 'system' },
        { text: 'CloudEdge agent: connected', tone: 'system' },
        { text: '', tone: 'output' },
        { text: "Type 'help' to see the available demo commands.", tone: 'output' },
      ]);
    }, 900);

    return () => {
      if (bannerTimer.current !== null) {
        window.clearTimeout(bannerTimer.current);
        bannerTimer.current = null;
      }
    };
  }, [ctx.osBanner, ctx.privateIp]);

  // Keep the newest line in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!enabled) return;

    const command = input;
    setInput('');
    if (command.trim()) {
      setHistory((prev) => [...prev, command]);
    }
    setHistoryIndex(-1);

    const result = runCommand(command, family, ctx);

    if (result.type === 'clear') {
      setLines([]);
      nextId.current = 0;
      return;
    }

    append([
      { text: `${prompt} ${command}`, tone: 'prompt' },
      ...result.lines.map((text) => ({ text, tone: 'output' as const })),
    ]);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    if (history.length === 0) return;
    event.preventDefault();

    const nextIndex =
      event.key === 'ArrowUp'
        ? Math.min(history.length - 1, historyIndex + 1)
        : Math.max(-1, historyIndex - 1);

    setHistoryIndex(nextIndex);
    setInput(nextIndex === -1 ? '' : history[history.length - 1 - nextIndex]);
  };

  const suggestions = family === 'windows' ? WINDOWS_COMMANDS : LINUX_COMMANDS;

  return (
    <div>
      <div
        ref={scrollRef}
        className="ce-no-scrollbar h-64 overflow-y-auto rounded-card border border-line bg-canvas-sunk/70 p-4"
      >
        <pre className="whitespace-pre-wrap break-words font-mono text-[0.75rem] leading-[1.65]">
          {lines.map((line) => (
            <div
              key={line.id}
              className={
                line.tone === 'prompt'
                  ? 'text-accent-text'
                  : line.tone === 'system'
                    ? 'text-ok'
                    : 'text-ink'
              }
            >
              {line.text || '\u00A0'}
            </div>
          ))}
        </pre>
      </div>

      <form onSubmit={submit} className="mt-3">
        <label htmlFor="vm-terminal-input" className="sr-only">
          Terminal command
        </label>
        <div
          className={`flex items-center gap-2 rounded-lg border px-3 transition-colors duration-200 ${
            enabled ? 'border-line bg-surface focus-within:border-accent' : 'border-line bg-canvas-sunk/50'
          }`}
        >
          <span aria-hidden="true" className="shrink-0 font-mono text-[0.75rem] text-accent-text">
            {family === 'windows' ? 'PS>' : '$'}
          </span>
          <input
            id="vm-terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            disabled={!enabled}
            spellCheck={false}
            autoComplete="off"
            placeholder={enabled ? 'Type a command…' : 'Instance is not running'}
            className="min-h-11 w-full min-w-0 bg-transparent font-mono text-[0.8125rem] text-ink outline-none placeholder:text-ink-faint disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!enabled}
            aria-label="Run command"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-ink-soft transition-colors duration-200 hover:bg-canvas-sunk hover:text-ink disabled:opacity-40"
          >
            <CornerDownLeft className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((command) => (
          <button
            key={command}
            type="button"
            disabled={!enabled}
            onClick={() => setInput(command)}
            className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.6875rem] text-ink-soft transition-colors duration-200 hover:border-accent-border hover:bg-accent-tint hover:text-accent-text disabled:opacity-40"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
