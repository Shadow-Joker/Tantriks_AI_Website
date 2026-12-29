import { usePageMetadata } from '../hooks/usePageMetadata';
import { Link } from '../router/Link';
import { BUSINESS_PAGES, type BusinessPageContent } from '../lib/businesses';
import { PRICE } from '../lib/site';

const heading = 'font-display text-3xl sm:text-4xl tracking-tight text-[var(--ink)]';

/** A page for one kind of business: what a conversation sounds like, what it leaves behind, what it costs. */
export function BusinessPage({ page }: { page: BusinessPageContent }) {
  usePageMetadata(page.title, page.description);

  return (
    <article>
      <section className="lamp relative pt-32 pb-20 md:pt-40 md:pb-24" style={{ '--lamp-x': '30%', '--lamp-y': '30%' } as React.CSSProperties}>
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-7">
            <h1 className="font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.98] tracking-tight text-[var(--ink)]">{page.heading}</h1>
            <p className="text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[50ch]">{page.intro}</p>
            <p className="text-[var(--ink)]">
              {PRICE.heading}. {PRICE.text}
            </p>
            <Link
              href="/contact-us"
              className="btn-gild inline-flex items-center justify-center h-12 px-7 rounded-[2px] text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              Contact us
            </Link>
          </div>

          <div className="lg:col-span-6 gilded bg-[var(--surface)] p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[var(--ink)] mb-6">An example conversation</h2>
            <ol className="space-y-4">
              {page.conversation.map((line) => (
                <li
                  key={line.text}
                  className={`pl-4 border-l-2 text-[15px] leading-snug ${
                    line.who === 'agent' ? 'text-[var(--ink)] border-[var(--gold)]' : 'text-[var(--ink-secondary)] border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block text-xs text-[var(--ink-muted)] mb-0.5">{line.who === 'agent' ? 'Nischitham Voice' : 'Customer'}</span>
                  {line.text}
                </li>
              ))}
            </ol>
            <div className="mt-7 pt-6 border-t border-[var(--border-strong)]">
              <h3 className="text-sm text-[var(--ink-muted)] mb-3">What it adds to your records</h3>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                {page.recorded.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs text-[var(--ink-muted)]">{label}</dt>
                    <dd className="text-[var(--ink)]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-[var(--bg-alt)]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${heading} mb-10`}>What changes for you</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {page.helps.map((item) => (
              <div key={item.title} className="border-t border-[var(--gold)] pt-5">
                <h3 className="font-display text-2xl leading-tight text-[var(--ink)] mb-3">{item.title}</h3>
                <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div>
            <h2 className={`${heading} mb-5`}>What we need from you</h2>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-5">The platform is the same for every customer. We set it up with details such as:</p>
            <ul className="space-y-3">
              {page.setup.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-[var(--ink)]">
                  <span className="mt-2.5 w-3 h-px bg-[var(--gold)] shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={`${heading} mb-5`}>{page.person.title}</h2>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[60ch]">{page.person.body}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-[var(--bg-alt)]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <h2 className={`${heading} lg:col-span-4`}>Questions</h2>
          <dl className="lg:col-span-8 border-t border-[var(--border-strong)]">
            {page.faqs.map((item) => (
              <div key={item.q} className="py-5 border-b border-[var(--border-strong)]">
                <dt className="text-lg text-[var(--ink)] mb-2">{item.q}</dt>
                <dd className="text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[70ch]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <h2 className={`${heading} mb-4`}>See how it would work for you</h2>
            <p className="text-[var(--ink-secondary)] mb-6 max-w-[50ch]">Tell us what your customers usually ask for. We will show you how Nischitham would handle it.</p>
            <Link href="/contact-us" className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors">
              Contact us
            </Link>
          </div>
          <nav aria-label="Other business types">
            <ul className="space-y-3">
              {BUSINESS_PAGES.filter((other) => other.path !== page.path).map((other) => (
                <li key={other.path}>
                  <Link href={other.path} className="text-[var(--ink-secondary)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--ink)] transition-colors">
                    {other.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </article>
  );
}
