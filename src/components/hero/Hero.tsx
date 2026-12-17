import { motion, useReducedMotion } from 'motion/react';
import { HeroParallaxEngine } from './HeroParallaxEngine';
import { KineticHeadline, HF_EASE_OUT } from '../motion/HyperMotionGraphics';

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[var(--bg)] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[calc(100svh-1rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Kinetic Headline, Copy & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <KineticHeadline
              as="h1"
              text="Voice AI built around your business"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold font-display tracking-tight text-[var(--ink)] leading-[1.06]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.35, delay: 0.22, ease: HF_EASE_OUT }}
              className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[48ch]"
            >
              Your business, your workflows, your voice AI. At Tantriks AI Solutions, we connect voice AI models, Tantriks infrastructure, and your existing tools so teams never adapt to rigid software.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.32, ease: HF_EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#demo"
                className="inline-flex items-center justify-center h-12 px-7 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-all duration-150"
              >
                Experience Voice AI
              </a>

              <a
                href="#product"
                className="inline-flex items-center justify-center h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] active:scale-[0.98] transition-all duration-150"
              >
                Explore technology
              </a>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.42, ease: HF_EASE_OUT }}
              className="text-sm text-[var(--ink-muted)] pt-1"
            >
              First contact to deployment discussions in 21 days.
            </motion.p>
          </div>

          {/* Right Column: Interactive Voice Workflow Simulator with Motion Graphics */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.14, ease: HF_EASE_OUT }}
            className="lg:col-span-6"
          >
            <HeroParallaxEngine />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
