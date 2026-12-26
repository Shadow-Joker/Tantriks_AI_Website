import { SCREENSHOTS } from '../../lib/site';

const READY = SCREENSHOTS.filter((s) => s.src && s.alt);

/** Each screenshot is hidden until it is filled in (src/lib/site.ts). */
export function ScreenshotsSection() {
  if (READY.length === 0) return null;
  return (
    <section id="screenshots" className="py-20 md:py-24">
      <div className={`${READY.length > 1 ? 'max-w-[1320px]' : 'max-w-5xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-[var(--ink)] mb-8">See the product</h2>
        <div className={`grid gap-8 ${READY.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {READY.map((shot) => (
            <figure key={shot.src}>
              <div className="gilded p-2 bg-[var(--surface)]">
                <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="block w-full h-auto" />
              </div>
              {shot.caption && <figcaption className="mt-3 text-sm text-[var(--ink-muted)]">{shot.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
