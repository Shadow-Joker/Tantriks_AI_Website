import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';

const PETAL_COUNT = 34;

/**
 * Hero intro (design_33.md §7): gold paint petals drift in from across the hero
 * and gather into the Tantriks mark, which then lights up.
 * The petal layer covers the whole hero; the mark element is owned by the Hero.
 */
export function HeroPetals({
  heroRef,
  mark,
}: {
  heroRef: React.RefObject<HTMLElement | null>;
  mark: React.RefObject<HTMLImageElement | null>;
}) {
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(mark.current, { opacity: 1, scale: 1 });
        gsap.set('.hp-petal', { opacity: 0 });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The parent section's ref isn't attached yet when this child effect runs, so use the DOM parent.
        const hero = heroRef.current ?? layer.current?.parentElement ?? null;
        const m = mark.current;
        if (!hero || !m || !layer.current) return;

        const heroBox = hero.getBoundingClientRect();
        const markBox = m.getBoundingClientRect();
        const tx = markBox.left - heroBox.left + markBox.width / 2;
        const ty = markBox.top - heroBox.top + markBox.height / 2;

        const petals = gsap.utils.toArray<HTMLElement>('.hp-petal');
        petals.forEach((p) => {
          gsap.set(p, {
            x: gsap.utils.random(0, heroBox.width),
            y: gsap.utils.random(-80, heroBox.height * 0.9),
            rotation: gsap.utils.random(0, 360),
            scale: gsap.utils.random(0.6, 1.3),
            opacity: 0,
          });
        });
        gsap.set(m, { opacity: 0, scale: 0.6, filter: 'brightness(2.2) blur(6px)' });

        const tl = gsap.timeline({ delay: 0.15 });
        tl.to(petals, { opacity: () => gsap.utils.random(0.45, 0.95), duration: 0.6, stagger: 0.015, ease: 'power1.out' })
          .to(
            petals,
            {
              x: tx,
              y: ty,
              rotation: '+=' + 240,
              scale: 0.2,
              duration: 1.6,
              ease: 'power3.inOut',
              stagger: { each: 0.02, from: 'random' },
            },
            0.2
          )
          .to(petals, { opacity: 0, duration: 0.3, stagger: 0.01 }, '-=0.45')
          .to(m, { opacity: 1, scale: 1, filter: 'brightness(1) blur(0px)', duration: 0.9, ease: 'expo.out' }, '-=0.5')
          .fromTo(hero, { '--lamp-on': 0 }, { '--lamp-on': 1, duration: 1.2, ease: 'power2.out' }, '-=0.8');

        // Idle drift: a few petals keep falling slowly in the background.
        gsap.utils.toArray<HTMLElement>('.hp-drift').forEach((p, i) => {
          gsap.fromTo(
            p,
            { x: gsap.utils.random(0, heroBox.width), y: -40, rotation: 0, opacity: 0 },
            {
              y: heroBox.height + 40,
              x: '+=' + gsap.utils.random(-120, 120),
              rotation: gsap.utils.random(-260, 260),
              opacity: 0.5,
              duration: gsap.utils.random(9, 15),
              delay: 2.4 + i * 1.7,
              repeat: -1,
              ease: 'none',
            }
          );
        });
      });
    },
    { scope: layer }
  );

  return (
      <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        {Array.from({ length: PETAL_COUNT }).map((_, i) => (
          <Petal key={i} className="hp-petal" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <Petal key={`d${i}`} className="hp-drift opacity-0" />
        ))}
      </div>
  );
}

function Petal({ className }: { className: string }) {
  return (
    <svg className={`${className} absolute left-0 top-0 w-3.5 h-3.5 -ml-[7px] -mt-[7px]`} viewBox="0 0 20 20">
      <path d="M10 1C14 5 17 9 10 19C3 9 6 5 10 1Z" fill="var(--gold)" />
      <path d="M10 3V17" stroke="var(--gold-deep)" strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}
