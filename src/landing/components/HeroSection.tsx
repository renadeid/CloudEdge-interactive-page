import { ArrowDown, ArrowRight, Check, ShieldCheck, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import Container from './primitives/Container';
import CtaButton from './primitives/CtaButton';
import HeroInfraScene from './HeroInfraScene';
import TraceField from './primitives/TraceField';
import { scrollToSection } from '../lib/scrollToSection';

const TRUST_POINTS: { icon: LucideIcon; label: string }[] = [
  { icon: Check, label: 'No account needed' },
  { icon: Zap, label: 'Live in under 60 sec' },
  { icon: ShieldCheck, label: '99.99% uptime SLA' },
];

/**
 * Left ~45% pitch, right ~55% product visualization, vertically centred and
 * held to roughly three quarters of the viewport so the demo section below
 * is already breaking the fold. There are exactly two calls to action, and
 * the primary one lands on the section the visual is describing.
 */
export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate pb-16 pt-[96px] lg:min-h-[78vh] lg:pb-20 lg:pt-[116px]"
    >
      {/* Signature routed-trace fabric — clipped by its own container, so the
          section itself can let the scroll cue overhang its bottom edge. */}
      <TraceField className="-z-10 opacity-[0.55]" />

      {/* Softens the hand-off into the demo section instead of ending the
          hero on a hard rule. Uses the next section's own tint. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-b from-transparent to-canvas-sunk/50"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12">
          {/* Left: the pitch */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-accent-text shadow-hairline">
              <Zap className="size-3.5" aria-hidden="true" />
              Cloud control plane
            </span>

            <h1 className="mt-5 text-hero font-bold leading-[1.02] tracking-[-0.035em] text-ink">
              Launch cloud
              <br />
              infrastructure in
              <br />
              <span className="text-accent-text">one minute.</span>
            </h1>

            <p className="mt-5 max-w-[500px] text-[1.0625rem] leading-relaxed text-ink-soft">
              Configure a virtual machine, deploy it, and watch CloudEdge provision compute,
              storage, networking and security around it.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CtaButton
                variant="primary"
                size="lg"
                className="group/cta"
                onClick={() => scrollToSection('create-vm-demo')}
              >
                Create a VM
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/cta:translate-x-1"
                  aria-hidden="true"
                />
              </CtaButton>
              <CtaButton variant="secondary" size="lg" onClick={() => scrollToSection('product')}>
                Explore Platform
              </CtaButton>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {TRUST_POINTS.map((point) => (
                <li
                  key={point.label}
                  className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface px-2.5 py-1.5 text-[0.75rem] text-ink-soft shadow-hairline"
                >
                  <point.icon className="size-3.5 shrink-0 text-accent-text" aria-hidden="true" />
                  {point.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the product visualization. It is the demonstration, so it
              takes the full 55% column on desktop and scales itself down from
              its own width rather than from the viewport. */}
          <div className="w-full max-w-[460px] justify-self-center lg:max-w-[580px] lg:justify-self-end">
            <HeroInfraScene />
          </div>
        </div>
      </Container>

      {/* Scroll cue, straddling the boundary with the demo section */}
      <button
        type="button"
        onClick={() => scrollToSection('create-vm-demo')}
        aria-label="Scroll to the Create a VM demo"
        className="ce-press absolute bottom-0 left-1/2 hidden size-10 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-ink-soft shadow-panel transition-colors duration-200 hover:border-accent-border hover:bg-accent-tint hover:text-accent-text lg:inline-flex"
      >
        <ArrowDown className="size-4" aria-hidden="true" />
      </button>
    </section>
  );
}
