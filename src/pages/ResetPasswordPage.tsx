import React, { useState, useEffect, useRef } from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import {
  KeyRound,
  Mail,
  Lock,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Link } from '../router/Link';
import { LoadingButton } from '../components/loading/LoadingButton';

type ResetMode = 'REQUEST' | 'TOKEN';
type ResetStatus =
  | 'IDLE'
  | 'LOADING'
  | 'SUCCESS'
  | 'INVALID_EMAIL'
  | 'EXPIRED_TOKEN'
  | 'INVALID_TOKEN'
  | 'PASSWORD_MISMATCH'
  | 'WEAK_PASSWORD'
  | 'SERVER_ERROR';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ResetPasswordPage() {
  usePageMetadata(
    'Reset Password',
    "Enter the email address associated with your account and we'll send you a link to reset your password."
  );

  const [mode, setMode] = useState<ResetMode>('REQUEST');
  const [status, setStatus] = useState<ResetStatus>('IDLE');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  // Requirements checks
  const hasMinLength = newPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[^A-Za-z0-9]/.test(newPassword);
  const isStrong = hasMinLength && hasUppercase && hasNumber && hasSpecial;

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('INVALID_EMAIL');
      return;
    }

    setStatus('LOADING');
    if (submitTimerRef.current !== null) window.clearTimeout(submitTimerRef.current);
    submitTimerRef.current = window.setTimeout(() => {
      setStatus('SUCCESS');
    }, 1000);
  };

  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStrong) {
      setStatus('WEAK_PASSWORD');
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus('PASSWORD_MISMATCH');
      return;
    }

    setStatus('LOADING');
    if (submitTimerRef.current !== null) window.clearTimeout(submitTimerRef.current);
    submitTimerRef.current = window.setTimeout(() => {
      setStatus('SUCCESS');
    }, 1000);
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

        <div className="p-8 sm:p-10 rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)]">
          <div className="w-14 h-14 rounded-xl bg-[var(--bg)] border border-[var(--border-strong)] flex items-center justify-center text-[var(--accent)] mb-6 mx-auto">
            {status === 'SUCCESS' ? (
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            ) : mode === 'TOKEN' ? (
              <Lock className="w-7 h-7" aria-hidden="true" />
            ) : (
              <KeyRound className="w-7 h-7" aria-hidden="true" />
            )}
          </div>

          {mode === 'REQUEST' && (
            <>
              {status === 'SUCCESS' ? (
                <div className="text-center" role="status">
                  <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-3">
                    Check your inbox
                  </h1>
                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-6">
                    We&apos;ve sent a password reset link to{' '}
                    <span className="font-semibold text-[var(--ink)]">{email || 'your email address'}</span>.
                  </p>
                  <Link
                    href="/"
                    className="w-full h-11 inline-flex items-center justify-center px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    Back to Sign In
                  </Link>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)] mb-2">
                      Reset your password
                    </h1>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      Enter the email address associated with your account and we&apos;ll send you a link to reset your password.
                    </p>
                  </div>

                  {status === 'INVALID_EMAIL' && (
                    <div
                      id="reset-email-error"
                      role="alert"
                      className="mb-4 p-3 rounded-lg bg-[var(--danger-bg)] border border-[var(--danger-border)] flex items-center gap-2 text-xs text-[var(--danger-ink)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Please provide a valid email address.</span>
                    </div>
                  )}

                  {status === 'SERVER_ERROR' && (
                    <div
                      role="alert"
                      className="mb-4 p-3 rounded-lg bg-[var(--danger-bg)] border border-[var(--danger-border)] flex items-center gap-2 text-xs text-[var(--danger-ink)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>An unexpected server error occurred. Please try again.</span>
                    </div>
                  )}

                  <form onSubmit={handleRequestSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="reset-email" className="block text-xs font-mono font-semibold text-[var(--ink-secondary)] mb-1.5">
                        Email address
                      </label>
                      <div className="relative">
                        <input
                          id="reset-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          aria-invalid={status === 'INVALID_EMAIL'}
                          aria-describedby={status === 'INVALID_EMAIL' ? 'reset-email-error' : undefined}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (status === 'INVALID_EMAIL') setStatus('IDLE');
                          }}
                          placeholder="name@company.com"
                          className="w-full h-11 pl-10 pr-4 rounded-lg bg-[var(--bg)] border border-[var(--border-strong)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent)]"
                        />
                        <Mail className="w-4 h-4 text-[var(--accent)] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                      </div>
                    </div>

                    <LoadingButton
                      type="submit"
                      isLoading={status === 'LOADING'}
                      loadingText="Sending Reset Link..."
                      className="w-full"
                    >
                      <span>Send Reset Link</span>
                    </LoadingButton>
                  </form>
                </>
              )}
            </>
          )}

          {mode === 'TOKEN' && (
            <>
              {status === 'EXPIRED_TOKEN' ? (
                <div className="text-center">
                  <h1 className="text-2xl font-bold font-display text-[var(--ink)] mb-2">
                    Reset Link Expired
                  </h1>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
                    This password reset link is invalid or has expired. Please request a new one.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('REQUEST');
                      setStatus('IDLE');
                    }}
                    className="w-full h-11 inline-flex items-center justify-center px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                  >
                    Request New Link
                  </button>
                </div>
              ) : status === 'SUCCESS' ? (
                <div className="text-center" role="status">
                  <h1 className="text-2xl font-bold font-display text-[var(--ink)] mb-2">
                    Password Updated!
                  </h1>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
                    Your password has been reset successfully. You can now sign in with your new credentials.
                  </p>
                  <Link
                    href="/"
                    className="w-full h-11 inline-flex items-center justify-center px-6 rounded-[2px] text-sm font-semibold text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    Back to Sign In
                  </Link>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold font-display text-[var(--ink)] mb-2">
                      Create a new password
                    </h1>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                      Choose a secure password to protect your account.
                    </p>
                  </div>

                  {status === 'PASSWORD_MISMATCH' && (
                    <div
                      id="reset-password-error"
                      role="alert"
                      className="mb-4 p-3 rounded-lg bg-[var(--danger-bg)] border border-[var(--danger-border)] flex items-center gap-2 text-xs text-[var(--danger-ink)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Passwords do not match. Please verify both fields.</span>
                    </div>
                  )}

                  {status === 'WEAK_PASSWORD' && (
                    <div
                      id="reset-password-error"
                      role="alert"
                      className="mb-4 p-3 rounded-lg bg-[var(--warning-bg)] border border-[var(--warning-border)] flex items-center gap-2 text-xs text-[var(--warning-ink)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Please meet all password requirements below.</span>
                    </div>
                  )}

                  <form onSubmit={handleTokenSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="new-password" className="block text-xs font-mono font-semibold text-[var(--ink-secondary)] mb-1.5">
                        New password
                      </label>
                      <div className="relative">
                        <input
                          id="new-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          autoComplete="new-password"
                          value={newPassword}
                          aria-invalid={status === 'WEAK_PASSWORD'}
                          onChange={(e) => {
                            setNewPassword(e.target.value);
                            if (status === 'WEAK_PASSWORD' || status === 'PASSWORD_MISMATCH') setStatus('IDLE');
                          }}
                          placeholder="At least 8 characters"
                          className="w-full h-11 pl-4 pr-11 rounded-lg bg-[var(--bg)] border border-[var(--border-strong)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--accent)] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="confirm-password" className="block text-xs font-mono font-semibold text-[var(--ink-secondary)] mb-1.5">
                        Confirm new password
                      </label>
                      <input
                        id="confirm-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={confirmPassword}
                        aria-invalid={status === 'PASSWORD_MISMATCH'}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (status === 'PASSWORD_MISMATCH') setStatus('IDLE');
                        }}
                        placeholder="Re-enter your password"
                        className="w-full h-11 px-4 rounded-lg bg-[var(--bg)] border border-[var(--border-strong)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    {/* Password Strength Checklist */}
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] space-y-1.5 text-xs font-mono">
                      <div className={`flex items-center gap-2 ${hasMinLength ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink-muted)]'}`}>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>At least 8 characters</span>
                      </div>
                      <div className={`flex items-center gap-2 ${hasUppercase ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink-muted)]'}`}>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>One uppercase letter</span>
                      </div>
                      <div className={`flex items-center gap-2 ${hasNumber ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink-muted)]'}`}>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>One number</span>
                      </div>
                      <div className={`flex items-center gap-2 ${hasSpecial ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink-muted)]'}`}>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>One special symbol</span>
                      </div>
                    </div>

                    <LoadingButton
                      type="submit"
                      isLoading={status === 'LOADING'}
                      loadingText="Updating Password..."
                      className="w-full"
                    >
                      <span>Update Password</span>
                    </LoadingButton>
                  </form>
                </>
              )}
            </>
          )}

          {/* Mode Switcher Bar */}
          <div className="mt-8 pt-6 border-t border-[var(--border)] text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
              Preview Mode &amp; State:
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setMode('REQUEST');
                  setStatus('IDLE');
                }}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono cursor-pointer ${
                  mode === 'REQUEST' && status !== 'EXPIRED_TOKEN' && status !== 'SERVER_ERROR'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)]'
                }`}
              >
                Request View
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('TOKEN');
                  setStatus('IDLE');
                }}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono cursor-pointer ${
                  mode === 'TOKEN' && status !== 'EXPIRED_TOKEN'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)]'
                }`}
              >
                Token View
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('TOKEN');
                  setStatus('EXPIRED_TOKEN');
                }}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono cursor-pointer ${
                  status === 'EXPIRED_TOKEN'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)]'
                }`}
              >
                Expired
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('REQUEST');
                  setStatus('SERVER_ERROR');
                }}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono cursor-pointer ${
                  status === 'SERVER_ERROR'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold'
                    : 'bg-[var(--bg)] text-[var(--ink-muted)] border border-[var(--border)]'
                }`}
              >
                Server Error
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
