"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Snowflake } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";
import { useChristmas } from "@/components/christmas/ChristmasProvider";
import { openBrevo } from "./utils";

export const HeroSection = () => {
  const { isActive: christmasActive } = useChristmas();

  return (
    <section className="relative pt-24 pb-28 md:pt-36 md:pb-40 px-6 border-b border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl space-y-9">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span
              className="font-serif text-xl md:text-2xl text-primary leading-none"
              style={{ fontFamily: "var(--font-arabic)", fontWeight: 700 }}
              dir="rtl"
            >
              أهلاً و سهلاً
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="text-[11px] md:text-xs font-mono tracking-[0.22em] uppercase text-foreground/70">
              Alex Seif · Sandcastle Holdings
            </span>
            {christmasActive && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-primary/40 bg-primary/10 text-[10px] font-mono tracking-[0.16em] uppercase text-primary">
                <Snowflake className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Season&apos;s Greetings</span>
              </span>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-sans font-light tracking-tight text-foreground leading-[1.06]"
          >
            Built for{" "}
            <span className="text-primary font-normal">what comes next.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl font-sans font-light"
          >
            Fast websites, custom platforms, and private AI trained on your own
            files. Work directly with a long-term technical partner, from first
            idea through years of growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
            className="flex flex-wrap items-center gap-6 pt-3"
          >
            <button
              type="button"
              onClick={(e) =>
                openBrevo(
                  e,
                  "mailto:alex.seif@gmail.com?subject=Start%20a%20Conversation"
                )
              }
              className="inline-flex items-center justify-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm group cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <a
              href="#work"
              className="inline-flex items-center justify-center gap-1.5 text-foreground/75 hover:text-primary transition-colors font-mono text-xs tracking-[0.14em] uppercase px-2 py-2"
            >
              <span>See My Work</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
