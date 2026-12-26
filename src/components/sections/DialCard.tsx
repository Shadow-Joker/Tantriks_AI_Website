import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

const LANGUAGES = [
  { label: 'English', lang: 'en', name: 'English' },
  { label: 'हिन्दी', lang: 'hi', name: 'Hindi' },
  { label: 'தமிழ்', lang: 'ta', name: 'Tamil' },
  { label: 'മലയാളം', lang: 'ml', name: 'Malayalam' },
  { label: 'తెలుగు', lang: 'te', name: 'Telugu' },
];
/** `jobs` lists which entries of JOBS each business uses. */
const BUSINESSES = [
  { label: 'Clinics', one: 'a clinic', jobs: [0, 1, 5] },
  { label: 'Real estate', one: 'a real estate team', jobs: [2, 3, 5] },
  { label: 'Service businesses', one: 'a service business', jobs: [0, 4, 5] },
];
const JOBS = [
  { label: 'Bookings', does: 'books appointments', todo: 'book the appointment' },
  { label: 'Reminders', does: 'makes reminder calls', todo: 'make the reminder calls' },
  { label: 'Enquiries', does: 'answers enquiries', todo: 'sort through the enquiry' },
  { label: 'Site visits', does: 'arranges site visits', todo: 'arrange the site visit' },
  { label: 'Follow-ups', does: 'makes follow-up calls', todo: 'make the follow-up call' },
  { label: 'Records', does: 'updates the records', todo: 'update the records' },
];

type Pick = [language: number, business: number, job: number];
const EXAMPLES: Pick[] = [[2, 0, 1], [1, 1, 3], [4, 2, 4], [0, 0, 0], [3, 1, 2], [0, 2, 5]];

const C = 300;
const RINGS = [
  { inner: 75, outer: 145, items: LANGUAGES },
  { inner: 145, outer: 215, items: BUSINESSES },
  { inner: 215, outer: 285, items: JOBS },
];
/** How far each ring sits from its slot, as a share of a slot, when nothing lines up. */
const LOOSE = [0.5, -0.42, 0.5];

const at = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
};
const WINDOW = `M ${at(75, -37)} L ${at(285, -37)} A 285 285 0 0 1 ${at(285, 37)} L ${at(75, 37)} A 75 75 0 0 0 ${at(75, -37)} Z`;

export function DialCard() {
  const root = useRef<HTMLDivElement>(null);
  const angles = useRef([0, 0, 0]);
  const touched = useRef(false);
  const [connected, setConnected] = useState(true);
  const [seen, setSeen] = useState(false);
  const [example, setExample] = useState(0);
  const [pick, setPick] = useState<Pick>(EXAMPLES[0]);

  const next = () => {
    const i = (example + 1) % EXAMPLES.length;
    setExample(i);
    setPick(EXAMPLES[i]);
  };

  // A business only pairs with jobs it uses, so choosing one may move the other.
  const choose = (ring: number, i: number) => {
    touched.current = true;
    setPick(([l, b, j]) => {
      if (ring === 0) return [i, b, j];
      if (ring === 1) return [l, i, BUSINESSES[i].jobs.includes(j) ? j : BUSINESSES[i].jobs[0]];
      return [l, BUSINESSES[b].jobs.includes(i) ? b : BUSINESSES.findIndex((x) => x.jobs.includes(i)), i];
    });
  };

  const aligned = connected && seen;

  useGSAP(
    () => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      RINGS.forEach((ring, r) => {
        const slot = 360 / ring.items.length;
        const target = -pick[r] * slot + (aligned ? 0 : LOOSE[r] * slot);
        const from = angles.current[r];
        const to = from + gsap.utils.wrap(-180, 180, target - from);
        angles.current[r] = to;
        gsap.to(`[data-ring="${r}"]`, {
          rotation: to,
          svgOrigin: `${C} ${C}`,
          duration: still || !seen ? 0 : 1.1 + r * 0.25,
          ease: 'power3.inOut',
          overwrite: true,
        });
      });
    },
    { scope: root, dependencies: [pick, aligned, seen] }
  );

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: root.current, start: 'top 65%', once: true, onEnter: () => setSeen(true) });
    },
    { scope: root }
  );

  // One further turn by itself shows that the dial moves; after that it is the visitor's.
  useEffect(() => {
    if (!seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => {
      if (touched.current) return;
      setExample(1);
      setPick(EXAMPLES[1]);
    }, 3400);
    return () => window.clearTimeout(t);
  }, [seen]);

  const [l, b, j] = pick;

  return (
    <div ref={root} className="gilded bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <h3 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">One voice, many jobs</h3>
        <div role="group" aria-label="Compare" className="grid grid-cols-2 sm:inline-flex p-1 rounded-[2px] bg-[var(--bg-alt)] border border-[var(--border)]">
          {[false, true].map((on) => (
            <button
              key={String(on)}
              type="button"
              aria-pressed={connected === on}
              onClick={() => {
                touched.current = true;
                setConnected(on);
              }}
              className={`px-3 sm:px-4 min-h-[44px] sm:min-h-[38px] rounded-[2px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                connected === on ? 'bg-[var(--accent)] text-[var(--accent-ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {on ? 'With Nischitham' : 'Without Nischitham'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8">
        <svg viewBox="0 0 600 600" className="lg:col-span-7 w-full max-w-[560px] mx-auto h-auto" role="group" aria-label="Dial of languages, businesses and jobs">
          <defs>
            {RINGS.map((ring, r) => {
              const radius = (ring.inner + ring.outer) / 2 - 9;
              return <path key={r} id={`dial-arc-${r}`} d={`M ${C - radius} ${C} A ${radius} ${radius} 0 0 1 ${C + radius} ${C}`} />;
            })}
          </defs>

          {RINGS.map((ring, r) => (
            <circle key={r} cx={C} cy={C} r={(ring.inner + ring.outer) / 2} fill="none" stroke={r % 2 ? 'var(--surface-elevated)' : 'var(--bg-alt)'} strokeWidth={70} />
          ))}
          <path d={WINDOW} fill="var(--gold)" className="transition-opacity duration-700" opacity={aligned ? 0.2 : 0} />

          {RINGS.map((ring, r) => {
            const n = ring.items.length;
            return (
              <g key={r} data-ring={r}>
                <circle cx={C} cy={C} r={ring.outer} fill="none" stroke="var(--gold)" strokeOpacity={0.55} strokeWidth={1.5} />
                {ring.items.map((item, i) => {
                  const on = aligned && pick[r] === i;
                  return (
                    <g key={item.label} transform={`rotate(${(i * 360) / n} ${C} ${C})`}>
                      <path d={`M ${at(ring.inner, 180 / n)} L ${at(ring.outer, 180 / n)}`} stroke="var(--gold)" strokeOpacity={0.3} />
                      <g
                        role="button"
                        tabIndex={0}
                        aria-pressed={pick[r] === i}
                        aria-label={'name' in item && item.name !== item.label ? `${item.label}, ${item.name}` : item.label}
                        className="cursor-pointer"
                        onClick={() => choose(r, i)}
                        onKeyDown={(e) => {
                          if (e.key !== 'Enter' && e.key !== ' ') return;
                          e.preventDefault();
                          choose(r, i);
                        }}
                      >
                        <path
                          d={`M ${at(ring.inner, -170 / n)} L ${at(ring.outer, -170 / n)} A ${ring.outer} ${ring.outer} 0 0 1 ${at(ring.outer, 170 / n)} L ${at(ring.inner, 170 / n)} A ${ring.inner} ${ring.inner} 0 0 0 ${at(ring.inner, -170 / n)} Z`}
                          fill="transparent"
                        />
                        <text
                          textAnchor="middle"
                          fontSize={r === 0 ? 24 : 26}
                          fontFamily={r === 1 ? 'var(--font-display)' : 'var(--font-body)'}
                          fill={on ? 'var(--ink)' : 'var(--ink-muted)'}
                          fontWeight={on ? 600 : 400}
                          className="transition-[fill] duration-500"
                          {...(r === 0 ? { x: C, y: C - 102 } : {})}
                        >
                          {/* Indic scripts stay on a straight line; curving can split their letters. */}
                          {r === 0 ? item.label : <textPath href={`#dial-arc-${r}`} startOffset="50%">{item.label}</textPath>}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* The fixed window everything lines up in */}
          <path d={WINDOW} fill="none" stroke="var(--gold-bright)" strokeWidth={2.5} opacity={aligned ? 1 : 0} className="pointer-events-none transition-opacity duration-700" />
          <path d={`M ${C - 11} 2 h 22 l -11 16 Z`} fill="var(--gold-bright)" opacity={aligned ? 1 : 0.35} />

          {/* The voice at the centre */}
          <circle cx={C} cy={C} r={74} fill="var(--bg)" stroke="var(--gold)" strokeWidth={1.5} />
          {[22, 40, 58, 40, 22].map((h, i) => (
            <rect
              key={i}
              x={C - 31 + i * 14}
              y={C - h / 2}
              width={6}
              height={h}
              fill={aligned ? 'var(--gold-bright)' : 'var(--ink-muted)'}
              className="transition-transform duration-700"
              style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: aligned ? 'none' : `scaleY(${6 / h})` }}
            />
          ))}
        </svg>

        <div className="lg:col-span-5">
          <p aria-live="polite" className="font-display text-[1.7rem] sm:text-4xl leading-[1.2] text-[var(--ink)] min-h-[6.2rem] sm:min-h-[8.7rem] lg:min-h-[13rem] lg:flex lg:items-center text-balance">
            <span>
              {(connected
                ? `For ${BUSINESSES[b].one}, Nischitham ${JOBS[j].does}${j === 5 ? ' after a call' : ''} in ${LANGUAGES[l].name}.`
                : `The call ends. Someone on your team still has to ${JOBS[j].todo}.`
              )
                .split(/(follow-up)/)
                .map((part, i) => (part === 'follow-up' ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
            </span>
          </p>
          <button
            type="button"
            onClick={() => {
              touched.current = true;
              next();
            }}
            className="mt-6 inline-flex items-center gap-2.5 min-h-[44px] px-5 border border-[var(--gold)] rounded-[2px] text-sm font-semibold text-[var(--ink)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
          >
            <RotateCw className="w-4 h-4" aria-hidden="true" />
            Turn the dial
          </button>
        </div>
      </div>
    </div>
  );
}
