import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroPetals } from './HeroPetals';
import { BrandMark } from '../brand/BrandMark';
import { KineticHeadline, HF_EASE_OUT } from '../motion/HyperMotionGraphics';
import { Link } from '../../router/Link';
import { CALL_VIDEO_URL, PRODUCT_PATH } from '../../lib/site';

const PRIMARY =
  'btn-gild inline-flex items-center justify-center h-12 px-7 rounded-[2px] text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors';
const SECONDARY =
  'inline-flex items-center justify-center h-12 px-6 rounded-[2px] text-[15px] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)] transition-colors';

export function Hero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const markRef = useRef<SVGSVGElement>(null);

  return (
    <section
      ref={heroRef}
      className="lamp relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 min-h-[calc(100svh-1rem)] flex items-center"
      style={{ '--lamp-x': '28%', '--lamp-y': '42%', '--lamp-size': '1100px' } as React.CSSProperties}
    >
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-[60rem] space-y-8">
          <BrandMark ref={markRef} className="h-16 w-auto" />
          <KineticHeadline
            as="h1"
            text="The conversation ends. The work is already done."
            className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.95] tracking-tight text-[var(--ink)]"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: 1.9, ease: HF_EASE_OUT }}
            className="text-xl text-[var(--ink-secondary)] leading-relaxed max-w-[50ch]"
          >
            Nischitham Voice speaks with your customers, books the appointment and updates your records. You pay for the minutes you use.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 2.05, ease: HF_EASE_OUT }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            {CALL_VIDEO_URL ? (
              <>
                <Link href="#call" className={PRIMARY}>Watch a real call</Link>
                <Link href={PRODUCT_PATH} className={SECONDARY}>See the product</Link>
              </>
            ) : (
              // Until the recording is published, the product page leads instead.
              <>
                <Link href={PRODUCT_PATH} className={PRIMARY}>See the product</Link>
                <Link href="/contact-us" className={SECONDARY}>Contact us</Link>
              </>
            )}
          </motion.div>
        </div>
      </div>
      {/* Rendered after the content so the mark's ref is attached before the intro measures it. */}
      <HeroPetals heroRef={heroRef} mark={markRef} />
    </section>
  );
}
