import { useState, type ReactNode } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';

/**
 * The controls the authentication routes are built from.
 *
 * The site had no text-input style yet — every other control is a card, a
 * toggle or a slider — so these are assembled from the same tokens those
 * use: `rounded-control`, a 1px `line` rule, `canvas` fill against the
 * card's `surface`, and the accent reserved for focus and the primary
 * action. Focus rings come from the global `:focus-visible` rule, so they
 * match every other focusable thing on the site.
 */

/* -------------------------------- Field -------------------------------- */

interface AuthFieldProps {
  id: string;
  label: string;
  type: 'email' | 'text' | 'password';
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  placeholder?: string;
  /** Rendered opposite the label — "Forgot password?", typically. */
  trailing?: ReactNode;
  error?: string;
}

export function AuthField({
  id,
  label,
  type,
  value,
  onChange,
  autoComplete,
  placeholder,
  trailing,
  error,
}: AuthFieldProps) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === 'password';
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.8125rem] font-medium text-ink">
          {label}
        </label>
        {trailing}
      </div>

      <div className="relative mt-1.5">
        <input
          id={id}
          name={id}
          type={isPassword && revealed ? 'text' : type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-11 w-full rounded-control border bg-canvas px-3.5 text-[0.9375rem] text-ink transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-ink-faint hover:border-line-strong focus:border-accent-border focus:bg-surface ${
            isPassword ? 'pr-11' : ''
          } ${error ? 'border-danger' : 'border-line'}`}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            className="absolute right-1 top-1 inline-flex size-9 items-center justify-center rounded-control text-ink-faint transition-colors duration-200 hover:bg-canvas-sunk hover:text-ink"
          >
            {revealed ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-danger"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------- Submit button ---------------------------- */

interface SubmitButtonProps {
  children: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
}

/** The page's one primary action. Same shape and states as every site CTA. */
export function SubmitButton({ children, loading = false, loadingLabel }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className="ce-press ce-hover-lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 text-[0.9375rem] font-medium text-on-accent shadow-panel transition-shadow hover:bg-accent-strong hover:shadow-glow disabled:pointer-events-none disabled:opacity-60"
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          {loadingLabel ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}

/* ---------------------------- Provider button --------------------------- */

interface ProviderButtonProps {
  children: ReactNode;
  icon: ReactNode;
  onClick?: () => void;
}

/**
 * Secondary by construction: a neutral surface with a 1px rule. The green
 * stays on the primary action so the page keeps one obvious next step.
 */
export function ProviderButton({ children, icon, onClick }: ProviderButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="ce-press inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-pill border border-line bg-surface px-4 text-[0.875rem] font-medium text-ink hover:border-line-strong hover:bg-canvas-sunk"
    >
      {icon}
      {children}
    </button>
  );
}

/* ------------------------------ Brand marks ----------------------------- */

/** Google "G", in its own colours — the one place brand colour is allowed. */
export function GoogleMark() {
  return (
    <svg viewBox="0 0 18 18" className="size-4 shrink-0" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z"
      />
    </svg>
  );
}

/** GitHub mark, drawn in the current text colour so it works in both themes. */
export function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.18-.89-1.18-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.14.46.55.38A8 8 0 0 0 8 0Z"
      />
    </svg>
  );
}
