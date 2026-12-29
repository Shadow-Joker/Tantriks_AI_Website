import { useRef, useState } from 'react';
import { Mail, Phone, Check, AlertCircle, Loader2 } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { Link } from '../router/Link';
import { gsap, useGSAP } from '../lib/gsap';
import { META } from '../lib/site';
import { track } from '../lib/track';

const CONTACT_EMAIL = 'info@tantriks.co.in';
const CONTACT_PHONE = '+91 9123555456';

const INTERESTS = ['Clinics', 'Real estate', 'Service businesses', 'Not sure yet'];

type Fields = { name: string; email: string; company: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
/** 'pending' means the message was accepted but its delivery is not confirmed yet. */
type Status = 'idle' | 'sending' | 'sent' | 'pending' | 'limited' | 'failed';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!f.email.trim()) e.email = 'Enter your email so we can reply.';
  else if (!EMAIL_PATTERN.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.';
  if (f.message.trim().length < 10) e.message = 'Tell us a little more, at least 10 characters.';
  return e;
}

function mailtoFor(f: Fields, interests: string[]) {
  const details = [
    `Name: ${f.name.trim()}`,
    f.company.trim() && `Company: ${f.company.trim()}`,
    f.phone.trim() && `Phone: ${f.phone.trim()}`,
    interests.length > 0 && `Interested in: ${interests.join(', ')}`,
  ]
    .filter(Boolean)
    .join('\n');
  const body = `${f.message.trim()}\n\n${details}`;
  const subject = `Website enquiry from ${f.name.trim() || 'a visitor'}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  'w-full bg-[var(--bg)] border border-[var(--border-strong)] rounded-[2px] px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] aria-[invalid=true]:border-[var(--danger-ink)]';

export function ContactPage() {
  usePageMetadata(META.contact.title, META.contact.description);

  const root = useRef<HTMLDivElement>(null);
  const [fields, setFields] = useState<Fields>({ name: '', email: '', company: '', phone: '', message: '' });
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const honeypot = useRef<HTMLInputElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.ct-in', { opacity: 0, y: 14, duration: 0.6, stagger: 0.06, ease: 'power3.out', delay: 0.1 });
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (status !== 'sent' && status !== 'pending') return;
      // The card gets shorter once the form is replaced, so bring it back into view.
      const card = root.current?.querySelector('.ct-card');
      if (card && card.getBoundingClientRect().top < 80) {
        card.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      }
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline()
          .from('.ct-seal', { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' })
          .fromTo('.ct-seal-ring', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0)
          .from('.ct-sent-line', { opacity: 0, y: 10, duration: 0.5, stagger: 0.08 }, 0.35);
      });
    },
    { scope: root, dependencies: [status] }
  );

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const toggleInterest = (label: string) =>
    setInterests((list) => (list.includes(label) ? list.filter((l) => l !== label) : [...list, label]));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (['name', 'email', 'message'] as const).find((k) => found[k]);
      if (first) document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      // Our endpoint emails the enquiry (Resend, or FormSubmit until a Resend key is set).
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, interests, leaveEmpty: honeypot.current?.value ?? '' }),
        signal: AbortSignal.timeout(25000),
      });
      setStatus(res.status === 202 ? 'pending' : res.ok ? 'sent' : res.status === 429 ? 'limited' : 'failed');
      track(res.ok ? 'contact_sent' : 'contact_failed', { interest: interests.join(', ') || 'none chosen' });
    } catch {
      track('contact_failed', { interest: interests.join(', ') || 'none chosen' });
      setStatus('failed');
    }
  };

  const errorId = (k: keyof Fields) => (errors[k] ? `ct-${k}-error` : undefined);

  return (
    <div ref={root}>
      <section className="lamp relative pt-32 pb-24 md:pt-40 md:pb-32" style={{ '--lamp-x': '30%', '--lamp-y': '30%' } as React.CSSProperties}>
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: invitation and direct details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <h1 className="ct-in font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.98] text-[var(--ink)]">
                Talk to us
              </h1>
              <p className="ct-in text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[44ch]">
                Tell us what your customers usually call about. We will show you how Nischitham would handle it.
              </p>
            </div>

            <div className="ct-in space-y-3 text-[15px]">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-[var(--ink)] hover:text-[var(--gold-bright)] transition-colors w-fit">
                <Mail className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
              <a href="tel:+919123555456" className="flex items-center gap-3 text-[var(--ink)] hover:text-[var(--gold-bright)] transition-colors w-fit">
                <Phone className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
                {CONTACT_PHONE}
              </a>
            </div>
          </div>

          {/* Right: the form */}
          <div className="ct-in lg:col-span-7">
            <div className="ct-card gilded bg-[var(--surface)] p-6 sm:p-10">
              {status === 'sent' || status === 'pending' ? (
                <div className="py-10 flex flex-col items-center text-center" role="status">
                  <svg className="ct-seal w-24 h-24 mb-6" viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="ct-seal-ring" cx="50" cy="50" r="44" fill="none" stroke="var(--gold)" strokeWidth="1.5" pathLength={1} strokeDasharray="1" />
                    <circle cx="50" cy="50" r="36" fill="var(--accent-soft)" stroke="var(--border-strong)" />
                    <path d={status === 'sent' ? 'M35 51 L46 61 L66 40' : 'M50 32 V51 L62 59'} fill="none" stroke="var(--gold-bright)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h2 className="ct-sent-line font-display text-4xl text-[var(--ink)] mb-3">
                    {status === 'sent' ? 'Message sent' : 'Your message is on its way'}
                  </h2>
                  {status === 'sent' ? (
                    <p className="ct-sent-line text-[var(--ink-secondary)] max-w-[40ch]">
                      Thanks, {fields.name.trim().split(' ')[0]}. We'll reply to <span className="text-[var(--ink)]">{fields.email.trim()}</span>.
                    </p>
                  ) : (
                    <p className="ct-sent-line text-[var(--ink-secondary)] max-w-[44ch]">
                      It is taking longer than usual, so we can't confirm that it has arrived. To be sure it reaches us, you can also{' '}
                      <a href={mailtoFor(fields, interests)} className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--gold-bright)]">
                        send it by email
                      </a>
                      .
                    </p>
                  )}
                  <Link
                    href="/"
                    className="ct-sent-line mt-8 inline-flex items-center justify-center h-11 px-6 text-sm border border-[var(--border-strong)] hover:border-[var(--gold)] hover:bg-[var(--accent-soft)] rounded-[2px] text-[var(--ink)] transition-colors"
                  >
                    Back to the homepage
                  </Link>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} className="space-y-6" aria-label="Contact form">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field id="ct-name" label="Name" required error={errors.name}>
                      <input id="ct-name" type="text" autoComplete="name" value={fields.name} onChange={set('name')} maxLength={100} aria-invalid={!!errors.name} aria-describedby={errorId('name')} className={inputClass} />
                    </Field>
                    <Field id="ct-email" label="Work email" required error={errors.email}>
                      <input id="ct-email" type="email" autoComplete="email" inputMode="email" value={fields.email} onChange={set('email')} maxLength={200} aria-invalid={!!errors.email} aria-describedby={errorId('email')} className={inputClass} />
                    </Field>
                    <Field id="ct-company" label="Company">
                      <input id="ct-company" type="text" autoComplete="organization" value={fields.company} onChange={set('company')} maxLength={120} className={inputClass} />
                    </Field>
                    <Field id="ct-phone" label="Phone">
                      <input id="ct-phone" type="tel" autoComplete="tel" value={fields.phone} onChange={set('phone')} maxLength={40} className={inputClass} />
                    </Field>
                  </div>

                  <fieldset>
                    <legend className="block text-sm text-[var(--ink)] mb-3">What kind of business do you run?</legend>
                    <div className="flex flex-wrap gap-2">
                      {INTERESTS.map((label) => {
                        const on = interests.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleInterest(label)}
                            className={`inline-flex items-center gap-1.5 h-10 px-3.5 text-sm rounded-[2px] border transition-colors cursor-pointer ${
                              on
                                ? 'border-[var(--gold)] bg-[var(--accent-soft)] text-[var(--ink)]'
                                : 'border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--gold)]'
                            }`}
                          >
                            {on && <Check className="w-3.5 h-3.5 text-[var(--gold)]" aria-hidden="true" />}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <Field id="ct-message" label="What do your customers usually call about?" required error={errors.message}>
                    <textarea
                      id="ct-message"
                      rows={6}
                      value={fields.message}
                      onChange={set('message')}
                      maxLength={4000}
                      placeholder="For example, patients calling to book or move an appointment"
                      aria-invalid={!!errors.message}
                      aria-describedby={errorId('message')}
                      className={`${inputClass} resize-y min-h-[150px]`}
                    />
                  </Field>

                  {/* Spam trap: hidden from people, filled in by bots. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                    <label htmlFor="ct-leave-empty">Leave this empty</label>
                    <input id="ct-leave-empty" ref={honeypot} type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {(status === 'failed' || status === 'limited') && (
                    <div role="alert" className="flex gap-3 p-4 border border-[var(--danger-border)] bg-[var(--danger-bg)] rounded-[2px] text-sm">
                      <AlertCircle className="w-5 h-5 shrink-0 text-[var(--danger-ink)]" aria-hidden="true" />
                      <div className="space-y-2">
                        <p className="text-[var(--ink)]">
                          {status === 'limited'
                            ? "This message didn't send, because several were sent in a short time. Your details are still here. Wait a few minutes and try again, or send them by email."
                            : "Your message didn't send. Your details are still here, so you can try again or send them by email."}
                        </p>
                        <a href={mailtoFor(fields, interests)} className="inline-block text-[var(--gold-bright)] underline underline-offset-4">
                          Send it by email instead
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-gild inline-flex items-center justify-center gap-2 h-12 px-8 text-[15px] font-medium text-[var(--accent-ink)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-70 rounded-[2px] transition-colors cursor-pointer"
                    >
                      {status === 'sending' && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      {status === 'sending' ? 'Sending' : 'Send message'}
                    </button>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                      We only use these details to reply to you. See our{' '}
                      <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-[var(--ink)]">
                        privacy policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm text-[var(--ink)]">
        {label}
        {required ? <span className="text-[var(--gold)]"> *</span> : <span className="text-[var(--ink-muted)]"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[var(--danger-ink)]">
          {error}
        </p>
      )}
    </div>
  );
}
