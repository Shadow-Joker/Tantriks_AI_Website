import { motion, useReducedMotion } from 'motion/react';
import { WHY_TANTRIKS_DIFFERENTIATORS } from '../../lib/constants';
import { Target, Compass } from 'lucide-react';
import { HF_EASE_OUT } from '../motion/HyperMotionGraphics';

export function MetricsSocialProof() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="why-tantriks" className="py-20 md:py-24 bg-[var(--bg-alt)]">
      <div id="why-us" className="absolute -top-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-6">
            <div>
              <p className="text-sm font-medium text-[var(--accent)] mb-2">
                Tailored voice intelligence
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08] mb-4">
                Why Tantriks AI Solutions
              </h2>
              <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                Instead of forcing your business into rigid software, we build intelligent voice AI systems around the way your business works.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] space-y-2">
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                Voice AI systems, workflow integration, n8n automation, 21-day pathway
              </p>
              <p className="text-xl font-display font-bold text-[var(--ink)] tracking-tight">
                &ldquo;Your business. Your workflows. Your voice AI.&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
            {WHY_TANTRIKS_DIFFERENTIATORS.map((diff, idx) => (
              <motion.div
                key={diff.title}
                initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.32, delay: idx * 0.055, ease: HF_EASE_OUT }}
                className="py-6 first:pt-3 last:pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold font-display text-[var(--ink)] mb-1.5">
                    {diff.title}
                  </h3>
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-[54ch]">
                    {diff.description}
                  </p>
                </div>
                <span className="text-xs font-medium text-[var(--ink-secondary)] bg-[var(--surface)] border border-[var(--border)] px-3 py-1 rounded-[2px] shrink-0 self-start">
                  {diff.highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission & Vision Editorial Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.38, ease: HF_EASE_OUT }}
            className="p-7 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-4">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Our mission</span>
              </div>
              <p className="text-base sm:text-lg text-[var(--ink)] leading-relaxed mb-8">
                &ldquo;To build intelligent voice AI systems designed around the way businesses work, creating voice interactions that connect with existing systems and processes.&rdquo;
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] text-sm">
              <span className="font-display font-semibold text-[var(--ink)]">
                Tantriks AI Solutions
              </span>
              <span className="text-xs font-medium text-[var(--ink-muted)]">Core purpose</span>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.38, delay: 0.08, ease: HF_EASE_OUT }}
            className="p-7 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-4">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Our vision</span>
              </div>
              <p className="text-base sm:text-lg text-[var(--ink)] leading-relaxed mb-8">
                &ldquo;To help businesses close the gap between where they are today and what AI makes possible, moving at the pace of modern technology with rapid deployment.&rdquo;
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] text-sm">
              <span className="font-display font-semibold text-[var(--ink)]">
                Tantriks AI Solutions
              </span>
              <span className="text-xs font-medium text-[var(--ink-muted)]">Future outlook</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
