/**
 * Canned output for the simulated VM terminal.
 *
 * Nothing here executes. Each command maps to a pure function that formats
 * strings from the demo's own state, so the terminal can never reach the
 * host, the network, or any real shell.
 */

export interface TerminalContext {
  hostname: string;
  instanceName: string;
  privateIp: string;
  publicIp: string | null;
  osBanner: string;
  osKernel: string;
  region: string;
  cpu: number;
  ramGb: number;
  diskGb: number;
  usedDiskGb: number;
  usedRamGb: number;
}

export type CommandResult = { type: 'output'; lines: string[] } | { type: 'clear' };

const pad = (value: string, width: number) => value.padEnd(width, ' ');

/* ------------------------------- Linux ------------------------------- */

const LINUX_HELP = [
  'Available demo commands:',
  '  help        Show this list',
  '  status      CloudEdge agent and instance status',
  '  hostname    Print the instance hostname',
  '  uname -a    Kernel and architecture information',
  '  free -h     Memory usage',
  '  df -h       Disk usage',
  '  ip addr     Network interfaces',
  '  clear       Clear the terminal',
];

function linux(command: string, ctx: TerminalContext): CommandResult | null {
  switch (command) {
    case 'help':
      return { type: 'output', lines: LINUX_HELP };

    case 'status':
      return {
        type: 'output',
        lines: [
          `Instance:      ${ctx.instanceName}`,
          `Region:        ${ctx.region}`,
          'State:         running',
          'Health:        healthy',
          'CloudEdge agent: connected',
        ],
      };

    case 'hostname':
      return { type: 'output', lines: [ctx.hostname] };

    case 'uname -a':
    case 'uname':
      return {
        type: 'output',
        lines: [
          `Linux ${ctx.hostname} ${ctx.osKernel} #1 SMP x86_64 GNU/Linux`,
        ],
      };

    case 'free -h':
    case 'free':
      return {
        type: 'output',
        lines: [
          `${pad('', 14)}${pad('total', 10)}${pad('used', 10)}${pad('free', 10)}`,
          `${pad('Mem:', 14)}${pad(`${ctx.ramGb}.0Gi`, 10)}${pad(`${ctx.usedRamGb.toFixed(1)}Gi`, 10)}${pad(
            `${Math.max(0, ctx.ramGb - ctx.usedRamGb).toFixed(1)}Gi`,
            10,
          )}`,
          `${pad('Swap:', 14)}${pad('0B', 10)}${pad('0B', 10)}${pad('0B', 10)}`,
        ],
      };

    case 'df -h':
    case 'df':
      return {
        type: 'output',
        lines: [
          `${pad('Filesystem', 16)}${pad('Size', 8)}${pad('Used', 8)}${pad('Avail', 8)}${pad('Use%', 6)}Mounted on`,
          `${pad('/dev/vda1', 16)}${pad(`${ctx.diskGb}G`, 8)}${pad(`${ctx.usedDiskGb.toFixed(1)}G`, 8)}${pad(
            `${Math.max(0, ctx.diskGb - ctx.usedDiskGb).toFixed(1)}G`,
            8,
          )}${pad(`${Math.round((ctx.usedDiskGb / ctx.diskGb) * 100)}%`, 6)}/`,
        ],
      };

    case 'ip addr':
    case 'ip a':
      return {
        type: 'output',
        lines: [
          '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536',
          '    inet 127.0.0.1/8 scope host lo',
          '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500',
          `    inet ${ctx.privateIp}/16 brd 10.24.255.255 scope global eth0`,
          ...(ctx.publicIp ? [`    inet ${ctx.publicIp}/32 scope global eth0:1`] : []),
        ],
      };

    case 'clear':
      return { type: 'clear' };

    default:
      return null;
  }
}

/* ------------------------------ Windows ------------------------------ */

const WINDOWS_HELP = [
  'Available demo commands:',
  '  help              Show this list',
  '  Get-ComputerInfo  Operating system and hardware summary',
  '  Get-NetIPAddress  Network interfaces',
  '  Get-Volume        Attached volumes',
  '  Get-Service       CloudEdge service status',
  '  cls               Clear the terminal',
];

function windows(command: string, ctx: TerminalContext): CommandResult | null {
  const normalized = command.toLowerCase();

  switch (normalized) {
    case 'help':
      return { type: 'output', lines: WINDOWS_HELP };

    case 'get-computerinfo':
      return {
        type: 'output',
        lines: [
          `OsName                  : ${ctx.osBanner}`,
          `OsVersion               : ${ctx.osKernel}`,
          `CsName                  : ${ctx.instanceName.toUpperCase()}`,
          `CsProcessors            : ${ctx.cpu}`,
          `CsTotalPhysicalMemory   : ${ctx.ramGb} GB`,
          `CsSystemType            : x64-based PC`,
        ],
      };

    case 'get-netipaddress':
      return {
        type: 'output',
        lines: [
          `${pad('IPAddress', 20)}${pad('InterfaceAlias', 18)}AddressFamily`,
          `${pad('---------', 20)}${pad('--------------', 18)}-------------`,
          `${pad(ctx.privateIp, 20)}${pad('Ethernet', 18)}IPv4`,
          ...(ctx.publicIp ? [`${pad(ctx.publicIp, 20)}${pad('Ethernet', 18)}IPv4`] : []),
          `${pad('127.0.0.1', 20)}${pad('Loopback', 18)}IPv4`,
        ],
      };

    case 'get-volume':
      return {
        type: 'output',
        lines: [
          `${pad('DriveLetter', 14)}${pad('FileSystem', 12)}${pad('Size', 10)}SizeRemaining`,
          `${pad('-----------', 14)}${pad('----------', 12)}${pad('----', 10)}-------------`,
          `${pad('C', 14)}${pad('NTFS', 12)}${pad(`${ctx.diskGb} GB`, 10)}${Math.max(
            0,
            ctx.diskGb - ctx.usedDiskGb,
          ).toFixed(1)} GB`,
        ],
      };

    case 'get-service':
      return {
        type: 'output',
        lines: [
          `${pad('Status', 12)}${pad('Name', 22)}DisplayName`,
          `${pad('------', 12)}${pad('----', 22)}-----------`,
          `${pad('Running', 12)}${pad('cloudedge-agent', 22)}CloudEdge Guest Agent`,
          `${pad('Running', 12)}${pad('W32Time', 22)}Windows Time`,
          `${pad('Running', 12)}${pad('TermService', 22)}Remote Desktop Services`,
        ],
      };

    case 'cls':
    case 'clear':
      return { type: 'clear' };

    default:
      return null;
  }
}

/* ------------------------------ Dispatch ----------------------------- */

export function runCommand(
  raw: string,
  family: 'linux' | 'windows',
  ctx: TerminalContext,
): CommandResult {
  const command = raw.trim().replace(/\s+/g, ' ');
  if (!command) return { type: 'output', lines: [] };

  const result = family === 'windows' ? windows(command, ctx) : linux(command, ctx);
  if (result) return result;

  return {
    type: 'output',
    lines:
      family === 'windows'
        ? [`${command} : The term '${command}' is not recognized. Type 'help' for demo commands.`]
        : [`${command}: command not found. Type 'help' for demo commands.`],
  };
}

export const LINUX_COMMANDS = ['help', 'status', 'hostname', 'uname -a', 'free -h', 'df -h', 'ip addr', 'clear'];
export const WINDOWS_COMMANDS = ['help', 'Get-ComputerInfo', 'Get-NetIPAddress', 'Get-Volume', 'Get-Service', 'cls'];
