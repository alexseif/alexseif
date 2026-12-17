import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileSearch,
  Globe2,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BrevoButton } from "@/components/home/BrevoButton";
import {
  Hairline,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturePipeline } from "@/components/private-ai/ArchitecturePipeline";
import { GdprBadge } from "@/components/private-ai/GdprBadge";

const PAGE_DESCRIPTION =
  "Train a private multilingual AI as one of your own staff. Cut archive search from days to minutes with 4/4 citation-locked RAG, MCP, and EU privacy.";

export const metadata: Metadata = {
  title: "Private AI Solutions for Multilingual Archives",
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://alexseif.com/private-ai",
  },
  openGraph: {
    title: "Private AI Solutions for Multilingual Archives | Alex Seif",
    description: PAGE_DESCRIPTION,
    url: "https://alexseif.com/private-ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Private AI: Train an AI as One of Your Own Staff | Alex Seif",
    description: PAGE_DESCRIPTION,
  },
};

const WALKTHROUGH_MAILTO =
  "mailto:alex.seif@gmail.com?subject=Private%20AI%2015-Minute%20Walkthrough";

const OUTCOME_STRIP = [
  {
    value: "Days -> Minutes",
    label: "Archive lookup & verified EOI / proposal drafting",
  },
  {
    value: "Hours",
    label: "To onboard and coach new staff and interns on real work",
  },
  {
    value: "4 / 4 Recall",
    label: "Empirically verified vs 1 / 4 out-of-the-box RAG defaults",
  },
  {
    value: "61ms [GAP]",
    label: "Immediate zero-fabrication refusal on missing capabilities",
  },
];

const BUYER_OUTCOMES = [
  {
    icon: Clock,
    eyebrow: "Executive & BD Speed",
    title: "Save senior staff days of archive research",
    desc: "Stop pulling directors and senior consultants off client delivery to hunt through nested folders, legacy reports, and historical project sheets.",
    tags: ["Zero Folder Rewriting", "Multilingual Search"],
  },
  {
    icon: FileSearch,
    eyebrow: "Tender & Proposal Throughput",
    title: "Draft verified EOIs and proposals in minutes",
    desc: "Assemble structured donor EOIs, reference tables, and CV matches with inline [Source] citations and deterministic numeric verification before sign-off.",
    tags: ["Citation-Locked RAG", "Numeric Verifier"],
  },
  {
    icon: Users,
    eyebrow: "Institutional Memory",
    title: "Onboard new staff and interns in hours",
    desc: "New hires ask plain-language questions about past projects, internal methodologies, and compliance templates and receive grounded, cited answers on day one.",
    tags: ["Staff Coaching", "Explicit [GAP] Refusals"],
  },
  {
    icon: Globe2,
    eyebrow: "Zero Disruption",
    title: "Keep your existing multilingual folders intact",
    desc: "Your historical PDFs, Word files, spreadsheets, and CVs stay untouched across all working languages while automated ingestion injects section and client context.",
    tags: ["Multilingual Native", "Model & Backend Agnostic"],
  },
];

const BENCHMARK_ITERATIONS = [
  {
    iteration: "Baseline (Out-of-the-Box Defaults)",
    config:
      "Built-in 256-token embedder (all-MiniLM-L6-v2), Max Context Snippets = 4, default threshold & prompt",
    recall: "1 / 4 (25%)",
    recallTone: "muted" as const,
    citationResult: "Missed SASO, Egyptian MoI & Aman Portal; no inline citations",
    rootCause:
      "Default 4-snippet cap drops 75% of qualifying credentials before the LLM ever sees them.",
  },
  {
    iteration: "Step 1 + 2 (Recall + Citation Prompt)",
    config:
      "Max Context Snippets = 12, Similarity Threshold = No restriction, Temperature = 0.1, citation-locked EOI prompt",
    recall: "3 / 4 (75%)",
    recallTone: "mid" as const,
    citationResult:
      "Inline [Source] active & [GAP] refusal passed; SASO still missed and conflated",
    rootCause:
      "256-token embedder truncates dense CV sections and 20-char overlap slices entities away from headers.",
  },
  {
    iteration: "Step 3 (Embedder + Overlap + Re-Embed)",
    config:
      "Long-context multilingual embedder (gemini-embedding-002), tuned chunk size + 200-char overlap, clean re-embed",
    recall: "4 / 4 + Bonus (100%)",
    recallTone: "high" as const,
    citationResult:
      "Cross-document [Source] citations (SASO, MoI, Aman, Salama + NSCE, Turathuna) & 61ms [GAP] refusal",
    rootCause:
      "Long-context multilingual embeddings plus 200-char overlap preserve full project blocks with zero conflation.",
  },
];

const UVP_LAYERS = [
  {
    layer: "01",
    solution: "Long-Context Multilingual Embeddings & Tuned Overlap",
    mechanism:
      "Replaces weak 256-token default embedders with long-context multilingual embedders (gemini-embedding-002, Cohere Multilingual EU, or self-hosted bge-m3) and document-tuned chunk overlap (200 to 300 chars).",
    benefit:
      "Stops missed credentials: captures every qualifying project across your organization's working languages without silently truncating dense CVs or reference tables.",
  },
  {
    layer: "02",
    solution: "Contextual Chunking (Header Injection at Ingestion)",
    mechanism:
      "Prepends [Document Title | Section Heading | Client/Country] to every text chunk automatically during read-only folder ingestion before embedding.",
    benefit:
      "Zero client file rewriting: existing historical PDFs and Word documents stay untouched while the AI never loses track of which client, year, or country a bullet belongs to.",
  },
  {
    layer: "03",
    solution: "Atomic Project Knowledge Cards (AI Extraction)",
    mechanism:
      "Extracts dense multi-project CVs and company profiles into clean 1-project-per-card structured records linked back to exact original filenames and pages.",
    benefit:
      "Eliminates project conflation: similar engagements in different countries stay cleanly separated and ready for instant donor reference tables.",
  },
  {
    layer: "04",
    solution: "Hybrid Search (Vector + Keyword) + Reranking + Reasoning Tier",
    mechanism:
      "Combines semantic vector search with exact lexical keyword search (catching acronyms like SASO, GIZ, MoI, EU), reranks top 25-30 candidates down to 10-12, and routes synthesis to a strong reasoning model (Claude Sonnet / Gemini Pro).",
    benefit:
      "Audit-ready accuracy under tight deadlines: delivers higher recall, strict [Source] citations, explicit [GAP] flags, and faster bidding throughput.",
  },
];

const MCP_COMMANDS = [
  {
    command: "/eoi-draft",
    role: "Donor EOI & Proposal Assembly",
    desc: "Loads your house template, searches only the private archive, inserts inline [SRC-##] citations, flags missing items as [GAP], and runs deterministic numeric checks.",
  },
  {
    command: "/project-references",
    role: "Structured Reference Tables",
    desc: "Extracts verified past projects filtered by sector, country, or period without blending budgets or dates across engagements.",
  },
  {
    command: "/cv-match",
    role: "Key Expert TOR Matching",
    desc: "Matches indexed staff and consultant CVs against Terms of Reference criteria and explicitly flags missing years or certifications.",
  },
  {
    command: "/verify-draft",
    role: "Deterministic Draft Audit",
    desc: "Audits any human or AI draft against retrieved evidence chunks to catch invalid citation IDs or unverified numbers before submission.",
  },
];

const EU_RESIDENCY_OPTIONS = [
  {
    subsystem: "App, Database & Storage",
    providers: "Hetzner Cloud (DE), Scaleway (FR), AWS Frankfurt (eu-central-1)",
    guarantee: "AES-256 at rest, TLS 1.3 in transit, isolated single-tenant EU backups",
  },
  {
    subsystem: "Anthropic Claude",
    providers: "AWS Bedrock EU Inference Profile (Frankfurt)",
    guarantee: "Contractual zero training on client prompts or documents",
  },
  {
    subsystem: "Google Gemini",
    providers: "Google Cloud Vertex AI (europe-west1 / europe-west4 / EU)",
    guarantee: "Enterprise DPA with regional EU endpoint pinning and zero training",
  },
  {
    subsystem: "Mistral LLM & OCR",
    providers: "Mistral Dedicated EU Endpoint (api.eu.mistral.ai)",
    guarantee: "EU/EFTA datacenters; commercial zero-training API terms",
  },
  {
    subsystem: "Air-Gapped Sovereign Tier",
    providers: "EU GPU VM or Client VPC (Open-weights LLM + bge-m3 + Docling)",
    guarantee: "Zero third-party API egress for high-sensitivity institutional mandates",
  },
];

export default function PrivateAIPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private AI: Multilingual Knowledge & EOI/Proposal Systems",
    alternateName: "Train an AI as One of Your Own Staff",
    serviceType: "Private AI Architecture, Citation-Locked RAG & MCP Engineering",
    url: "https://alexseif.com/private-ai",
    provider: {
      "@type": "Organization",
      "@id": "https://alexseif.com/#sandcastle-holdings",
      name: "Sandcastle Holdings LLC",
      identifier: "CR #62661",
      taxID: "783-874-197",
      url: "https://alexseif.com/services",
      founder: {
        "@type": "Person",
        "@id": "https://alexseif.com/#alexseif",
        name: "Alex Seif",
        url: "https://alexseif.com",
      },
    },
    description:
      "Model-agnostic and backend-agnostic Private AI knowledge and proposal systems built over citation-locked RAG and MCP. Supports multilingual archives with zero file rewriting, deterministic citation verification, explicit [GAP] refusals, and GDPR-aligned EU hosting.",
    areaServed: ["Netherlands", "European Union", "United Kingdom", "Middle East", "Worldwide"],
    offers: {
      "@type": "Offer",
      name: "15-Minute Private AI Walkthrough",
      url: "https://alexseif.com/private-ai",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background blueprint-grid selection:bg-primary/20 selection:text-primary">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-24">
          {/* Back Navigation */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary font-mono text-xs uppercase tracking-widest transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>

          {/* HERO SECTION */}
          <section className="space-y-8 border-b border-border/50 pb-14">
            <Reveal className="space-y-6 max-w-4xl">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span
                  className="font-serif text-lg md:text-xl text-primary leading-none"
                  style={{ fontFamily: "var(--font-arabic)", fontWeight: 700 }}
                  dir="rtl"
                  aria-hidden="true"
                >
                  ذكاء خاص
                </span>
                <span className="h-3.5 w-px bg-border" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                    Sandcastle Holdings // Private AI
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-[3.5rem] font-sans font-light tracking-tight text-foreground leading-[1.08]">
                Train an AI as one of your{" "}
                <span className="text-primary font-normal">own staff.</span>
              </h1>

              <p className="text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
                Turn decades of multilingual reports, past project sheets, and expert CVs into a
                private internal colleague without rewriting a single existing folder. Save senior
                staff days of archive research, draft verified EOIs and proposals in minutes, and
                onboard new staff and interns in hours using citation-locked RAG and MCP wired
                directly into your team&apos;s native AI client.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <BrevoButton
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm cursor-pointer group"
                  ariaLabel="Request a 15-Minute Walkthrough for Private AI"
                  title="Request a 15-Minute Walkthrough"
                  fallbackHref={WALKTHROUGH_MAILTO}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Request a 15-Minute Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </BrevoButton>

                <a
                  href={WALKTHROUGH_MAILTO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-border/80 bg-card/75 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>Email Alex Directly</span>
                </a>

                <a
                  href="#architecture"
                  className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-2 py-3.5"
                >
                  <span>Inspect 5-Stage Pipeline</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <GdprBadge compact />
            </Reveal>
          </section>

          {/* OUTCOME BENCHMARK STRIP */}
          <Reveal>
            <section
              aria-label="Private AI verified operational outcomes"
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 md:p-8 border border-primary/35 bg-card/75 rounded-sm"
            >
              {OUTCOME_STRIP.map((item) => (
                <div
                  key={item.value}
                  className="space-y-1.5 border-l border-primary/40 pl-4"
                >
                  <p className="text-xl md:text-2xl font-sans font-normal text-foreground tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs text-foreground/75 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              ))}
            </section>
          </Reveal>

          {/* DOUBLE-ASSIGNMENT OUTCOMES */}
          <section className="space-y-10">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                  01 // Buyer Outcomes & Operational Rigor
                </span>
                <h2 className="text-2xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                  Plain outcomes for leadership. Deterministic architecture for IT.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-foreground/75 leading-relaxed">
                  Built for consulting firms, NGOs, and knowledge-heavy teams working across
                  multilingual archives. No hype, no per-seat vendor lock-in, and no unverified
                  fabrications in donor submissions.
                </p>
              </div>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.08}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {BUYER_OUTCOMES.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title} className="flex">
                    <article className="w-full p-7 md:p-8 border border-border/70 bg-card/70 rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/45 transition-colors">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                            {item.eyebrow}
                          </span>
                        </div>
                        <h3 className="text-xl font-sans font-light text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm text-foreground/75 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-border/40 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 border border-primary/25 bg-primary/5 text-primary rounded-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          {/* 5-STAGE ANIMATED ARCHITECTURE DIAGRAM */}
          <section id="architecture" className="space-y-10 scroll-mt-24">
            <Reveal className="space-y-3 max-w-3xl">
              <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                02 // System Architecture
              </span>
              <h2 className="text-2xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Five decoupled stages. Zero model or database lock-in.
              </h2>
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                Your team keeps working inside Claude Desktop or Gemini while every retrieval call
                passes through our tuning layer, a swappable private vector core, and a
                deterministic MCP citation verifier.
              </p>
            </Reveal>

            <ArchitecturePipeline />

            {/* Native Slash Commands Grid */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-primary" />
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-foreground/80">
                  Built-In MCP Workflows Inside Your Team&apos;s Native Client
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {MCP_COMMANDS.map((item) => (
                  <div
                    key={item.command}
                    className="p-5 border border-border/65 bg-card/60 rounded-sm space-y-2.5 hover:border-primary/40 transition-colors"
                  >
                    <code className="inline-block text-xs font-mono text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-xs">
                      {item.command}
                    </code>
                    <h3 className="text-sm font-sans font-medium text-foreground">
                      {item.role}
                    </h3>
                    <p className="text-xs text-foreground/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* EMPIRICAL PROOF SECTION: 1/4 VS 4/4 RECALL + 4-LAYER UVP */}
          <section id="empirical-proof" className="space-y-12 scroll-mt-24">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                  03 // Empirical Proof (1/4 vs 4/4 Recall)
                </span>
                <h2 className="text-2xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                  Why out-of-the-box AI misses 75% of your real credentials
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-xs font-mono text-foreground/65 leading-relaxed border-l border-primary/40 pl-3.5">
                  Empirically tested on real Sandcastle Holdings files (cv.md + Company Profile
                  PDF) over Google Gemini (gemini-3.1-flash-lite + gemini-embedding-002) on a 100%
                  model-agnostic build.
                </p>
              </div>
            </Reveal>

            {/* Visual Recall Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal className="p-7 border border-border/70 bg-card/60 rounded-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-foreground/60">
                    Generic Out-of-the-Box RAG
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 border border-border text-foreground/70 rounded-xs">
                    75% Missed
                  </span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl md:text-5xl font-sans font-light text-foreground/65">
                    1 / 4
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-foreground/55">
                    Verified Projects Retrieved (25%)
                  </span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-xs overflow-hidden">
                  <div className="h-full w-1/4 bg-foreground/40" />
                </div>
                <p className="text-xs text-foreground/70 leading-relaxed">
                  Default 256-token embeddings and a 4-snippet cap returned only Salama Portal,
                  silently dropping SASO, Egyptian MoI, and Aman Portal with zero structured
                  inline citations.
                </p>
              </Reveal>

              <Reveal
                delay={0.1}
                className="p-7 border border-primary/55 bg-card/90 rounded-sm space-y-5 shadow-[0_12px_36px_rgba(184,134,11,0.09)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                    Sandcastle Architect-Tuned Retrieval
                  </span>
                  <span className="text-xs font-mono px-2.5 py-0.5 border border-primary/40 bg-primary/10 text-primary rounded-xs">
                    100% Recall + 61ms [GAP]
                  </span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl md:text-5xl font-sans font-normal text-primary">
                    4 / 4
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-foreground/85">
                    Target Projects + NSCE & Turathuna
                  </span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-xs overflow-hidden">
                  <div className="h-full w-full bg-primary" />
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  Long-context multilingual embeddings, 200-char overlap, 12-snippet recall, and
                  citation-locked prompts recovered all 4 target systems with cross-document
                  [Source] citations and a 61ms [GAP] refusal on unindexed iOS Swift pricing.
                </p>
              </Reveal>
            </div>

            {/* 3-Iteration Empirical Log Table */}
            <Reveal className="border border-border/70 bg-card/70 rounded-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                  Verified Retrieval Tuning Benchmark Log
                </span>
                <span className="text-[11px] font-mono text-foreground/60">
                  Query Mode · Temperature 0.1 · Real Production Files
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border/60 bg-background/80 font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                      <th className="py-3.5 px-5">Iteration</th>
                      <th className="py-3.5 px-5">Configuration Applied</th>
                      <th className="py-3.5 px-5">Recall</th>
                      <th className="py-3.5 px-5">Citation & Refusal</th>
                      <th className="py-3.5 px-5">Root Cause Verified</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {BENCHMARK_ITERATIONS.map((row) => (
                      <tr
                        key={row.iteration}
                        className={
                          row.recallTone === "high"
                            ? "bg-primary/[0.06]"
                            : "bg-transparent"
                        }
                      >
                        <td className="py-4 px-5 font-sans font-medium text-foreground align-top min-w-[180px]">
                          {row.iteration}
                        </td>
                        <td className="py-4 px-5 text-foreground/75 align-top min-w-[220px] leading-relaxed">
                          {row.config}
                        </td>
                        <td className="py-4 px-5 font-mono align-top whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-xs border text-xs ${
                              row.recallTone === "high"
                                ? "border-primary/50 bg-primary/15 text-primary font-medium"
                                : row.recallTone === "mid"
                                  ? "border-border bg-secondary/70 text-foreground/85"
                                  : "border-border/70 bg-background text-foreground/60"
                            }`}
                          >
                            {row.recall}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-foreground/80 align-top min-w-[220px] leading-relaxed">
                          {row.citationResult}
                        </td>
                        <td className="py-4 px-5 text-foreground/75 align-top min-w-[220px] leading-relaxed">
                          {row.rootCause}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* 4-Layer Retrieval UVP Table */}
            <div className="space-y-5">
              <Reveal className="space-y-2 max-w-3xl">
                <span className="text-primary text-xs font-mono tracking-[0.24em] uppercase">
                  Sandcastle Holdings 4-Layer Retrieval UVP
                </span>
                <h3 className="text-xl md:text-2xl font-sans font-light text-foreground">
                  Retrieval engineering built around real multilingual archives
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  Clients never have to rewrite hundreds of historical PDFs or Word files. Each
                  layer solves a specific failure mode that causes generic AI chat tools to miss
                  or conflate credentials.
                </p>
              </Reveal>

              <Reveal className="border border-primary/35 bg-card/75 rounded-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="border-b border-border/60 bg-background/85 font-mono text-[11px] uppercase tracking-wider text-primary">
                        <th className="py-3.5 px-5 w-14">Layer</th>
                        <th className="py-3.5 px-5">Client-Grade Solution</th>
                        <th className="py-3.5 px-5">What It Does Automatically</th>
                        <th className="py-3.5 px-5">Direct Business Benefit (UVP)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {UVP_LAYERS.map((item) => (
                        <tr key={item.layer} className="hover:bg-primary/[0.03] transition-colors">
                          <td className="py-5 px-5 font-mono text-primary align-top">
                            {item.layer}
                          </td>
                          <td className="py-5 px-5 font-sans font-medium text-foreground align-top min-w-[210px]">
                            {item.solution}
                          </td>
                          <td className="py-5 px-5 text-foreground/75 align-top min-w-[260px] leading-relaxed">
                            {item.mechanism}
                          </td>
                          <td className="py-5 px-5 text-foreground/85 align-top min-w-[260px] leading-relaxed">
                            {item.benefit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* PHASE 1 VS TIER 2 HONESTY (ADR-002) */}
          <section className="space-y-10">
            <Reveal className="space-y-3 max-w-3xl">
              <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                04 // Honest Scope Boundaries & Upgrade Path (ADR-002)
              </span>
              <h2 className="text-2xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Start fast in Phase 1. Upgrade the backend with zero client rewrites.
              </h2>
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                Every Private AI engagement isolates retrieval behind our strict{" "}
                <code className="font-mono text-xs text-primary">KnowledgeBackend</code> adapter.
                We state Phase 1 limits upfront and unlock Tier 2 capabilities via a single{" "}
                <code className="font-mono text-xs text-primary">KNOWLEDGE_BACKEND</code> config
                switch when your archive outgrows basic vector search.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Reveal className="p-7 md:p-8 border border-border/70 bg-card/70 rounded-sm space-y-5">
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Phase 1 // Fast Validation Core
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/60">
                    AnythingLLM (MIT · $0 License)
                  </span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Ideal for rapid live walkthroughs and curated workspaces. Ships with a clean
                  browser admin UI for uploading and re-embedding documents, paired with our
                  tuned multilingual embeddings and Stdio MCP bridge.
                </p>
                <div className="space-y-2.5 pt-2 border-t border-border/40 text-xs text-foreground/75">
                  <p className="font-mono uppercase tracking-wider text-foreground/60">
                    Honest Phase 1 Limits (Disclosed at Runtime):
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-mono">01.</span>
                      <span>
                        No strict SQL metadata WHERE filtering (donor, year range, budget,
                        row-level access tags); the adapter returns an explicit runtime
                        filterSupportNote so models verify constraints directly against verbatim
                        excerpts.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-mono">02.</span>
                      <span>
                        No native BM25 lexical hybrid search for exact institutional acronyms.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-mono">03.</span>
                      <span>
                        No DeepDoc computer-vision table parsing for dense bordered annexes.
                      </span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal
                delay={0.1}
                className="p-7 md:p-8 border border-primary/45 bg-card/85 rounded-sm space-y-5"
              >
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Tier 2 // Enterprise Production Swap
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-primary">
                    RAGFlow or PostgreSQL pgvector
                  </span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  When an archive reaches 500+ multi-column donor documents or requires strict
                  department-level permissions, we swap the backend adapter while keeping every
                  MCP tool, slash prompt, and employee client configuration 100% untouched.
                </p>
                <ul className="space-y-2.5 pt-2 border-t border-border/40 text-xs text-foreground/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>RAGFlow (Apache 2.0):</strong> DeepDoc visual layout and complex
                      table parsing plus native hybrid search and bounding-box citations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>PostgreSQL 16+ pgvector + FTS + RLS:</strong> Unlimited structured
                      metadata filters (donor, year, sector, budget), hybrid Reciprocal Rank
                      Fusion, and database-enforced Row-Level Security before chunks ever reach
                      the LLM.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <strong>Canonical Markdown System of Record:</strong> Re-embed or swap LLM
                      providers in minutes with zero re-OCR fees.
                    </span>
                  </li>
                </ul>
              </Reveal>
            </div>
          </section>

          {/* PRIVACY, GDPR-ALIGNED BADGE & EU DATA RESIDENCY */}
          <section id="privacy" className="space-y-10 scroll-mt-24">
            <Reveal className="space-y-3 max-w-3xl">
              <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                05 // Privacy, Residency & Governance
              </span>
              <h2 className="text-2xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Built for GDPR-regulated teams and confidential institutional archives
              </h2>
            </Reveal>

            <Reveal>
              <GdprBadge className="w-full" />
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* EU Residency Matrix */}
              <Reveal className="lg:col-span-8 border border-border/70 bg-card/70 rounded-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-border/50 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-primary" />
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                    Verified EU-Resident Infrastructure & Model Matrix
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-border/60 bg-background/80 font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                        <th className="py-3 px-5">Subsystem</th>
                        <th className="py-3 px-5">EU-Resident Options</th>
                        <th className="py-3 px-5">Privacy & Training Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {EU_RESIDENCY_OPTIONS.map((row) => (
                        <tr key={row.subsystem}>
                          <td className="py-3.5 px-5 font-sans font-medium text-foreground align-top whitespace-nowrap">
                            {row.subsystem}
                          </td>
                          <td className="py-3.5 px-5 text-foreground/75 align-top leading-relaxed">
                            {row.providers}
                          </td>
                          <td className="py-3.5 px-5 text-foreground/80 align-top leading-relaxed">
                            {row.guarantee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>

              {/* Access Governance Options */}
              <Reveal
                delay={0.1}
                className="lg:col-span-4 p-6 border border-border/70 bg-card/70 rounded-sm space-y-5"
              >
                <div className="flex items-center gap-2 border-b border-border/50 pb-3">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                    Access-Level Retrieval
                  </span>
                </div>
                <div className="space-y-4 text-xs leading-relaxed">
                  <div className="space-y-1.5">
                    <h3 className="font-mono uppercase tracking-wider text-foreground">
                      Option A: Restricted Workspace
                    </h3>
                    <p className="text-foreground/75">
                      Fast rollout for focused BD or executive teams (3 to 15 users). Sensitive
                      HR, payroll, and legal folders stay excluded from ingestion completely.
                    </p>
                  </div>
                  <div className="space-y-1.5 pt-4 border-t border-border/40">
                    <h3 className="font-mono uppercase tracking-wider text-foreground">
                      Option B: Folder-Mapped Role Tags
                    </h3>
                    <p className="text-foreground/75">
                      Each folder maps automatically to access tags enforced in SQL and
                      PostgreSQL Row-Level Security before vector scoring so restricted chunks
                      never enter the model context window.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* CONVERSION CTA SECTION */}
          <Reveal>
            <section className="p-10 md:p-14 border border-primary/45 bg-card/85 text-center space-y-8 rounded-sm">
              <div className="max-w-2xl mx-auto space-y-4">
                <span className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
                  Validation Before Code
                </span>
                <h2 className="text-2xl md:text-4xl font-sans font-light text-foreground">
                  See Private AI running live before committing budget.
                </h2>
                <p className="text-foreground/75 text-sm md:text-base leading-relaxed">
                  Walk through the 5-stage pipeline live in 15 minutes. Bring your real document
                  types, working languages, and compliance boundaries. We will map what fits your
                  team honestly, with zero sales pressure.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <BrevoButton
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm cursor-pointer group"
                  ariaLabel="Request a 15-Minute Walkthrough"
                  title="Request a 15-Minute Walkthrough"
                  fallbackHref={WALKTHROUGH_MAILTO}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Request a 15-Minute Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </BrevoButton>

                <a
                  href={WALKTHROUGH_MAILTO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary hover:text-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>alex.seif@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/201004006332"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-background border border-border/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm"
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              <p className="text-[11px] font-mono text-foreground/55">
                Sandcastle Holdings LLC · CR #62661 · Tax ID: 783-874-197 · Direct with Principal
                Architect Alex Seif
              </p>
            </section>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
