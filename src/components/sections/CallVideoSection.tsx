import { CALL_VIDEO_POSTER, CALL_VIDEO_URL } from '../../lib/site';

/** Hidden until CALL_VIDEO_URL is filled in (src/lib/site.ts). */
export function CallVideoSection() {
  if (!CALL_VIDEO_URL) return null;
  return (
    <section id="call" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-heading text-[var(--ink)] mb-4">Hear it for yourself</h2>
        <p className="text-body text-[var(--ink-secondary)] mb-8 max-w-[60ch]">
          This is a recording of Nischitham Voice at work. Watch the booking appear as the conversation happens.
        </p>
        <div className="gilded p-2 bg-[var(--surface)]">
          <video controls playsInline preload="metadata" poster={CALL_VIDEO_POSTER || undefined} src={CALL_VIDEO_URL} className="block w-full aspect-video bg-black" />
        </div>
        <p className="mt-3 text-small text-[var(--ink-muted)]">Recorded with a test caller and test data.</p>
      </div>
    </section>
  );
}
