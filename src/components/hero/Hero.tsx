import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroParallaxEngine } from './HeroParallaxEngine';
import { HeroPetals } from './HeroPetals';
import markUrl from '../../assets/tantriks-ai-mark.svg';
import { KineticHeadline, HF_EASE_OUT } from '../motion/HyperMotionGraphics';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLImageElement>(null);

  return (
    <section
      ref={heroRef}
      className="lamp relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[calc(100svh-1rem)] flex items-center"
      style={{ '--lamp-x': '28%', '--lamp-y': '42%', '--lamp-size': '1100px' } as React.CSSProperties}
    >
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-7">
            <img ref={markRef} src={markUrl} alt="" aria-hidden="true" className="h-16 w-auto" />
            <KineticHeadline
              as="h1"
              text="Voice AI built around your business"
              className="font-display text-[clamp(3rem,7vw,5.75rem)] leading-[0.95] tracking-tight text-[var(--ink)]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, delay: 1.9, ease: HF_EASE_OUT }}
              className="text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[46ch]"
            >
              Your business, your workflows, your voice AI. We connect voice models, Tantriks infrastructure and the tools you already use, so your team never has to bend around rigid software.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 2.05, ease: HF_EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#demo"
                className="btn-gild inline-flex items-center justify-center h-12 px-7 rounded-[2px] text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                Experience voice AI
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center h-12 px-6 rounded-[2px] text-[15px] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)] transition-colors"
              >
                Explore the products
              </a>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 2.2, ease: HF_EASE_OUT }}
              className="font-display italic text-lg text-[var(--gold)]"
            >
              From first contact to deployment discussions in 21 days.
            </motion.p>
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
