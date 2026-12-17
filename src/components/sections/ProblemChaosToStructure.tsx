import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  ChaosToRouteGraphic,
  HF_EASE_OUT,
  HF_SPRING_SETTLE,
} from '../motion/HyperMotionGraphics';

const PROBLEM_ITEMS = [
  {
    label: 'Rigid configurations',
    detail: 'One-size-fits-all voice software forces your business to adapt to its limits.',
  },
  {
    label: 'Isolated responses',
    detail: 'Conventional voice tools answer speech without connecting to daily operations.',
  },
  {
    label: 'Disconnected tools and silos',
    detail: 'Generic tools miss key capabilities and fail to connect with workflows, n8n, or APIs.',
  },
];

const SOLUTION_ITEMS = [
  {
    label: 'Workflow integration',
    detail: 'Intelligent voice interactions connected directly to your existing business processes.',
  },
  {
    label: 'Tantriks Cloud hosting',
    detail: 'Built and hosted on Tantriks infrastructure around your intended use case and access rules.',
  },
  {
    label: 'APIs and supporting interfaces',
    detail: 'Voice interactions, two-way API connectivity, and custom web interfaces built for your problem.',
  },
];

export function ProblemChaosToStructure() {
  const prefersReduced = useReducedMotion();
  const [isStructured, setIsStructured] = useState(false);
  const items = isStructured ? SOLUTION_ITEMS : PROBLEM_ITEMS;

  return (
    <section id="about" className="py-20 md:py-24 bg-[var(--bg-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[var(--accent)] mb-2">
              About Tantriks AI Solutions
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08]">
              Built around how your business operates
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              At Tantriks AI Solutions, we build intelligent voice AI systems designed around the way your business works. We engineer the underlying AI models and supporting systems to fit your requirements instead of forcing your team into a generic product.
            </p>
            <p className="text-base text-[var(--ink-muted)] leading-relaxed">
              Our engineering combines rapid development, flexible architecture, and direct system integration so your business moves past manual workflows into reliable AI-driven operations.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)] mb-1">
                {isStructured ? 'Our voice AI product' : 'The problem'}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-[var(--ink)]">
                {isStructured
                  ? 'An intelligent voice system wired into operations'
                  : 'Your business is specific. Your voice AI should match it.'}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Compare problem and solution"
              className="inline-flex items-center p-1 rounded-[2px] bg-[var(--bg-alt)] border border-[var(--border)] self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isStructured}
                onClick={() => setIsStructured(false)}
                className={`relative px-4 min-h-[38px] rounded-[2px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  !isStructured
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {!isStructured && (
                  <motion.span
                    layoutId="problemSolutionPill"
                    transition={prefersReduced ? { duration: 0 } : HF_SPRING_SETTLE}
                    className="absolute inset-0 rounded-[2px] bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">The problem</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isStructured}
                onClick={() => setIsStructured(true)}
                className={`relative px-4 min-h-[38px] rounded-[2px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isStructured
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {isStructured && (
                  <motion.span
                    layoutId="problemSolutionPill"
                    transition={prefersReduced ? { duration: 0 } : HF_SPRING_SETTLE}
                    className="absolute inset-0 rounded-[2px] bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">The solution</span>
              </button>
            </div>
          </div>

          {/* Animated SVG Signal Route Graphic */}
          <div className="my-6">
            <ChaosToRouteGraphic structured={isStructured} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isStructured ? 'solution' : 'problem'}
              role="tabpanel"
              aria-label={isStructured ? 'The solution' : 'The problem'}
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.18, ease: HF_EASE_OUT }}
            >
              <div className="divide-y divide-[var(--border)]">
                {items.map((item) => (
                  <div
                    key={item.label}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
                  >
                    <div className="md:col-span-4 flex items-center gap-2.5">
                      {isStructured ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                      )}
                      <h4 className="text-base font-bold font-display text-[var(--ink)]">
                        {item.label}
                      </h4>
                    </div>
                    <p className="md:col-span-8 text-base text-[var(--ink-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-5 mt-1 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-medium text-[var(--ink)]">
                  {isStructured
                    ? 'AI designed to work directly with your business.'
                    : 'We reject voice AI locked inside rigid, off-the-shelf templates.'}
                </p>
                {!isStructured && (
                  <button
                    type="button"
                    onClick={() => setIsStructured(true)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    <span>See the Tantriks approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
