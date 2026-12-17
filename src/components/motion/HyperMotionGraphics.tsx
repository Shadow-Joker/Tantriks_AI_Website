import { motion, useReducedMotion } from 'motion/react';

// HyperFrames default curves: long-tailed arrival (expo.out equivalent) & symmetric ease
export const HF_EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const HF_EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
export const HF_SPRING_SETTLE = { type: 'spring', stiffness: 360, damping: 34, mass: 1 } as const;

/**
 * Kinetic word-by-word deblur entrance per HyperFrames motion.md:
 * blur(6px) -> 0 and opacity 0 -> 1, 65ms stagger, no position jump; dead still once landed.
 */
export function KineticHeadline({
  text,
  className = '',
  as: Tag = 'h1',
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.28,
            delay: idx * 0.055,
            ease: HF_EASE_OUT,
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Deterministic multi-band acoustic voice waveform SVG motion graphic.
 * Pauses cleanly when isPaused is true or under prefers-reduced-motion.
 */
const BAR_WEIGHTS = [0.35, 0.68, 0.92, 0.54, 0.85, 1.0, 0.72, 0.45, 0.88, 0.62, 0.94, 0.48, 0.76, 0.38];

export function VoiceWaveformGraphic({
  active = true,
  height = 36,
  className = '',
}: {
  active?: boolean;
  height?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const animateWave = active && !prefersReduced;

  return (
    <svg
      viewBox={`0 0 ${BAR_WEIGHTS.length * 10} ${height}`}
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      {BAR_WEIGHTS.map((weight, idx) => {
        const maxH = Math.max(8, weight * (height - 4));
        const minH = Math.max(4, maxH * 0.32);
        const x = idx * 10 + 2;
        const restY = (height - maxH * 0.65) / 2;

        return (
          <motion.rect
            key={idx}
            x={x}
            width={4}
            rx={2}
            fill="currentColor"
            initial={{ y: restY, height: maxH * 0.65, opacity: active ? 0.85 : 0.35 }}
            animate={
              animateWave
                ? {
                    height: [minH, maxH, minH * 1.25, minH],
                    y: [
                      (height - minH) / 2,
                      (height - maxH) / 2,
                      (height - minH * 1.25) / 2,
                      (height - minH) / 2,
                    ],
                    opacity: [0.45, 0.95, 0.65, 0.45],
                  }
                : {
                    height: maxH * 0.65,
                    y: restY,
                    opacity: active ? 0.8 : 0.35,
                  }
            }
            transition={
              animateWave
                ? {
                    duration: 1.15 + (idx % 4) * 0.18,
                    repeat: Infinity,
                    ease: HF_EASE_IN_OUT,
                    delay: idx * 0.06,
                  }
                : { duration: 0.25 }
            }
          />
        );
      })}
    </svg>
  );
}

/**
 * Signal-flow SVG diagram showing Problem (stalled silos) vs Solution (connected workflow).
 */
export function ChaosToRouteGraphic({ structured }: { structured: boolean }) {
  const prefersReduced = useReducedMotion();

  const paths = structured
    ? [
        'M 24 22 C 130 22, 160 50, 296 50',
        'M 24 50 L 296 50',
        'M 24 78 C 130 78, 160 50, 296 50',
      ]
    : [
        'M 24 22 C 95 22, 115 10, 175 28',
        'M 24 50 C 90 50, 110 66, 168 54',
        'M 24 78 C 100 78, 120 90, 182 74',
      ];

  return (
    <div className="w-full overflow-hidden rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] px-4 py-3">
      <svg viewBox="0 0 320 100" className="w-full h-20" aria-hidden="true">
        {/* Source nodes */}
        {[22, 50, 78].map((cy, idx) => (
          <circle
            key={`src-${idx}`}
            cx={24}
            cy={cy}
            r={4.5}
            fill={structured ? 'var(--accent)' : 'var(--ink-muted)'}
          />
        ))}

        {/* Animated routes */}
        {paths.map((d, idx) => (
          <motion.path
            key={`${structured ? 'sol' : 'prob'}-${idx}`}
            d={d}
            fill="none"
            stroke={structured ? 'var(--accent)' : 'var(--ink-muted)'}
            strokeWidth={structured ? 2 : 1.75}
            strokeDasharray={structured ? undefined : '4 4'}
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0.15, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: structured ? 0.9 : 0.6 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: HF_EASE_OUT }}
          />
        ))}

        {/* Destination hub vs disconnected barrier */}
        {structured ? (
          <motion.g
            initial={prefersReduced ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.25, ease: HF_EASE_OUT }}
          >
            <circle cx={296} cy={50} r={9} fill="var(--accent)" />
            <circle cx={296} cy={50} r={3.5} fill="var(--accent-ink)" />
          </motion.g>
        ) : (
          <g opacity={0.65}>
            <line x1={210} y1={16} x2={210} y2={84} stroke="var(--ink-muted)" strokeWidth={1.5} strokeDasharray="3 3" />
            <circle cx={296} cy={50} r={7} fill="none" stroke="var(--ink-muted)" strokeWidth={1.5} />
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Capability header inline motion graphic for the 3 Product tabs.
 */
export function CapabilityBannerGraphic({ tab }: { tab: 'voice' | 'integration' | 'platform' }) {
  const prefersReduced = useReducedMotion();

  if (tab === 'voice') {
    return (
      <div className="flex items-center gap-3 text-[var(--accent)]">
        <VoiceWaveformGraphic active={true} height={28} className="w-28" />
        <span className="text-xs font-mono text-[var(--ink-muted)]">48 kHz duplex</span>
      </div>
    );
  }

  if (tab === 'integration') {
    return (
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 120 28" className="w-28 h-7" aria-hidden="true">
          <path d="M8 14 H112" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
          <motion.path
            d="M8 14 H112"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, ease: HF_EASE_OUT }}
          />
          {[14, 60, 106].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy={14}
              r={4}
              fill="var(--accent)"
              initial={prefersReduced ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25, delay: i * 0.14, ease: HF_EASE_OUT }}
            />
          ))}
        </svg>
        <span className="text-xs font-mono text-[var(--ink-muted)]">n8n + APIs</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 120 28" className="w-28 h-7" aria-hidden="true">
        <path
          d="M 10 22 A 48 48 0 0 1 110 22"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M 10 22 A 48 48 0 0 1 110 22"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, ease: HF_EASE_OUT }}
        />
      </svg>
      <span className="text-xs font-mono text-[var(--ink-muted)]">21-day sprint</span>
    </div>
  );
}

/**
 * Animated 21-day horizontal progression rail for FeatureStorySticky.
 */
export function PathwayTimelineGraphic({
  activeStep,
  totalSteps,
}: {
  activeStep: number;
  totalSteps: number;
}) {
  const prefersReduced = useReducedMotion();
  const progress = Math.max(0.08, (activeStep + 1) / totalSteps);

  return (
    <div className="space-y-2">
      <div className="relative h-2 rounded-full bg-[var(--bg-alt)] border border-[var(--border)] overflow-hidden">
        <motion.div
          className="h-full bg-[var(--accent)] rounded-full origin-left"
          initial={false}
          animate={{ scaleX: progress }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: HF_EASE_OUT }}
        />
      </div>
      <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
        <span>Day 1</span>
        <span>Day 10</span>
        <span>Day 21</span>
      </div>
    </div>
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
      <svg viewBox="0 0 560 178" className="w-full h-auto" role="img" aria-label="Tantriks Voice AI hub connected to four integration layers">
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
          CORE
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
          Voice AI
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
