import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "li" | "span";
}

/**
 * Fade + rise reveal that fires when the element scrolls into view.
 * Falls back to a plain wrapper when the user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ duration: 0.8, delay, ease: APPLE_EASE }}
    >
      {children}
    </MotionTag>
  );
}

interface SectionHeadingProps {
  /** Accepted for compatibility; not rendered. */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** A section's head block: its heading and one line beneath. */
export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      <h2>{title}</h2>
      {subtitle && <p className="lead mt-6 text-ink-2">{subtitle}</p>}
    </Reveal>
  );
}
