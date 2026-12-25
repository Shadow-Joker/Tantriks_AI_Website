import { Link } from '../../router/Link';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';

const PLANS = [
  {
    name: 'Demo access',
    price: 'Limited period',
    body: 'Try a working voice agent on your own scenarios before you commit to anything.',
    features: ['Hands-on demo environment', 'Sample workflows for your industry', 'A walkthrough call with our team'],
    cta: 'Request demo access',
    featured: false,
  },
  {
    name: 'Pilot build',
    price: 'Quoted per project',
    body: 'One voice agent, built for one workflow and connected to the systems it needs.',
    features: ['Custom agent behaviour and tone', 'n8n and API integration', 'Hosting on Tantriks Cloud', 'Deployment plan within 21 days'],
    cta: 'Plan a pilot',
    featured: true,
  },
  {
    name: 'Full deployment',
    price: 'Quoted per project',
    body: 'Several agents across your operations, with dashboards and ongoing tuning.',
    features: ['Multiple voice agents', 'Dashboards and call analytics', 'Access and data controls', 'Ongoing improvements'],
    cta: 'Talk to sales',
    featured: false,
  },
];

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
    <section ref={root} id="pricing" className="lamp relative py-24 md:py-32" style={{ '--lamp-y': '65%' } as React.CSSProperties}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <h2 className="lg:col-span-7 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[var(--ink)]">
            Priced for what you build, not per seat
          </h2>
          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
            Every system is scoped to your workflow, so we quote after the first conversation. Most teams start with a demo, then a single-workflow pilot.
          </p>
        </div>

        <div className="pr-grid grid md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`pr-card relative flex flex-col p-7 border ${
                plan.featured
                  ? 'gilded gilded-double bg-[var(--surface-elevated)] text-[var(--ink)] border-[var(--border-strong)]'
                  : 'bg-[var(--surface)]/70 text-[var(--ink)] border-[var(--border)]'
              }`}
            >
              {plan.featured && (
                <span className="absolute top-7 right-7 font-display italic text-base text-[var(--gold)]">
                  Most teams start here
                </span>
              )}
              <h3 className="font-display text-2xl mb-1">{plan.name}</h3>
              <p className={`text-sm mb-5 ${plan.featured ? 'text-[var(--gold)]' : 'text-[var(--ink-muted)]'}`}>{plan.price}</p>
              <p className={`text-[15px] leading-relaxed mb-6 ${'text-[var(--ink-secondary)]'}`}>{plan.body}</p>
              <ul className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="pr-feature flex gap-2.5 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[var(--gold)]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact-us"
                className={`mt-auto inline-flex items-center justify-center h-11 px-5 text-sm font-medium rounded-[2px] transition-colors ${
                  plan.featured
                    ? 'btn-gild bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                    : 'border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)]'
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
