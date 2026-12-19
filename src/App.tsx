import { lazy, Suspense, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/footer/Footer';
import { useRouter } from './router/Router';
import { usePageMetadata } from './hooks/usePageMetadata';
import { PageSkeleton } from './components/loading/PageSkeleton';
import { CinematicLoader } from './components/loading/CinematicLoader';

// Home Landing Sections (Eagerly loaded for instant first paint)
import { Hero } from './components/hero/Hero';
import { ProblemChaosToStructure } from './components/sections/ProblemChaosToStructure';
import { ProductRevealStudio } from './components/sections/ProductRevealStudio';
import { FeatureStorySticky } from './components/sections/FeatureStorySticky';
import { EcosystemSpatial } from './components/sections/EcosystemSpatial';
import { MetricsSocialProof } from './components/sections/MetricsSocialProof';
import { FinalCTAClimax } from './components/sections/FinalCTAClimax';
import { ProductCards } from './components/sections/ProductCards';
import { SolutionsSection } from './components/sections/SolutionsSection';
import { PricingSection } from './components/sections/PricingSection';
import { FaqSection } from './components/sections/FaqSection';
import { GoldRule } from './components/sections/GoldRule';

// Sub-pages (Code-split for lightweight initial bundle)
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsConditionsPage = lazy(() => import('./pages/TermsConditionsPage').then((m) => ({ default: m.TermsConditionsPage })));
const CookiePreferencesPage = lazy(() => import('./pages/CookiePreferencesPage').then((m) => ({ default: m.CookiePreferencesPage })));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage })));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })));
const AccessDeniedPage = lazy(() => import('./pages/AccessDeniedPage').then((m) => ({ default: m.AccessDeniedPage })));
const MaintenancePage = lazy(() => import('./pages/MaintenancePage').then((m) => ({ default: m.MaintenancePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const SupportPage = lazy(() => import('./pages/SupportPage').then((m) => ({ default: m.SupportPage })));
const RefundCancellationPage = lazy(() => import('./pages/RefundCancellationPage').then((m) => ({ default: m.RefundCancellationPage })));
const PaymentFailedPage = lazy(() => import('./pages/PaymentFailedPage').then((m) => ({ default: m.PaymentFailedPage })));

function LandingPage({ introKey }: { introKey: number }) {
  usePageMetadata(
    'Tantriks AI Solutions | Voice AI built around your business',
    'Tantriks AI Solutions builds intelligent voice AI systems designed around the way your business works. From first contact to deployment discussions in 21 days.'
  );

  return (
    <>
      {/* Order follows the navbar: Explore, Products, Solutions, Pricing, Partners, More */}
      <div id="explore">
        {/* Remounted when the loader opens so the hero intro plays in view. */}
        <Hero key={introKey} />
        <ProblemChaosToStructure />
      </div>
      <GoldRule />
      <ProductCards />
      <ProductRevealStudio />
      <GoldRule />
      <SolutionsSection />
      <FeatureStorySticky />
      <GoldRule />
      <PricingSection />
      <div id="partners">
        <EcosystemSpatial />
      </div>
      <GoldRule />
      <div id="more">
        <MetricsSocialProof />
        <FaqSection />
      </div>
      <GoldRule />
      <FinalCTAClimax />
    </>
  );
}

export default function App() {
  const { pathname } = useRouter();
  const prefersReduced = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const renderCurrentPage = () => {
    switch (pathname) {
      case '/':
        return <LandingPage introKey={introKey} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/terms-and-conditions':
        return <TermsConditionsPage />;
      case '/cookie-preferences':
        return <CookiePreferencesPage />;
      case '/verify-email':
        return <VerifyEmailPage />;
      case '/reset-password':
        return <ResetPasswordPage />;
      case '/access-denied':
        return <AccessDeniedPage />;
      case '/maintenance':
        return <MaintenancePage />;
      case '/contact-us':
        return <ContactPage />;
      case '/support':
        return <SupportPage />;
      case '/refund-cancellation':
        return <RefundCancellationPage />;
      case '/payment-failed':
        return <PaymentFailedPage />;
      case '/404':
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="relative min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      {loading && (
        <CinematicLoader onReveal={() => setIntroKey((k) => k + 1)} onDone={() => setLoading(false)} />
      )}
      {!prefersReduced && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left z-[71] pointer-events-none"
          aria-hidden="true"
        />
      )}

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <Suspense fallback={<PageSkeleton />}>
          {renderCurrentPage()}
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
