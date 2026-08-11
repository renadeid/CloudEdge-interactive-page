import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

import Container from '../primitives/Container';
import Reveal from '../primitives/Reveal';
import SectionHeading from '../primitives/SectionHeading';
import ComputeView from './ComputeView';
import MonitoringView from './MonitoringView';
import NetworkingView from './NetworkingView';
import SecurityView from './SecurityView';
import StorageView from './StorageView';
import { CLOUD_CAPABILITIES, type CloudCapabilityId } from '../../data/cloudCapabilities';

const VIEWS: Record<CloudCapabilityId, () => JSX.Element> = {
  compute: ComputeView,
  storage: StorageView,
  networking: NetworkingView,
  security: SecurityView,
  monitoring: MonitoringView,
};

/**
 * Cloud capabilities explorer.
 *
 * An accordion on the left drives a console-style visualization on the
 * right: pick a service, read two lines about it, watch what it actually
 * does. Exactly one item is open at all times — the visual always has a
 * subject — so selecting the open item is a no-op rather than collapsing
 * it and leaving the right-hand side orphaned.
 *
 * The panel is keyed on the selection, so switching capability replays the
 * page's standard content-swap: a short crossfade with a few pixels of
 * vertical travel, which reduced motion flattens to an instant change.
 */
export default function CloudExplorer() {
  const [selected, setSelected] = useState<CloudCapabilityId>('compute');
  const baseId = useId();
  const View = VIEWS[selected];

  return (
    <section id="product" className="ce-section scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Cloud platform"
          title={
            <>
              Everything your cloud needs —<br />
              in one control plane.
            </>
          }
          description="Deploy and manage compute, storage, networking, security and monitoring from one connected platform."
        />

        <div className="mt-9 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,36fr)_minmax(0,64fr)] lg:gap-10">
          {/* ------------------------------------------- accordion */}
          <Reveal>
            <div className="overflow-hidden rounded-card border border-line bg-surface shadow-hairline">
              {CLOUD_CAPABILITIES.map((capability, index) => {
                const isOpen = capability.id === selected;
                const buttonId = `${baseId}-control-${capability.id}`;
                const panelId = `${baseId}-region-${capability.id}`;

                return (
                  <div
                    key={capability.id}
                    className={`transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      index > 0 ? 'border-t border-line' : ''
                    } ${isOpen ? 'bg-accent-tint/45' : ''}`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setSelected(capability.id)}
                        className="group flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors duration-200 hover:bg-canvas-sunk/60 aria-expanded:hover:bg-transparent"
                      >
                        {/* Active marker — the only strong green on the rail */}
                        <span
                          aria-hidden="true"
                          className={`h-7 w-0.5 shrink-0 rounded-full transition-colors duration-300 ${
                            isOpen ? 'bg-accent' : 'bg-transparent'
                          }`}
                        />

                        <span
                          aria-hidden="true"
                          className={`inline-flex size-8 shrink-0 items-center justify-center rounded-control transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'bg-accent text-on-accent'
                              : 'bg-canvas-sunk text-ink-soft group-hover:-translate-y-px'
                          }`}
                        >
                          <capability.icon className="size-4" />
                        </span>

                        <span
                          className={`min-w-0 flex-1 truncate text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                            isOpen ? 'text-ink' : 'text-ink-soft group-hover:text-ink'
                          }`}
                        >
                          {capability.name}
                        </span>

                        <ChevronDown
                          aria-hidden="true"
                          className={`size-4 shrink-0 transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'rotate-180 text-accent-text' : 'text-ink-faint'
                          }`}
                        />
                      </button>
                    </h3>

                    {/* 0fr → 1fr is what makes the height animatable */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`pb-4 pl-[3.4375rem] pr-4 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'translate-y-0 opacity-100 delay-100' : 'translate-y-1 opacity-0'
                          }`}
                        >
                          <p className="text-[0.875rem] leading-relaxed text-ink-soft">
                            {capability.description}
                          </p>

                          <p className="mt-3 inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-2.5 py-1">
                            <span className="text-[0.625rem] font-medium uppercase tracking-[0.08em] text-ink-faint">
                              {capability.metric.label}
                            </span>
                            <span className="font-mono text-[0.6875rem] font-semibold text-accent-text">
                              {capability.metric.value}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* ---------------------------------------- visualization */}
          <Reveal delay={90}>
            <div key={selected} className="ce-swap">
              <View />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
