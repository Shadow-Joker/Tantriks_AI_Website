import { BrandLogo } from '../brand/BrandLogo';
import { Link } from '../../router/Link';
import { COMPANY, MAIN_MENU, PRODUCT_NAME } from '../../lib/site';

const COLUMNS = [
  { label: 'Site', links: [...MAIN_MENU, { label: 'Support', href: '/support' }] },
  {
    label: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Cookie Preferences', href: '/cookie-preferences' },
      { label: 'Refund & Cancellation', href: '/refund-cancellation' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 text-sm text-[var(--ink-secondary)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 mb-12">
          <div className="col-span-2 space-y-5">
            <BrandLogo size={40} />
            <p className="max-w-[44ch] leading-relaxed">
              {PRODUCT_NAME} is a product of {COMPANY.legalName}.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.label} aria-label={col.label}>
              <ul className="space-y-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="inline-block py-1.5 hover:text-[var(--gold-bright)] transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:justify-between gap-3 text-xs text-[var(--ink-muted)] [font-variant-numeric:lining-nums]">
          <p>CIN: {COMPANY.cin}</p>
          <p>&copy; 2026 {COMPANY.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
