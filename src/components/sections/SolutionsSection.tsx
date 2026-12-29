import { useEffect, useRef, useState } from 'react';
import { Stethoscope, Building2, Wrench, type LucideIcon } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import { Link } from '../../router/Link';

interface Solution {
  id: string;
  page: string;
  label: string;
  icon: LucideIcon;
  tasks: string[];
  call: { who: 'caller' | 'agent' | 'system'; text: string }[];
}

// The conversations are illustrations, labelled as examples on the page.
const SOLUTIONS: Solution[] = [
  {
    id: 'clinics',
    page: '/voice-ai-for-clinics',
    label: 'Clinics',
    icon: Stethoscope,
    tasks: ['Appointment booking', 'Updated records'],
    call: [
      { who: 'caller', text: 'Can I see the doctor on Friday?' },
      { who: 'agent', text: 'Friday at 10:30 is open. Shall I book it?' },
      { who: 'caller', text: 'Yes, please.' },
      { who: 'system', text: 'Appointment booked, details recorded' },
    ],
  },
  {
    id: 'realestate',
    page: '/voice-ai-for-real-estate',
    label: 'Real estate',
    icon: Building2,
    tasks: ['Enquiries', 'Site-visit bookings'],
    call: [
      { who: 'caller', text: 'I would like to visit the two-bedroom flat.' },
      { who: 'agent', text: 'Saturday at 11 is open. Does that suit you?' },
      { who: 'caller', text: 'Saturday works.' },
      { who: 'system', text: 'Site visit booked, details recorded' },
    ],
  },
  {
    id: 'services',
    page: '/voice-ai-for-service-businesses',
    label: 'Service businesses',
    icon: Wrench,
    tasks: ['Bookings', 'Updated records'],
    call: [
      { who: 'caller', text: 'I need my AC serviced this week.' },
      { who: 'agent', text: 'Thursday afternoon is open. Shall I book it?' },
      { who: 'caller', text: 'Yes, Thursday is fine.' },
      { who: 'system', text: 'Booking made, details recorded' },
    ],
  },
];

export function SolutionsSection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Menu links such as #solution-realestate open the matching industry.
  useEffect(() => {
    const onAnchor = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      const i = SOLUTIONS.findIndex((s) => `#solution-${s.id}` === href);
      if (i >= 0) setActive(i);
    };
    window.addEventListener('tantriks:anchor', onAnchor);
    return () => window.removeEventListener('tantriks:anchor', onAnchor);
  }, []);

  // Replay the call transcript each time the industry changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline();
        tl.from('.so-panel:not([hidden]) .so-detail > *', { opacity: 0, y: 12, duration: 0.45, stagger: 0.06, ease: 'power3.out' });
        tl.from('.so-panel:not([hidden]) .so-line', { opacity: 0, y: 10, duration: 0.4, stagger: 0.55, ease: 'power3.out' }, 0.15);
        tl.from('.so-panel:not([hidden]) .so-wave span', { scaleY: 0.2, duration: 0.3, stagger: { each: 0.04, repeat: 5, yoyo: true }, transformOrigin: '50% 50%' }, 0);
      });
    },
    { scope: root, dependencies: [active], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="solutions" className="lamp relative py-24 md:py-32 bg-[var(--bg-alt)]" style={{ '--lamp-x': '70%' } as React.CSSProperties}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[var(--ink)] max-w-[18ch] mb-4">
          Who it is for
        </h2>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[60ch] mb-12">
          Pick a business type to read an example conversation
        </p>

        <div className="grid lg:grid-cols-12 gap-6">
          <div role="tablist" aria-label="Business types" className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-2 lg:gap-1">
            {SOLUTIONS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  id={`solution-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`solution-panel-${s.id}`}
                  onClick={() => setActive(i)}
                  className={`min-w-0 flex items-center gap-2.5 lg:gap-3 px-3 lg:px-4 py-3 lg:py-3.5 text-left border rounded-[2px] cursor-pointer transition-colors ${
                    on
                      ? 'bg-[var(--surface)] border-[var(--gold)] text-[var(--ink)]'
                      : 'border-[var(--border)] lg:border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/60'
                  }`}
                >
                  <s.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[15px] leading-tight lg:whitespace-nowrap">{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* Every example stays in the page, so search engines can read them all. */}
          {SOLUTIONS.map((sol, i) => (
          <div
              key={sol.id}
              id={`solution-panel-${sol.id}`}
              role="tabpanel"
              aria-labelledby={`solution-${sol.id}`}
              hidden={i !== active}
              className="so-panel lg:col-span-8 gilded grid md:grid-cols-2 gap-px bg-[var(--border)]">
            <div className="so-detail bg-[var(--surface)] p-7 flex flex-col">
              <sol.icon className="w-6 h-6 text-[var(--gold)] mb-5" aria-hidden="true" />
              <h3 className="font-display text-3xl text-[var(--ink)] mb-3">{sol.label}</h3>
              <ul className="space-y-2.5 mt-auto">
                {sol.tasks.map((t) => (
                  <li key={t} className="flex gap-3 text-sm text-[var(--ink)]">
                    <span className="mt-2.5 w-3 h-px bg-[var(--gold)] shrink-0" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={sol.page} className="mt-6 w-fit text-sm text-[var(--ink)] underline underline-offset-4 decoration-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors">
                More about {sol.label.toLowerCase()}
              </Link>
            </div>

            <div className="bg-[var(--surface-elevated)] p-7 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--live)]" />
                  Example conversation
                </span>
                <span className="so-wave flex items-center gap-[3px] h-5" aria-hidden="true">
                  {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.7].map((h, n) => (
                    <span key={n} className="w-[3px] bg-[var(--gold)]" style={{ height: `${h * 100}%` }} />
                  ))}
                </span>
              </div>
              <ol className="space-y-3">
                {sol.call.map((line, n) => (
                  <li
                    key={`${sol.id}-${n}`}
                    className={`so-line text-sm leading-snug ${
                      line.who === 'system'
                        ? 'font-mono text-xs text-[var(--ink-muted)] border-t border-dashed border-[var(--border-strong)] pt-3'
                        : line.who === 'agent'
                          ? 'text-[var(--ink)] pl-4 border-l-2 border-[var(--gold)]'
                          : 'text-[var(--ink-secondary)] pl-4 border-l-2 border-[var(--border-strong)]'
                    }`}
                  >
                    {line.who !== 'system' && (
                      <span className="block text-[11px] text-[var(--ink-muted)] mb-0.5">{line.who === 'agent' ? 'Nischitham Voice' : 'Caller'}</span>
                    )}
                    {line.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}
