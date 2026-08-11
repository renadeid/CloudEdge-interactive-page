import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';

import Logo from '../../landing/components/primitives/Logo';
import ThemeToggle from '../../landing/components/primitives/ThemeToggle';
import TraceField from '../../landing/components/primitives/TraceField';
import AuthTopology from './AuthTopology';

const TRUST_POINTS = ['99.99% uptime target', '4 global regions', 'Secure by default'];

interface AuthShellProps {
  children: ReactNode;
}

/**
 * The frame both authentication routes render into.
 *
 * Desktop is a 55/45 split — the running platform on the left, the form on
 * the right — over the same routed-trace fabric and ambient washes the
 * landing page uses, so arriving here reads as moving through one product
 * rather than leaving it. The header carries the wordmark and the same
 * theme switch as the landing navbar; there is deliberately no section
 * navigation, because this page has one job.
 *
 * Below `lg` the split collapses to a single column. Below `md` the story
 * column is dropped entirely and the topology falls back to its compact
 * density, so a phone gets logo → small infrastructure visual → form
 * instead of a shrunken diagram.
 */
export default function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden">
      {/* Signature routed-trace fabric, as on the hero */}
      <TraceField className="-z-10 opacity-[0.55]" />

      <header className="ce-container flex items-center justify-between gap-4 py-5">
        <Logo />

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden min-h-11 items-center gap-2 rounded-control px-3 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink sm:inline-flex"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to site
          </Link>

          <ThemeToggle />
        </div>
      </header>

      <main className="ce-container ce-fade-in flex flex-1 items-center py-6 lg:py-8">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-14">
          {/* ------------------------------------ product story */}
          <section className="hidden md:block">
            <p className="ce-eyebrow">Cloud control plane</p>

            <h1 className="mt-3 max-w-xl text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-[1.14] tracking-[-0.025em] text-ink">
              Your infrastructure.
              <br />
              One control plane.
            </h1>

            <p className="mt-3.5 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
              Manage compute, storage, networking and security from one connected cloud
              platform.
            </p>

            <AuthTopology className="mt-6 max-w-xl" />

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[0.8125rem] text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-text"
                  >
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </section>

          {/* --------------------- small-screen infrastructure visual */}
          <AuthTopology variant="compact" className="mx-auto w-full max-w-sm md:hidden" />

          {/* ----------------------------------------------- form */}
          <div className="mx-auto w-full max-w-[26rem] lg:mx-0 lg:justify-self-end">{children}</div>
        </div>
      </main>
    </div>
  );
}
