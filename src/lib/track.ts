import { track as send } from '@vercel/analytics';

type Event = 'contact_sent' | 'contact_failed' | 'phone_click' | 'email_click' | 'search_no_results';

const CHOICE_KEY = 'tantriks_cookie_preferences';

/** True unless the visitor turned analytics off on the Cookie Preferences page. */
export function analyticsAllowed(): boolean {
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? 'null');
    return saved?.analytics !== false;
  } catch {
    return true;
  }
}

/** Saves the visitor's choice. Returns false when the browser will not store it. */
export function setAnalyticsAllowed(analytics: boolean): boolean {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({ analytics }));
    return true;
  } catch {
    return false;
  }
}

/** Counts an action. Never pass names, contact details or message text. */
export function track(event: Event, data?: Record<string, string>) {
  if (analyticsAllowed()) send(event, data);
}

/** Drops anything in a search that could identify a person. */
export function safeSearchTerm(query: string): string | null {
  const q = query.trim().toLowerCase();
  return q.length < 3 || q.length > 40 || /@|\d{4,}/.test(q) ? null : q;
}

/** Counts presses on phone and email links anywhere on the site. */
export function trackContactLinks() {
  document.addEventListener('click', (e) => {
    const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) track('phone_click');
    if (href.startsWith('mailto:')) track('email_click');
  });
}
