'use client';
import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** Visitors who ask for less motion get everything in place, without slides. */
export default function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
