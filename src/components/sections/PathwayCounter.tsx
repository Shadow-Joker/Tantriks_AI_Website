import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

/**
 * Engraved numeral that counts 21 → 1 as the pathway ledger scrolls past (design_33.md §7).
 * Text is written directly to the DOM so scrolling never re-renders React.
 */
export function PathwayCounter({ track }: { track: React.RefObject<HTMLElement | null> }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      // The ledger renders after this component, so look it up in the DOM when the ref isn't set yet.
      const trackEl =
        track.current ?? root.current?.closest('section')?.querySelector<HTMLElement>('[data-pathway-ledger]') ?? null;
      if (!trackEl || !num.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let last = 21;
        ScrollTrigger.create({
          trigger: trackEl,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: true,
          onUpdate: (self) => {
            const day = Math.max(1, Math.round(21 - self.progress * 20));
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            if (day !== last && num.current) {
              last = day;
              num.current.textContent = String(day);
              gsap.fromTo(num.current, { opacity: 0.35, y: 6 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', overwrite: true });
            }
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="flex items-end gap-5 pb-5 border-b border-[var(--border)]">
      <span
        ref={num}
        aria-hidden="true"
        className="font-display text-[7rem] leading-[0.8] text-[var(--gold)] tabular-nums [font-variant-numeric:lining-nums_tabular-nums] min-w-[2ch]"
        style={{ textShadow: '0 1px 0 var(--gold-deep), 0 0 40px var(--lamp)' }}
      >
        21
      </span>
      <span className="pb-2 flex-1">
        <span className="block font-display italic text-xl text-[var(--ink)]">days to a deployment plan</span>
        <span className="mt-3 block h-px bg-[var(--border-strong)] overflow-hidden">
          <span ref={bar} className="block h-full bg-[var(--gold)] origin-left" style={{ transform: 'scaleX(0)' }} />
        </span>
      </span>
      <span className="sr-only">The pathway runs for 21 days from first contact.</span>
    </div>
  );
}
