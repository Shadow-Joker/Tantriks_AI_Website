import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { CALL_VIDEO_URL, PRODUCT_FAQS } from '../../lib/site';

const FAQS = PRODUCT_FAQS.filter((f) => !f.needsVideo || CALL_VIDEO_URL);

export function FaqSection() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <h2 className="lg:col-span-4 font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-[var(--ink)]">
          Questions
        </h2>
        <ul className="lg:col-span-8 border-t border-[var(--border-strong)]">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[var(--border-strong)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-lg text-[var(--ink)]">{item.q}</span>
                  <Plus
                    className={`w-5 h-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {/* Closed answers stay in the page, so search engines can read them. */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  inert={!isOpen}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-10 text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">{item.a}</p>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
