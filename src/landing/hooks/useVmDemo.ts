import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  DEFAULT_INSTANCE_NAME,
  DEMO_REGIONS,
  DEPLOY_STAGES,
  OS_OPTIONS,
  PLANS,
  REBUILD_STAGES,
  STEP_COUNT,
  validateInstanceName,
  type DemoRegionId,
  type DeployStage,
  type OsId,
  type PlanId,
  type StorageTypeId,
} from '../data/vmDemo';
import { calculatePrice, type PriceBreakdown } from '../lib/vmPricing';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type DemoPhase =
  | 'idle'
  | 'configuring'
  | 'review'
  | 'deploying'
  | 'running'
  | 'stopping'
  | 'stopped'
  | 'starting'
  | 'restarting'
  | 'rebuilding';

export interface VmConfig {
  regionId: DemoRegionId;
  osId: OsId;
  planId: PlanId;
  customCpu: number;
  customRam: number;
  diskGb: number;
  storageType: StorageTypeId;
  snapshots: boolean;
  snapshotFrequency: 'daily' | 'weekly';
  publicIp: boolean;
  privateNetwork: boolean;
  firewall: boolean;
  remoteAccess: boolean;
  allowHttp: boolean;
  name: string;
}

export interface ActivityEntry {
  id: number;
  at: Date;
  label: string;
}

export interface VmMetricsState {
  cpu: number;
  memGb: number;
  diskGb: number;
  netMbps: number;
  cpuHistory: number[];
  netHistory: number[];
}

export interface InstanceIdentity {
  privateIp: string;
  publicIp: string | null;
  hostname: string;
  createdAt: Date;
}

export interface FirewallRule {
  name: string;
  protocol: string;
  port: number;
}

const DEFAULT_CONFIG: VmConfig = {
  regionId: 'eu-west-1',
  osId: 'ubuntu-24-04',
  planId: 'general',
  customCpu: 4,
  customRam: 8,
  diskGb: 80,
  storageType: 'ssd',
  snapshots: true,
  snapshotFrequency: 'daily',
  publicIp: true,
  privateNetwork: true,
  firewall: true,
  remoteAccess: true,
  allowHttp: true,
  name: DEFAULT_INSTANCE_NAME,
};

const HISTORY_LENGTH = 24;
const METRICS_INTERVAL = 2500;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Random walk that stays inside believable bounds. */
const drift = (value: number, amount: number, min: number, max: number) =>
  clamp(value + (Math.random() - 0.5) * amount, min, max);

/* ------------------------------------------------------------------ */
/* Hook                                                                */
/* ------------------------------------------------------------------ */

export function useVmDemo() {
  const [phase, setPhase] = useState<DemoPhase>('idle');
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [config, setConfigState] = useState<VmConfig>(DEFAULT_CONFIG);

  const [stages, setStages] = useState<readonly DeployStage[]>(DEPLOY_STAGES);
  const [stageIndex, setStageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const [instance, setInstance] = useState<InstanceIdentity | null>(null);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [uptime, setUptime] = useState(0);
  const [metrics, setMetrics] = useState<VmMetricsState | null>(null);

  /* --------------------------- timers ---------------------------- */

  const deployTimer = useRef<number | null>(null);
  const metricsTimer = useRef<number | null>(null);
  const uptimeTimer = useRef<number | null>(null);
  const transitionTimer = useRef<number | null>(null);
  const activityId = useRef(0);

  const clearDeploy = useCallback(() => {
    if (deployTimer.current !== null) {
      window.clearInterval(deployTimer.current);
      deployTimer.current = null;
    }
  }, []);

  const clearLiveTimers = useCallback(() => {
    if (metricsTimer.current !== null) {
      window.clearInterval(metricsTimer.current);
      metricsTimer.current = null;
    }
    if (uptimeTimer.current !== null) {
      window.clearInterval(uptimeTimer.current);
      uptimeTimer.current = null;
    }
  }, []);

  const clearTransition = useCallback(() => {
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
      transitionTimer.current = null;
    }
  }, []);

  // Every timer is torn down when the section unmounts.
  useEffect(
    () => () => {
      clearDeploy();
      clearLiveTimers();
      clearTransition();
    },
    [clearDeploy, clearLiveTimers, clearTransition],
  );

  /* -------------------------- derived ---------------------------- */

  const region = useMemo(
    () => DEMO_REGIONS.find((r) => r.id === config.regionId) ?? DEMO_REGIONS[0],
    [config.regionId],
  );
  const os = useMemo(() => OS_OPTIONS.find((o) => o.id === config.osId) ?? OS_OPTIONS[0], [config.osId]);
  const plan = useMemo(
    () => (config.planId === 'custom' ? null : PLANS.find((p) => p.id === config.planId) ?? PLANS[1]),
    [config.planId],
  );

  const cpu = plan ? plan.cpu : config.customCpu;
  const ramGb = plan ? plan.ram : config.customRam;
  const isWindows = os.family === 'windows';

  const price: PriceBreakdown = useMemo(
    () =>
      calculatePrice({
        cpu,
        ramGb,
        diskGb: config.diskGb,
        storageType: config.storageType,
        isWindows,
        snapshots: config.snapshots,
        publicIp: config.publicIp,
      }),
    [cpu, ramGb, config.diskGb, config.storageType, config.snapshots, config.publicIp, isWindows],
  );

  const nameError = useMemo(() => validateInstanceName(config.name), [config.name]);

  const firewallRules: FirewallRule[] = useMemo(() => {
    const rules: FirewallRule[] = [];
    if (config.remoteAccess) {
      rules.push(
        isWindows ? { name: 'RDP', protocol: 'TCP', port: 3389 } : { name: 'SSH', protocol: 'TCP', port: 22 },
      );
    }
    if (config.allowHttp) rules.push({ name: 'HTTP', protocol: 'TCP', port: 80 });
    rules.push({ name: 'HTTPS', protocol: 'TCP', port: 443 });
    return rules;
  }, [config.remoteAccess, config.allowHttp, isWindows]);

  const readiness = Math.round(((step + 1) / STEP_COUNT) * 100);

  const hostname = `${config.name}.${region.id}.demo`;

  /* --------------------------- activity -------------------------- */

  const pushActivity = useCallback((label: string) => {
    activityId.current += 1;
    setActivity((prev) => [...prev, { id: activityId.current, at: new Date(), label }]);
  }, []);

  /* ------------------------- configuring ------------------------- */

  const setConfig = useCallback((patch: Partial<VmConfig>) => {
    setConfigState((prev) => ({ ...prev, ...patch }));
    setPhase((prev) => (prev === 'idle' ? 'configuring' : prev));
  }, []);

  const goToStep = useCallback(
    (next: number) => {
      const target = clamp(next, 0, STEP_COUNT - 1);
      // Future steps stay locked until they've been reached in order.
      setMaxStep((prevMax) => {
        if (target > prevMax) return prevMax;
        setStep(target);
        setPhase(target === STEP_COUNT - 1 ? 'review' : 'configuring');
        return prevMax;
      });
    },
    [],
  );

  const next = useCallback(() => {
    setStep((prev) => {
      const target = Math.min(prev + 1, STEP_COUNT - 1);
      setMaxStep((m) => Math.max(m, target));
      setPhase(target === STEP_COUNT - 1 ? 'review' : 'configuring');
      return target;
    });
  }, []);

  const back = useCallback(() => {
    setStep((prev) => {
      const target = Math.max(prev - 1, 0);
      setPhase(target === STEP_COUNT - 1 ? 'review' : 'configuring');
      return target;
    });
  }, []);

  /* -------------------------- deployment ------------------------- */

  const seedMetrics = useCallback(
    (ram: number, disk: number): VmMetricsState => ({
      cpu: 12,
      memGb: Math.min(1.1, ram * 0.3),
      diskGb: Math.min(9.4, disk * 0.2),
      netMbps: 1.4,
      cpuHistory: Array.from({ length: HISTORY_LENGTH }, (_, i) => 8 + Math.sin(i / 3) * 3),
      netHistory: Array.from({ length: HISTORY_LENGTH }, (_, i) => 1 + Math.cos(i / 4) * 0.6),
    }),
    [],
  );

  const runStageSequence = useCallback(
    (list: readonly DeployStage[], onDone: () => void) => {
      clearDeploy();
      setStages(list);
      setStageIndex(0);
      setProgress(0);

      const total = list.reduce((sum, stage) => sum + stage.duration, 0);
      const startedAt = Date.now();
      let logged = -1;

      deployTimer.current = window.setInterval(() => {
        const elapsed = Date.now() - startedAt;
        setProgress(Math.min(100, Math.round((elapsed / total) * 100)));

        // Which stage is running now, and which have just finished?
        let cumulative = 0;
        let current = list.length - 1;
        for (let i = 0; i < list.length; i += 1) {
          cumulative += list[i].duration;
          if (elapsed < cumulative) {
            current = i;
            break;
          }
        }
        setStageIndex(current);

        for (let i = logged + 1; i < current; i += 1) {
          pushActivity(list[i].event);
        }
        if (current > logged) logged = current - 1;

        if (elapsed >= total) {
          clearDeploy();
          for (let i = logged + 1; i < list.length; i += 1) {
            pushActivity(list[i].event);
          }
          setStageIndex(list.length - 1);
          setProgress(100);
          onDone();
        }
      }, 100);
    },
    [clearDeploy, pushActivity],
  );

  const deploy = useCallback(() => {
    if (validateInstanceName(config.name)) return;

    setPhase('deploying');
    setActivity([]);
    activityId.current = 0;
    setUptime(0);

    // Documentation-only ranges: TEST-NET-3 for public, RFC 1918 for private.
    const publicOctet = 10 + Math.floor(Math.random() * 240);
    const privateOctet = 5 + Math.floor(Math.random() * 240);

    runStageSequence(DEPLOY_STAGES, () => {
      setInstance({
        privateIp: `10.24.8.${privateOctet}`,
        publicIp: config.publicIp ? `203.0.113.${publicOctet}` : null,
        hostname: `${config.name}.${config.regionId}.demo`,
        createdAt: new Date(),
      });
      setMetrics(seedMetrics(ramGb, config.diskGb));
      setPhase('running');
    });
  }, [config.name, config.publicIp, config.regionId, config.diskGb, ramGb, runStageSequence, seedMetrics]);

  /* ----------------------- running lifecycle --------------------- */

  const isLive = phase === 'running' || phase === 'restarting';

  // Uptime ticks only while the instance is up.
  useEffect(() => {
    if (phase !== 'running') return;
    uptimeTimer.current = window.setInterval(() => setUptime((prev) => prev + 1), 1000);
    return () => {
      if (uptimeTimer.current !== null) {
        window.clearInterval(uptimeTimer.current);
        uptimeTimer.current = null;
      }
    };
  }, [phase]);

  // Metrics drift only while the instance is up.
  useEffect(() => {
    if (!isLive) return;

    metricsTimer.current = window.setInterval(() => {
      setMetrics((prev) => {
        if (!prev) return prev;
        const cpuNext = drift(prev.cpu, 9, 4, 46);
        const netNext = drift(prev.netMbps, 1.6, 0.2, 8.5);
        return {
          cpu: Math.round(cpuNext * 10) / 10,
          memGb: Math.round(drift(prev.memGb, 0.18, 0.6, Math.max(0.8, ramGb * 0.72)) * 100) / 100,
          diskGb: Math.round(drift(prev.diskGb, 0.06, 1, Math.max(2, config.diskGb * 0.9)) * 100) / 100,
          netMbps: Math.round(netNext * 100) / 100,
          cpuHistory: [...prev.cpuHistory.slice(1), cpuNext],
          netHistory: [...prev.netHistory.slice(1), netNext],
        };
      });
    }, METRICS_INTERVAL);

    return () => {
      if (metricsTimer.current !== null) {
        window.clearInterval(metricsTimer.current);
        metricsTimer.current = null;
      }
    };
  }, [isLive, ramGb, config.diskGb]);

  const stopVm = useCallback(() => {
    clearTransition();
    setPhase('stopping');
    pushActivity('Stop requested');
    transitionTimer.current = window.setTimeout(() => {
      setPhase('stopped');
      setMetrics((prev) =>
        prev
          ? {
              ...prev,
              cpu: 0,
              netMbps: 0,
              cpuHistory: [...prev.cpuHistory.slice(1), 0],
              netHistory: [...prev.netHistory.slice(1), 0],
            }
          : prev,
      );
      pushActivity('Instance stopped');
    }, 1800);
  }, [clearTransition, pushActivity]);

  const startVm = useCallback(() => {
    clearTransition();
    setPhase('starting');
    pushActivity('Start requested');
    transitionTimer.current = window.setTimeout(() => {
      setPhase('running');
      setMetrics((prev) => (prev ? { ...prev, cpu: 12, netMbps: 1.2 } : prev));
      pushActivity('Instance started');
    }, 1800);
  }, [clearTransition, pushActivity]);

  const restartVm = useCallback(() => {
    clearTransition();
    setPhase('restarting');
    setUptime(0);
    pushActivity('Restart requested');
    setMetrics((prev) => (prev ? { ...prev, cpu: 0, netMbps: 0 } : prev));
    transitionTimer.current = window.setTimeout(() => {
      setPhase('running');
      setMetrics((prev) => (prev ? { ...prev, cpu: 14, netMbps: 1.6 } : prev));
      pushActivity('Instance restarted');
      pushActivity('Health check passed');
    }, 2400);
  }, [clearTransition, pushActivity]);

  const rebuild = useCallback(() => {
    clearTransition();
    setPhase('rebuilding');
    setUptime(0);
    runStageSequence(REBUILD_STAGES, () => {
      setMetrics(seedMetrics(ramGb, config.diskGb));
      setInstance((prev) => (prev ? { ...prev, createdAt: new Date() } : prev));
      setPhase('running');
    });
  }, [clearTransition, runStageSequence, seedMetrics, ramGb, config.diskGb]);

  /* ---------------------------- resets --------------------------- */

  const resetAll = useCallback(
    (keepConfig: boolean) => {
      clearDeploy();
      clearLiveTimers();
      clearTransition();
      setPhase('idle');
      setStep(0);
      setMaxStep(0);
      setInstance(null);
      setMetrics(null);
      setActivity([]);
      activityId.current = 0;
      setUptime(0);
      setProgress(0);
      setStageIndex(0);
      setStages(DEPLOY_STAGES);
      if (!keepConfig) setConfigState(DEFAULT_CONFIG);
    },
    [clearDeploy, clearLiveTimers, clearTransition],
  );

  const createAnother = useCallback(() => resetAll(false), [resetAll]);
  const restartDemo = useCallback(() => resetAll(false), [resetAll]);

  return {
    phase,
    step,
    maxStep,
    config,
    setConfig,
    goToStep,
    next,
    back,
    restartDemo,

    region,
    os,
    plan,
    cpu,
    ramGb,
    isWindows,
    price,
    nameError,
    firewallRules,
    readiness,
    hostname,

    stages,
    stageIndex,
    progress,

    instance,
    activity,
    uptime,
    metrics,

    deploy,
    stopVm,
    startVm,
    restartVm,
    rebuild,
    createAnother,
  };
}

export type VmDemo = ReturnType<typeof useVmDemo>;
