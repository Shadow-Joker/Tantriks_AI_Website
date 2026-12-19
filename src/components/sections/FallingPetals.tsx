import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';

/** A few gold petals that fall once when the block scrolls into view (design_33.md §7). */
export function FallingPetals({ count = 9 }: { count?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const box = root.current?.getBoundingClientRect();
        if (!box) return;
        const petals = gsap.utils.toArray<SVGElement>('.fp-petal');
        gsap.set(petals, { x: () => gsap.utils.random(box.width * 0.45, box.width), y: -30, opacity: 0 });
        gsap.to(petals, {
          y: () => box.height + 30,
          x: '+=' + 0,
          xPercent: () => gsap.utils.random(-300, 300),
          rotation: () => gsap.utils.random(-300, 300),
          opacity: () => gsap.utils.random(0.5, 0.9),
          duration: () => gsap.utils.random(3.5, 6),
          ease: 'sine.in',
          stagger: 0.35,
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="fp-petal absolute left-0 top-0 w-3 h-3 opacity-0" viewBox="0 0 20 20">
          <path d="M10 1C14 5 17 9 10 19C3 9 6 5 10 1Z" fill="var(--gold)" />
        </svg>
      ))}
    </div>
  );
}
