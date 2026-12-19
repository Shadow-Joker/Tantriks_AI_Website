import { useState, useEffect, useRef } from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Mail, CheckCircle2, AlertCircle, RefreshCw, ArrowLeft, Send, Check } from 'lucide-react';
import { Link } from '../router/Link';

type VerifyState = 'DEFAULT' | 'EMAIL_SENT' | 'RESENDING' | 'VERIFIED' | 'EXPIRED' | 'ERROR';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function VerifyEmailPage() {
  usePageMetadata(
    'Verify Email',
    "We've sent a verification link to your email address. Please check your inbox to continue."
  );

  const [state, setState] = useState<VerifyState>('DEFAULT');
  const [email, setEmail] = useState('team@yourcompany.com');
  const [emailDraft, setEmailDraft] = useState('team@yourcompany.com');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const resendTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (countdown > 0 && !canResend) {
      const timer = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => window.clearTimeout(timer);
    } else if (countdown <= 0 && !canResend) {
      setCanResend(true);
    }
  }, [countdown, canResend]);

  useEffect(() => {
    return () => {
      if (resendTimerRef.current !== null) {
        window.clearTimeout(resendTimerRef.current);
      }
    };
  }, []);

  const handleResend = () => {
    if (!canResend && state !== 'EXPIRED' && state !== 'ERROR') return;
    setState('RESENDING');
    if (resendTimerRef.current !== null) {
      window.clearTimeout(resendTimerRef.current);
    }
    resendTimerRef.current = window.setTimeout(() => {
      setState('EMAIL_SENT');
      setCountdown(30);
      setCanResend(false);
    }, 1000);
  };

  const handleSaveEmail = () => {
    const trimmed = emailDraft.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmail(trimmed);
    setEmailError(null);
    setIsEditingEmail(false);
    setCountdown(30);
    setCanResend(false);
  };

  const handleOpenEmail = () => {
    window.location.href = 'mailto:';
  };

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center">
      <div className="max-w-md mx-auto px-4 sm:px-6 w-full">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="p-8 sm:p-10 gilded bg-[var(--surface)] text-center">
          <div className="w-14 h-14 rounded-xl bg-[var(--bg)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent)] mx-auto mb-6">
            {state === 'VERIFIED' ? (
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            ) : state === 'EXPIRED' || state === 'ERROR' ? (
              <AlertCircle className="w-7 h-7" aria-hidden="true" />
            ) : state === 'RESENDING' ? (
              <RefreshCw className="w-7 h-7 animate-spin" aria-hidden="true" />
            ) : (
              <Mail className="w-7 h-7" aria-hidden="true" />
            )}
          </div>

          {state === 'VERIFIED' ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-3">
                Email Verified!
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-8">
                Your email has been successfully verified. You can now access your Tantriks AI workspace.
              </p>
              <Link
                href="/"
                className="btn-gild w-full h-11 inline-flex items-center justify-center px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
              >
                Go to Dashboard
              </Link>
            </>
          ) : state === 'EXPIRED' ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-3">
                Verification Link Expired
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-8">
                The verification token has expired for security reasons. Please request a new link to continue.
              </p>
              <button
                type="button"
                onClick={handleResend}
                className="btn-gild w-full h-11 inline-flex items-center justify-center gap-2 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Request New Link</span>
              </button>
            </>
          ) : state === 'ERROR' ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-3">
                Verification Error
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-8">
                We were unable to verify this token. Please ensure you clicked the latest link in your email.
              </p>
              <button
                type="button"
                onClick={handleResend}
                className="btn-gild w-full h-11 inline-flex items-center justify-center gap-2 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
            </>
          ) : (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-3">
                Verify your email
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-4">
                We&apos;ve sent a verification link to your email address. Please check your inbox to continue.
              </p>

              {/* Email Address Display / Change */}
              <div className="mb-6">
                {isEditingEmail ? (
                  <div className="space-y-2 text-left">
                    <label htmlFor="verify-email-input" className="block text-xs font-mono text-[var(--ink-muted)]">
                      Email address
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="verify-email-input"
                        type="email"
                        autoComplete="email"
                        value={emailDraft}
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? 'verify-email-error' : undefined}
                        onChange={(e) => {
                          setEmailDraft(e.target.value);
                          if (emailError) setEmailError(null);
                        }}
                        className="w-full h-11 px-3 rounded-lg bg-[var(--bg)] border border-[var(--border-strong)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                      />
                      <button
                        type="button"
                        onClick={handleSaveEmail}
                        aria-label="Save email address"
                        className="btn-gild h-11 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] rounded-lg text-sm font-semibold cursor-pointer shrink-0"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                    {emailError && (
                      <p id="verify-email-error" role="alert" className="text-xs text-[var(--danger-ink)]">
                        {emailError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg)] border border-[var(--border-strong)] text-xs font-mono text-[var(--ink)]">
                    <span>{email}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEmailDraft(email);
                        setEmailError(null);
                        setIsEditingEmail(true);
                      }}
                      className="text-xs text-[var(--accent)] underline underline-offset-4 cursor-pointer"
                    >
                      Change
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleOpenEmail}
                  className="btn-gild w-full h-11 inline-flex items-center justify-center gap-2 px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleResend}
                  disabled={!canResend || state === 'RESENDING'}
                  className={`w-full h-11 inline-flex items-center justify-center gap-2 px-6 rounded-[2px] text-sm font-medium border transition-colors ${
                    canResend && state !== 'RESENDING'
                      ? 'bg-[var(--bg)] text-[var(--ink)] border-[var(--border-strong)] hover:border-[var(--accent)] cursor-pointer'
                      : 'bg-[var(--bg)]/50 text-[var(--ink-muted)] border-[var(--border)] cursor-not-allowed'
                  }`}
                >
                  {state === 'RESENDING' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending link...</span>
                    </>
                  ) : canResend ? (
                    <span>Resend Email</span>
                  ) : (
                    <span>Resend available in {countdown}s</span>
                  )}
                </button>
              </div>
            </>
          )}

          {/* State Previewer Bar */}
          <div className="mt-8 pt-6 border-t border-[var(--border)] text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
              Preview UI State:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['DEFAULT', 'RESENDING', 'VERIFIED', 'EXPIRED', 'ERROR'] as VerifyState[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setState(s)}
                  className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                    state === s
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                      : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
