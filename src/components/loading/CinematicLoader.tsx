import { useEffect, useLayoutEffect, useRef } from 'react';
import markUrl from '../../assets/tantriks-ai-mark.svg';
import wordmarkUrl from '../../assets/tantriks-ai-wordmark.svg';
import { gsap, useGSAP } from '../../lib/gsap';

const SEEN_KEY = 'tantriks_intro_seen';
const TAGLINE = 'Nischitham Voice by Tantriks AI Solutions';
/** On a slow connection, stop waiting after this and show the page. */
const MAX_WAIT_MS = 2500;
/**
 * How fast the sequence plays: `intro` up to the finished title, `exit` for the curtains.
 * The first visit takes just under 3 seconds in all; keep it there, because nobody can
 * read the page until it ends.
 */
const SPEED = { first: { intro: 2.4, exit: 1.8 }, again: { intro: 4, exit: 2.4 } };

interface CinematicLoaderProps {
  /** Called the moment the curtains start to open, so the page can replay its hero intro. */
  onReveal: () => void;
  /** Called once the loader has fully left the screen and can be unmounted. */
  onDone: () => void;
}

/** Resolves when fonts and the window load event are done, or after MAX_WAIT_MS. */
function whenPageReady(): Promise<void> {
  const load = new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });
  const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT_MS));
  return Promise.race([Promise.all([load, fonts]).then(() => undefined), timeout]);
}

/**
 * Opening title sequence (design_33.md): a gold horizon draws across the dark,
 * the Tantriks mark rises over it like a sunrise through Art Deco rings while gold
 * dust drifts up, the wordmark is gilded by a passing light, and when the page is
 * ready the screen splits open along the horizon.
 * First visit per session takes under 3 seconds; later loads play the same cut faster.
 */
export function CinematicLoader({ onReveal, onDone }: CinematicLoaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const skipRequested = useRef(false);
  const skipFn = useRef<() => void>(() => {});
  const dust = useRef({ intensity: 0, lift: 1 });

  // Take over from the static boot screen in index.html and lock scrolling.
  useLayoutEffect(() => {
    document.getElementById('boot')?.remove();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  // Gold dust: motes rise from the horizon and twinkle (additive canvas particles).
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    type Mote = { x: number; y: number; vx: number; vy: number; r: number; a: number; tw: number; bokeh: boolean };
    const spawn = (anywhere = false): Mote => {
      const bokeh = Math.random() < 0.08;
      return {
        x: w * 0.5 + (Math.random() - 0.5) * w * (bokeh ? 1.1 : 0.8),
        y: anywhere ? Math.random() * h : h * 0.5 + (Math.random() - 0.3) * 40,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.15 + Math.random() * 0.6) * (bokeh ? 0.4 : 1),
        r: bokeh ? 6 + Math.random() * 14 : 0.4 + Math.random() * 1.6,
        a: bokeh ? 0.05 + Math.random() * 0.07 : 0.35 + Math.random() * 0.6,
        tw: Math.random() * Math.PI * 2,
        bokeh,
      };
    };
    const motes: Mote[] = Array.from({ length: Math.round(Math.min(260, w / 5)) }, () => spawn(true));

    let raf = 0;
    const tick = () => {
      const { intensity, lift } = dust.current;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.tw += 0.05;
        m.x += m.vx + Math.sin(m.tw * 0.3) * 0.15;
        m.y += m.vy * lift;
        if (m.y < -30 || m.x < -30 || m.x > w + 30) motes[i] = spawn();
        const flicker = m.bokeh ? 1 : 0.55 + Math.sin(m.tw) * 0.45;
        // Motes glow brightest near the horizon, like light catching dust.
        const nearHorizon = 1 - Math.min(1, Math.abs(m.y - h / 2) / (h * 0.55));
        const alpha = m.a * flicker * intensity * (0.35 + nearHorizon * 0.65);
        if (alpha <= 0.002) continue;
        if (m.bokeh) {
          const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
          g.addColorStop(0, `rgba(232,200,119,${alpha})`);
          g.addColorStop(1, 'rgba(232,200,119,0)');
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = `rgba(240,214,150,${alpha})`;
        }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useGSAP(
    (_ctx, contextSafe) => {
      const safe = contextSafe ?? (<T,>(fn: T) => fn);
      const seen = (() => {
        try {
          return sessionStorage.getItem(SEEN_KEY) === '1';
        } catch {
          return false;
        }
      })();
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // storage unavailable: always play the full cut
      }

      const progress = { v: 0 };
      const renderCount = () => {
        const v = Math.round(progress.v);
        if (count.current) count.current.textContent = String(v).padStart(2, '0');
        if (bar.current) bar.current.style.transform = `scaleX(${progress.v / 100})`;
      };

      const mm = gsap.matchMedia();

      // Reduced motion: a still title card that fades away once the page is ready.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.cl-horizon, .cl-mark, .cl-reflection, .cl-word, .cl-tag-char, .cl-ring, .cl-rays, .cl-lamp', {
          opacity: 1,
        });
        whenPageReady().then(
          safe(() => {
            progress.v = 100;
            renderCount();
            onReveal();
            gsap.to(root.current, { opacity: 0, duration: 0.4, onComplete: onDone });
          })
        );
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .addLabel('horizon', 0)
          .fromTo('.cl-horizon', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.2, ease: 'expo.inOut' }, 'horizon')
          .to(dust.current, { intensity: 1, duration: 1.6, ease: 'power1.in' }, 'horizon+=0.2')
          .fromTo('.cl-glint', { left: '-10%', opacity: 0 }, { left: '110%', opacity: 1, duration: 1.3, ease: 'power2.inOut' }, 'horizon+=0.45')
          .to('.cl-glint', { opacity: 0, duration: 0.3 }, '>-0.3')

          .addLabel('rise', 0.75)
          .fromTo('.cl-lamp', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' }, 'rise')
          .fromTo('.cl-ring-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.18 }, 'rise')
          .fromTo('.cl-ring', { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 1.4, stagger: 0.12 }, 'rise')
          .fromTo('.cl-rays', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'expo.out' }, 'rise+=0.25')
          .fromTo(
            '.cl-mark',
            { yPercent: 115, opacity: 0, filter: 'brightness(3) blur(10px)' },
            { yPercent: 0, opacity: 1, filter: 'brightness(1) blur(0px)', duration: 1.5, ease: 'power3.out' },
            'rise+=0.15'
          )
          .fromTo(
            '.cl-reflection',
            { yPercent: -115, opacity: 0 },
            { yPercent: 0, opacity: 0.22, duration: 1.5, ease: 'power3.out' },
            'rise+=0.15'
          )

          .addLabel('title', 1.7)
          .fromTo('.cl-word', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power2.inOut' }, 'title')
          .fromTo('.cl-sweep', { xPercent: -120, opacity: 1 }, { xPercent: 260, duration: 1.4, ease: 'power2.inOut' }, 'title+=0.15')
          .fromTo(
            '.cl-tag-char',
            { opacity: 0, y: 10, filter: 'blur(6px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.022 },
            'title+=0.45'
          )
          .fromTo('.cl-meta', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 'horizon+=0.6');

        // Endless slow motion while waiting: counter-rotating rings, breathing lamp, slow rays.
        gsap.to('.cl-ring-a', { rotation: 360, duration: 40, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
        gsap.to('.cl-ring-b', { rotation: -360, duration: 60, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
        gsap.to('.cl-rays', { rotation: 360, duration: 120, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
        gsap.to('.cl-lamp-core', { scale: 1.12, opacity: 0.8, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });

        const speed = seen ? SPEED.again : SPEED.first;
        intro.timeScale(speed.intro);

        const counter = gsap.to(progress, {
          v: 88,
          duration: intro.duration() / speed.intro,
          ease: 'power1.inOut',
          onUpdate: renderCount,
        });

        const introDone = new Promise<void>((resolve) => intro.eventCallback('onComplete', () => resolve()));
        const skipped = new Promise<void>((resolve) => {
          skipFn.current = () => {
            if (skipRequested.current) return;
            skipRequested.current = true;
            resolve();
          };
        });

        const exit = safe(() => {
          intro.progress(1);
          counter.kill();
          const out = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: onDone });
          out
            .to(progress, { v: 100, duration: 0.45, ease: 'power2.out', onUpdate: renderCount })
            .addLabel('flare')
            .to('.cl-mark', { filter: 'brightness(2.6) blur(0px)', scale: 1.06, duration: 0.35, ease: 'power2.in' }, 'flare')
            .to('.cl-ring', { scale: 1.5, opacity: 0, duration: 0.9, stagger: 0.05, ease: 'power3.in' }, 'flare')
            .to('.cl-rays', { scale: 1.8, opacity: 0, duration: 0.9, ease: 'power3.in' }, 'flare')
            .to('.cl-lamp', { scale: 1.6, opacity: 0, duration: 1 }, 'flare')
            .to(dust.current, { lift: 7, duration: 0.8, ease: 'power2.in' }, 'flare')
            .to('.cl-word, .cl-tag, .cl-meta', { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' }, 'flare')
            .to('.cl-mark, .cl-reflection', { opacity: 0, duration: 0.4, ease: 'power2.in' }, 'flare+=0.3')
            .to('.cl-horizon', { scaleY: 4, duration: 0.3, ease: 'power2.in' }, 'flare+=0.35')
            .addLabel('split', 'flare+=0.72')
            .call(onReveal, [], 'split')
            .set('.cl-edge', { opacity: 1 }, 'split')
            .set('.cl-horizon', { opacity: 0 }, 'split')
            .to('.cl-curtain-top', { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 'split+=0.06')
            .to('.cl-curtain-bottom', { yPercent: 100, duration: 1.15, ease: 'expo.inOut' }, 'split+=0.06')
            .to('.cl-canvas', { opacity: 0, duration: 0.7 }, 'split')
            .to('.cl-edge', { opacity: 0, duration: 0.5 }, 'split+=0.75');
          // Skipping or a repeat visit gets a brisker exit.
          out.timeScale(skipRequested.current ? SPEED.again.exit : speed.exit);
        });

        const ready = whenPageReady();
        Promise.race([Promise.all([ready, introDone]), Promise.all([ready, skipped])]).then(exit);
      });
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Loading Tantriks AI Solutions"
      className="fixed inset-0 z-[100] overflow-hidden cursor-pointer select-none"
      onClick={() => skipFn.current()}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skipFn.current();
      }}
    >
      {/* Curtains: the dark ground, split open along the horizon at the end. */}
      <div className="cl-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#0A0908]">
        <span className="cl-edge absolute inset-x-0 bottom-0 h-px opacity-0 bg-[linear-gradient(90deg,transparent,#E8C877_30%,#FFF4D6_50%,#E8C877_70%,transparent)] shadow-[0_0_24px_4px_rgba(232,200,119,0.45)]" />
      </div>
      <div className="cl-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#0A0908]">
        <span className="cl-edge absolute inset-x-0 top-0 h-px opacity-0 bg-[linear-gradient(90deg,transparent,#E8C877_30%,#FFF4D6_50%,#E8C877_70%,transparent)] shadow-[0_0_24px_4px_rgba(232,200,119,0.45)]" />
      </div>

      {/* Light: warm lamp blooming from the horizon point, plus a vignette. */}
      <div aria-hidden="true" className="cl-lamp pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vmax] h-[140vmax] opacity-0">
        <div className="cl-lamp-core absolute inset-0 opacity-60 bg-[radial-gradient(circle,rgba(232,200,119,0.22)_0%,rgba(201,162,74,0.08)_18%,transparent_42%)]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />

      <canvas ref={canvas} aria-hidden="true" className="cl-canvas pointer-events-none absolute inset-0 w-full h-full" />

      {/* Art Deco rings and sunburst, centred on the horizon point. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vmin,620px)] h-[min(92vmin,620px)] overflow-visible"
      >
        <g className="cl-rays opacity-0" style={{ transformOrigin: '200px 200px' }}>
          {Array.from({ length: 48 }).map((_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const long = i % 4 === 0;
            const r1 = long ? 92 : 112;
            const r2 = long ? 196 : 132;
            return (
              <line
                key={i}
                x1={200 + Math.cos(a) * r1}
                y1={200 + Math.sin(a) * r1}
                x2={200 + Math.cos(a) * r2}
                y2={200 + Math.sin(a) * r2}
                stroke="#C9A24A"
                strokeWidth={long ? 0.6 : 0.4}
                opacity={long ? 0.35 : 0.25}
              />
            );
          })}
        </g>
        <g className="cl-ring cl-ring-a opacity-0" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="118" fill="none" stroke="#C9A24A" strokeWidth="0.6" strokeDasharray="1.5 5" opacity="0.7" />
        </g>
        <g className="cl-ring opacity-0" style={{ transformOrigin: '200px 200px' }}>
          <circle className="cl-ring-draw" cx="200" cy="200" r="150" fill="none" stroke="#E8C877" strokeWidth="0.8" pathLength={1} strokeDasharray="1" opacity="0.8" />
          {[0, 90, 180, 270].map((deg) => (
            <rect key={deg} x="196.5" y="46.5" width="7" height="7" fill="#E8C877" transform={`rotate(${deg + 45} 200 200) rotate(45 200 50)`} />
          ))}
        </g>
        <g className="cl-ring cl-ring-b opacity-0" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="182" fill="none" stroke="#C9A24A" strokeWidth="0.5" strokeDasharray="34 8 3 8" opacity="0.55" />
        </g>
        <g className="cl-ring opacity-0" style={{ transformOrigin: '200px 200px' }}>
          <circle className="cl-ring-draw" cx="200" cy="200" r="198" fill="none" stroke="#7A5E24" strokeWidth="0.6" pathLength={1} strokeDasharray="1" />
        </g>
      </svg>

      {/* Horizon line and the glint that travels along it. */}
      <div aria-hidden="true" className="cl-horizon pointer-events-none absolute inset-x-0 top-1/2 h-px -mt-px opacity-0 bg-[linear-gradient(90deg,transparent,#7A5E24_15%,#E8C877_50%,#7A5E24_85%,transparent)] shadow-[0_0_18px_2px_rgba(232,200,119,0.35)]" />
      <div aria-hidden="true" className="cl-glint pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-56 h-6 opacity-0 bg-[radial-gradient(ellipse,rgba(255,244,214,0.95)_0%,rgba(232,200,119,0.35)_35%,transparent_70%)] mix-blend-screen" />

      {/* The mark rises from the horizon; its reflection sinks below it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden flex items-end justify-center">
        <img src={markUrl} alt="" className="cl-mark opacity-0 h-[clamp(84px,15vmin,140px)] w-auto mb-3 drop-shadow-[0_0_30px_rgba(232,200,119,0.35)]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-1/2 overflow-hidden flex items-start justify-center [mask-image:linear-gradient(to_bottom,black,transparent_22%)]">
        <img src={markUrl} alt="" className="cl-reflection opacity-0 h-[clamp(84px,15vmin,140px)] w-auto mt-3 -scale-y-100 blur-[1.5px]" />
      </div>

      {/* Title: gilded wordmark and tagline. */}
      <div className="pointer-events-none absolute inset-x-0 top-[calc(50%+clamp(70px,13vmin,120px))] flex flex-col items-center gap-4 px-6">
        <div className="relative">
          <span
            aria-hidden="true"
            className="cl-word block h-[clamp(44px,7vmin,68px)] aspect-[793/333] bg-[linear-gradient(100deg,#7A5E24_0%,#C9A24A_25%,#F1E3B8_50%,#C9A24A_75%,#7A5E24_100%)]"
            style={{
              clipPath: 'inset(0 100% 0 0)',
              WebkitMask: `url(${wordmarkUrl}) center / contain no-repeat`,
              mask: `url(${wordmarkUrl}) center / contain no-repeat`,
            }}
          >
            <span className="cl-sweep absolute inset-y-0 left-0 w-1/3 opacity-0 bg-[linear-gradient(100deg,transparent,rgba(255,250,235,0.95),transparent)]" />
          </span>
        </div>
        <p className="cl-tag font-display italic text-[clamp(1rem,2.2vmin,1.35rem)] tracking-wide text-[#C9BEA8]">
          {TAGLINE.split('').map((ch, i) => (
            <span key={i} className="cl-tag-char inline-block opacity-0">
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </p>
      </div>

      {/* Credits line: house name, skip control and a real progress counter. */}
      <div className="cl-meta absolute inset-x-0 bottom-0 opacity-0">
        <div className="flex items-end justify-between px-6 sm:px-10 pb-6">
          <span className="font-display italic text-[15px] text-[#8C8270]">Tantriks AI Solutions</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              skipFn.current();
            }}
            className="font-display italic text-[15px] text-[#8C8270] hover:text-[#E8C877] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C9A24A] px-2"
          >
            Skip intro
          </button>
          <span className="font-display text-[#E8C877] text-2xl leading-none [font-variant-numeric:lining-nums_tabular-nums]">
            <span ref={count}>00</span>
            <span className="text-[#8C8270] text-base ml-0.5">%</span>
          </span>
        </div>
        <span className="block h-px bg-[rgba(201,162,74,0.15)]">
          <span ref={bar} className="block h-full origin-left bg-[#C9A24A]" style={{ transform: 'scaleX(0)' }} />
        </span>
      </div>
    </div>
  );
}
