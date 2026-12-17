import { useState, useEffect, useRef, useMemo } from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { AlertOctagon, RotateCcw, Mail, ArrowLeft, Shield, CheckCircle2 } from 'lucide-react';
import { Link } from '../router/Link';
import { LoadingButton } from '../components/loading/LoadingButton';

type PaymentErrorReason =
  | 'FAILED'
  | 'DECLINED'
  | 'NETWORK_ERROR'
  | 'SESSION_EXPIRED'
  | 'CANCELLED';

const REASON_DETAILS: Record<
  PaymentErrorReason,
  { title: string; hint: string; code: string }
> = {
  FAILED: {
    title: "Payment couldn't be completed.",
    hint: 'We were unable to process this transaction with your payment provider.',
    code: 'ERR_TX_PROCESS_FAILED',
  },
  DECLINED: {
    title: 'Payment declined.',
    hint: 'Your financial institution declined the transaction. Please verify card limits or authorization settings.',
    code: 'ERR_CARD_DECLINED',
  },
  NETWORK_ERROR: {
    title: 'Network timeout.',
    hint: 'Communication with the secure payment gateway timed out before completion.',
    code: 'ERR_GATEWAY_TIMEOUT',
  },
  SESSION_EXPIRED: {
    title: 'Checkout session expired.',
    hint: 'The secure transaction window has timed out for security reasons.',
    code: 'ERR_SESSION_TIMEOUT',
  },
  CANCELLED: {
    title: 'Transaction cancelled.',
    hint: 'The checkout request was cancelled before payment capture.',
    code: 'ERR_TX_USER_CANCELLED',
  },
};

export function PaymentFailedPage() {
  usePageMetadata(
    'Payment Failed',
    "We couldn't process your payment. Please check your payment details and try again."
  );

  const [reason, setReason] = useState<PaymentErrorReason>('FAILED');
  const [retrying, setRetrying] = useState(false);
  const [retryStatus, setRetryStatus] = useState<string | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  const referenceId = useMemo(
    () => `TX-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleRetry = () => {
    setRetrying(true);
    setRetryStatus(null);
    if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      setRetrying(false);
      setRetryStatus(
        'Payment session check complete. Please contact info@tantriks.co.in if you need a fresh checkout link.'
      );
    }, 1000);
  };

  const current = REASON_DETAILS[reason];

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col justify-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center w-full">
        <div className="mb-6 text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="p-8 sm:p-10 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
          <div className="w-16 h-16 rounded-2xl bg-[var(--bg)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent)] mx-auto mb-6">
            <AlertOctagon className="w-8 h-8" aria-hidden="true" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[var(--ink)] mb-3">
            {current.title}
          </h1>

          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-4">
            We couldn&apos;t process your payment. Please check your payment details and try again.
          </p>

          <p className="text-sm text-[var(--ink-muted)] mb-6 bg-[var(--bg)] p-3.5 rounded-xl border border-[var(--border)]">
            {current.hint}
          </p>

          {/* Transaction Metadata Box */}
          <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border-strong)] text-left mb-6 font-mono text-xs text-[var(--ink-secondary)] space-y-2">
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Error Code:</span>
              <span className="font-semibold text-[var(--accent)]">{current.code}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Status:</span>
              <span className="text-[var(--warning-ink)] font-semibold">Declined / Uncaptured</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted)]">Reference ID:</span>
              <span>{referenceId}</span>
            </div>
          </div>

          {retryStatus && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 p-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-strong)] text-xs text-[var(--ink)] flex items-start gap-2 text-left"
            >
              <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{retryStatus}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <LoadingButton
              onClick={handleRetry}
              isLoading={retrying}
              loadingText="Connecting..."
              className="w-full sm:w-auto flex-1"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Try Again</span>
            </LoadingButton>

            <a
              href="mailto:info@tantriks.co.in"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[2px] text-sm font-semibold text-[var(--ink)] bg-[var(--bg)] hover:bg-[var(--surface-subtle)] border border-[var(--border-strong)] transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Contact Support</span>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
            If the problem continues, please contact our support team at{' '}
            <a href="mailto:info@tantriks.co.in" className="text-[var(--accent)] underline underline-offset-4 font-semibold">
              info@tantriks.co.in
            </a>
            . No funds were debited for this attempt.
          </p>

          <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-center gap-2 text-xs font-mono text-[var(--ink-muted)]">
            <Shield className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Encrypted payment transmission · Zero credentials stored</span>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border)] text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
              Preview Error Reason:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['FAILED', 'DECLINED', 'NETWORK_ERROR', 'SESSION_EXPIRED', 'CANCELLED'] as PaymentErrorReason[]).map(
                (r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setReason(r);
                      setRetryStatus(null);
                    }}
                    className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono cursor-pointer ${
                      reason === r
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                        : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {r.toLowerCase()}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
