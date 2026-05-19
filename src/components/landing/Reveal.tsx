'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
  y?: number;
}

/**
 * Lightweight on-scroll reveal wrapper.
 * Fires once, respects reduced motion through the global CSS rule.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 24,
}: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: easeOutExpo, delay }}
    >
      {children}
    </Tag>
  );
}
