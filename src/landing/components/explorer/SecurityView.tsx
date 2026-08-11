import { KeyRound, Server, ShieldCheck, User } from 'lucide-react';

import ExplorerFrame, { FrameRows } from './ExplorerFrame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSceneLoop } from '../../hooks/useSceneLoop';

/**
 * Security: a request is checked at identity, then at the firewall, before
 * it reaches the workload. The loop walks the checks one at a time rather
 * than lighting them all at once, which reads as enforcement rather than
 * decoration.
 */

const DURATIONS = [1600, 1600, 1600] as const;

export default function SecurityView() {
  const reduced = useReducedMotion();
  const loop = useSceneLoop(DURATIONS, !reduced);

  const identity = reduced || loop >= 0;
  const firewall = reduced || loop >= 1;
  const workload = reduced || loop >= 2;

  return (
    <ExplorerFrame
      route="/security/policy"
      status="protected"
      flowing={!reduced}
      nodes={[
        { id: 'user', icon: User, label: 'User', meta: 'api client', active: true },
        { id: 'identity', icon: KeyRound, label: 'Identity', meta: 'SSO · MFA', active: identity },
        {
          id: 'firewall',
          icon: ShieldCheck,
          label: 'Firewall',
          meta: 'group-scoped',
          active: firewall,
        },
        { id: 'workload', icon: Server, label: 'Workload', meta: 'vm-01', active: workload },
      ]}
      stats={[
        { label: 'Sign-in', value: 'MFA enforced', tone: 'ok' },
        { label: 'Encryption', value: 'AES-256' },
        { label: 'Rules', value: '3 active' },
        { label: 'Status', value: 'Protected', tone: 'ok' },
      ]}
    >
      <FrameRows
        title="Applied policy"
        rows={[
          { label: 'HTTPS · TCP 443', value: 'allow', tone: 'ok' },
          { label: 'SSH · TCP 22', value: '2 sources', tone: 'ok' },
          { label: 'All other inbound', value: 'deny', tone: 'idle' },
          { label: 'Multi-factor sign-in', value: 'enforced', tone: 'ok' },
          { label: 'Key rotation', value: '90 days', tone: 'idle' },
        ]}
      />
    </ExplorerFrame>
  );
}
