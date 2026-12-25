import { usePageMetadata } from '../hooks/usePageMetadata';
import { GoldRule } from '../components/sections/GoldRule';
import { COMPANY, META, TEAM } from '../lib/site';

const WRAP = 'max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight text-[var(--ink)]';

export function AboutPage() {
  usePageMetadata(META.about.title, META.about.description);

  const details: [string, string][] = [
    ['Legal name', COMPANY.legalName],
    ['Incorporated', COMPANY.incorporated],
    ['CIN', COMPANY.cin],
    ['Recognition', COMPANY.recognition],
  ];
  if (COMPANY.registeredOffice) details.push(['Registered office', COMPANY.registeredOffice]);

  return (
    <>
      <section className="lamp relative pt-36 pb-20 md:pt-48 md:pb-28" style={{ '--lamp-x': '30%', '--lamp-y': '30%' } as React.CSSProperties}>
        <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-16 items-end`}>
          <h1 className="lg:col-span-6 font-display text-[clamp(3rem,8vw,6rem)] leading-[0.95] tracking-tight text-[var(--ink)]">About Tantriks</h1>
          <p className="lg:col-span-6 text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[56ch]">
            Tantriks AI Solutions Private Limited is a technology company in Chennai. We build Nischitham, a line of voice AI products for businesses. Nischitham Voice is our first.
          </p>
        </div>
      </section>

      <GoldRule />

      <section id="founder-story" className="py-24 md:py-32">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-16`}>
          <h2 className={`${H2} lg:col-span-5`}>Why I started Tantriks</h2>
          <div className="lg:col-span-7 space-y-6 font-display text-2xl leading-relaxed text-[var(--ink)] max-w-[52ch]">
            <p>
              I have always been fond of AI agents and AI workflows. Voice stood out to me because it can get a lot of work done without a business having to spend much.
            </p>
            <p>
              So I asked a simple question: can voice AI actually finish work for people, even at a large scale, and do it well enough that they would happily pay for it?
            </p>
            <p>That is what we are building with Nischitham.</p>
            <p className="pt-2 [font-family:var(--font-body)] text-base text-[var(--ink-secondary)]">Rohan Kumar, Founder and CEO</p>
          </div>
        </div>
      </section>

      <GoldRule />

      <section id="team" className="py-24 md:py-32">
        <div className={WRAP}>
          <h2 className={`${H2} mb-12`}>Team</h2>
          <ul className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {TEAM.map((m) => (
              <li key={m.name} className="gilded bg-[var(--surface)] p-7 sm:p-9 flex gap-6">
                {m.photo && <img src={m.photo} alt={m.name} loading="lazy" className="w-24 h-24 object-cover shrink-0" />}
                <div className="min-w-0">
                  <h3 className="font-display text-3xl text-[var(--ink)]">{m.name}</h3>
                  <p className="mt-1 text-[var(--gold)]">{m.role}</p>
                  <p className="mt-4 text-[var(--ink-secondary)] leading-relaxed">{m.bio}</p>
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-sm text-[var(--ink)] underline underline-offset-4 decoration-[var(--gold)] hover:text-[var(--gold-bright)]"
                    >
                      {m.name.split(' ')[0]} on LinkedIn
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GoldRule />

      <section id="company-details" className="py-24 md:py-32">
        <div className={`${WRAP} grid lg:grid-cols-12 gap-10 lg:gap-16`}>
          <h2 className={`${H2} lg:col-span-5`}>Company details</h2>
          <dl className="lg:col-span-7 border-t border-[var(--border-strong)]">
            {details.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-6 py-5 border-b border-[var(--border-strong)]">
                <dt className="text-[var(--ink-muted)]">{k}</dt>
                <dd className="text-[var(--ink)] break-words [font-variant-numeric:lining-nums]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
