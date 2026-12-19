import { BrandLogo } from '../brand/BrandLogo';
import { Mail, Phone } from 'lucide-react';
import { Link } from '../../router/Link';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 text-[var(--ink-muted)] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <BrandLogo size={40} />
            </div>

            <p className="font-medium text-[var(--accent)] text-sm mb-3">
              &ldquo;Your business. Your workflows. Your voice AI.&rdquo;
            </p>

            <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-sm mb-6">
              Intelligent voice AI systems designed around the way your business works, with custom architecture, system integration, and a 21-day deployment pathway.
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
          </div>

          <div>
            <h3 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Voice AI solutions</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Voice AI Product', href: '/#product' },
                { name: 'n8n Integration', href: '/#integrations' },
                { name: '21-Day Pathway', href: '/#pathway' },
                { name: 'Demo Access', href: '/#demo' },
                { name: 'Custom Workflows', href: '/#product' },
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
            <h3 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'About', href: '/#about' },
                { name: 'Why Tantriks', href: '/#why-tantriks' },
                { name: '21-Day Pathway', href: '/#pathway' },
                { name: 'Contact us', href: '/contact-us' },
                { name: 'Support', href: '/support' },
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
            <h3 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Ecosystem</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Voice AI Architecture', href: '/#product' },
                { name: 'Connected Ecosystem', href: '/#integrations' },
                { name: 'Demo Experience', href: '/#demo' },
                { name: 'Support Center', href: '/support' },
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
            <h3 className="text-[var(--ink)] font-bold font-display text-sm mb-4">Legal</h3>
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
            &copy; {new Date().getFullYear()} Tantriks AI Solutions. All rights reserved.
          </div>
          <div className="text-[var(--ink-secondary)]">
            Voice AI built around your business.
          </div>
        </div>
      </div>
    </footer>
  );
}
