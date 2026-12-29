import { Link } from '../../router/Link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { AcousticHorizonGraphic } from '../motion/HyperMotionGraphics';
import { FallingPetals } from './FallingPetals';

export function FinalCTAClimax() {
  return (
    <section id="contact" className="lamp py-20 md:py-28" style={{ '--lamp-x': '72%', '--lamp-y': '50%' } as React.CSSProperties}>
      <div className="wrap">
        <div className="gilded gilded-double bg-[var(--surface)] p-8 sm:p-12 lg:p-14">
          <FallingPetals />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-small text-[var(--ink-muted)]">Tantriks AI Solutions</p>

              <h2 className="text-heading text-[var(--ink)]">
                Want to see it on your own workflow?
              </h2>

              <p className="text-body text-[var(--ink-secondary)] max-w-[54ch] leading-relaxed">
                Tell us which conversations take up most of your team&apos;s day.
              </p>

              <div className="pt-2">
                <AcousticHorizonGraphic />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Link href="/contact-us" className="btn btn-gild w-full sm:w-auto lg:w-full">
                Contact us
                <ArrowRight className="btn-go w-4 h-4" aria-hidden="true" />
              </Link>

              <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2.5 text-small text-[var(--ink-secondary)]">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
