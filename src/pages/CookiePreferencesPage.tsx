import { useState, useEffect, useRef } from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Check, ArrowLeft, Info, Lock } from 'lucide-react';
import { Link } from '../router/Link';

interface CookieSettings {
  essential: boolean;
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
}

const STORAGE_KEY = 'tantriks_cookie_preferences';

export function CookiePreferencesPage() {
  usePageMetadata(
    'Cookie Preferences',
    'Choose how Tantriks AI uses cookies and similar technologies to improve your experience.'
  );

  const [settings, setSettings] = useState<CookieSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const record = parsed as Record<string, unknown>;
          return {
            essential: true,
            analytics: Boolean(record.analytics),
            preferences: Boolean(record.preferences),
            marketing: Boolean(record.marketing),
          };
        }
      }
    } catch {
      // Fallback to defaults
    }
    return {
      essential: true,
      analytics: true,
      preferences: true,
      marketing: false,
    };
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const saveSettings = (newSettings: CookieSettings, msg = 'Preferences saved successfully.') => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      window.dispatchEvent(new CustomEvent('tantriks_cookies_updated', { detail: newSettings }));
    } catch {
      // Ignore storage errors
    }
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3500);
  };

  const handleToggle = (key: keyof CookieSettings) => {
    if (key === 'essential') return;
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAcceptAll = () => {
    saveSettings(
      { essential: true, analytics: true, preferences: true, marketing: true },
      'All cookie categories accepted.'
    );
  };

  const handleRejectOptional = () => {
    saveSettings(
      { essential: true, analytics: false, preferences: false, marketing: false },
      'Optional cookies rejected.'
    );
  };

  const handleSaveCurrent = () => {
    saveSettings(settings, 'Your custom preferences have been saved.');
  };

  const optionalCategories: {
    key: 'analytics' | 'preferences' | 'marketing';
    number: string;
    title: string;
    description: string;
  }[] = [
    {
      key: 'analytics',
      number: 'Category 02',
      title: 'ANALYTICS',
      description:
        'Helps us understand how visitors use our website and improve the experience through anonymized traffic telemetry.',
    },
    {
      key: 'preferences',
      number: 'Category 03',
      title: 'PREFERENCES',
      description:
        'Allows the website to remember choices and preferences such as language, sound effects, or custom workflow simulation parameters.',
    },
    {
      key: 'marketing',
      number: 'Category 04',
      title: 'MARKETING',
      description:
        'Used to support relevant communications and marketing experiences tailored to your business needs across platforms.',
    },
  ];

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
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3">
            Privacy Controls
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-[var(--ink)] mb-4">
            Cookie Preferences
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            Choose how Tantriks AI uses cookies and similar technologies to improve your experience.
          </p>
        </div>

        {/* Global Action Bar */}
        <div className="flex flex-wrap items-center gap-3 p-4 mb-8 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="h-11 px-5 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={handleRejectOptional}
            className="h-11 px-5 rounded-[2px] text-sm font-medium text-[var(--ink)] bg-[var(--bg)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            Reject Optional
          </button>
          <button
            type="button"
            onClick={handleSaveCurrent}
            className="h-11 px-5 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--accent-soft)] hover:border-[var(--accent)] border border-[var(--border-strong)] transition-colors sm:ml-auto cursor-pointer"
          >
            Save Preferences
          </button>
        </div>

        {/* Cookie Categories Stack */}
        <div className="space-y-4 mb-10">
          {/* 1. Essential */}
          <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
                    Category 01
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--ink-secondary)] bg-[var(--accent-soft)] px-2.5 py-0.5 rounded-md">
                    <Lock className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
                    Always Enabled
                  </span>
                </div>
                <h2 className="text-lg font-bold font-display text-[var(--ink)] mb-1">
                  ESSENTIAL
                </h2>
                <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                  Required for the website to function properly. These enable core features such as security, session persistence, and network management.
                </p>
              </div>

              <div className="shrink-0 pt-1">
                <button
                  type="button"
                  role="switch"
                  aria-checked={true}
                  aria-disabled="true"
                  aria-label="Essential cookies (always enabled)"
                  title="Essential cookies cannot be disabled"
                  className="w-12 h-7 flex items-center bg-[var(--accent)] rounded-[2px] p-1 cursor-not-allowed opacity-80"
                >
                  <span className="bg-[var(--accent-ink)] w-5 h-5 rounded-[2px] transform translate-x-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Optional Categories */}
          {optionalCategories.map((cat) => {
            const enabled = settings[cat.key];
            const headingId = `cookie-cat-${cat.key}`;
            return (
              <div
                key={cat.key}
                className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
                        {cat.number}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--ink-muted)] bg-[var(--bg)] px-2.5 py-0.5 rounded-md border border-[var(--border)]">
                        Optional
                      </span>
                    </div>
                    <h2 id={headingId} className="text-lg font-bold font-display text-[var(--ink)] mb-1">
                      {cat.title}
                    </h2>
                    <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="shrink-0 pt-1">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-labelledby={headingId}
                      onClick={() => handleToggle(cat.key)}
                      className={`w-12 h-7 flex items-center rounded-[2px] p-1 transition-colors duration-150 cursor-pointer ${
                        enabled
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--surface-subtle)] border border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-[2px] transition-transform duration-150 ${
                          enabled
                            ? 'translate-x-5 bg-[var(--accent-ink)]'
                            : 'translate-x-0 bg-[var(--ink-muted)]'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explanatory Footer Note */}
        <div className="p-5 sm:p-6 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-strong)] text-sm text-[var(--ink-secondary)] flex items-start gap-3 leading-relaxed">
          <Info className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            Disabling optional cookies will never break the core functionality of our website. You can review our full data protection measures in our{' '}
            <Link href="/privacy-policy" className="text-[var(--accent)] underline underline-offset-4 font-semibold">
              Privacy Policy
            </Link>.
          </div>
        </div>

        {/* Status Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-lg font-mono text-xs font-semibold"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
