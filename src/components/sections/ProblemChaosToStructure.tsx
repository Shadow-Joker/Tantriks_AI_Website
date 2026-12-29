import { DialCard } from './DialCard';

export function ProblemChaosToStructure() {
  return (
    <section id="product" className="py-20 md:py-28 bg-[var(--bg-alt)]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-small text-[var(--ink-muted)] mb-3">
              Nischitham Voice
            </p>
            <h2 className="text-heading text-[var(--ink)]">
              A voice AI platform that completes the work a conversation creates
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-body text-[var(--ink-secondary)] leading-relaxed">
              Most of the effort in a business call comes afterwards: finding a slot, entering the details, telling the right person. Nischitham does that part too.
            </p>
          </div>
        </div>

        <DialCard />
      </div>
    </section>
  );
}
