"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FolderKanban,
  SlidersHorizontal,
  Database,
  ShieldCheck,
  MessageSquareCode,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

interface PipelineStage {
  step: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  buyerOutcome: string;
  technicalContract: string;
  specs: string[];
}

const STAGES: PipelineStage[] = [
  {
    step: "01",
    shortTitle: "Multilingual Archive",
    title: "Existing Multilingual Archive",
    subtitle: "PDF / Word / CVs, zero rewriting",
    icon: FolderKanban,
    buyerOutcome:
      "Keep decades of proposals, project sheets, CVs, and institutional reports in their current folders across all working languages with zero manual rewriting.",
    technicalContract:
      "Read-only ingestion tracked by SHA-256 content hashes. Parses PDF, DOCX, XLSX, and Markdown into canonical page-numbered text.",
    specs: ["Zero File Rewriting", "PDF / DOCX / CVs", "Multilingual Corpus"],
  },
  {
    step: "02",
    shortTitle: "Tuning Layer",
    title: "Sandcastle Tuning Layer",
    subtitle: "Multilingual Embeddings, Overlap & Contextual Headers",
    icon: SlidersHorizontal,
    buyerOutcome:
      "Stops out-of-the-box AI from silently dropping 75% of qualifying projects on dense multi-project files.",
    technicalContract:
      "Replaces 256-token defaults with long-context multilingual embeddings (gemini-embedding-002, Cohere Multilingual EU, or bge-m3), 200 to 300 char overlap, and prepended [Document | Section | Client/Country] headers.",
    specs: ["Long-Context Embeddings", "200-300 Char Overlap", "Contextual Headers"],
  },
  {
    step: "03",
    shortTitle: "Private Core",
    title: "Swappable Private Core",
    subtitle: "AnythingLLM / RAGFlow / pgvector",
    icon: Database,
    buyerOutcome:
      "Start fast on a lightweight private core today and scale into deep table parsing or row-level SQL security later without rebuilding your workflow.",
    technicalContract:
      "Swapped solely via the KNOWLEDGE_BACKEND environment variable. Phase 1 runs AnythingLLM (MIT); Tier 2 upgrades to RAGFlow (Apache 2.0 DeepDoc + Hybrid) or PostgreSQL pgvector + FTS + RLS.",
    specs: ["AnythingLLM (MIT)", "RAGFlow (Apache 2.0)", "PostgreSQL pgvector"],
  },
  {
    step: "04",
    shortTitle: "MCP Server",
    title: "Sandcastle MCP Server",
    subtitle: "Adapter Pattern + Deterministic Citation Verifier",
    icon: ShieldCheck,
    buyerOutcome:
      "Enforces strict source grounding and audits every draft for invented dates, budgets, or missing credentials before senior review.",
    technicalContract:
      "Strict KnowledgeBackend adapter isolation over Stdio transport exposing 3 tools (search_knowledge_base, get_eoi_standard_template, verify_eoi_draft) and 4 slash prompts with deterministic numeric checks.",
    specs: ["KnowledgeBackend Adapter", "verify_eoi_draft", "Zero LLM Verifier"],
  },
  {
    step: "05",
    shortTitle: "Native AI Client",
    title: "Your Team's Native AI Client",
    subtitle: "Claude Desktop / Gemini with [Source] & [GAP]",
    icon: MessageSquareCode,
    buyerOutcome:
      "Staff stay inside the AI client they already know, running /eoi-draft, /project-references, /cv-match, and /verify-draft with inline citations and honest [GAP] refusals.",
    technicalContract:
      "100% model-agnostic client wiring (Claude Desktop, Antigravity / Gemini, or optional white-label web UI). Every factual claim carries [SRC-##] proof; missing facts trigger an immediate [GAP] refusal.",
    specs: ["Claude / Gemini", "Inline [Source] Proof", "Explicit [GAP] Refusal"],
  },
];

function FlowConnector({
  active,
  reducedMotion,
  delay,
}: {
  active: boolean;
  reducedMotion: boolean;
  delay: number;
}) {
  return (
    <div
      className="hidden lg:flex items-center justify-center w-8 shrink-0"
      aria-hidden="true"
    >
      <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
        <line
          x1="2"
          y1="12"
          x2="26"
          y2="12"
          stroke={active ? "#B8860B" : "#2A2A2A"}
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M22 7.5L27.5 12L22 16.5"
          stroke={active ? "#B8860B" : "#4A4A4A"}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {!reducedMotion && (
          <motion.circle
            cy="12"
            r="2.4"
            fill="#B8860B"
            initial={{ cx: 2, opacity: 0 }}
            animate={{ cx: [2, 26], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.9,
              delay,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.7,
            }}
          />
        )}
      </svg>
    </div>
  );
}

export function ArchitecturePipeline() {
  const [selectedIndex, setSelectedIndex] = useState<number>(3);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const activeStage = STAGES[selectedIndex];
  const ActiveIcon = activeStage.icon;

  return (
    <div className="space-y-6">
      {/* Desktop 5-Stage Horizontal Flow + Mobile Vertical Connected Rail */}
      <div className="border border-border/70 bg-card/75 backdrop-blur-[2px] rounded-sm p-5 md:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/50 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
              Interactive 5-Stage Private AI Pipeline
            </span>
          </div>
          <span className="text-[11px] font-mono text-foreground/60">
            Select any stage to inspect buyer outcome & technical contract
          </span>
        </div>

        {/* Animated Pipeline Rail */}
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-0">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = idx === selectedIndex;

            return (
              <React.Fragment key={stage.step}>
                <motion.button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  aria-pressed={isSelected}
                  className={`flex-1 text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "border-primary bg-primary/10 shadow-[0_8px_28px_rgba(184,134,11,0.12)]"
                      : "border-border/70 bg-background/80 hover:border-primary/45"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono tracking-[0.18em] uppercase ${
                          isSelected ? "text-primary" : "text-foreground/50"
                        }`}
                      >
                        Stage {stage.step}
                      </span>
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? "text-primary" : "text-foreground/65"
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm font-sans font-medium text-foreground leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-[11px] font-mono text-foreground/70 leading-relaxed">
                        {stage.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                    <span className={isSelected ? "text-primary" : "text-foreground/55"}>
                      {isSelected ? "Inspecting" : "Inspect"}
                    </span>
                    <ArrowRight
                      className={`h-3 w-3 ${
                        isSelected ? "text-primary" : "text-foreground/45"
                      }`}
                    />
                  </div>
                </motion.button>

                {/* Mobile vertical connector */}
                {idx < STAGES.length - 1 && (
                  <div
                    className="flex lg:hidden justify-center py-0.5"
                    aria-hidden="true"
                  >
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                      <line
                        x1="8"
                        y1="0"
                        x2="8"
                        y2="16"
                        stroke="#B8860B"
                        strokeOpacity="0.6"
                        strokeWidth="1.2"
                        strokeDasharray="2.5 2.5"
                      />
                      <path
                        d="M4.5 13L8 17.5L11.5 13"
                        stroke="#B8860B"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                )}

                {/* Desktop horizontal animated SVG connector */}
                {idx < STAGES.length - 1 && (
                  <FlowConnector
                    active={selectedIndex === idx || selectedIndex === idx + 1}
                    reducedMotion={prefersReducedMotion}
                    delay={idx * 0.4}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Selected Stage Inspector Panel */}
        <motion.div
          key={activeStage.step}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          className="border border-primary/35 bg-background/90 rounded-sm p-5 md:p-6 space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border/50 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-sm border border-primary/40 bg-primary/10 flex items-center justify-center shrink-0">
                <ActiveIcon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary">
                  Stage {activeStage.step} Specification
                </p>
                <h4 className="text-base md:text-lg font-sans font-normal text-foreground">
                  {activeStage.title}
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeStage.specs.map((spec) => (
                <span
                  key={spec}
                  className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 border border-primary/30 bg-primary/5 text-primary rounded-xs"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-foreground/60">
                Buyer Outcome
              </p>
              <p className="text-foreground/85 leading-relaxed">
                {activeStage.buyerOutcome}
              </p>
            </div>
            <div className="space-y-2 border-t md:border-t-0 md:border-l border-border/50 pt-4 md:pt-0 md:pl-6">
              <p className="text-[11px] font-mono uppercase tracking-widest text-primary">
                Technical Contract
              </p>
              <p className="text-foreground/80 leading-relaxed">
                {activeStage.technicalContract}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Architectural Guarantee Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs font-mono text-foreground/75">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>100% Model-Agnostic (Claude, Gemini, Mistral EU, Self-Hosted)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>100% Backend-Agnostic (Zero Client Rewrites on Upgrade)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Deterministic Post-Draft Numeric & Citation Verification</span>
          </div>
        </div>
      </div>
    </div>
  );
}
