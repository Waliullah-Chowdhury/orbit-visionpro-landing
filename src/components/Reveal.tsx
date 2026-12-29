import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line reveal for headlines */
export function Line({
  children,
  delay = 0,
  className = "",
  inView = true,
  play = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  inView?: boolean;
  play?: boolean;
}) {
  const anim = { y: "0%" };
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        {...(inView
          ? { whileInView: anim, viewport: { once: true, margin: "-60px" } }
          : { animate: play ? anim : {} })}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}
