import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';

import Container from './primitives/Container';
import CtaButton from './primitives/CtaButton';
import Logo from './primitives/Logo';
import ThemeToggle from './primitives/ThemeToggle';
import { NAV_LINKS, NAV_SECTION_IDS } from '../data/navigation';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { scrollToSection } from '../lib/scrollToSection';
import { CONSOLE_ROUTE, SIGN_IN_ROUTE } from '../../lib/routes';

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(NAV_SECTION_IDS);

  // Frosted at the top, more solid once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock the page behind the open mobile sheet.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Escape closes the mobile sheet.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavigate = (id: string) => {
    // The mobile sheet lives inside the fixed header, so closing it can't
    // shift the document — the scroll can start in the same tick.
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
    >
      <Container>
        {/* Floating glass bar, aligned to the same grid as every section */}
        <nav
          className={`flex h-[62px] items-center justify-between gap-6 rounded-card border px-3 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] sm:px-4 ${
            scrolled
              ? 'border-line bg-surface/90 shadow-panel'
              : 'border-line/70 bg-surface/65 shadow-hairline'
          }`}
          aria-label="Main"
        >
          <Logo />

          {/* Desktop links — centred between the logo and the actions */}
          <ul className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`group relative rounded-control px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? 'text-accent-text' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {/* Green underline that grows from the centre */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1 h-0.5 origin-center rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Link
              to={SIGN_IN_ROUTE}
              className="rounded-control px-3 py-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink"
            >
              Sign in
            </Link>
            <CtaButton to={CONSOLE_ROUTE} variant="primary">
              Open Console
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaButton>
          </div>

          {/* Mobile actions — the toggle stays reachable without opening the menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="ce-press inline-flex size-10 items-center justify-center rounded-pill border border-line text-ink transition-colors duration-200 hover:border-line-strong hover:bg-canvas-sunk"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile sheet — a floating panel matching the bar above it */}
      <div id="mobile-menu" hidden={!menuOpen} className="lg:hidden">
        <Container className="pt-2">
          <div className="ce-dialog-in rounded-card border border-line bg-surface/95 p-4 shadow-panel backdrop-blur-xl">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className={`flex min-h-12 w-full items-center rounded-control px-3 text-left text-[0.9375rem] font-medium transition-colors duration-200 ${
                    activeId === link.id
                      ? 'bg-accent-tint text-accent-text'
                      : 'text-ink hover:bg-canvas-sunk'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
            <CtaButton to={SIGN_IN_ROUTE} variant="secondary" size="lg">
              Sign in
            </CtaButton>
            <CtaButton to={CONSOLE_ROUTE} variant="primary" size="lg">
              Open Console
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaButton>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}
