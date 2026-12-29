"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Ban,
  Building2,
  CheckCircle2,
  CloudOff,
  Code2,
  Database,
  Eye,
  FileText,
  FolderLock,
  HardDrive,
  Landmark,
  Layers,
  Lock,
  Scale,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

export type PrivateAiScenarioKey = "general" | "ngo" | "law";
type AudienceMode = "eli5" | "technical";
type AnswerProofMode = "verified" | "refusal";

interface CitationSource {
  id: string;
  label: string;
  excerpt: string;
}

interface ScenarioConfig {
  key: PrivateAiScenarioKey;
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  eli5Subtitle: string;
  techSubtitle: string;
  vaultBadge: string;
  vaultBadgeTech: string;
  vaultIcon: React.ComponentType<{ className?: string }>;
  activeFiles: { name: string; tag: string }[];
  lockedCabinet: {
    name: string;
    note: string;
  };
  verified: {
    question: string;
    answer: string;
    citations: CitationSource[];
  };
  refusal: {
    question: string;
    badge: string;
    arabicBadge?: string;
    response: string;
    reason: string;
  };
  techSpecs: {
    ingestion: string;
    retrieval: string;
    core: string;
    verification: string;
  };
}

const SCENARIOS: Record<PrivateAiScenarioKey, ScenarioConfig> = {
  general: {
    key: "general",
    tabLabel: "General Organization",
    icon: Building2,
    eli5Subtitle:
      "Think of a permanent researcher working inside a locked room with only your filing cabinets.",
    techSubtitle:
      "Read-only SHA-256 archive indexing, tuned multilingual retrieval, swappable core, and deterministic MCP citation verification.",
    vaultBadge: "Your Office Box or Private EU Server",
    vaultBadgeTech: "Single-Tenant EU VPS / On-Premise Core",
    vaultIcon: Server,
    activeFiles: [
      { name: "Annual_Operations_2024.pdf", tag: "EN" },
      { name: "Client_Contract_Renewal.docx", tag: "FR" },
      { name: "Internal_SOP_Manual_v4.pdf", tag: "AR/EN" },
    ],
    lockedCabinet: {
      name: "HR & Board Financials",
      note: "Separate key. Blocked from general staff.",
    },
    verified: {
      question:
        "What is our notice period and renewal cap under the European client master contract?",
      answer:
        "The master agreement requires 60 days written notice before October 31 and caps annual fee adjustments at 4%.",
      citations: [
        {
          id: "gen-1",
          label: "Client_Contract_Renewal.docx, p.14",
          excerpt:
            "Clause 9.2: Either party may opt out of automatic renewal with 60 calendar days written notice prior to October 31.",
        },
        {
          id: "gen-2",
          label: "Annual_Operations_2024.pdf, p.27",
          excerpt:
            "Schedule B (Fee Governance): Annual indexation shall not exceed 4.0% year-over-year.",
        },
      ],
    },
    refusal: {
      question:
        "Include our ISO 27001 certificate number and expiration date in this client reply.",
      badge: "NOT IN YOUR FILES",
      response:
        "No ISO 27001 certificate or expiration date appears in your indexed folders.",
      reason:
        "Rather than guessing a number, the assistant stops and flags the missing document for your team.",
    },
    techSpecs: {
      ingestion: "Read-only SHA-256 content-hash sync (PDF, DOCX, XLSX, Markdown)",
      retrieval: "Long-context multilingual embeddings + 200 to 300 char overlap + contextual headers",
      core: "Swappable backend via KNOWLEDGE_BACKEND (AnythingLLM MIT, RAGFlow, or PostgreSQL pgvector + RLS)",
      verification: "Private Web Portal or zero-training MCP server with deterministic citation and numeric audit",
    },
  },
  ngo: {
    key: "ngo",
    tabLabel: "Consultancies & NGOs",
    icon: Landmark,
    eli5Subtitle:
      "Your bidding team asks in plain English, Arabic, or French and gets cited past projects and matching CVs in seconds.",
    techSubtitle:
      "Multilingual EOI & CV retrieval tuned for 4/4 recall on dense donor annexes, with isolated BD vs. Executive workspaces.",
    vaultBadge: "Dedicated GDPR-Aligned EU Server",
    vaultBadgeTech: "EU Residency (Frankfurt / Nuremberg) + Workspace RBAC",
    vaultIcon: Server,
    activeFiles: [
      { name: "GIZ_Water_Completion_2023.pdf", tag: "EN" },
      { name: "CV_Dr_Hassan_Hydraulics.docx", tag: "FR" },
      { name: "EU_MENA_EOI_Archive_2024.docx", tag: "AR/EN" },
    ],
    lockedCabinet: {
      name: "Executive Pricing & Payroll",
      note: "Isolated workspace. Invisible to BD staff.",
    },
    verified: {
      question:
        "Find water-sector projects in MENA above EUR 500k and match a French-speaking senior hydraulics specialist.",
      answer:
        "Two qualifying references matched, led by the 2023 GIZ municipal water rehabilitation assignment (EUR 640k), paired with Dr. Hassan (14 years MENA water systems, fluent French and Arabic).",
      citations: [
        {
          id: "ngo-1",
          label: "GIZ_Water_Completion_2023.pdf, p.8",
          excerpt:
            "Contract Value: EUR 640,000. Completed on schedule across 3 governorates with full Ministry sign-off.",
        },
        {
          id: "ngo-2",
          label: "CV_Dr_Hassan_Hydraulics.docx, p.2",
          excerpt:
            "Languages: Arabic (Native), French (C2), English (C1). Team Leader on 4 GIZ and EU water audits.",
        },
      ],
    },
    refusal: {
      question:
        "Confirm our active local registration and field office address in Nairobi for this EU tender.",
      badge: "GAP / NOT IN ARCHIVE",
      response:
        "No active Kenya registration or Nairobi field office appears in your past project files or company records.",
      reason:
        "Prevents disqualifying errors in donor submissions by flagging missing eligibility criteria immediately.",
    },
    techSpecs: {
      ingestion: "Zero folder rewriting across EN/AR/FR project sheets, completion certificates, and expert CVs",
      retrieval: "Tuned top-N depth and contextual [Donor | Country | Year] headers to prevent 1/4 naive recall drops",
      core: "Workspace RBAC separating BD bidding libraries from restricted fee tables and payroll",
      verification: "Deterministic verifier checks every [SRC] citation, budget figure, and year before director review",
    },
  },
  law: {
    key: "law",
    tabLabel: "Law Firms & Arbitration",
    icon: Scale,
    eli5Subtitle:
      "Installed inside your office or private EU room. Zero packets leave your building, and zero statutory articles are invented.",
    techSubtitle:
      "Optional 100% air-gapped on-premise appliance with local LLM inference, verbatim [Exhibit, Page] locking, and zero external packets.",
    vaultBadge: "100% Air-Gapped Office Box (or EU Vault)",
    vaultBadgeTech: "Zero-Packet Air-Gapped Local Box / Dedicated EU Server",
    vaultIcon: HardDrive,
    activeFiles: [
      { name: "Exhibit_B_Police_Report.pdf", tag: "AR" },
      { name: "Expert_Opinion_Bundle.pdf", tag: "AR/EN" },
      { name: "CRCICA_Rules_2024.pdf", tag: "EN/FR" },
    ],
    lockedCabinet: {
      name: "Partner Strategy & Fees",
      note: "Partner-only room. Hidden from associate matters.",
    },
    verified: {
      question:
        "Compare the inspection date recorded in the police report against the court-appointed expert opinion.",
      answer:
        "Timeline contradiction detected: the police report logs the site inspection on May 12 at 10:30, whereas the expert opinion cites the same inspection on May 15 with conflicting chain-of-custody seals.",
      citations: [
        {
          id: "law-1",
          label: "Exhibit_B_Police_Report.pdf, p.19",
          excerpt:
            "Field inspection conducted 12 May at 10:30 AM; parcel sealed under reference #418-B.",
        },
        {
          id: "law-2",
          label: "Expert_Opinion_Bundle.pdf, p.7",
          excerpt:
            "Inspection recorded 15 May; exhibit seal reference listed as #412-A without prior handover memo.",
        },
      ],
    },
    refusal: {
      question:
        "Quote the supplementary witness affidavit dated March 14 and the matching cassation ruling.",
      badge: "NOT IN THE RECORD",
      arabicBadge: "غير وارد في المستندات",
      response:
        "No witness affidavit dated March 14 or matching cassation ruling appears in the indexed case bundle.",
      reason:
        "Protects counsel in court and before tribunals by refusing to fabricate dates, witness quotes, or statutory articles.",
    },
    techSpecs: {
      ingestion: "Bilingual Arabic, English, and French case bundles, statutory codes, and arbitration rules",
      retrieval: "Exact page-anchored chunking preserving exhibit numbers, dates, and statutory article boundaries",
      core: "Physical on-premise machine inside your office (0 outbound packets) or isolated single-tenant EU server",
      verification: "Strict verbatim [Document, Page] grounding with mandatory refusal when a clause or ruling is absent",
    },
  },
};

const SCENARIO_ORDER: PrivateAiScenarioKey[] = ["general", "ngo", "law"];

const CHAMBER_STEPS_ELI5 = [
  { num: "1", label: "Reads your files privately" },
  { num: "2", label: "Cross-checks facts & dates" },
  { num: "3", label: "Locks exact page proof" },
];

const CHAMBER_STEPS_TECH = [
  { num: "1", label: "SHA-256 index + multilingual embed" },
  { num: "2", label: "Hybrid recall + workspace isolation" },
  { num: "3", label: "Deterministic citation & gap gate" },
];

function HorizontalPulseConnector({
  reducedMotion,
  delay = 0,
  isRefusal = false,
}: {
  reducedMotion: boolean;
  delay?: number;
  isRefusal?: boolean;
}) {
  const strokeColor = isRefusal ? "#D97706" : "#B8860B";
  return (
    <div
      className="hidden lg:flex items-center justify-center w-10 shrink-0"
      aria-hidden="true"
    >
      <svg width="40" height="28" viewBox="0 0 40 28" fill="none">
        <line
          x1="2"
          y1="14"
          x2="33"
          y2="14"
          stroke={strokeColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M28 9L35 14L28 19"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {!reducedMotion && (
          <motion.circle
            cy="14"
            r="2.8"
            fill={strokeColor}
            initial={{ cx: 4, opacity: 0 }}
            animate={{ cx: [4, 33], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.8,
              delay,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.6,
            }}
          />
        )}
      </svg>
    </div>
  );
}

function VerticalPulseConnector({
  reducedMotion,
  isRefusal = false,
}: {
  reducedMotion: boolean;
  isRefusal?: boolean;
}) {
  const strokeColor = isRefusal ? "#D97706" : "#B8860B";
  return (
    <div
      className="flex lg:hidden items-center justify-center py-1"
      aria-hidden="true"
    >
      <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="22"
          stroke={strokeColor}
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M7.5 18L12 24L16.5 18"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {!reducedMotion && (
          <motion.circle
            cx="12"
            r="2.4"
            fill={strokeColor}
            initial={{ cy: 3, opacity: 0 }}
            animate={{ cy: [3, 22], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.5,
            }}
          />
        )}
      </svg>
    </div>
  );
}

interface PrivateAiStoryDiagramProps {
  defaultScenario?: PrivateAiScenarioKey;
  allowScenarioSwitch?: boolean;
}

export function PrivateAiStoryDiagram({
  defaultScenario = "general",
  allowScenarioSwitch = true,
}: PrivateAiStoryDiagramProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [scenarioKey, setScenarioKey] =
    useState<PrivateAiScenarioKey>(defaultScenario);
  const [audienceMode, setAudienceMode] = useState<AudienceMode>("eli5");
  const [proofMode, setProofMode] = useState<AnswerProofMode>("verified");
  const [activeCitationIdx, setActiveCitationIdx] = useState<number>(0);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const scenario = SCENARIOS[scenarioKey];
  const VaultIcon = scenario.vaultIcon;
  const isTech = audienceMode === "technical";
  const chamberSteps = isTech ? CHAMBER_STEPS_TECH : CHAMBER_STEPS_ELI5;

  // Reset active citation when scenario changes
  useEffect(() => {
    setActiveCitationIdx(0);
  }, [scenarioKey]);

  // Subtle living step pulse inside the sealed chamber
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeCitation =
    scenario.verified.citations[activeCitationIdx] ??
    scenario.verified.citations[0];

  return (
    <section
      aria-label="How Sandcastle Private AI works visually"
      className="space-y-6"
    >
      {/* Story Framing Header + Audience Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-primary text-xs font-mono tracking-[0.24em] uppercase">
            {isTech
              ? "System Architecture // Live Data Boundary"
              : "In Plain English // The Locked Research Room"}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
            {isTech
              ? "Isolated ingestion, citation-locked retrieval, zero external leak."
              : "See how your files stay locked while your team gets instant answers."}
          </h2>
          <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
            {isTech ? scenario.techSubtitle : scenario.eli5Subtitle}
          </p>
        </div>

        {/* ELI5 vs. Technical View Switch */}
        <div
          className="inline-flex items-center p-1 border border-border/80 bg-card/85 rounded-sm self-start lg:self-end shrink-0"
          role="group"
          aria-label="Explanation detail level"
        >
          <button
            type="button"
            onClick={() => setAudienceMode("eli5")}
            aria-pressed={!isTech}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer ${
              !isTech
                ? "bg-primary text-primary-foreground font-medium"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Plain English</span>
          </button>
          <button
            type="button"
            onClick={() => setAudienceMode("technical")}
            aria-pressed={isTech}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer ${
              isTech
                ? "bg-primary text-primary-foreground font-medium"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Technical View</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Diagram Frame */}
      <div className="border border-border/80 bg-card/80 backdrop-blur-[2px] rounded-sm p-5 md:p-7 space-y-6">
        {/* Top Bar: Scenario Tabs (on Hub) or Locked Vertical Indicator */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-4">
          {allowScenarioSwitch ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Select industry scenario"
            >
              {SCENARIO_ORDER.map((key) => {
                const item = SCENARIOS[key];
                const TabIcon = item.icon;
                const selected = key === scenarioKey;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setScenarioKey(key)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono uppercase tracking-[0.12em] border rounded-xs transition-all cursor-pointer ${
                      selected
                        ? "border-primary bg-primary/12 text-primary"
                        : "border-border/70 bg-background/70 text-foreground/65 hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <TabIcon className="h-3.5 w-3.5" />
                    <span>{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-primary">
              <span
                className="h-2 w-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>Live Workflow Preview: {scenario.tabLabel}</span>
            </div>
          )}

          {/* Zero-Leak Status Pill */}
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-emerald-400/90 bg-emerald-950/35 border border-emerald-500/30 px-3 py-1.5 rounded-xs self-start md:self-auto">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>0% Sent to Public AI</span>
          </div>
        </div>

        {/* 3-Zone Animated Visual Pipeline */}
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-0">
          {/* ZONE 1: YOUR FILING CABINETS */}
          <div className="lg:w-[29%] border border-border/75 bg-background/85 rounded-sm p-4 md:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                  01 // {isTech ? "Read-Only Corpus" : "Your Filing Cabinets"}
                </span>
                <FolderLock className="h-4 w-4 text-primary/85" />
              </div>

              <p className="text-xs text-foreground/70 leading-relaxed">
                {isTech
                  ? "Existing folders indexed read-only across languages without manual renaming."
                  : "Your real folders stay untouched. No renaming or rebuilding required."}
              </p>

              {/* Active Files List */}
              <div className="space-y-2">
                {scenario.activeFiles.map((file, idx) => (
                  <motion.div
                    key={`${scenarioKey}-${file.name}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.06,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className="flex items-center justify-between gap-2 px-3 py-2 border border-border/70 bg-card/85 rounded-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="text-[11px] font-mono text-foreground/90 truncate">
                        {file.name}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 border border-primary/30 bg-primary/10 text-primary rounded-xs shrink-0">
                      {file.tag}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Padlocked Restricted Cabinet */}
            <div className="pt-3 border-t border-border/50">
              <div className="p-3 border border-amber-500/30 bg-amber-950/20 rounded-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-300">
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-medium truncate">
                      {scenario.lockedCabinet.name}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-amber-300/90 border border-amber-500/35 px-1.5 py-0.5 rounded-xs shrink-0">
                    Locked
                  </span>
                </div>
                <p className="text-[11px] text-foreground/65 leading-snug">
                  {scenario.lockedCabinet.note}
                </p>
              </div>
            </div>
          </div>

          <HorizontalPulseConnector reducedMotion={prefersReducedMotion} delay={0} />
          <VerticalPulseConnector reducedMotion={prefersReducedMotion} />

          {/* ZONE 2: THE SEALED ROOM + BLOCKED PUBLIC CLOUD */}
          <div className="lg:w-[32%] flex flex-col justify-between gap-3">
            {/* Blocked Public Cloud Barrier Visual */}
            <div className="border border-border/65 bg-background/70 rounded-sm px-4 py-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-foreground/45">
                  <CloudOff className="h-4 w-4 shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] line-through">
                    Public Cloud AI
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.14em] text-red-300 bg-red-950/45 border border-red-500/35 px-2 py-0.5 rounded-xs">
                  <Ban className="h-3 w-3 shrink-0" />
                  <span>Blocked: 0% Leaked</span>
                </span>
              </div>

              {/* Animated Blocked Barrier SVG */}
              <div className="w-full" aria-hidden="true">
                <svg
                  viewBox="0 0 260 22"
                  className="w-full h-5"
                  fill="none"
                >
                  <line
                    x1="130"
                    y1="21"
                    x2="130"
                    y2="13"
                    stroke="#B8860B"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                  <line
                    x1="18"
                    y1="11"
                    x2="242"
                    y2="11"
                    stroke="#EF4444"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="130"
                    y1="9"
                    x2="130"
                    y2="1"
                    stroke="#525252"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                  />
                  <rect
                    x="121"
                    y="6"
                    width="18"
                    height="10"
                    rx="1.5"
                    fill="#1F0B0B"
                    stroke="#EF4444"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M126.5 8.5L133.5 13.5M133.5 8.5L126.5 13.5"
                    stroke="#FCA5A5"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
            </div>

            {/* Sealed Private Chamber */}
            <div className="flex-1 border-2 border-primary/60 bg-gradient-to-b from-[#1B3A5C]/25 via-background/95 to-background/95 rounded-sm p-4 md:p-5 flex flex-col justify-between gap-4 shadow-[0_0_28px_rgba(184,134,11,0.08)]">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                    02 // {isTech ? "Sealed Private Core" : "The Locked Room"}
                  </span>
                  <div className="h-7 w-7 rounded-xs border border-primary/40 bg-primary/10 flex items-center justify-center">
                    <VaultIcon className="h-3.5 w-3.5 text-primary" />
                  </div>
                </div>

                <div className="px-2.5 py-1.5 border border-[#1B3A5C]/80 bg-[#1B3A5C]/30 rounded-xs text-[11px] font-mono text-foreground/90">
                  {isTech ? scenario.vaultBadgeTech : scenario.vaultBadge}
                </div>

                {/* Live Animated 3-Step Chamber Rail */}
                <div className="space-y-2 pt-1">
                  {chamberSteps.map((step, idx) => {
                    const isHighlighted = !prefersReducedMotion && activeStepIdx === idx;
                    return (
                      <div
                        key={step.num}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xs border transition-colors duration-300 ${
                          isHighlighted
                            ? "border-primary/70 bg-primary/12 text-foreground"
                            : "border-border/60 bg-card/75 text-foreground/75"
                        }`}
                      >
                        <span
                          className={`h-5 w-5 rounded-xs flex items-center justify-center text-[10px] font-mono shrink-0 ${
                            isHighlighted
                              ? "bg-primary text-primary-foreground font-semibold"
                              : "bg-background border border-border text-primary"
                          }`}
                        >
                          {step.num}
                        </span>
                        <span className="text-xs leading-snug">{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-border/50 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-foreground/65">
                <span className="inline-flex items-center gap-1.5">
                  <Search className="h-3 w-3 text-primary" />
                  <span>
                    {proofMode === "verified"
                      ? "Sources Matched: 2"
                      : "Sources Matched: 0"}
                  </span>
                </span>
                <span
                  className={
                    proofMode === "verified"
                      ? "text-emerald-400"
                      : "text-amber-300"
                  }
                >
                  {proofMode === "verified" ? "Cited" : "Refused Safely"}
                </span>
              </div>
            </div>
          </div>

          <HorizontalPulseConnector
            reducedMotion={prefersReducedMotion}
            delay={0.45}
            isRefusal={proofMode === "refusal"}
          />
          <VerticalPulseConnector
            reducedMotion={prefersReducedMotion}
            isRefusal={proofMode === "refusal"}
          />

          {/* ZONE 3: LIVE ANSWER & HONEST REFUSAL PROOF */}
          <div className="lg:w-[39%] border border-border/75 bg-background/90 rounded-sm p-4 md:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                  03 // {isTech ? "Grounded Output" : "Answer Your Team Sees"}
                </span>

                {/* Verified Citation vs. Honest Refusal Switch */}
                <div
                  className="inline-flex items-center p-0.5 border border-border/80 bg-card rounded-xs"
                  role="group"
                  aria-label="Toggle verified citation or honest refusal example"
                >
                  <button
                    type="button"
                    onClick={() => setProofMode("verified")}
                    aria-pressed={proofMode === "verified"}
                    className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.12em] rounded-xs transition-colors cursor-pointer ${
                      proofMode === "verified"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    Verified Answer
                  </button>
                  <button
                    type="button"
                    onClick={() => setProofMode("refusal")}
                    aria-pressed={proofMode === "refusal"}
                    className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.12em] rounded-xs transition-colors cursor-pointer ${
                      proofMode === "refusal"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    Honest Refusal
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {proofMode === "verified" ? (
                  <motion.div
                    key={`${scenarioKey}-verified`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                    className="space-y-3.5"
                  >
                    {/* Sample Question */}
                    <div className="p-3 border border-border/65 bg-card/75 rounded-xs space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/50">
                        Staff Question
                      </span>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        &ldquo;{scenario.verified.question}&rdquo;
                      </p>
                    </div>

                    {/* Verified Answer Body */}
                    <div className="p-3.5 border border-emerald-500/35 bg-emerald-950/15 rounded-xs space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Verified From Your Files</span>
                        </span>
                        <span className="text-[10px] font-mono text-foreground/50">
                          Click source to inspect
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        {scenario.verified.answer}
                      </p>

                      {/* Clickable Citation Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {scenario.verified.citations.map((cit, idx) => {
                          const isSelected = idx === activeCitationIdx;
                          return (
                            <button
                              key={cit.id}
                              type="button"
                              onClick={() => setActiveCitationIdx(idx)}
                              aria-pressed={isSelected}
                              className={`text-[10px] font-mono px-2 py-1 rounded-xs border transition-colors cursor-pointer ${
                                isSelected
                                  ? "border-primary bg-primary/20 text-primary"
                                  : "border-border/80 bg-background/80 text-foreground/75 hover:border-primary/45"
                              }`}
                            >
                              [{cit.label}]
                            </button>
                          );
                        })}
                      </div>

                      {/* Quoted Source Excerpt */}
                      {activeCitation && (
                        <div className="p-2.5 border-l-2 border-primary bg-background/85 text-[11px] text-foreground/75 leading-relaxed">
                          <span className="block text-[10px] font-mono text-primary mb-0.5">
                            Source Excerpt ({activeCitation.label})
                          </span>
                          &ldquo;{activeCitation.excerpt}&rdquo;
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${scenarioKey}-refusal`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                    className="space-y-3.5"
                  >
                    {/* Trap Question */}
                    <div className="p-3 border border-border/65 bg-card/75 rounded-xs space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/50">
                        Trap Question (Missing Fact)
                      </span>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        &ldquo;{scenario.refusal.question}&rdquo;
                      </p>
                    </div>

                    {/* Honest Refusal Output */}
                    <div className="p-3.5 border border-amber-500/45 bg-amber-950/20 rounded-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-300 font-medium">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>[{scenario.refusal.badge}]</span>
                        </span>
                        {scenario.refusal.arabicBadge && (
                          <span
                            dir="rtl"
                            className="text-xs font-serif text-amber-200 px-2 py-0.5 border border-amber-500/35 bg-amber-950/40 rounded-xs"
                          >
                            {scenario.refusal.arabicBadge}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        {scenario.refusal.response}
                      </p>

                      <p className="text-[11px] text-foreground/70 leading-relaxed border-t border-amber-500/25 pt-2.5">
                        {scenario.refusal.reason}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-2 border-t border-border/50 text-[11px] text-foreground/60 flex items-center justify-between gap-2">
              <span>
                {proofMode === "verified"
                  ? "Every claim links to a real page."
                  : "Zero guesswork. Zero invented facts."}
              </span>
              <button
                type="button"
                onClick={() =>
                  setProofMode(proofMode === "verified" ? "refusal" : "verified")
                }
                className="font-mono text-[10px] uppercase tracking-wider text-primary hover:underline cursor-pointer shrink-0"
              >
                {proofMode === "verified"
                  ? "Test Honest Refusal ->"
                  : "See Verified Citation ->"}
              </button>
            </div>
          </div>
        </div>

        {/* Optional Technical Contract Strip (Visible Only in Technical View) */}
        <AnimatePresence>
          {isTech && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
              className="overflow-hidden"
            >
              <div className="border border-primary/35 bg-background/95 rounded-sm p-4 md:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-3">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Technical Architecture Contract (IT / CTO / DPO)</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-foreground/65">
                    <Database className="h-3 w-3 text-primary" />
                    <span>Model-Agnostic &amp; Backend-Agnostic</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
                      01. Ingestion
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      {scenario.techSpecs.ingestion}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
                      02. Retrieval Tuning
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      {scenario.techSpecs.retrieval}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
                      03. Private Core
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      {scenario.techSpecs.core}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-primary">
                      04. Verification &amp; Access
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                      {scenario.techSpecs.verification}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Guarantee Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-border/50 text-xs font-mono text-foreground/75">
          <div className="flex items-center gap-2 pt-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>0% Public Model Training</span>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Exact [Document, Page] Citations</span>
          </div>
          <div className="flex items-center gap-2 pt-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Honest Refusal When Facts Are Missing</span>
          </div>
        </div>
      </div>
    </section>
  );
}
