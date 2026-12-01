"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  y = 18,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.09,
  delayChildren = 0.04,
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className,
  y = 18,
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.65,
            ease: ARCHITECTURAL_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineProps {
  className?: string;
  delay?: number;
  duration?: number;
  origin?: "left" | "center" | "right";
  onScroll?: boolean;
}

export function Hairline({
  className,
  delay = 0,
  duration = 0.85,
  origin = "left",
  onScroll = true,
}: HairlineProps) {
  const originClass =
    origin === "center"
      ? "origin-center"
      : origin === "right"
        ? "origin-right"
        : "origin-left";

  if (onScroll) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
        className={`${originClass} ${className ?? ""}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={`${originClass} ${className ?? ""}`}
    />
  );
}

interface CountUpValueProps {
  value: string;
  className?: string;
  style?: React.CSSProperties;
}

export function CountUpValue({ value, className, style }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      return;
    }

    const match = value.match(/^(\d[\d,]*)(.*)$/);
    if (!match) {
      return;
    }

    const rawDigits = match[1];
    const suffix = match[2];
    const hasComma = rawDigits.includes(",");
    const target = Number.parseInt(rawDigits.replace(/,/g, ""), 10);

    if (Number.isNaN(target) || target <= 0) {
      return;
    }

    const controls = animate(0, target, {
      duration: 1.25,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => {
        const current = Math.round(latest);
        const formatted = hasComma
          ? current.toLocaleString("en-US")
          : String(current);
        setDisplayValue(`${formatted}${suffix}`);
      },
      onComplete: () => {
        setDisplayValue(value);
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className} style={style}>
      {displayValue}
    </span>
  );
}
