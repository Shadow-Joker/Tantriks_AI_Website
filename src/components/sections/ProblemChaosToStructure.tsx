import { DialCard } from './DialCard';

export function ProblemChaosToStructure() {
  return (
    <section id="product" className="py-20 md:py-24 bg-[var(--bg-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[var(--accent)] mb-2">
              Nischitham Voice
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-[var(--ink)] leading-[1.08]">
              A voice AI platform that completes the work a conversation creates
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Most of the effort in a business call comes afterwards: finding a slot, entering the details, telling the right person. Nischitham does that part too.
            </p>
          </div>
        </div>

        <DialCard />
      </div>
    </section>
  );
}
