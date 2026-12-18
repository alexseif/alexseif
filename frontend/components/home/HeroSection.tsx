"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ShieldCheck, Snowflake } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";
import { useChristmas } from "@/components/christmas/ChristmasProvider";
import { openBrevo } from "./utils";

const PROOF_POINTS = [
  {
    value: "Since 2004",
    label: "20+ years delivering reliable web & software systems",
  },
  {
    value: "98/100 Mobile",
    label: "130ms TTFB on nancyzein.com & +11% mobile speed gain on nsce-inter.com",
  },
  {
    value: "Days to Minutes",
    label: "Private AI archive research & hours-to-onboard new staff",
  },
  {
    value: "52 Dossiers",
    label: "Documented institutional, NGO & enterprise platforms",
  },
];

export const HeroSection = () => {
  const { isActive: christmasActive } = useChristmas();

  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 px-6 border-b border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-7">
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
                Alex Seif · Software Architect · Founder, Sandcastle Holdings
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
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.15rem] font-sans font-light tracking-tight text-foreground leading-[1.06]"
            >
              Solving difficult problems{" "}
              <span className="text-primary font-normal">since 2004.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-2xl font-sans"
            >
              Software Architect, Technical Partner, and Founder of{" "}
              <span className="text-foreground font-medium">
                Sandcastle Holdings
              </span>
              . Over two decades building Drupal, Moodle, WordPress, and Symfony
              platforms, keeping NGO and practitioner sites fast and headache-free,
              and helping teams train a private AI as one of their own staff.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: ARCHITECTURAL_EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={(e) =>
                  openBrevo(
                    e,
                    "mailto:alex.seif@gmail.com?subject=Start%20a%20Conversation"
                  )
                }
                className="inline-flex items-center justify-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-3.5 rounded-sm group cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <Link
                href="/private-ai"
                className="inline-flex items-center justify-center gap-2 bg-card/80 text-foreground hover:text-primary hover:border-primary/50 border border-border/80 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-3.5 rounded-sm group"
              >
                <span>Private AI Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
              </Link>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-1.5 text-foreground/70 hover:text-primary transition-colors font-mono text-xs tracking-[0.14em] uppercase px-2 py-2"
              >
                <span>View Live Work</span>
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-4 border border-border/70 bg-card/75 backdrop-blur-[2px] rounded-sm p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-primary">
                Current Focus
              </span>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>

            <ul className="space-y-4 text-sm text-foreground/80">
              <li className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                  01 / Private AI Knowledge
                </p>
                <p className="text-xs leading-relaxed text-foreground/70">
                  Train an AI as one of your own staff. Cut archive research
                  from days to minutes and onboard new hires in hours with exact
                  citations.
                </p>
              </li>
              <li className="space-y-1 border-t border-border/40 pt-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                  02 / Enterprise & Agency Stack
                </p>
                <p className="text-xs leading-relaxed text-foreground/70">
                  Drupal, Moodle (LMS / e-learning), WordPress, and Symfony /
                  PHP 8 on hardened Linux, Nginx, and Cloudflare infrastructure.
                </p>
              </li>
              <li className="space-y-1 border-t border-border/40 pt-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                  03 / Practitioners & NGOs
                </p>
                <p className="text-xs leading-relaxed text-foreground/70">
                  Online booking that just works, smooth Stripe payments, Brevo
                  CRM & newsletters, multilingual publishing, and zero tech
                  headaches.
                </p>
              </li>
            </ul>
          </motion.aside>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: ARCHITECTURAL_EASE }}
          className="mt-16 pt-8 border-t border-border/50 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {PROOF_POINTS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <p className="text-xl md:text-2xl font-sans font-light text-foreground tracking-tight">
                {item.value}
              </p>
              <p className="text-xs text-foreground/65 leading-relaxed">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
