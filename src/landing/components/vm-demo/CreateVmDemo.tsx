import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Info, RotateCcw, Rocket } from 'lucide-react';

import Container from '../primitives/Container';
import Reveal from '../primitives/Reveal';
import SectionHeading from '../primitives/SectionHeading';
import WizardProgress from './WizardProgress';
import LiveVmSummary from './LiveVmSummary';
import DeploymentProgress from './DeploymentProgress';
import VmSuccessPanel from './VmSuccessPanel';
import RegionStep from './steps/RegionStep';
import OperatingSystemStep from './steps/OperatingSystemStep';
import MachineSizeStep from './steps/MachineSizeStep';
import StorageNetworkStep from './steps/StorageNetworkStep';
import ReviewStep from './steps/ReviewStep';
import { useVmDemo } from '../../hooks/useVmDemo';
import { STEP_COUNT, WIZARD_STEPS } from '../../data/vmDemo';

/** Contextual guidance shown beneath the active step. */
const STEP_HINTS = [
  'Region decides where the workload runs; the image decides what it boots.',
  'Sizing, disk and networking can all be changed after the instance is running.',
  'Everything looks ready. Check the summary and deploy when you are happy.',
];

export default function CreateVmDemo() {
  const demo = useVmDemo();
  const { phase, step, maxStep, config, setConfig } = demo;

  const deployed = phase === 'running' || phase === 'stopped';
  const transitioning =
    phase === 'stopping' || phase === 'starting' || phase === 'restarting' || phase === 'rebuilding';
  const showConsole = deployed || transitioning;
  const isDeploying = phase === 'deploying';
  const onReview = step === STEP_COUNT - 1;

  return (
    <section
      id="create-vm-demo"
      className="ce-section ce-section-workspace scroll-mt-20 border-y border-line bg-canvas-sunk/50"
    >
      <Container>
        <SectionHeading
          eyebrow="Create a VM"
          title="Configure it, deploy it, watch it come up"
          description="The same decisions you make in the real console — region, image, size, storage, networking — then a live provisioning sequence and a running instance you can operate."
        />

        <Reveal className="mt-4">
          <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 font-mono text-[0.6875rem] text-ink-soft shadow-hairline">
            <Info className="size-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            Interactive simulation — no account or payment required
          </p>
        </Reveal>

        {showConsole ? (
          <Reveal className="mt-6">
            <VmSuccessPanel demo={demo} />
          </Reveal>
        ) : (
          <div className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,336px)]">
            {/* Wizard */}
            <Reveal>
              <div
                className={`overflow-hidden rounded-card border border-line bg-surface shadow-panel transition-opacity duration-300 ${
                  isDeploying ? 'pointer-events-none opacity-55' : ''
                }`}
                aria-disabled={isDeploying}
              >
                <div className="border-b border-line bg-canvas-sunk/40 px-4 py-1.5 sm:px-5">
                  <WizardProgress
                    step={step}
                    maxStep={maxStep}
                    onSelect={demo.goToStep}
                    disabled={isDeploying}
                    deploying={isDeploying}
                  />
                </div>

                <div className="px-4 py-4 sm:px-5 sm:py-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[1.25rem] font-semibold leading-tight tracking-[-0.015em] text-ink">
                      {WIZARD_STEPS[step].label}
                    </h3>
                    <p className="shrink-0 font-mono text-[0.6875rem] text-ink-faint">
                      Step {step + 1} of {STEP_COUNT}
                    </p>
                  </div>

                  <div key={step} className="ce-swap mt-4">
                    {step === 0 ? (
                      <div className="space-y-5">
                        <StepGroup label="Region">
                          <RegionStep
                            value={config.regionId}
                            onChange={(regionId) => setConfig({ regionId })}
                          />
                        </StepGroup>

                        <StepGroup label="Operating system">
                          <OperatingSystemStep
                            value={config.osId}
                            onChange={(osId) => setConfig({ osId })}
                          />
                        </StepGroup>
                      </div>
                    ) : null}

                    {step === 1 ? (
                      <div className="space-y-5">
                        <StepGroup label="CPU and memory">
                          <MachineSizeStep
                            planId={config.planId}
                            customCpu={config.customCpu}
                            customRam={config.customRam}
                            onSelectPlan={(planId) => setConfig({ planId })}
                            onCustomChange={setConfig}
                          />
                        </StepGroup>

                        <StorageNetworkStep
                          config={config}
                          isWindows={demo.isWindows}
                          firewallRules={demo.firewallRules}
                          onChange={setConfig}
                        />
                      </div>
                    ) : null}

                    {step === 2 ? <ReviewStep demo={demo} /> : null}
                  </div>

                  <p className="mt-4 flex items-start gap-2 text-[0.8125rem] leading-snug text-ink-soft">
                    <Info className="mt-0.5 size-3.5 shrink-0 text-accent-text" aria-hidden="true" />
                    {STEP_HINTS[step]}
                  </p>
                </div>

                {/* Step controls */}
                <div className="flex flex-wrap items-center gap-2 border-t border-line bg-canvas-sunk/40 px-4 py-3 sm:px-5">
                  <button
                    type="button"
                    onClick={demo.back}
                    disabled={step === 0}
                    className="ce-press inline-flex min-h-10 items-center justify-center gap-2 rounded-control border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-canvas disabled:pointer-events-none disabled:opacity-40"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back
                  </button>

                  {onReview ? (
                    <button
                      type="button"
                      onClick={demo.deploy}
                      disabled={Boolean(demo.nameError) || isDeploying}
                      className="ce-press ce-hover-lift inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-control bg-accent px-5 text-sm font-medium text-on-accent shadow-panel transition-colors duration-200 hover:bg-accent-strong hover:shadow-glow disabled:pointer-events-none disabled:opacity-45 sm:flex-none"
                    >
                      <Rocket className="size-4" aria-hidden="true" />
                      Deploy VM
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={demo.next}
                      className="ce-press ce-hover-lift inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-control bg-accent px-5 text-sm font-medium text-on-accent shadow-panel transition-colors duration-200 hover:bg-accent-strong hover:shadow-glow sm:flex-none"
                    >
                      Continue
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={demo.restartDemo}
                    className="ml-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-control px-3 text-[0.8125rem] font-medium text-ink-soft transition-colors duration-200 hover:bg-canvas-sunk hover:text-ink"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Restart demo
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Summary / deployment console */}
            <Reveal delay={90} className="ce-sticky-panel ce-no-scrollbar">
              {isDeploying ? (
                <DeploymentProgress
                  stages={demo.stages}
                  stageIndex={demo.stageIndex}
                  progress={demo.progress}
                />
              ) : (
                <LiveVmSummary demo={demo} />
              )}
            </Reveal>
          </div>
        )}

        {/* Rebuild replays the sequence over the running console */}
        {phase === 'rebuilding' ? (
          <div className="mt-6">
            <DeploymentProgress
              stages={demo.stages}
              stageIndex={demo.stageIndex}
              progress={demo.progress}
              title="Rebuilding instance"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}

interface StepGroupProps {
  label: string;
  children: ReactNode;
}

/**
 * Separates the two concerns inside a merged step with a rule and a label
 * rather than another bordered box — the step is already a card.
 */
function StepGroup({ label, children }: StepGroupProps) {
  return (
    <div>
      <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{label}</p>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}
