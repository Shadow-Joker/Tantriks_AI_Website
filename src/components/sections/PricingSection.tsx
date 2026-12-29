import { Link } from '../../router/Link';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import { PRICE, doesToday } from '../../lib/site';
import { gsap, useGSAP } from '../../lib/gsap';

export function PricingSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pr-card', {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.pr-grid', start: 'top 80%', once: true },
        });
        gsap.from('.pr-feature', {
          opacity: 0,
          x: -8,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.pr-grid', start: 'top 70%', once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="pricing" className="lamp relative py-20 md:py-28" style={{ '--lamp-y': '65%' } as React.CSSProperties}>
      <div className="wrap">
        <div className="pr-grid grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-small text-[var(--ink-muted)] mb-3">Pricing</p>
            <h2 className="text-display text-[var(--ink)] [font-variant-numeric:lining-nums]!">
              {PRICE.heading}
            </h2>
            <p className="mt-5 text-body text-[var(--ink-secondary)] leading-relaxed">{PRICE.text}</p>
          </div>

          <article className="pr-card lg:col-span-5 relative flex flex-col p-7 border gilded gilded-double bg-[var(--surface-elevated)] text-[var(--ink)] border-[var(--border-strong)]">
            <h3 className="text-title mb-6">Nischitham Voice</h3>
            <ul className="space-y-2.5 mb-8">
              {doesToday().map((f) => (
                <li key={f} className="pr-feature flex gap-2.5 text-body">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--gold)]" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact-us"
              className="btn btn-gild mt-auto"
            >
              Contact us to get started
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
