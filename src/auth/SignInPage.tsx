import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';

import AuthShell from './components/AuthShell';
import {
  AuthField,
  GitHubMark,
  GoogleMark,
  ProviderButton,
  SubmitButton,
} from './components/AuthControls';
import StatusDot from '../landing/components/primitives/StatusDot';
import { LogoMark } from '../landing/components/primitives/Logo';
import { CONSOLE_ROUTE, SIGN_UP_ROUTE } from '../lib/routes';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Errors {
  email?: string;
  password?: string;
}

/**
 * The CloudEdge sign-in route.
 *
 * There is no authentication backend in this repository, so the form is
 * honest about what it does: it validates, shows its pending state, and
 * hands off to the console route — the same destination every "Open
 * Console" CTA on the landing page uses. Wiring a real identity provider
 * means replacing the body of `handleSubmit` and nothing else.
 */
export default function SignInPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Sign in — CloudEdge';
    return () => {
      document.title = 'CloudEdge — Cloud infrastructure, simplified at the edge';
    };
  }, []);

  // A pending request must not outlive the page.
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => navigate(CONSOLE_ROUTE), 1200);
    return () => window.clearTimeout(timer);
  }, [loading, navigate]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (loading) return;

    const next: Errors = {};
    if (!email.trim()) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!password) next.password = 'Enter your password.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setNotice(null);
    setLoading(true);
  };

  return (
    <AuthShell>
      <div className="ce-dialog-in rounded-dialog border border-line bg-surface p-6 shadow-panel sm:p-7">
        <LogoMark className="size-9" />

        <h2 className="mt-4 text-[1.375rem] font-semibold tracking-[-0.02em] text-ink">
          Welcome back
        </h2>
        <p className="mt-1.5 text-[0.875rem] text-ink-soft">
          Sign in to your CloudEdge Console.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <AuthField
            id="email"
            label="Email address"
            type="email"
            value={email}
            onChange={(value) => {
              setEmail(value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoComplete="email"
            placeholder="you@company.com"
            error={errors.email}
          />

          <AuthField
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(value) => {
              setPassword(value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password}
            trailing={
              <button
                type="button"
                onClick={() =>
                  setNotice('Password recovery is not wired up in this build.')
                }
                className="rounded text-[0.75rem] font-medium text-accent-text transition-opacity duration-200 hover:opacity-80"
              >
                Forgot password?
              </button>
            }
          />

          <SubmitButton loading={loading} loadingLabel="Signing in…">
            Sign in to CloudEdge
          </SubmitButton>
        </form>

        {notice ? (
          <p className="mt-3 flex items-start gap-2 rounded-control border border-line bg-canvas px-3 py-2 text-[0.75rem] leading-relaxed text-ink-soft">
            <Info className="mt-px size-3.5 shrink-0 text-info" aria-hidden="true" />
            {notice}
          </p>
        ) : null}

        {/* ------------------------------------------ providers */}
        <div className="my-4 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-line" />
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-faint">
            or
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="flex flex-col gap-2.5">
          <ProviderButton
            icon={<GoogleMark />}
            onClick={() => setNotice('Single sign-on is not wired up in this build.')}
          >
            Continue with Google
          </ProviderButton>

          <ProviderButton
            icon={<GitHubMark />}
            onClick={() => setNotice('Single sign-on is not wired up in this build.')}
          >
            Continue with GitHub
          </ProviderButton>
        </div>

        <p className="mt-5 border-t border-line pt-4 text-center text-[0.8125rem] text-ink-soft">
          New to CloudEdge?{' '}
          <Link
            to={SIGN_UP_ROUTE}
            className="inline-flex items-center gap-1 font-medium text-accent-text transition-opacity duration-200 hover:opacity-80"
          >
            Create an account
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </p>
      </div>

      {/* Platform status — the form sits on a platform that is up right now */}
      <div className="mt-4 flex items-center justify-center gap-2.5">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ink-faint">
          Platform status
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface px-2.5 py-1 font-mono text-[0.6875rem] text-ink-soft">
          <StatusDot tone="ok" pulse />
          All systems operational
        </span>
      </div>
    </AuthShell>
  );
}
