import { BrandLogo } from '../brand/BrandLogo';
import { Mail, Phone } from 'lucide-react';
import { COMPANY } from '../../lib/site';
import { Link } from '../../router/Link';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 text-[var(--ink-muted)] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <BrandLogo size={40} />
            </div>

            <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-sm mb-6">
              Nischitham Voice is a product of {COMPANY.legalName}.
            </p>

            <div className="space-y-2.5 text-sm text-[var(--ink-secondary)]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <a href="mailto:info@tantriks.co.in" className="hover:text-[var(--accent)] underline underline-offset-4 transition-colors">
                  info@tantriks.co.in
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <a href="tel:+919123555456" className="hover:text-[var(--accent)] underline underline-offset-4 transition-colors">
                  +91 9123555456
                </a>
              </div>
            </div>
            <SocialLinks />
          </div>

          <div>
            <h2 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Product</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'What it does today', href: '/#products' },
                { name: 'For clinics', href: '/voice-ai-for-clinics' },
                { name: 'For real estate', href: '/voice-ai-for-real-estate' },
                { name: 'For service businesses', href: '/voice-ai-for-service-businesses' },
                { name: 'How it is built', href: '/#how-it-is-built' },
                { name: 'Pricing', href: '/#pricing' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[var(--ink)] font-bold font-display text-sm mb-4">About</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'About Tantriks', href: '/#about' },
                { name: 'Team', href: '/#team' },
                { name: 'Founder story', href: '/#founder-story' },
                { name: 'Company details', href: '/#company-details' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Contact</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Contact us', href: '/contact-us' },
                { name: 'Support', href: '/support' },
                { name: 'Questions', href: '/#faq' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Legal</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Privacy Policy', href: '/privacy-policy' },
                { name: 'Terms & Conditions', href: '/terms-and-conditions' },
                { name: 'Cookie Preferences', href: '/cookie-preferences' },
                { name: 'Refund & Cancellation', href: '/refund-cancellation' },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[var(--ink-muted)] text-xs">
          <div>
            &copy; 2026 {COMPANY.legalName}. All rights reserved.
          </div>
          <div className="text-[var(--ink-secondary)]">
            CIN: {COMPANY.cin}
          </div>
        </div>
      </div>
    </footer>
  );
}
