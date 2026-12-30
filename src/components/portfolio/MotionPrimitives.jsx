"use client";

import { motion, useReducedMotion } from "motion/react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export function BlurReveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 18,
  blur = 8,
  className = "",
  once = true,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
