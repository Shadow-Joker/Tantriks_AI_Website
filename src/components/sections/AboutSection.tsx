import { motion, useReducedMotion } from 'motion/react';
import { COMPANY, TEAM } from '../../lib/site';
import { HF_EASE_OUT } from '../motion/HyperMotionGraphics';

const DETAILS = [
  ['Legal name', COMPANY.legalName],
  ['Incorporated', COMPANY.incorporated],
  ['CIN', COMPANY.cin],
  ['Recognition', COMPANY.recognition],
  ['Registered office', COMPANY.registeredOffice],
].filter(([, value]) => value);

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: prefersReduced ? (false as const) : { opacity: 0, filter: 'blur(4px)' },
    whileInView: { opacity: 1, filter: 'blur(0px)' },
    viewport: { once: true, margin: '-30px' },
    transition: { duration: 0.35, delay, ease: HF_EASE_OUT },
  });

  return (
    <section id="about" className="py-20 md:py-24 bg-[var(--bg-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-6">
            <div>
              <p className="text-sm font-medium text-[var(--accent)] mb-2">About us</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08] mb-4">
                About Tantriks
              </h2>
              <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                {COMPANY.legalName} is a technology company in Chennai. We build Nischitham, a line of voice AI products for businesses. Nischitham Voice is our first.
              </p>
            </div>

            <div className="p-6 gilded bg-[var(--surface)] space-y-2">
              <h3 className="text-xl font-display font-bold text-[var(--ink)] tracking-tight">
                Built by a small team in Chennai
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Nischitham Voice was built by Rohan Kumar and Gaurav RV at Tantriks AI Solutions.
              </p>
            </div>
          </div>

          <ul id="team" aria-label="Team" className="lg:col-span-7 divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
            {TEAM.map((person, idx) => (
              <motion.li key={person.name} {...reveal(idx * 0.055)} className="py-6 flex items-start gap-5">
                {person.photo && (
                  <img src={person.photo} alt={person.name} loading="lazy" className="w-20 h-20 object-cover rounded-[2px] shrink-0" />
                )}
                <div>
                  <h3 className="text-xl font-bold font-display text-[var(--ink)]">{person.name}</h3>
                  <p className="text-sm font-medium text-[var(--accent)] mt-0.5 mb-2">{person.role}</p>
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed max-w-[54ch]">{person.bio}</p>
                  {person.linkedin && (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} on LinkedIn`}
                      className="inline-block mt-2 text-sm text-[var(--accent)] underline underline-offset-4"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div id="founder-story" {...reveal()} className="p-7 sm:p-8 gilded bg-[var(--surface)] flex flex-col justify-between">
            <div className="space-y-4 mb-8 text-base text-[var(--ink-secondary)] leading-relaxed">
              <h3 className="text-2xl font-display font-bold text-[var(--ink)]">Why I started Tantriks</h3>
              <p>
                I have always been fond of AI agents and AI workflows. Voice stood out to me because it can get a lot of work done without a business having to spend much.
              </p>
              <p>
                So I asked a simple question: can voice AI actually finish work for people, even at a large scale, and do it well enough that they would happily pay for it?
              </p>
              <p>That is what we are building with Nischitham.</p>
            </div>
            <p className="pt-4 border-t border-[var(--border)] text-sm text-[var(--ink-muted)]">
              <span className="font-display font-semibold text-base text-[var(--ink)]">Rohan Kumar</span>, Founder and CEO
            </p>
          </motion.div>

          <motion.div id="company-details" {...reveal(0.08)} className="p-7 sm:p-8 gilded bg-[var(--surface)]">
            <h3 className="text-2xl font-display font-bold text-[var(--ink)] mb-4">Company details</h3>
            <dl className="divide-y divide-[var(--border)]">
              {DETAILS.map(([label, value]) => (
                <div key={label} className="py-3.5">
                  <dt className="text-xs text-[var(--ink-muted)]">{label}</dt>
                  <dd className="text-base text-[var(--ink)] mt-0.5 break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
