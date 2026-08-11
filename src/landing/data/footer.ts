export interface FooterLink {
  label: string;
  /** Section id to scroll to. Routed through scrollToSection, not an href. */
  targetId: string;
}

export interface FooterColumn {
  title: string;
  links: readonly FooterLink[];
}

/** Three short columns — enough to orient, not a sitemap. */
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Create a VM', targetId: 'create-vm-demo' },
      { label: 'Platform', targetId: 'product' },
      { label: 'How it works', targetId: 'solutions' },
    ],
  },
  {
    title: 'Security',
    links: [
      { label: 'Identity and access', targetId: 'security' },
      { label: 'Encryption', targetId: 'security' },
      { label: 'Monitoring', targetId: 'security' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'CLI', targetId: 'resources' },
      { label: 'API', targetId: 'resources' },
      { label: 'Automation', targetId: 'resources' },
    ],
  },
];
