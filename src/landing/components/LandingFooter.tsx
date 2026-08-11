import { Github, Linkedin, Twitter } from 'lucide-react';

import Container from './primitives/Container';
import Logo from './primitives/Logo';
import StatusDot from './primitives/StatusDot';
import { FOOTER_COLUMNS } from '../data/footer';
import { scrollToSection } from '../lib/scrollToSection';

const SOCIALS = [
  { icon: Github, label: 'CloudEdge on GitHub', href: 'https://github.com' },
  { icon: Twitter, label: 'CloudEdge on X', href: 'https://x.com' },
  { icon: Linkedin, label: 'CloudEdge on LinkedIn', href: 'https://linkedin.com' },
];

export default function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface pt-10">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[0.875rem] leading-relaxed text-ink-soft">
              One control plane for virtual machines, storage, networking and security across four
              global regions.
            </p>

            <ul className="mt-5 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors duration-200 hover:border-line-strong hover:bg-canvas hover:text-ink"
                  >
                    <social.icon className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink-faint">
                  {column.title}
                </h2>
                <ul className="mt-3.5 space-y-1">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(link.targetId)}
                        className="rounded py-1.5 text-left text-[0.875rem] text-ink-soft transition-colors duration-200 hover:text-accent-text"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-line py-6 sm:flex-row">
          <p className="font-mono text-[0.75rem] text-ink-faint">
            © {year} CloudEdge. All rights reserved.
          </p>

          <a
            href="https://status.cloudedge.com"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 font-mono text-[0.75rem] text-ink-soft transition-colors duration-200 hover:border-ok/40 hover:bg-ok-tint hover:text-ok"
          >
            <StatusDot tone="ok" pulse />
            All systems operational
          </a>
        </div>
      </Container>
    </footer>
  );
}
