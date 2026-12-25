import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// HyperFrames default curves: long-tailed arrival (expo.out equivalent) & symmetric ease
export const HF_EASE_OUT = [0.16, 1, 0.3, 1] as const;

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
          </motion.span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
