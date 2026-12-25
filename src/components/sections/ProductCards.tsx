import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

type Visual = 'booking' | 'records' | 'languages';

const PRODUCTS: { id: string; visual: Visual; name: string; body: string; link: { label: string; href: string } }[] = [
  { id: 'product-appointments', visual: 'booking', name: 'Appointments', body: 'Books appointments during the conversation', link: { label: 'Read an example conversation', href: '#solutions' } },
  { id: 'product-records', visual: 'records', name: 'Records', body: 'Updates your CRM or spreadsheet with the details', link: { label: 'See how it is built', href: '#how-it-is-built' } },
  { id: 'product-languages', visual: 'languages', name: 'Languages', body: 'Speaks English, Hindi, Tamil, Malayalam and Telugu', link: { label: 'See the price', href: '#pricing' } },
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
    <section ref={root} id="products" className="lamp relative py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <h2 className="lg:col-span-7 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[var(--ink)]">
            What it does today
          </h2>
          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[52ch]">
            Every customer uses the same platform, set up with their own business details.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 [perspective:1200px]">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="pc-card gilded group relative flex flex-col bg-[var(--surface)] transition-colors scroll-mt-28 [transform-style:preserve-3d] will-change-transform"
            >
              {/* pointer spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), var(--accent-soft), transparent 60%)',
                }}
              />
              <div className="relative h-48 border-b border-[var(--border)] bg-[radial-gradient(ellipse_at_50%_40%,var(--lamp),transparent_70%)] overflow-hidden">
                <ProductVisual kind={p.visual} />
              </div>
              <div className="relative flex flex-col flex-1 p-6">
                <h3 className="font-display text-2xl text-[var(--ink)] mb-2">{p.name}</h3>
                <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-5">{p.body}</p>
                <a
                  href={p.link.href}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-[var(--ink)] self-start border-b border-[var(--border-strong)] hover:border-[var(--ink)] pb-0.5"
                >
                  {p.link.label}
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
    case 'booking': {
      tl.set(q('.vf-check'), { scale: 0 });
      tl.set(q('.vf-row'), { opacity: 0.35 });
      q('.vf-row').forEach((row, i) => {
        tl.to(row, { opacity: 1, duration: 0.25 });
        tl.to(q('.vf-check')[i], { scale: 1, duration: 0.35, ease: 'back.out(3)' }, '+=0.25');
      });
      tl.to({}, { duration: 1.2 });
      break;
    }
    case 'languages': {
      tl.set(q('.sp-bubble'), { opacity: 0, y: 10 });
      tl.to(q('.sp-bubble'), { opacity: 1, y: 0, duration: 0.4, stagger: 0.45, ease: 'power3.out' });
      tl.to({}, { duration: 1 });
      tl.to(q('.sp-bubble'), { opacity: 0, duration: 0.3 });
      break;
    }
    case 'records': {
      tl.fromTo(q('.au-edge'), { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.35, ease: 'none' });
      tl.fromTo(q('.au-node'), { scale: 1 }, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.35, transformOrigin: '50% 50%' }, 0.2);
      tl.to({}, { duration: 0.8 });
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
    case 'booking':
      return (
        <div data-visual="booking" className={box}>
          <ul className="w-[230px] space-y-2">
            {['Slot found', 'Details taken', 'Appointment booked'].map((t) => (
              <li key={t} className="vf-row flex items-center gap-2.5 bg-[var(--surface)] border border-[var(--border)] px-3 py-2 rounded-[2px]">
                <span className="relative w-4 h-4 border border-[var(--border-strong)] rounded-[2px]">
                  <svg className="vf-check absolute inset-0" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-xs text-[var(--ink)]">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'languages':
      return (
        <div data-visual="languages" className={box}>
          <div className="w-[240px] flex flex-wrap justify-center gap-2">
            {[
              ['en', 'English'],
              ['hi', 'हिन्दी'],
              ['ta', 'தமிழ்'],
              ['ml', 'മലയാളം'],
              ['te', 'తెలుగు'],
            ].map(([lang, label], i) => (
              <span
                key={lang}
                lang={lang}
                className={`sp-bubble text-sm px-3 py-1.5 rounded-[2px] border ${
                  i % 2
                    ? 'bg-[var(--gold)] text-[var(--accent-ink)] border-[var(--gold)]'
                    : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border-strong)]'
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      );
    case 'records':
      return (
        <div data-visual="records" className={box}>
          <svg viewBox="0 0 260 120" className="w-[260px] h-[120px]" aria-hidden="true">
            {[
              'M46 60 L104 30',
              'M46 60 L104 90',
              'M140 30 L206 60',
              'M140 90 L206 60',
            ].map((d) => (
              <g key={d}>
                <path d={d} stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
                <path className="au-edge" d={d} stroke="var(--gold)" strokeWidth="1.5" fill="none" strokeDasharray="60" strokeDashoffset="60" />
              </g>
            ))}
            {[
              [28, 60, 'Call'],
              [122, 30, 'CRM'],
              [122, 90, 'Sheet'],
              [224, 60, 'Done'],
            ].map(([x, y, label]) => (
              <g key={label as string} className="au-node">
                <rect x={(x as number) - 20} y={(y as number) - 13} width="40" height="26" rx="2" fill="var(--surface)" stroke="var(--gold)" />
                <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize="10" fill="var(--gold)" fontFamily="var(--font-body)">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
  }
}
