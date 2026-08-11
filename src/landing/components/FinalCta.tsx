import { ArrowRight } from 'lucide-react';

import Container from './primitives/Container';
import CtaButton from './primitives/CtaButton';
import Reveal from './primitives/Reveal';
import TraceField from './primitives/TraceField';
import { scrollToSection } from '../lib/scrollToSection';
import { CONSOLE_ROUTE } from '../../lib/routes';

export default function FinalCta() {
  return (
    <section id="cta" className="ce-section scroll-mt-20">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-dialog border border-line bg-surface px-6 py-12 text-center shadow-panel sm:px-12">
            <TraceField className="-z-10 opacity-60" />

            <h2 className="mx-auto max-w-2xl text-section font-bold leading-[1.12] tracking-[-0.025em] text-ink">
              Build your next workload on CloudEdge.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
              Open the console to provision your first instance, or run the interactive VM
              deployment again before you commit to anything.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <CtaButton to={CONSOLE_ROUTE} variant="primary" size="lg">
                Open CloudEdge Console
                <ArrowRight className="size-4" aria-hidden="true" />
              </CtaButton>
              <CtaButton
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('create-vm-demo')}
              >
                Create a VM
              </CtaButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
