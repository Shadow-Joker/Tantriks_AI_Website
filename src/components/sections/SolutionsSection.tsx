import { useEffect, useRef, useState } from 'react';
import { Stethoscope, Building2, Landmark, ShoppingBag, BedDouble, Truck, type LucideIcon } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';

interface Solution {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  tasks: string[];
  call: { who: 'caller' | 'agent' | 'system'; text: string }[];
}

const SOLUTIONS: Solution[] = [
  {
    id: 'health',
    label: 'Clinics and healthcare',
    icon: Stethoscope,
    summary: 'Front-desk calls for appointments, reminders and patient intake, without putting anyone on hold.',
    tasks: ['Book and reschedule appointments', 'Send reminder and confirmation calls', 'Collect intake details before a visit'],
    call: [
      { who: 'caller', text: 'Can I move my Thursday appointment?' },
      { who: 'agent', text: 'Of course. Friday at 10:30 or Monday at 4:00 are open.' },
      { who: 'caller', text: 'Friday works.' },
      { who: 'system', text: 'Calendar updated · confirmation SMS queued' },
    ],
  },
  {
    id: 'realestate',
    label: 'Real estate',
    icon: Building2,
    summary: 'Qualify every enquiry the moment it comes in and book site visits straight into an agent’s calendar.',
    tasks: ['Qualify buyer and tenant leads', 'Schedule site visits', 'Answer listing questions'],
    call: [
      { who: 'caller', text: 'Is the two-bedroom on Lake Road still available?' },
      { who: 'agent', text: 'It is. What budget and move-in date are you working with?' },
      { who: 'caller', text: 'Around 30k a month, from March.' },
      { who: 'system', text: 'Lead scored · visit offered for Saturday' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance and lending',
    icon: Landmark,
    summary: 'Verification and payment follow-up calls that run on schedule and log every answer.',
    tasks: ['Verify applicant details', 'Payment due reminders', 'Document follow-ups'],
    call: [
      { who: 'agent', text: 'Hi, this is a verification call for your loan application.' },
      { who: 'agent', text: 'Can you confirm your registered address?' },
      { who: 'caller', text: '14 Park Street, second floor.' },
      { who: 'system', text: 'Address matched · application moved to review' },
    ],
  },
  {
    id: 'retail',
    label: 'Retail and e-commerce',
    icon: ShoppingBag,
    summary: 'Order status, returns and delivery questions answered from your live order data.',
    tasks: ['Order status lookups', 'Return and exchange requests', 'Cash-on-delivery confirmation'],
    call: [
      { who: 'caller', text: 'Where is my order?' },
      { who: 'agent', text: 'It left the warehouse this morning and arrives tomorrow by 6 pm.' },
      { who: 'caller', text: 'Great, thanks.' },
      { who: 'system', text: 'Order #48213 looked up · call resolved' },
    ],
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    icon: BedDouble,
    summary: 'Reservations and guest requests handled around the clock, in the guest’s language.',
    tasks: ['Room and table reservations', 'Guest service requests', 'Check-in information'],
    call: [
      { who: 'caller', text: 'Do you have a room for two this weekend?' },
      { who: 'agent', text: 'Yes, a deluxe double is free Friday to Sunday.' },
      { who: 'caller', text: 'Please hold it for me.' },
      { who: 'system', text: 'Booking held · payment link sent' },
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics',
    icon: Truck,
    summary: 'Delivery confirmations and dispatch updates without tying up your coordinators.',
    tasks: ['Delivery slot confirmation', 'Failed-delivery rescheduling', 'Driver dispatch updates'],
    call: [
      { who: 'agent', text: 'Your parcel is due tomorrow. Will someone be home after 2 pm?' },
      { who: 'caller', text: 'No, morning is better.' },
      { who: 'agent', text: 'Done. I have moved it to the 9 to 12 slot.' },
      { who: 'system', text: 'Route updated · driver notified' },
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
  const sol = SOLUTIONS[active];

  // Replay the call transcript each time the industry changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline();
        tl.from('.so-detail > *', { opacity: 0, y: 12, duration: 0.45, stagger: 0.06, ease: 'power3.out' });
        tl.from('.so-line', { opacity: 0, y: 10, duration: 0.4, stagger: 0.55, ease: 'power3.out' }, 0.15);
        tl.from('.so-wave span', { scaleY: 0.2, duration: 0.3, stagger: { each: 0.04, repeat: 5, yoyo: true }, transformOrigin: '50% 50%' }, 0);
      });
    },
    { scope: root, dependencies: [active], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="solutions" className="lamp relative py-24 md:py-32 bg-[var(--bg-alt)]" style={{ '--lamp-x': '70%' } as React.CSSProperties}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[var(--ink)] max-w-[18ch] mb-4">
          The same platform, tuned to each industry
        </h2>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[60ch] mb-12">
          Pick an industry to hear the kind of call Tantriks handles for it.
        </p>

        <div className="grid lg:grid-cols-12 gap-6">
          <div role="tablist" aria-label="Industries" className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2 lg:gap-1">
            {SOLUTIONS.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  id={`solution-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="solution-panel"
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

          <div id="solution-panel" role="tabpanel" className="lg:col-span-8 gilded grid md:grid-cols-2 gap-px bg-[var(--border)]">
            <div className="so-detail bg-[var(--surface)] p-7 flex flex-col">
              <sol.icon className="w-6 h-6 text-[var(--gold)] mb-5" aria-hidden="true" />
              <h3 className="font-display text-3xl text-[var(--ink)] mb-3">{sol.label}</h3>
              <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-6">{sol.summary}</p>
              <ul className="space-y-2.5 mt-auto">
                {sol.tasks.map((t) => (
                  <li key={t} className="flex gap-3 text-sm text-[var(--ink)]">
                    <span className="mt-2.5 w-3 h-px bg-[var(--gold)] shrink-0" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[var(--surface-elevated)] p-7 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--live)]" />
                  Sample call
                </span>
                <span className="so-wave flex items-center gap-[3px] h-5" aria-hidden="true">
                  {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.7].map((h, i) => (
                    <span key={i} className="w-[3px] bg-[var(--gold)]" style={{ height: `${h * 100}%` }} />
                  ))}
                </span>
              </div>
              <ol className="space-y-3">
                {sol.call.map((line, i) => (
                  <li
                    key={`${sol.id}-${i}`}
                    className={`so-line text-sm leading-snug ${
                      line.who === 'system'
                        ? 'font-mono text-xs text-[var(--ink-muted)] border-t border-dashed border-[var(--border-strong)] pt-3'
                        : line.who === 'agent'
                          ? 'text-[var(--ink)] pl-4 border-l-2 border-[var(--gold)]'
                          : 'text-[var(--ink-secondary)] pl-4 border-l-2 border-[var(--border-strong)]'
                    }`}
                  >
                    {line.who !== 'system' && (
                      <span className="block text-[11px] text-[var(--ink-muted)] mb-0.5">{line.who === 'agent' ? 'Tantriks agent' : 'Caller'}</span>
                    )}
                    {line.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
