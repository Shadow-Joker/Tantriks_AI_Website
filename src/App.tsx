import { lazy, Suspense, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/footer/Footer';
import { scrollToAnchor, useRouter } from './router/Router';
import { usePageMetadata } from './hooks/usePageMetadata';
import { PageSkeleton } from './components/loading/PageSkeleton';
import { CinematicLoader } from './components/loading/CinematicLoader';

// Home Landing Sections (Eagerly loaded for instant first paint)
import { Hero } from './components/hero/Hero';
import { CallVideo, ClosingCta, HowItWorks, Pricing, TeamPreview, WhatItDoesToday } from './components/sections/ProductSections';
import { GoldRule } from './components/sections/GoldRule';
import { META } from './lib/site';

// Sub-pages (Code-split for lightweight initial bundle)
const ProductPage = lazy(() => import('./pages/ProductPage').then((m) => ({ default: m.ProductPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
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
  usePageMetadata(META.home.title, META.home.description);

  return (
    <>
      {/* Remounted when the loader opens so the hero intro plays in view. */}
      <Hero key={introKey} />
      <GoldRule />
      <CallVideo />
      <HowItWorks />
      <WhatItDoesToday />
      <GoldRule />
      <Pricing />
      <TeamPreview />
      <ClosingCta />
    </>
  );
}

export default function App() {
  const { pathname } = useRouter();
  const prefersReduced = useReducedMotion();
  const [loading, setLoading] = useState(!import.meta.env.SSR);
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
      case '/nischitham-voice':
        return <ProductPage />;
      case '/about':
        return <AboutPage />;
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
        <CinematicLoader
          onReveal={() => {
            setIntroKey((k) => k + 1);
            if (window.location.hash) scrollToAnchor(window.location.hash, 'instant');
          }}
          onDone={() => setLoading(false)} />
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
