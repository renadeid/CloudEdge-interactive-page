import Container from './primitives/Container';
import Reveal from './primitives/Reveal';
import SectionHeading from './primitives/SectionHeading';
import StatusDot from './primitives/StatusDot';
import { SECURITY_PILLARS, SECURITY_SIGNALS } from '../data/security';

export default function SecuritySection() {
  return (
    <section id="security" className="ce-section scroll-mt-20">
      <Container>
        {/* The heading sits inside the left column rather than above the whole
            grid, so the status panel starts level with the eyebrow instead of
            below the intro. */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Security and reliability"
              title="Controls that stay applied"
              description="Access, encryption, isolation and backups are part of the platform rather than something you bolt on per project."
            />

            {/* Pillars — set apart by spacing and one hairline rule rather than
                four more boxes. The live panel beside them is the only card. */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {SECURITY_PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delay={index * 60}>
                  <div className="h-full">
                    <span className="inline-flex size-9 items-center justify-center rounded-control bg-accent-tint text-accent-text">
                      <pillar.icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 text-[0.9375rem] font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Live-looking status panel */}
          <Reveal delay={120}>
            <div className="sticky top-24 overflow-hidden rounded-card border border-line bg-surface shadow-panel">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas-sunk/50 px-5 py-3">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-soft">
                  Platform status
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-ok">
                  <StatusDot tone="ok" pulse />
                  healthy
                </span>
              </div>

              <ul>
                {SECURITY_SIGNALS.map((signal, index) => (
                  <li
                    key={signal.label}
                    className={`flex items-start gap-3 px-5 py-3.5 ${
                      index > 0 ? 'border-t border-line' : ''
                    }`}
                  >
                    <StatusDot
                      tone={signal.tone}
                      pulse
                      delay={index * 380}
                      className="mt-1.5"
                    />
                    <div className="min-w-0">
                      <p className="text-[0.875rem] font-medium text-ink">{signal.label}</p>
                      <p className="mt-0.5 font-mono text-[0.6875rem] text-ink-soft">
                        {signal.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="border-t border-line px-5 py-3 font-mono text-[0.625rem] text-ink-faint">
                Illustrative platform state
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
