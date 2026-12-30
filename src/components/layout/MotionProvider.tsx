'use client';

import { MotionConfig } from 'framer-motion';

// Drops movement for visitors who ask their device to reduce motion.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
