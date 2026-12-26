import { CALL_VIDEO_POSTER, CALL_VIDEO_URL } from '../../lib/site';

/** Hidden until CALL_VIDEO_URL is filled in (src/lib/site.ts). */
export function CallVideoSection() {
  if (!CALL_VIDEO_URL) return null;
  return (
    <section id="call" className="py-20 md:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-[var(--ink)] mb-4">Hear it for yourself</h2>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] mb-8 max-w-[60ch]">
          This is a recording of Nischitham Voice at work. Watch the booking appear as the conversation happens.
        </p>
        <div className="gilded p-2 bg-[var(--surface)]">
          <video controls playsInline preload="metadata" poster={CALL_VIDEO_POSTER || undefined} src={CALL_VIDEO_URL} className="block w-full aspect-video bg-black" />
        </div>
        <p className="mt-3 text-sm text-[var(--ink-muted)]">Recorded with a test caller and test data.</p>
      </div>
    </section>
  );
}
