/**
 * Single source of truth for destinations the landing page links to.
 * Every "Open Console" / "Start Building" CTA reads from here, so the
 * console target can be repointed in one edit.
 */
export const CONSOLE_ROUTE = '/app/cloud-edge';

/** Dedicated authentication page — a route, never a modal. */
export const SIGN_IN_ROUTE = '/signin';
export const SIGN_UP_ROUTE = '/signup';
