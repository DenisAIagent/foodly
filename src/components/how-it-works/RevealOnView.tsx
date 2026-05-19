'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealOnViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical translation in px before reveal. Defaults to 24. */
  y?: number;
  /** Render the wrapper as a specific element. Defaults to `div`. */
  as?: 'div' | 'section' | 'article' | 'li' | 'ol' | 'header';
}

/**
 * Scroll-reveal wrapper. Animates `opacity` + `transform: translateY()` only,
 * staying on the compositor. Fires once when 20% of the element enters view.
 * Respects `prefers-reduced-motion` by rendering the final state directly.
 */
export function RevealOnView({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
}: RevealOnViewProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const Tag = as as 'div';
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
