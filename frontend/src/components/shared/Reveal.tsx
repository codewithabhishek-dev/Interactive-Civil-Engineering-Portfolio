"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type RevealVariant = "rise" | "image";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}

const variants = {
  rise: { initial: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } },
  image: {
    initial: { opacity: 0, scale: 1.03 },
    visible: { opacity: 1, scale: 1 },
  },
} as const;

/**
 * The single scroll-reveal primitive. Small movement, smooth easing, plays once.
 * Static when reduced motion is preferred; forced visible without JavaScript
 * (see the <noscript> rule in the root layout).
 */
export function Reveal({
  children,
  delay = 0,
  variant = "rise",
  className,
}: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      data-reveal
      className={className}
      initial={variants[variant].initial}
      whileInView={variants[variant].visible}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
