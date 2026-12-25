import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { FEATURE_CHAPTERS } from '../../lib/constants';
import { PathwayCounter } from './PathwayCounter';
import {
  PathwayTimelineGraphic,
  HF_EASE_OUT,
} from '../motion/HyperMotionGraphics';

export function FeatureStorySticky() {
  const prefersReduced = useReducedMotion();
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ledgerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.45;
      let closestIdx = 0;
      let closestDist = Infinity;

      chapterRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = index;
        }
      });

      setActiveChapterIndex(closestIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeChapter = FEATURE_CHAPTERS[activeChapterIndex] || FEATURE_CHAPTERS[0];

  const scrollToStep = (idx: number) => {
    setActiveChapterIndex(idx);
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="pathway" className="lamp py-24 md:py-32" style={{ '--lamp-x': '25%', '--lamp-y': '55%' } as React.CSSProperties}>
      <div id="process" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">The 21-day pathway</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-[var(--ink)] leading-[1.08]">
              From initial conversation to deployment discussions
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              We aim to bring prospective clients from their initial conversation to substantive deployment discussions within 21 days of first contact.
            </p>
            <p className="text-sm font-medium text-[var(--accent)]">
              We build at speed so your business can move with modern AI.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Sticky Pathway Summary with Animated Timeline Progress */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="gilded bg-[var(--surface)] p-6 sm:p-8 space-y-6">
              <PathwayCounter track={ledgerRef} />
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                <span className="text-sm font-semibold text-[var(--ink)]">
                  {activeChapter.headline}
                </span>
                <span className="text-xs font-mono text-[var(--accent-ink)] bg-[var(--accent)] px-3 py-1 rounded-[2px] font-semibold">
                  Step 0{activeChapterIndex + 1} of 0{FEATURE_CHAPTERS.length}
                </span>
              </div>

              <PathwayTimelineGraphic
                activeStep={activeChapterIndex}
                totalSteps={FEATURE_CHAPTERS.length}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.16, ease: HF_EASE_OUT }}
                  className="space-y-2"
                >
                  <p className="font-display text-xl text-[var(--ink)] leading-snug">
                    &ldquo;From first contact to deployment discussions in 21 days.&rdquo;
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {activeChapter.tagline}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-2">
                <span className="text-xs font-medium text-[var(--ink-muted)] block">
                  Select pathway stage
                </span>
                <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Jump to pathway stage">
                  {FEATURE_CHAPTERS.map((step, idx) => {
                    const isActive = idx === activeChapterIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`h-10 rounded-[2px] font-mono text-xs font-semibold transition-colors cursor-pointer border ${
                          isActive
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                            : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
                {activeChapter.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-xs text-[var(--ink-muted)]">{m.label}</div>
                    <div className="text-base font-bold font-mono text-[var(--ink)] mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Sequential 5-Step Timeline Ledger */}
          <div ref={ledgerRef} data-pathway-ledger className="lg:col-span-7 divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
            {FEATURE_CHAPTERS.map((chapter, i) => {
              const isActive = activeChapterIndex === i;
              return (
                <motion.div
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[i] = el;
                  }}
                  initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: HF_EASE_OUT }}
                  onClick={() => setActiveChapterIndex(i)}
                  className={`py-7 px-4 sm:px-6 transition-colors duration-150 cursor-pointer border-l-2 ${
                    isActive
                      ? 'bg-[var(--surface)] border-l-[var(--accent)]'
                      : 'bg-transparent border-l-transparent hover:bg-[var(--surface)]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-xs font-mono font-semibold text-[var(--accent)]">
                      Step 0{i + 1}
                    </span>
                    <span className="text-xs font-mono text-[var(--ink-muted)]">
                      {chapter.metrics[0]?.value}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display text-[var(--ink)] mb-1">
                    {chapter.headline}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--ink-secondary)] mb-2.5">
                    {chapter.tagline}
                  </p>
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-[60ch]">
                    {chapter.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
