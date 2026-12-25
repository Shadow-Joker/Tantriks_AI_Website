import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { Link } from '../../router/Link';
import { FallingPetals } from './FallingPetals';
import {
  AUDIENCES,
  CALL_VIDEO_POSTER,
  CALL_VIDEO_URL,
  HOW_IT_WORKS,
  PRICE,
  PRODUCT_FAQS,
  SCREENSHOTS,
  doesToday,
} from '../../lib/site';

const WRAP = 'max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-[var(--ink)]';
const PRIMARY =
  'btn-gild inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors';

/** The recorded call. Renders nothing until a real recording is set in lib/site.ts. */
export function CallVideo() {
  if (!CALL_VIDEO_URL) return null;
  return (
    <section id="call" className="py-24 md:py-32">
      <div className={`${WRAP} space-y-10`}>
        <div className="max-w-[60ch] space-y-4">
          <h2 className={H2}>Hear it for yourself</h2>
          <p className="text-lg text-[var(--ink-secondary)]">
            This is a recording of Nischitham Voice at work. Watch the booking appear as the conversation happens.
          </p>
        </div>
        <figure className="gilded bg-[var(--surface)] p-2 sm:p-3">
          <video
            src={CALL_VIDEO_URL}
            poster={CALL_VIDEO_POSTER || undefined}
            controls
            playsInline
            preload="metadata"
            className="w-full aspect-video bg-black"
          />
          <figcaption className="px-3 py-3 text-sm text-[var(--ink-muted)]">Recorded with a test caller and test data.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className={WRAP}>
        <h2 className={`${H2} mb-12`}>How it works</h2>
        <ol className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="gilded bg-[var(--surface)] p-7 sm:p-9">
              <span className="font-display text-5xl leading-none text-[var(--gold)] [font-variant-numeric:lining-nums]" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="font-display text-3xl text-[var(--ink)] mt-6 mb-3">{step.title}</h3>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhatItDoesToday() {
  return (
    <section id="what-it-does" className="py-24 md:py-32">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-16`}>
        <h2 className={`${H2} lg:col-span-5`}>What it does today</h2>
        <ul className="lg:col-span-7 border-t border-[var(--border-strong)]">
          {doesToday().map((item) => (
            <li key={item} className="flex items-start gap-4 py-5 border-b border-[var(--border-strong)] text-lg text-[var(--ink)]">
              <Check className="w-5 h-5 mt-1 shrink-0 text-[var(--gold)]" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Real screenshots only. Renders nothing until some are added in lib/site.ts. */
export function SeeItWorking() {
  if (SCREENSHOTS.length === 0) return null;
  return (
    <section id="see-it-working" className="py-24 md:py-32">
      <div className={WRAP}>
        <h2 className={`${H2} mb-12`}>See it working</h2>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SCREENSHOTS.map((shot) => (
            <figure key={shot.src} className="gilded bg-[var(--surface)] p-2">
              <img src={shot.src} alt={shot.alt} loading="lazy" className="w-full h-auto" />
              {shot.caption && <figcaption className="px-3 py-3 text-sm text-[var(--ink-muted)]">{shot.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhoItIsFor() {
  return (
    <section id="who-it-is-for" className="py-24 md:py-32">
      <div className={WRAP}>
        <h2 className={`${H2} mb-12`}>Who it is for</h2>
        <ul className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {AUDIENCES.map((a) => (
            <li key={a.name} className="border-t-2 border-[var(--gold)] pt-6">
              <h3 className="font-display text-3xl text-[var(--ink)]">{a.name}</h3>
              <p className="mt-2 text-lg text-[var(--ink-secondary)] first-letter:uppercase">{a.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItIsBuilt() {
  return (
    <section id="how-it-is-built" className="py-24 md:py-32">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-16`}>
        <h2 className={`${H2} lg:col-span-5`}>How it is built</h2>
        <p className="lg:col-span-7 text-xl text-[var(--ink-secondary)] leading-relaxed max-w-[62ch]">
          Nischitham Voice turns speech into text, works out what the customer needs, takes the action and replies in a natural voice. It runs on Google Cloud and uses Google's speech and language models.
        </p>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className={WRAP}>
        <div className="gilded gilded-double bg-[var(--surface)] p-8 sm:p-12 lg:p-16 text-center">
          <p className="eyebrow mb-6">Pricing</p>
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-gold [font-variant-numeric:lining-nums]">{PRICE.heading}</h2>
          <p className="mt-6 mb-9 text-lg text-[var(--ink-secondary)]">{PRICE.text}</p>
          <Link href="/contact-us" className={PRIMARY}>
            Contact us to get started
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ProductFaq() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const faqs = PRODUCT_FAQS.filter((f) => !f.needsVideo || CALL_VIDEO_URL);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-10`}>
        <h2 className={`${H2} lg:col-span-4`}>Questions</h2>
        <ul className="lg:col-span-8 border-t border-[var(--border-strong)]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[var(--border-strong)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer"
                  >
                    <span className="[font-family:var(--font-body)] font-normal tracking-normal text-lg text-[var(--ink)]">{item.q}</span>
                    <Plus
                      className={`w-5 h-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {/* Answers stay in the HTML while closed, so they are readable without JavaScript. */}
                <motion.div
                  id={`faq-${i}`}
                  initial={false}
                  animate={isOpen ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                  transition={{ duration: prefersReduced ? 0 : 0.3, ease: [0.2, 0.8, 0.2, 1] }}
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

export function TeamPreview() {
  return (
    <section id="team" className="py-24 md:py-32">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-16 items-end`}>
        <div className="lg:col-span-8 space-y-5">
          <h2 className={H2}>Built by a small team in Chennai</h2>
          <p className="text-lg text-[var(--ink-secondary)] max-w-[56ch]">
            Nischitham Voice was built by Rohan Kumar and Gaurav RV at Tantriks AI Solutions.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-[2px] text-[15px] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)] transition-colors"
          >
            Meet the team
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section id="contact" className="lamp py-24 md:py-32" style={{ '--lamp-x': '72%', '--lamp-y': '50%' } as React.CSSProperties}>
      <div className={WRAP}>
        <div className="relative gilded gilded-double bg-[var(--surface)] p-8 sm:p-12 lg:p-16">
          <FallingPetals />
          <div className="relative z-10 max-w-[44rem] space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[var(--ink)]">Want to see it on your own workflow?</h2>
            <p className="text-lg text-[var(--ink-secondary)]">Tell us which conversations take up most of your team's day.</p>
            <Link href="/contact-us" className={PRIMARY}>
              Contact us
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
