import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { HOW_IT_WORKS } from '../../lib/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { track } from '../../lib/track';

/** One example call for each kind of business; "Take another call" moves to the next. */
const CALLS = [
  { to: 'a clinic', says: 'I need a check-up on Friday.', day: 'Friday', time: '10:30', record: ['Check-up', 'Friday, 10:30', 'Booking recorded'] },
  { to: 'a real estate team', says: 'Can I see the flat on Saturday?', day: 'Saturday', time: '11:00', record: ['Flat visit', 'Saturday, 11:00', 'Enquiry recorded'] },
  { to: 'a service business', says: 'My AC needs a service on Thursday.', day: 'Thursday', time: '2:00', record: ['AC service', 'Thursday, 2:00', 'Booking recorded'] },
];

type Phase = 'ringing' | 'listens' | 'acts' | 'records' | 'finished' | 'over';

const HOLES = Array.from({ length: 10 }, (_, i) => {
  const a = ((i * 30 - 60) * Math.PI) / 180;
  return [150 + 25 * Math.cos(a), 288 + 25 * Math.sin(a)];
});
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function HeroParallaxEngine() {
  const prefersReduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const cord = useRef<SVGPathElement>(null);
  const lift = useRef({ v: 0 });
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [business, setBusiness] = useState(0);
  const [phase, setPhase] = useState<Phase>('ringing');
  const call = CALLS[business];
  const busy = phase === 'listens' || phase === 'acts' || phase === 'records';

  // The handset and its cord move together, from one number: 0 on the hook, 1 lifted.
  const place = () => {
    const t = lift.current.v;
    gsap.set('.ph-handset', { y: -66 * t, rotation: -14 * t, svgOrigin: '150 197' });
    const x = lerp(83, 89, t);
    const y = lerp(212, 163, t);
    cord.current?.setAttribute('d', `M 74 326 C ${lerp(30, 14, t)} 330 ${lerp(26, 20, t)} ${lerp(250, 214, t)} ${x} ${y}`);
  };

  const { contextSafe } = useGSAP(
    () => {
      gsap.set('.ph-thread', { strokeDashoffset: 1 });
      gsap.set('.ph-sound', { opacity: 0 });
      gsap.set('.ph-ink', { scaleX: 0, transformOrigin: '0% 50%' });
      place();
    },
    { scope: root }
  );

  const pickUp = contextSafe(() => {
    setPhase('listens');
    track('example_call', { business: call.to });
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: () => setPhase('finished') });
    tl.to(lift.current, { v: 1, duration: 0.7, ease: 'back.out(1.5)', onUpdate: place })
      .to('.ph-sound', { opacity: 1, duration: 0.25, stagger: 0.12 }, 0.45)
      .to('.ph-sound', { opacity: 0.25, duration: 0.3, stagger: { each: 0.1, repeat: 3, yoyo: true } }, 0.9)
      .to('.ph-thread-1', { strokeDashoffset: 0, duration: 0.8 }, 1.9)
      .call(() => setPhase('acts'), undefined, 2.4)
      .to('.ph-page', { scaleY: 0, transformOrigin: '50% 0%', duration: 0.42, ease: 'power2.in', stagger: 0.2 }, 2.6)
      .from('.ph-slot', { scale: 0.7, opacity: 0, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)' }, 3.35)
      .to('.ph-thread-2', { strokeDashoffset: 0, duration: 0.6 }, 4.4)
      .call(() => setPhase('records'), undefined, 4.7)
      .to('.ph-ink', { scaleX: 1, duration: 0.6, ease: 'none', stagger: 0.55 }, 4.9);
    timeline.current = tl;
    if (prefersReduced) tl.progress(1);
  });

  const putDown = contextSafe(() => {
    setPhase('over');
    const quick = prefersReduced ? 0 : 1;
    gsap.to(lift.current, { v: 0, duration: 0.45 * quick, ease: 'bounce.out', onUpdate: place });
    gsap.to('.ph-sound', { opacity: 0, duration: 0.2 * quick });
    gsap.to('.ph-thread-1', { opacity: 0, duration: 0.4 * quick });
  });

  const ready = contextSafe((next: number) => {
    timeline.current?.kill();
    gsap.killTweensOf([lift.current, '.ph-sound', '.ph-thread', '.ph-slot', '.ph-ink', '.ph-page']);
    lift.current.v = 0;
    place();
    gsap.set('.ph-thread', { strokeDashoffset: 1, opacity: 1 });
    gsap.set('.ph-sound', { opacity: 0 });
    gsap.set('.ph-ink', { scaleX: 0 });
    gsap.set('.ph-slot', { scale: 1, opacity: 1 });
    gsap.set('.ph-page', { scaleY: 1 });
    setBusiness(next);
    setPhase('ringing');
  });

  const press = () => {
    if (busy) return;
    if (phase === 'ringing') pickUp();
    else if (phase === 'finished') putDown();
    else ready((business + 1) % CALLS.length);
  };

  const caption: Record<Phase, [string, string]> = {
    ringing: ['A customer is calling', `This example call is to ${call.to}.`],
    listens: [HOW_IT_WORKS[0].title, `“${call.says}”`],
    acts: [HOW_IT_WORKS[1].title, HOW_IT_WORKS[1].body],
    records: [HOW_IT_WORKS[2].title, HOW_IT_WORKS[2].body],
    finished: [HOW_IT_WORKS[2].title, HOW_IT_WORKS[2].body],
    over: ['The conversation ends', 'The work is already done.'],
  };
  const [title, text] = caption[phase];
  const button = phase === 'ringing' ? 'Pick up the phone' : phase === 'over' ? 'Take another call' : busy ? 'On the call' : 'Put the phone down';

  return (
    <div ref={root} id="how-it-works" className="gilded bg-[var(--surface)] overflow-hidden" role="region" aria-label="How it works">
      <h2 className="px-4 sm:px-6 py-3.5 border-b border-[var(--border)] text-lg sm:text-xl font-bold font-display text-[var(--ink)]">How it works</h2>

      {/* The button below does the same as pressing the telephone. */}
      <svg viewBox="0 0 560 400" className="block w-full h-auto [font-variant-numeric:lining-nums]" aria-hidden="true">
        <path d="M 24 366 H 536" stroke="var(--gold)" strokeOpacity={0.45} />
        <path d="M 60 374 H 500 M 120 382 H 440" stroke="var(--gold)" strokeOpacity={0.2} />

        {/* The voice, on its way to the calendar and the ledger */}
        <g fill="none" stroke="var(--gold-bright)" strokeWidth={3} strokeLinecap="round">
          <path className="ph-thread ph-thread-1" pathLength={1} strokeDasharray="1 1" d="M 222 134 C 244 104 250 160 266 126 S 284 104 302 112" />
          <path className="ph-thread ph-thread-2" pathLength={1} strokeDasharray="1 1" d="M 412 188 C 392 200 432 208 412 226" />
          <path className="ph-sound" d="M 58 118 q -13 15 -7 34" />
          <path className="ph-sound" d="M 44 106 q -21 26 -11 54" />
        </g>

        {/* Telephone */}
        <g onClick={press} className={`group ${busy ? '' : 'cursor-pointer'}`}>
          <rect x={20} y={110} width={240} height={256} fill="transparent" />
          <path ref={cord} fill="none" stroke="var(--gold)" strokeWidth={4} strokeLinecap="round" strokeDasharray="1 7" />
          <path d="M 112 242 V 206 M 188 242 V 206" stroke="var(--gold)" strokeWidth={12} />
          <path d="M 66 350 C 68 284 92 250 116 238 H 184 C 208 250 232 284 234 350 Z" fill="var(--surface-elevated)" stroke="var(--gold)" strokeWidth={2} />
          <path d="M 80 350 C 82 294 100 262 122 250 H 178 C 200 262 218 294 220 350" fill="none" stroke="var(--gold)" strokeOpacity={0.4} />
          <rect x={54} y={350} width={192} height={16} fill="var(--gold)" />
          <circle cx={150} cy={288} r={38} fill="var(--bg)" stroke="var(--gold)" strokeWidth={2.5} />
          {HOLES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.5} fill="none" stroke="var(--gold)" strokeWidth={1.6} />
          ))}
          <path d="M 150 276 l 5 12 -5 12 -5 -12 Z" fill="var(--gold-bright)" />
          <g className="ph-handset">
            <g className={busy ? '' : 'transition-transform duration-300 ease-out group-hover:-translate-y-1.5'}>
              <path d="M 62 216 C 56 188 68 172 92 170 H 208 C 232 172 244 188 238 216 H 198 C 198 200 192 196 182 196 H 118 C 108 196 102 200 102 216 Z" fill="var(--gold-bright)" />
              <path d="M 92 178 H 208" stroke="var(--bg)" strokeOpacity={0.35} strokeWidth={2} />
              <path d="M 60 216 H 104 M 196 216 H 240" stroke="var(--gold-deep)" strokeWidth={6} />
            </g>
          </g>
        </g>

        {/* Calendar */}
        <g>
          <rect x={302} y={34} width={220} height={154} fill="var(--surface-elevated)" stroke="var(--gold)" strokeWidth={2} />
          <text x={412} y={110} textAnchor="middle" fontSize={34} fill="var(--ink)" fontFamily="var(--font-display)">{call.day}</text>
          <g className="ph-slot">
            <rect x={352} y={128} width={120} height={42} fill="var(--gold-bright)" />
            <text x={412} y={158} textAnchor="middle" fontSize={27} fontWeight={600} fill="#15130f" fontFamily="var(--font-body)">{call.time}</text>
          </g>
          {[2, 1, 0].map((k) => (
            <g key={k} className="ph-page">
              <rect x={303} y={62} width={218} height={125} fill="var(--surface-elevated)" stroke="var(--border-strong)" />
              {Array.from({ length: 21 }, (_, i) => (
                <rect key={i} x={318 + (i % 7) * 28} y={80 + Math.floor(i / 7) * 34} width={20} height={22} fill="var(--gold)" opacity={0.14 + ((i * 5 + k * 3) % 4) * 0.09} />
              ))}
            </g>
          ))}
          <rect x={302} y={34} width={220} height={28} fill="var(--gold)" />
          <path d="M 346 24 V 46 M 412 24 V 46 M 478 24 V 46" stroke="var(--ink)" strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Ledger */}
        <g>
          <rect x={302} y={226} width={220} height={134} fill="var(--surface-elevated)" stroke="var(--gold)" strokeWidth={2} />
          <rect x={302} y={226} width={20} height={134} fill="var(--gold)" />
          <path d="M 334 268 H 510 M 334 308 H 510 M 334 348 H 510" stroke="var(--border-strong)" />
          <defs>
            {[0, 1, 2].map((i) => (
              <clipPath key={i} id={`ph-ink-${i}`}>
                <rect className="ph-ink" x={332} y={236 + i * 40} width={184} height={34} />
              </clipPath>
            ))}
          </defs>
          {call.record.map((line, i) => (
            <text key={i} x={336} y={260 + i * 40} fontSize={23} fill="var(--ink)" fontFamily="var(--font-body)" clipPath={`url(#ph-ink-${i})`}>{line}</text>
          ))}
        </g>
      </svg>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4 sm:px-6 py-5 border-t border-[var(--border)]">
        <div aria-live="polite" className="min-h-[92px] sm:min-h-[76px] sm:max-w-[32ch]">
          <p className="text-lg font-semibold text-[var(--ink)]">{title}</p>
          <p className="text-[15px] leading-snug text-[var(--ink-secondary)] mt-0.5">{text}</p>
        </div>
        <button
          type="button"
          onClick={press}
          aria-disabled={busy}
          className={`shrink-0 h-12 px-5 rounded-[2px] text-[15px] font-medium transition-colors ${
            busy ? 'border border-[var(--border-strong)] text-[var(--ink-muted)] cursor-default' : 'btn-gild bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer'
          }`}
        >
          {button}
        </button>
      </div>
    </div>
  );
}
