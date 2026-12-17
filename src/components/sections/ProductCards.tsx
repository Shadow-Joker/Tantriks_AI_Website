import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

type Visual = 'reception' | 'verification' | 'support' | 'automation' | 'cloud' | 'dashboards';

interface Product {
  id: string;
  visual: Visual;
  group: 'Voice agent' | 'Platform';
  name: string;
  body: string;
  points: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'product-reception',
    visual: 'reception',
    group: 'Voice agent',
    name: 'Voice receptionist',
    body: 'Answers every inbound call, works out what the caller needs and sends them to the right queue or person.',
    points: ['Intent detection', 'Call routing', 'After-hours cover'],
  },
  {
    id: 'product-verification',
    visual: 'verification',
    group: 'Voice agent',
    name: 'Verification calls',
    body: 'Places outbound confirmation and check-in calls, records the answers and updates your records.',
    points: ['Identity checks', 'Appointment confirmations', 'Follow-ups'],
  },
  {
    id: 'product-support',
    visual: 'support',
    group: 'Voice agent',
    name: 'Support agent',
    body: 'Handles routine customer requests by voice and writes a structured summary back for your team.',
    points: ['Account lookups', 'Ticket creation', 'Call summaries'],
  },
  {
    id: 'product-automation',
    visual: 'automation',
    group: 'Platform',
    name: 'n8n automation',
    body: 'Every call can start an n8n workflow, so bookings, CRM updates and alerts happen while the caller is still on the line.',
    points: ['Event triggers', 'Multi-step flows', 'Two-way APIs'],
  },
  {
    id: 'product-cloud',
    visual: 'cloud',
    group: 'Platform',
    name: 'Tantriks Cloud',
    body: 'Your voice system is hosted on dedicated Tantriks infrastructure with access and data rules set for your business.',
    points: ['Dedicated hosting', 'Access controls', 'Data rules'],
  },
  {
    id: 'product-dashboards',
    visual: 'dashboards',
    group: 'Platform',
    name: 'Dashboards',
    body: 'Web dashboards for call logs, outcomes and settings, built around the numbers your team actually checks.',
    points: ['Call logs', 'Outcome analytics', 'System controls'],
  },
];

export function ProductCards() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', fine: '(pointer: fine)' },
        (mctx) => {
          const { motion, fine } = mctx.conditions as { motion: boolean; fine: boolean };
          if (!motion) return;

          // One orchestrated reveal: cards wipe up in a stagger as the grid enters.
          gsap.set('.pc-card', { clipPath: 'inset(100% 0% 0% 0%)', y: 40 });
          ScrollTrigger.batch('.pc-card', {
            start: 'top 85%',
            once: true,
            onEnter: (els) =>
              gsap.to(els, {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                duration: 0.9,
                ease: 'expo.out',
                stagger: 0.09,
              }),
          });

          // Each card's diagram runs only while the card is on screen.
          gsap.utils.toArray<HTMLElement>('.pc-card').forEach((card) => {
            const tl = buildLoop(card);
            if (!tl) return;
            ScrollTrigger.create({
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
            });
          });

          // Pointer tilt and spotlight on fine pointers.
          if (fine && contextSafe) {
            const cleanups: (() => void)[] = [];
            gsap.utils.toArray<HTMLElement>('.pc-card').forEach((card) => {
              const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
              const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
              const move = contextSafe((e: PointerEvent) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                ry((px - 0.5) * 6);
                rx((0.5 - py) * 6);
                card.style.setProperty('--mx', `${px * 100}%`);
                card.style.setProperty('--my', `${py * 100}%`);
              });
              const leave = contextSafe(() => {
                rx(0);
                ry(0);
              });
              card.addEventListener('pointermove', move);
              card.addEventListener('pointerleave', leave);
              cleanups.push(() => {
                card.removeEventListener('pointermove', move);
                card.removeEventListener('pointerleave', leave);
              });
            });
            return () => cleanups.forEach((fn) => fn());
          }
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} id="products" className="relative py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <h2 className="lg:col-span-7 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[var(--ink)]">
            Six building blocks.
            <br />
            One voice system shaped to your work.
          </h2>
          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[52ch]">
            Start with the agent that fixes your biggest bottleneck. Every agent runs on the same platform, so adding the next one means connecting it, not starting over.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 [perspective:1200px]">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="pc-card group relative flex flex-col bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors rounded-[3px] overflow-hidden scroll-mt-28 [transform-style:preserve-3d] will-change-transform"
            >
              {/* pointer spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), var(--accent-soft), transparent 60%)',
                }}
              />
              <div className="relative h-48 border-b border-[var(--border)] bg-[var(--surface-subtle)] overflow-hidden">
                <ProductVisual kind={p.visual} />
              </div>
              <div className="relative flex flex-col flex-1 p-6">
                <p className="text-xs text-[var(--ink-muted)] mb-2">{p.group}</p>
                <h3 className="font-display text-2xl text-[var(--ink)] mb-2">{p.name}</h3>
                <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-5">{p.body}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 mb-5">
                  {p.points.map((pt) => (
                    <li key={pt} className="text-xs text-[var(--ink-secondary)] border border-[var(--border)] px-2 py-1 rounded-[2px]">
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--ink)] self-start border-b border-[var(--border-strong)] hover:border-[var(--ink)] pb-0.5"
                >
                  See it in the demo
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- looping diagram timelines ---------- */

function buildLoop(card: HTMLElement): gsap.core.Timeline | null {
  const kind = card.querySelector<HTMLElement>('[data-visual]')?.dataset.visual as Visual | undefined;
  const q = gsap.utils.selector(card);
  const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'power2.inOut' } });

  switch (kind) {
    case 'reception': {
      tl.fromTo(q('.rc-ring'), { scale: 0.6, opacity: 0.7 }, { scale: 1.8, opacity: 0, duration: 1.2, stagger: 0.3, transformOrigin: '50% 50%', ease: 'power1.out' });
      const target = gsap.utils.random(0, 2, 1);
      tl.fromTo(q('.rc-dot'), { x: 0, y: 0, opacity: 1 }, { x: 150, y: (target - 1) * 46, duration: 0.9 }, '-=0.6');
      tl.to(q('.rc-queue')[target], { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', duration: 0.2 }, '-=0.1');
      tl.to(q('.rc-queue')[target], { backgroundColor: 'var(--surface)', color: 'var(--ink)', duration: 0.4, delay: 0.8 });
      tl.set(q('.rc-dot'), { opacity: 0 });
      break;
    }
    case 'verification': {
      tl.set(q('.vf-check'), { scale: 0 });
      tl.set(q('.vf-row'), { opacity: 0.35 });
      q('.vf-row').forEach((row, i) => {
        tl.to(row, { opacity: 1, duration: 0.25 });
        tl.to(q('.vf-check')[i], { scale: 1, duration: 0.35, ease: 'back.out(3)' }, '+=0.25');
      });
      tl.to({}, { duration: 1.2 });
      break;
    }
    case 'support': {
      tl.set(q('.sp-bubble'), { opacity: 0, y: 10 });
      tl.set(q('.sp-bar'), { scaleX: 0 });
      tl.to(q('.sp-bubble'), { opacity: 1, y: 0, duration: 0.4, stagger: 0.7, ease: 'power3.out' });
      tl.to(q('.sp-bar'), { scaleX: 1, duration: 1, transformOrigin: '0 50%', ease: 'power1.inOut' });
      tl.to({}, { duration: 1 });
      tl.to(q('.sp-bubble'), { opacity: 0, duration: 0.3 });
      break;
    }
    case 'automation': {
      tl.fromTo(q('.au-edge'), { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.35, ease: 'none' });
      tl.fromTo(q('.au-node'), { scale: 1 }, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.35, transformOrigin: '50% 50%' }, 0.2);
      tl.to({}, { duration: 0.8 });
      break;
    }
    case 'cloud': {
      q('.cl-led').forEach((led) => {
        tl.to(led, { opacity: 0.25, duration: 0.15, yoyo: true, repeat: 3, ease: 'none' }, gsap.utils.random(0, 1.6));
      });
      tl.fromTo(q('.cl-scan'), { y: -10 }, { y: 150, duration: 2.2, ease: 'none' }, 0);
      break;
    }
    case 'dashboards': {
      tl.fromTo(q('.db-bar'), { scaleY: 0.1 }, { scaleY: () => gsap.utils.random(0.35, 1), duration: 0.8, stagger: 0.06, transformOrigin: '50% 100%', ease: 'power3.out' });
      tl.fromTo(q('.db-line'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' }, 0.2);
      tl.to({}, { duration: 1.2 });
      tl.to(q('.db-bar'), { scaleY: 0.1, duration: 0.5, stagger: 0.03 });
      break;
    }
    default:
      return null;
  }
  return tl;
}

/* ---------- diagram markup ---------- */

function ProductVisual({ kind }: { kind: Visual }) {
  const box = 'absolute inset-0 flex items-center justify-center';
  switch (kind) {
    case 'reception':
      return (
        <div data-visual="reception" className={box}>
          <div className="relative w-[260px] h-[150px]">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12">
              <span className="rc-ring absolute inset-0 rounded-full border border-[var(--ink-muted)]" />
              <span className="rc-ring absolute inset-0 rounded-full border border-[var(--ink-muted)]" />
              <span className="absolute inset-0 rounded-full bg-[var(--ink)] grid place-items-center text-[var(--surface)] text-xs">Call</span>
            </div>
            <span className="rc-dot absolute left-[56px] top-1/2 -mt-1 w-2 h-2 rounded-full bg-[var(--ink)] opacity-0" />
            <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-between py-1">
              {['Bookings', 'Billing', 'Front desk'].map((qn) => (
                <span key={qn} className="rc-queue text-xs text-[var(--ink)] bg-[var(--surface)] border border-[var(--border-strong)] px-2.5 py-1.5 rounded-[2px] w-[86px]">
                  {qn}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    case 'verification':
      return (
        <div data-visual="verification" className={box}>
          <ul className="w-[230px] space-y-2">
            {['Name confirmed', 'Date of birth matched', 'Appointment kept'].map((t) => (
              <li key={t} className="vf-row flex items-center gap-2.5 bg-[var(--surface)] border border-[var(--border)] px-3 py-2 rounded-[2px]">
                <span className="relative w-4 h-4 border border-[var(--border-strong)] rounded-[2px]">
                  <svg className="vf-check absolute inset-0" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-xs text-[var(--ink)]">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'support':
      return (
        <div data-visual="support" className={box}>
          <div className="w-[240px] space-y-1.5">
            <p className="sp-bubble text-xs bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1.5 rounded-[2px] w-fit">Where is my refund?</p>
            <p className="sp-bubble text-xs bg-[var(--ink)] text-[var(--surface)] px-2.5 py-1.5 rounded-[2px] w-fit ml-auto">Issued on the 12th. It lands in 3 days.</p>
            <div className="pt-2">
              <p className="text-[11px] text-[var(--ink-muted)] mb-1">Writing summary</p>
              <div className="h-1.5 bg-[var(--border)] rounded-[1px] overflow-hidden">
                <span className="sp-bar block h-full bg-[var(--ink)]" />
              </div>
            </div>
          </div>
        </div>
      );
    case 'automation':
      return (
        <div data-visual="automation" className={box}>
          <svg viewBox="0 0 260 120" className="w-[260px] h-[120px]" aria-hidden="true">
            {[
              'M46 60 L104 30',
              'M46 60 L104 90',
              'M140 30 L206 60',
              'M140 90 L206 60',
            ].map((d) => (
              <g key={d}>
                <path d={d} stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
                <path className="au-edge" d={d} stroke="var(--ink)" strokeWidth="1.5" fill="none" strokeDasharray="60" strokeDashoffset="60" />
              </g>
            ))}
            {[
              [28, 60, 'Call'],
              [122, 30, 'CRM'],
              [122, 90, 'n8n'],
              [224, 60, 'Done'],
            ].map(([x, y, label]) => (
              <g key={label as string} className="au-node">
                <rect x={(x as number) - 20} y={(y as number) - 13} width="40" height="26" rx="2" fill="var(--surface)" stroke="var(--ink)" />
                <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize="10" fill="var(--ink)" fontFamily="var(--font-body)">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    case 'cloud':
      return (
        <div data-visual="cloud" className={box}>
          <div className="relative w-[220px] space-y-2">
            {['voice-runtime', 'speech-models', 'workflow-bridge', 'audit-log'].map((name) => (
              <div key={name} className="flex items-center gap-2 bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 rounded-[2px]">
                <span className="cl-led w-1.5 h-1.5 rounded-full bg-[var(--live)]" />
                <span className="text-[11px] text-[var(--ink)] font-mono">{name}</span>
                <span className="ml-auto flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((b) => (
                    <span key={b} className="w-1 h-2.5 bg-[var(--border-strong)]" />
                  ))}
                </span>
              </div>
            ))}
            <span className="cl-scan pointer-events-none absolute -left-2 -right-2 top-0 h-px bg-[var(--ink)] opacity-30" />
          </div>
        </div>
      );
    case 'dashboards':
      return (
        <div data-visual="dashboards" className={box}>
          <div className="relative w-[240px] h-[120px] bg-[var(--surface)] border border-[var(--border)] rounded-[2px] p-3">
            <div className="absolute inset-x-3 bottom-3 top-6 flex items-end gap-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="db-bar flex-1 h-full bg-[var(--border-strong)]" style={{ transform: 'scaleY(0.5)', transformOrigin: '50% 100%' }} />
              ))}
            </div>
            <svg viewBox="0 0 216 80" className="absolute inset-x-3 bottom-3 top-6 w-[calc(100%-24px)] h-[calc(100%-36px)]" preserveAspectRatio="none" aria-hidden="true">
              <path className="db-line" d="M0 60 C30 50 40 30 70 36 S120 14 150 22 S200 8 216 6" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeDasharray="300" strokeDashoffset="0" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="relative text-[10px] text-[var(--ink-muted)]">Calls resolved this week</p>
          </div>
        </div>
      );
  }
}
