import { useEffect, useRef } from 'react';
import { KineticHeadline } from '../motion/HyperMotionGraphics';
import { CALL_VIDEO_URL } from '../../lib/site';
import type { VoiceInput } from './voiceField';

/** `live` turns true once the opening sequence has lifted, so the scene never runs unseen. */
export function Hero({ live }: { live: boolean }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const voice = useRef<VoiceInput>({ level: 0, pulse: false });

  useEffect(() => {
    if (!live) return;
    let stop: (() => void) | null = null;
    let gone = false;
    import('./voiceField').then(({ startVoiceField }) => {
      if (!gone && canvas.current && hero.current) stop = startVoiceField(canvas.current, hero.current, voice.current);
    }, () => {}); // The page reads the same without the scene.
    return () => {
      gone = true;
      stop?.();
    };
  }, [live]);

  const speak = (level: number) => () => {
    voice.current.level = level;
  };

  return (
    <section
      ref={hero}
      className="lamp relative overflow-hidden min-h-[max(100svh,40rem)] flex flex-col pt-28 lg:pt-32"
      style={{ '--lamp-x': '50%', '--lamp-y': '44%', '--lamp-size': '1100px' } as React.CSSProperties}
    >
      <div className="wrap relative z-10 w-full flex flex-col items-center text-center">
        <KineticHeadline
          as="h1"
          lead="Voice AI for businesses in India"
          text={'The conversation ends.\nThe work is already done.'}
          className="text-display text-balance text-[var(--ink)]"
        />
        <p className="hero-in mt-7 text-body text-[var(--ink-secondary)] text-balance max-w-[52ch]" style={{ animationDelay: '0.55s' }}>
          Nischitham Voice speaks with your customers, books the appointment and updates your records. You pay for the minutes you use.
        </p>
        <a
          href={CALL_VIDEO_URL ? '#call' : '#products'}
          onPointerEnter={speak(1)}
          onPointerLeave={speak(0)}
          onFocus={speak(1)}
          onBlur={speak(0)}
          onClick={() => {
            voice.current.pulse = true;
          }}
          className="hero-in btn btn-gild mt-8"
          style={{ animationDelay: '0.7s' }}
        >
          {CALL_VIDEO_URL ? 'Watch a real call' : 'See the product'}
        </a>
      </div>

      {/* The scene has its own space below the button, so petals never cross the words. */}
      <div className="relative flex-1 min-h-[15rem] mt-4" aria-hidden="true">
        <canvas ref={canvas} className="absolute inset-0 w-full h-full" />
      </div>
    </section>
  );
}
