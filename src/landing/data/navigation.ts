export interface NavLink {
  label: string;
  /** Anchor target — matches the section's DOM id. */
  id: string;
}

/**
 * Navigation leads with the product's primary action. Region selection lives
 * inside the VM wizard, so there is no separate infrastructure entry.
 */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Create VM', id: 'create-vm-demo' },
  { label: 'Platform', id: 'product' },
  { label: 'How it works', id: 'solutions' },
  { label: 'Security', id: 'security' },
  { label: 'Developers', id: 'resources' },
];

export const NAV_SECTION_IDS = NAV_LINKS.map((link) => link.id);
