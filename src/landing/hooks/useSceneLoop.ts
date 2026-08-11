import { useEffect, useState } from 'react';

/**
 * Drives a short looping scene: returns the index of the current step and
 * re-arms a single timer for that step's duration, so the loop cannot drift
 * or stack up timers.
 *
 * Pass `enabled: false` (reduced motion) to freeze the loop; callers decide
 * which step to render in that case, since the resting state differs per
 * scene — a provisioning sequence should show its finished state, an
 * always-on network should show traffic settled.
 *
 * `durations` must be a stable reference — declare it at module scope.
 */
export function useSceneLoop(durations: readonly number[], enabled: boolean) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setTimeout(
      () => setStep((prev) => (prev + 1) % durations.length),
      durations[step],
    );
    return () => window.clearTimeout(timer);
  }, [step, enabled, durations]);

  return step;
}
