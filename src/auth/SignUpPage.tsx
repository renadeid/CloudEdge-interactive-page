import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';

import AuthShell from './components/AuthShell';
import { LogoMark } from '../landing/components/primitives/Logo';
import { SIGN_IN_ROUTE } from '../lib/routes';

/**
 * Reserved for account creation.
 *
 * "Create an account" on the sign-in card points here, so the route has to
 * resolve to something rather than bouncing back to the landing page. It
 * renders inside the same shell and says plainly that the form is not built
 * yet — the same approach the console route takes. Replacing this body with
 * a real sign-up form needs no changes anywhere else.
 */
export default function SignUpPage() {
  useEffect(() => {
    document.title = 'Create an account — CloudEdge';
    return () => {
      document.title = 'CloudEdge — Cloud infrastructure, simplified at the edge';
    };
  }, []);

  return (
    <AuthShell>
      <div className="ce-dialog-in rounded-dialog border border-line bg-surface p-6 shadow-panel sm:p-7">
        <LogoMark className="size-9" />

        <h2 className="mt-4 text-[1.375rem] font-semibold tracking-[-0.02em] text-ink">
          Create your account
        </h2>
        <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
          Account creation is not part of this build yet. The route is reserved, so the
          sign-up form can be mounted here without touching any other link.
        </p>

        <span
          aria-hidden="true"
          className="mt-6 inline-flex size-10 items-center justify-center rounded-card bg-accent-tint text-accent-text"
        >
          <UserPlus className="size-5" />
        </span>

        <p className="mt-6 border-t border-line pt-5 text-center text-[0.8125rem] text-ink-soft">
          Already have an account?{' '}
          <Link
            to={SIGN_IN_ROUTE}
            className="inline-flex items-center gap-1 font-medium text-accent-text transition-opacity duration-200 hover:opacity-80"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
