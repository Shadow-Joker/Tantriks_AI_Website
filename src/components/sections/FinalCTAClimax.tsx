import { Link } from '../../router/Link';
import { ArrowRight, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { AcousticHorizonGraphic } from '../motion/HyperMotionGraphics';
import { FallingPetals } from './FallingPetals';

export function FinalCTAClimax() {
  return (
    <section id="contact" className="lamp py-24 md:py-32" style={{ '--lamp-x': '72%', '--lamp-y': '50%' } as React.CSSProperties}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gilded gilded-double bg-[var(--surface)] p-8 sm:p-12 lg:p-14">
          <FallingPetals />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow">Tantriks AI Solutions</p>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[var(--ink)] leading-[1.08]">
                Ready to move at the pace of AI?
              </h2>

              <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[54ch] leading-relaxed">
                Tell us what you want to build, the problem you want to solve, and the systems you need to connect. We will work with you to map how a custom voice AI solution fits your business.
              </p>

              <div className="pt-2">
                <AcousticHorizonGraphic />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/contact-us"
                  className="btn-gild inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-all duration-150"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--bg)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] active:scale-[0.98] transition-all duration-150"
                >
                  Explore demo access
                </a>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2.5 text-sm text-[var(--ink-secondary)]">
                <a
                  href="mailto:info@tantriks.co.in"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>info@tantriks.co.in</span>
                </a>
                <a
                  href="tel:+919123555456"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>+91 9123555456</span>
                </a>
                <div className="inline-flex items-center gap-2 text-[var(--ink-muted)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>21-day deployment pathway</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
