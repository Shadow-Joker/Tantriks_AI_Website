import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Info, Lock } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { analyticsAllowed, setAnalyticsAllowed } from '../lib/track';
import { Link } from '../router/Link';

/**
 * Lists only what this website really does. Add a category here when the site starts to
 * use something new, and update the Privacy Policy with it.
 */
export function CookiePreferencesPage() {
  usePageMetadata(
    'Cookie Preferences',
    'This website does not set cookies. See what it saves in your browser and turn visit counting on or off.'
  );

  const [analytics, setAnalytics] = useState(analyticsAllowed);
  const [notice, setNotice] = useState<{ saved: boolean; text: string } | null>(null);
  const noticeTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    };
  }, []);

  // The switch saves straight away, so nobody leaves thinking a choice was kept when it was not.
  const toggleAnalytics = () => {
    const next = !analytics;
    const saved = setAnalyticsAllowed(next);
    if (saved) setAnalytics(next);
    setNotice({
      saved,
      text: saved ? `Visit counting is ${next ? 'on' : 'off'}. Saved.` : 'Your browser blocked saving this choice.',
    });
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3500);
  };

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
            Cookie Preferences
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            This website does not set cookies. It saves a few settings in your browser and counts visits. You can turn the counting off here.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          <div className="p-6 gilded bg-[var(--surface)]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-lg font-bold font-display text-[var(--ink)] mb-1">Settings saved in your browser</h2>
                <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                  Your choice of light or dark theme, your choice on this page, and whether you have seen the opening animation. They stay in your browser and are not sent to us.
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1.5 pt-1 text-sm text-[var(--ink-secondary)]">
                <Lock className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                Always on
              </span>
            </div>
          </div>

          <div className="p-6 gilded bg-[var(--surface)] hover:border-[var(--accent)] transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 id="visit-counting" className="text-lg font-bold font-display text-[var(--ink)] mb-1">
                  Visit counting
                </h2>
                <p id="visit-counting-about" className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                  Counts page visits and actions such as pressing the phone link, using Vercel Web Analytics. It does not use cookies or record your name, contact details or messages. It is on unless you turn it off.
                </p>
              </div>
              <div className="shrink-0 pt-1">
                <button
                  type="button"
                  role="switch"
                  aria-checked={analytics}
                  aria-labelledby="visit-counting"
                  aria-describedby="visit-counting-about"
                  onClick={toggleAnalytics}
                  className={`w-12 h-7 flex items-center rounded-[2px] p-1 transition-colors duration-150 cursor-pointer ${
                    analytics ? 'bg-[var(--accent)]' : 'bg-[var(--surface-subtle)] border border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-[2px] transition-transform duration-150 ${
                      analytics ? 'translate-x-5 bg-[var(--accent-ink)]' : 'translate-x-0 bg-[var(--ink-muted)]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-strong)] text-sm text-[var(--ink-secondary)] flex items-start gap-3 leading-relaxed">
          <Info className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            The website works the same either way. Our{' '}
            <Link href="/privacy-policy" className="text-[var(--accent)] underline underline-offset-4 font-semibold">
              Privacy Policy
            </Link>{' '}
            explains how we handle personal information.
          </div>
        </div>

        {/* Always on the page, so screen readers announce the change. */}
        <div role="status" aria-live="polite">
          {notice && (
            <div className="fixed bottom-6 right-6 left-6 sm:left-auto z-50 flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-lg text-sm font-semibold">
              {notice.saved ? (
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{notice.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
