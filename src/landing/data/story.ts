/**
 * The whole lifecycle in three moves. Anything more granular already lives
 * inside the wizard, so repeating it here would just duplicate the product.
 */

export interface StoryPreviewRow {
  label: string;
  value: string;
  /** Renders the value as a state chip rather than plain text. */
  state?: 'ok' | 'accent' | 'idle';
}

export interface StoryStep {
  id: string;
  heading: string;
  explanation: string;
  /** Miniature interface shown inside the scene. */
  preview: {
    title: string;
    rows: readonly StoryPreviewRow[];
    /** Optional progress bar, 0–100. */
    progress?: number;
  };
}

export const STORY_STEPS: readonly StoryStep[] = [
  {
    id: 'configure',
    heading: 'Configure',
    explanation: 'Pick a region, image, size and disk — the estimate updates as you go.',
    preview: {
      title: 'New instance',
      rows: [
        { label: 'Region', value: 'europe-west' },
        { label: 'Image', value: 'Ubuntu 24.04 LTS' },
        { label: 'Shape', value: '2 vCPU · 4 GB' },
        { label: 'Estimate', value: '€17.00 / mo', state: 'accent' },
      ],
    },
  },
  {
    id: 'deploy',
    heading: 'Deploy',
    explanation: 'Compute, storage, networking and firewall rules are provisioned as one job.',
    preview: {
      title: 'production-api',
      rows: [
        { label: 'Boot volume', value: 'Created', state: 'ok' },
        { label: 'Network', value: 'Attached', state: 'ok' },
        { label: 'Firewall', value: 'Applied', state: 'ok' },
        { label: 'Health check', value: 'Running', state: 'accent' },
      ],
      progress: 78,
    },
  },
  {
    id: 'monitor',
    heading: 'Monitor',
    explanation: 'Watch usage, resize in place, and manage every project from one console.',
    preview: {
      title: 'Last 24 hours',
      rows: [
        { label: 'CPU average', value: '38%' },
        { label: 'Memory', value: '5.1 / 8 GB' },
        { label: 'Alerts', value: 'None', state: 'ok' },
        { label: 'Status', value: 'Running', state: 'ok' },
      ],
      progress: 38,
    },
  },
];
