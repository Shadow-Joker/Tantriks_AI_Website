import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroParallaxEngine } from './HeroParallaxEngine';
import { HeroPetals } from './HeroPetals';
import { BrandMark } from '../brand/BrandMark';
import { CALL_VIDEO_URL } from '../../lib/site';
import { KineticHeadline, HF_EASE_OUT } from '../motion/HyperMotionGraphics';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const markRef = useRef<SVGSVGElement>(null);

  return (
    <section
      ref={heroRef}
      className="lamp relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[calc(100svh-1rem)] flex items-center"
      style={{ '--lamp-x': '28%', '--lamp-y': '42%', '--lamp-size': '1100px' } as React.CSSProperties}
    >
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-7">
            <BrandMark ref={markRef} className="h-16 w-auto" />
            <KineticHeadline
              as="h1"
              text="The conversation ends. The work is already done."
              className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] tracking-tight text-[var(--ink)]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, delay: 1.9, ease: HF_EASE_OUT }}
              className="text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[46ch]"
            >
              Nischitham Voice speaks with your customers, books the appointment and updates your records. You pay for the minutes you use.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 2.05, ease: HF_EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={CALL_VIDEO_URL ? '#call' : '#products'}
                className="btn-gild inline-flex items-center justify-center h-12 px-7 rounded-[2px] text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                {CALL_VIDEO_URL ? 'Watch a real call' : 'See the product'}
              </a>
              <a
                href={CALL_VIDEO_URL ? '#products' : '#contact'}
                className="inline-flex items-center justify-center h-12 px-6 rounded-[2px] text-[15px] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)] transition-colors"
              >
                {CALL_VIDEO_URL ? 'See the product' : 'Contact us'}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: HF_EASE_OUT }}
            className="lg:col-span-6 gilded p-2"
          >
            <HeroParallaxEngine />
          </motion.div>
        </div>
      </div>
      {/* Rendered after the content so the mark's ref is attached before the intro measures it. */}
      <HeroPetals heroRef={heroRef} mark={markRef} />
    </section>
  );
}
