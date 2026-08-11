import CloudExplorer from './components/explorer/CloudExplorer';
import CreateVmDemo from './components/vm-demo/CreateVmDemo';
import FinalCta from './components/FinalCta';
import HeroSection from './components/HeroSection';
import InfrastructureStory from './components/InfrastructureStory';
import LandingFooter from './components/LandingFooter';
import LandingNavbar from './components/LandingNavbar';
import ProductShowcase from './components/ProductShowcase';
import SecuritySection from './components/SecuritySection';

/**
 * Section order follows the product's single goal — create and manage a VM.
 * The demo sits directly under the hero because it *is* the product; the
 * supporting sections explain what surrounds it, in the order a visitor
 * needs them: what the platform is, how a deployment unfolds, what keeps it
 * safe, and how to drive it from code.
 *
 * There is deliberately no standalone regions or platform-statistics band —
 * region choice belongs inside the VM wizard, where it changes something.
 */
export default function LandingPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-on-accent"
      >
        Skip to content
      </a>

      <LandingNavbar />

      <main id="main" className="ce-fade-in">
        <HeroSection />
        <CreateVmDemo />
        <CloudExplorer />
        <InfrastructureStory />
        <SecuritySection />
        <ProductShowcase />
        <FinalCta />
      </main>

      <LandingFooter />
    </>
  );
}
