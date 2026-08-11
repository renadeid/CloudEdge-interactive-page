import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TerminalSquare } from 'lucide-react';

import Container from '../landing/components/primitives/Container';

/**
 * Mount point for the CloudEdge dashboard.
 *
 * The dashboard application is not part of this repository, so this route
 * renders an honest placeholder rather than a dead link. Replacing the body
 * of this component with the real console keeps every landing-page CTA,
 * the route path, and the hash URL exactly as they are today.
 */
export default function ConsoleRoute() {
  useEffect(() => {
    document.title = 'CloudEdge Console';
    return () => {
      document.title = 'CloudEdge — Cloud infrastructure, simplified at the edge';
    };
  }, []);

  return (
    <main className="min-h-screen bg-canvas py-24">
      <Container>
        <div className="mx-auto max-w-xl rounded-card border border-line bg-surface p-8 sm:p-10">
          <span className="inline-flex size-11 items-center justify-center rounded-card bg-accent-tint text-accent-text">
            <TerminalSquare className="size-5" aria-hidden="true" />
          </span>

          <h1 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
            CloudEdge Console
          </h1>

          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
            This route is reserved for the CloudEdge dashboard. Mount the console
            application at{' '}
            <code className="rounded bg-canvas-sunk px-1.5 py-0.5 text-[0.8125rem] text-ink">
              /app/cloud-edge
            </code>{' '}
            and every console link on the landing page will resolve here.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-canvas"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to cloudedge.com
          </Link>
        </div>
      </Container>
    </main>
  );
}
