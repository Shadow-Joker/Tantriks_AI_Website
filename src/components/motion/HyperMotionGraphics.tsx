import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// HyperFrames default curves: long-tailed arrival (expo.out equivalent) & symmetric ease
export const HF_EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const HF_EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** Splits a word into letters. "Th" stays together because the typeface joins those two. */
const letters = (word: string) => word.match(/Th|./gu) ?? [];

/** A headline whose letters arrive one after another (see .letter in index.css). */
export function KineticHeadline({
  text,
  lead,
  className = '',
  as: Tag = 'h1',
}: {
  /** A line break in the text starts a new line on medium and larger screens only. */
  text: string;
  /** A short plain line above the headline, inside the same heading. */
  lead?: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  // The saved HTML keeps the headline in one piece, so search engines read whole words.
  const split = !useReducedMotion() && !import.meta.env.SSR;
  const lines = text.split('\n');
  let index = 0;

  return (
    <Tag className={className} aria-label={split ? [lead, lines.join(' ')].filter(Boolean).join('. ') : undefined}>
      {lead && <span className="block mb-4 text-title text-[var(--ink-secondary)]">{lead} </span>}
      {lines.map((line, i) => (
        <Fragment key={line}>
          {split
            ? line.split(' ').map((word, w) => (
                <Fragment key={`${word}-${w}`}>
                  {w > 0 && ' '}
                  <span className="whitespace-nowrap">
                    {letters(word).map((letter, l) => (
                      <span key={l} className="letter" style={{ '--i': index++ } as React.CSSProperties}>
                        {letter}
                      </span>
                    ))}
                  </span>
                </Fragment>
              ))
            : line}
          {i < lines.length - 1 && <> <br className="hidden md:inline" /></>}
        </Fragment>
      ))}
    </Tag>
  );
}

/**
 * Interactive SVG Hub-and-Spoke routing motion graphic for EcosystemSpatial.
 */
export function EcosystemHubGraphic({
  items,
  selectedId,
  onSelect,
}: {
  items: { id: string; title: string; category: string }[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const prefersReduced = useReducedMotion();
  const yPositions = [26, 68, 110, 152];

  return (
    <div className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] p-4">
      <svg viewBox="0 0 560 178" className="w-full h-auto" role="group" aria-label="The four stages of a Nischitham Voice conversation">
        {/* Connection paths from Hub (86, 89) to each target (310, y) */}
        {items.map((item, idx) => {
          const ty = yPositions[idx] ?? 89;
          const isSelected = item.id === selectedId;
          const pathD = `M 142 89 C 215 89, 235 ${ty}, 312 ${ty}`;

          return (
            <g key={item.id}>
              <path
                d={pathD}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth={1.5}
              />
              {isSelected && (
                <>
                  <motion.path
                    key={`active-${item.id}`}
                    d={pathD}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={2.25}
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, ease: HF_EASE_OUT }}
                  />
                  {!prefersReduced && (
                    <circle r={3.5} fill="var(--accent)">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path={pathD} />
                    </circle>
                  )}
                </>
              )}

              {/* Target Pill Node inside SVG */}
              <g
                onClick={() => onSelect(item.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(item.id);
                  }
                }}
              >
                <rect
                  x={314}
                  y={ty - 16}
                  width={234}
                  height={32}
                  rx={2}
                  fill={isSelected ? 'var(--accent)' : 'var(--surface)'}
                  stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={1}
                />
                <text
                  x={330}
                  y={ty + 4}
                  fontSize="12"
                  fontWeight={isSelected ? '600' : '500'}
                  fontFamily="var(--font-body)"
                  fill={isSelected ? 'var(--accent-ink)' : 'var(--ink)'}
                >
                  {item.title}
                </text>
              </g>
            </g>
          );
        })}

        {/* Central Hub Node */}
        <rect
          x={10}
          y={63}
          width={132}
          height={52}
          rx={2}
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth={1.25}
        />
        <text
          x={76}
          y={85}
          textAnchor="middle"
          fontSize="12"
          fontFamily="var(--font-body)"
          fill="var(--ink-secondary)"
        >
          Nischitham
        </text>
        <text
          x={76}
          y={103}
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-display)"
          fill="var(--ink)"
        >
          Voice
        </text>
      </svg>
    </div>
  );
}

/**
 * Subtle animated acoustic contour lines for the Closing CTA band.
 */
export function AcousticHorizonGraphic() {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 600 120"
      className="w-full h-24 text-[var(--accent)] opacity-35 pointer-events-none"
      aria-hidden="true"
    >
      {[0, 1, 2].map((waveIdx) => {
        const baseD = `M 0 ${60 + waveIdx * 8} Q 150 ${28 + waveIdx * 10} 300 ${60 + waveIdx * 4} T 600 ${60 - waveIdx * 6}`;
        const shiftD = `M 0 ${60 + waveIdx * 8} Q 150 ${88 - waveIdx * 8} 300 ${60 - waveIdx * 4} T 600 ${60 + waveIdx * 6}`;

        return (
          <motion.path
            key={waveIdx}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5 - waveIdx * 0.25}
            initial={{ d: baseD }}
            animate={prefersReduced ? { d: baseD } : { d: [baseD, shiftD, baseD] }}
            transition={
              prefersReduced
                ? undefined
                : {
                    duration: 5 + waveIdx * 1.2,
                    repeat: Infinity,
                    ease: HF_EASE_IN_OUT,
                  }
            }
          />
        );
      })}
    </svg>
  );
}
