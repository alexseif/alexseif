"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  CloudOff,
  FileCheck2,
  FolderSearch,
  Lock,
  ShieldCheck,
  XCircle,
  Zap,
} from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

export function PublicVsPrivateComparison() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      aria-label="Why public AI fails compared to Sandcastle Private AI"
      className="space-y-8"
    >
      <div className="space-y-3 max-w-2xl">
        <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
          Why Normal AI Fails On Real Archives
        </p>
        <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
          Public chat tools guess and leak. Private AI verifies and stays locked.
        </h2>
        <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
          Even standard off-the-shelf RAG tools miss most buried facts in complex
          multilingual folders. Architecture and retrieval tuning are what make
          answers trustworthy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
        {/* LEFT: PUBLIC CLOUD AI / DEFAULT RAG */}
        <article className="p-7 md:p-8 border border-border/80 bg-card/60 rounded-sm flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-red-300/85">
                  The Risky Shortcut
                </span>
                <h3 className="text-xl font-sans font-normal text-foreground">
                  Public Cloud AI &amp; Naive Defaults
                </h3>
              </div>
              <div className="h-10 w-10 rounded-sm border border-red-500/30 bg-red-950/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-red-300" />
              </div>
            </div>

            {/* Recall Visual Bar: 1 / 4 */}
            <div className="p-4 border border-border/70 bg-background/80 rounded-xs space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-foreground/75">
                  Buried facts found (tested on real archives)
                </span>
                <span className="text-red-300 font-medium">1 / 4 (25%)</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-2.5" aria-hidden="true">
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                  className="origin-left bg-red-400/75 rounded-xs"
                />
                <div className="bg-border/60 rounded-xs" />
                <div className="bg-border/60 rounded-xs" />
                <div className="bg-border/60 rounded-xs" />
              </div>
              <p className="text-[11px] text-foreground/60 leading-relaxed">
                Out-of-the-box AI settings silently drop 3 out of 4 qualifying
                references buried in multi-page PDFs and bilingual tables.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-foreground/75">
              <li className="flex items-start gap-2.5">
                <XCircle className="h-4 w-4 text-red-400/85 shrink-0 mt-0.5" />
                <span>
                  Uploading contracts, CVs, or case files exposes confidential
                  records outside your control.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="h-4 w-4 text-red-400/85 shrink-0 mt-0.5" />
                <span>
                  When a date, budget, or statutory article is missing, generic
                  chatbots invent plausible-sounding answers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="h-4 w-4 text-red-400/85 shrink-0 mt-0.5" />
                <span>
                  No clean separation between general staff files and restricted
                  pricing, payroll, or partner memos.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-border/50 text-[11px] font-mono uppercase tracking-[0.14em] text-foreground/50">
            Result: Unsafe for NDAs, donors, and court filings
          </div>
        </article>

        {/* RIGHT: SANDCASTLE PRIVATE AI */}
        <article className="p-7 md:p-8 border border-primary/55 bg-card/85 rounded-sm flex flex-col justify-between gap-6 shadow-[0_0_32px_rgba(184,134,11,0.08)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                  The Locked Research Room
                </span>
                <h3 className="text-xl font-sans font-normal text-foreground">
                  Sandcastle Private AI
                </h3>
              </div>
              <div className="h-10 w-10 rounded-sm border border-primary/40 bg-primary/12 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
            </div>

            {/* Recall Visual Bar: 4 / 4 */}
            <div className="p-4 border border-primary/35 bg-background/90 rounded-xs space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-foreground/85">
                  Buried facts found (after Sandcastle tuning)
                </span>
                <span className="text-emerald-400 font-medium">4 / 4 (100%)</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-2.5" aria-hidden="true">
                {[0, 1, 2, 3].map((idx) => (
                  <motion.div
                    key={idx}
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.1,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="origin-left bg-primary rounded-xs"
                  />
                ))}
              </div>
              <p className="text-[11px] text-foreground/70 leading-relaxed">
                Tuned multilingual retrieval with exact page locking surfaces all
                4 of 4 qualifying facts while refusing cleanly when data is absent.
              </p>
            </div>

            {/* 3 Empirical Stat Pills */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 border border-border/75 bg-background/85 rounded-xs text-center space-y-1">
                <p className="text-base md:text-lg font-mono font-semibold text-primary">
                  0%
                </p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/65">
                  Public AI Training
                </p>
              </div>
              <div className="p-3 border border-border/75 bg-background/85 rounded-xs text-center space-y-1">
                <p className="text-base md:text-lg font-mono font-semibold text-emerald-400">
                  4 / 4
                </p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/65">
                  Verified Recall
                </p>
              </div>
              <div className="p-3 border border-border/75 bg-background/85 rounded-xs text-center space-y-1">
                <p className="text-base md:text-lg font-mono font-semibold text-amber-300">
                  100%
                </p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-foreground/65">
                  Honest Refusal
                </p>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-foreground/85">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Runs strictly inside your office box or dedicated single-tenant
                  European server under your ownership.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Every claim links verbatim to [Document, Page], and absent facts
                  trigger an immediate &ldquo;Not in your files&rdquo; stop.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-primary/30 text-[11px] font-mono uppercase tracking-[0.14em] text-primary">
            Result: Verifiable institutional memory you can defend
          </div>
        </article>
      </div>
    </section>
  );
}

interface WorkflowContrastStripProps {
  variant: "ngo" | "law";
}

const CONTRAST_DATA = {
  ngo: {
    eyebrow: "Before vs. After // Real Bidding Speed",
    heading: "Stop losing senior days every time an urgent tender lands.",
    before: {
      badge: "Old Way",
      metric: "2 to 4 Days",
      barWidth: "100%",
      title: "Manual folder hunting before every EOI deadline",
      points: [
        "Senior directors pause billable work to dig through nested project folders and old CVs.",
        "Strong multilingual credentials in Arabic or French annexes get missed under time pressure.",
        "New BD coordinators need months before they know what the firm delivered five years ago.",
      ],
    },
    after: {
      badge: "With Sandcastle Private AI",
      metric: "Minutes",
      barWidth: "14%",
      title: "Cited EOI references & matched CVs on demand",
      points: [
        "Pull verified project lists by donor, sector, country, and year with exact [Document, Page] proof.",
        "Match English, Arabic, and French expert CVs against donor Terms of Reference immediately.",
        "Missing eligibility facts trigger an honest [GAP] flag before submission, while pricing stays locked.",
      ],
    },
  },
  law: {
    eyebrow: "Before vs. After // Privileged Case Review",
    heading: "Cross-check dense bundles in seconds without touching public cloud AI.",
    before: {
      badge: "Old Way",
      metric: "Hours Per Hearing",
      barWidth: "100%",
      title: "Manual date tracing across 500-page bilingual files",
      points: [
        "Associates spend late nights comparing police reports, expert opinions, and witness statements by hand.",
        "Public AI chat tools are off-limits under bar privilege, client NDAs, and tribunal confidentiality.",
        "Generic AI invents statutory article numbers or misquotes testimony that fails in court.",
      ],
    },
    after: {
      badge: "With Sandcastle Private AI",
      metric: "Seconds (Air-Gapped)",
      barWidth: "12%",
      title: "Verbatim [Exhibit, Page] checks inside your office",
      points: [
        "Surface timeline contradictions across Arabic, English, and French exhibits with exact page links.",
        "Optional 100% air-gapped office box ensures zero internet packets ever leave your building.",
        "Absent facts return an explicit refusal (غير وارد في المستندات) instead of guesswork.",
      ],
    },
  },
} as const;

export function WorkflowContrastStrip({ variant }: WorkflowContrastStripProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const data = CONTRAST_DATA[variant];

  return (
    <section
      aria-label="Before and after workflow comparison"
      className="space-y-8"
    >
      <div className="space-y-3 max-w-2xl">
        <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
          {data.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
          {data.heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
        {/* BEFORE */}
        <article className="p-7 md:p-8 border border-border/75 bg-card/60 rounded-sm space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-foreground/60">
              <Clock className="h-3.5 w-3.5 text-foreground/55" />
              <span>{data.before.badge}</span>
            </span>
            <span className="text-sm font-mono font-semibold text-red-300 px-2.5 py-1 border border-red-500/30 bg-red-950/30 rounded-xs">
              {data.before.metric}
            </span>
          </div>

          {/* Visual Time Bar (Long) */}
          <div className="space-y-1.5" aria-hidden="true">
            <div className="h-2.5 w-full bg-background border border-border/70 rounded-xs overflow-hidden">
              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
                className="h-full w-full origin-left bg-red-400/55"
              />
            </div>
          </div>

          <h3 className="text-lg font-sans font-normal text-foreground">
            {data.before.title}
          </h3>

          <ul className="space-y-2.5 text-sm text-foreground/75 leading-relaxed">
            {data.before.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <FolderSearch className="h-4 w-4 text-foreground/45 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* AFTER */}
        <article className="p-7 md:p-8 border border-primary/55 bg-card/85 rounded-sm space-y-5 shadow-[0_0_28px_rgba(184,134,11,0.08)]">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-primary">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span>{data.after.badge}</span>
            </span>
            <span className="text-sm font-mono font-semibold text-emerald-300 px-2.5 py-1 border border-emerald-500/35 bg-emerald-950/35 rounded-xs">
              {data.after.metric}
            </span>
          </div>

          {/* Visual Time Bar (Short + Fast) */}
          <div className="space-y-1.5" aria-hidden="true">
            <div className="h-2.5 w-full bg-background border border-primary/35 rounded-xs overflow-hidden">
              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.15, ease: ARCHITECTURAL_EASE }}
                style={{ width: data.after.barWidth }}
                className="h-full origin-left bg-primary"
              />
            </div>
          </div>

          <h3 className="text-lg font-sans font-normal text-foreground">
            {data.after.title}
          </h3>

          <ul className="space-y-2.5 text-sm text-foreground/85 leading-relaxed">
            {data.after.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <FileCheck2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-border/50 flex flex-wrap items-center gap-4 text-[11px] font-mono text-foreground/70">
            <span className="inline-flex items-center gap-1.5">
              <CloudOff className="h-3.5 w-3.5 text-primary" />
              <span>0% Public Cloud Training</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-primary" />
              <span>Strict Workspace Isolation</span>
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
