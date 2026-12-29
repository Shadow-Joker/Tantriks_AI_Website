import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// HyperFrames default curves: long-tailed arrival (expo.out equivalent) & symmetric ease
export const HF_EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const HF_EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/**
 * Kinetic word-by-word deblur entrance per HyperFrames motion.md:
 * blur(6px) -> 0 and opacity 0 -> 1, 65ms stagger, no position jump; dead still once landed.
 */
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
  const prefersReduced = useReducedMotion();
  const lines = text.split('\n');
  const plain = lines.join(' ');
  const words = lines.flatMap((line) => line.split(' ').map((word, i, all) => ({ word, endsLine: i === all.length - 1 })));
  const lineBreak = <br className="hidden md:inline" />;

  const leadLine = lead && (
    <span className="block mb-4 text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight tracking-normal text-[var(--ink-secondary)]">{lead} </span>
  );

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {leadLine}
        {lines.map((line, i) => (
          <Fragment key={line}>
            {line}
            {i < lines.length - 1 && <> {lineBreak}</>}
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={lead ? `${lead}. ${plain}` : plain}>
      {leadLine}
      {/* Real spaces between the words, so the headline copies and reads correctly. */}
      {words.map(({ word, endsLine }, idx) => (
        <Fragment key={`${word}-${idx}`}>
        <motion.span
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.28,
            delay: idx * 0.055,
            ease: HF_EASE_OUT,
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
        {idx < words.length - 1 && ' '}
        {idx < words.length - 1 && endsLine && lineBreak}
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
                  rx={16}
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
          rx={12}
          fill="var(--accent)"
        />
        <text
          x={76}
          y={85}
          textAnchor="middle"
          fontSize="11"
          fontFamily="var(--font-mono)"
          fill="var(--accent-ink)"
          opacity={0.85}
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
          fill="var(--accent-ink)"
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
