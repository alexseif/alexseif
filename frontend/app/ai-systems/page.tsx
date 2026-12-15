import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Database,
  FileSearch,
  Lock,
  ArrowRight,
  MessageSquare,
  Mail,
  Layers,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private AI Knowledge & EOI/Proposal Systems (RAG) | Sandcastle Holdings",
  description:
    "Model-agnostic, GDPR-aligned Private AI Knowledge and EOI/Proposal RAG systems by Sandcastle Holdings. Multilingual EN/AR/FR retrieval, strict source citations, and zero public model leakage.",
  openGraph: {
    title: "Private AI Knowledge & EOI/Proposal Systems (RAG) | Alex Seif",
    description:
      "Private AI retrieval and EOI/proposal intelligence built for consulting firms and NGOs: multilingual EN/AR/FR, inline citations, [GAP] refusal against hallucinations, and EU deployment.",
    url: "https://alexseif.com/ai-systems",
  },
};

export default function AISystemsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private AI Knowledge & EOI/Proposal Systems (RAG)",
    serviceType: "Private AI Architecture & RAG Engineering",
    provider: {
      "@type": "Organization",
      name: "Sandcastle Holdings LLC",
      founder: {
        "@type": "Person",
        name: "Alex Seif",
        url: "https://alexseif.com",
      },
    },
    description:
      "White-label, model-agnostic Private AI Knowledge and Expression of Interest (EOI) / Proposal RAG systems for consulting firms and NGOs with multilingual EN/AR/FR support, inline source citations, and GDPR-aligned EU deployment.",
    areaServed: ["Netherlands", "Europe", "Middle East", "Worldwide"],
  };

  const pitfalls = [
    {
      icon: Lock,
      title: "Public AI Data Exposure",
      desc: "Pasting internal CVs, donor budgets, or confidential technical proposals into consumer chat tools creates immediate GDPR and client-confidentiality risk.",
    },
    {
      icon: FileSearch,
      title: "Unverifiable Hallucinations",
      desc: "Standard LLM wrappers invent past project dates, staff credentials, or compliance references that disqualify Expressions of Interest and institutional bids.",
    },
    {
      icon: Languages,
      title: "Fragmented Multilingual Archives",
      desc: "Development consultancies and NGOs maintain winning proposals, TORs, and CVs scattered across English, Arabic, and French folders that keyword search cannot synthesize.",
    },
    {
      icon: Layers,
      title: "Vendor Lock-In & Prototype Debt",
      desc: "Opaque SaaS AI tools charge per-seat fees forever and break when models change, without giving your team custody of embeddings, prompts, or hosting.",
    },
  ];

  const capabilities = [
    {
      icon: Database,
      badge: "Core System",
      title: "Private EOI & Proposal Intelligence (RAG)",
      desc: "Query your organization's historical CVs, past winning proposals, project sheets, and donor guidelines in one private workspace. Built to offload repetitive bid assembly so business development teams meet tight donor deadlines reliably.",
      tags: ["EOI & Proposals", "CV & Past-Win Retrieval", "Private Workspaces"],
    },
    {
      icon: ShieldCheck,
      badge: "Anti-Hallucination",
      title: "Strict Source Citations & [GAP] Refusals",
      desc: "Every generated paragraph cites its exact source document. When your internal archive does not contain an answer or credential, the system explicitly outputs a [GAP] notice instead of fabricating facts.",
      tags: ["Inline Citations", "[GAP] Refusal Protocol", "Audit Trail"],
    },
    {
      icon: Languages,
      badge: "Multilingual",
      title: "English, Arabic & French Document Synthesis",
      desc: "Ingests mixed-language PDFs, Word documents, and institutional guidelines across EN, AR, and FR, allowing teams to query archives in one language and draft aligned outputs cleanly.",
      tags: ["English", "Arabic (RTL)", "French", "Cross-Lingual Search"],
    },
    {
      icon: Cpu,
      badge: "Sovereign Infrastructure",
      title: "Model-Agnostic & GDPR-Aligned EU Hosting",
      desc: "Deployed on dedicated EU VPS infrastructure over HTTPS with workspace-level access controls. Swap underlying LLM providers (Claude, Gemini, Mistral EU, or self-hosted Ollama) without rebuilding your knowledge base.",
      tags: ["EU VPS HTTPS", "Claude / Gemini / Mistral / Ollama", "Workspace Isolation"],
    },
  ];

  const processSteps = [
    {
      phase: "Phase 01",
      title: "Live Private Demo & Readiness Audit",
      desc: "Walk through a working white-label EOI/proposal RAG environment using your real document types, privacy boundaries, and user roles before committing to rollout.",
    },
    {
      phase: "Phase 02",
      title: "Document Ingestion & Workspace Isolation",
      desc: "Structure CVs, project references, and donor templates into isolated workspaces with role-based access control and calibrated multilingual citation prompts.",
    },
    {
      phase: "Phase 03",
      title: "EU Production Rollout & Team Handover",
      desc: "Deploy to your EU-hosted HTTPS server with automated encrypted backups, team onboarding for BD and grant staff, and optional ongoing Sandcastle Holdings support.",
    },
  ];

  const guarantees = [
    {
      title: "Zero Public Model Training",
      desc: "Your internal proposals, CVs, and donor budgets stay within your private deployment and configured enterprise/sovereign endpoints.",
    },
    {
      title: "Full Ownership & Zero SaaS Lock-In",
      desc: "Built on open-source foundations (including MIT-licensed stacks) so your organization owns its infrastructure, prompts, and indexed knowledge.",
    },
    {
      title: "Verifiable Grounding",
      desc: "Structured system prompts enforce document citations and explicit [GAP] flagging whenever required information is missing from your files.",
    },
    {
      title: "Engineered by a Systems Architect",
      desc: "Backed by 20+ years of Linux, database, security, and production infrastructure stewardship rather than fragile prototype scripts.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background blueprint-grid selection:bg-primary/20 selection:text-primary">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-20">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary font-mono text-xs uppercase tracking-widest transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>

          <section className="space-y-6 max-w-4xl border-b border-border/50 pb-12">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-primary" />
              <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                Sandcastle Holdings // Private AI & RAG
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-foreground leading-tight">
              Private AI Knowledge & EOI/Proposal Systems
            </h1>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
              White-label, model-agnostic Retrieval-Augmented Generation (RAG)
              built for consulting firms and international NGOs. Assemble
              grounded Expressions of Interest and technical proposals across
              English, Arabic, and French with verifiable source citations and
              GDPR-aligned EU hosting.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="mailto:alex.seif@gmail.com?subject=Private%20AI%20%26%20EOI%20RAG%20Demo%20Request"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Request a Private Demo</span>
              </a>
              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border/80 bg-card/70 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </section>

          <section className="space-y-10">
            <div className="space-y-3 max-w-2xl">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                01 // Why Standard AI Tools Fail Bidding Teams
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
                Real constraints in consulting and NGO operations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pitfalls.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-7 border border-border/60 bg-card/60 rounded-sm space-y-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className="h-5 w-5 text-primary" />
                      <h3 className="text-foreground font-sans text-lg font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-foreground/75 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-10">
            <div className="space-y-3 max-w-2xl">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                02 // Architecture & Capabilities
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
                Built for privacy, citations, and daily team use
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {capabilities.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-8 border border-border/70 bg-card/75 rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/45 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4 text-primary" />
                        <span className="text-primary text-xs font-mono tracking-widest uppercase">
                          {pillar.badge}
                        </span>
                      </div>
                      <h3 className="text-foreground text-xl md:text-2xl font-sans font-light">
                        {pillar.title}
                      </h3>
                      <p className="text-foreground/75 text-sm leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="pt-4 flex flex-wrap gap-2 border-t border-border/40">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] text-primary font-mono border border-primary/25 bg-primary/5 px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-10">
            <div className="space-y-3">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                03 // Rollout Path
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
                From working demo to private EU production
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/60 border border-border/60">
              {processSteps.map((step, idx) => (
                <div key={idx} className="bg-background p-8 space-y-4">
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    {step.phase}
                  </span>
                  <h3 className="text-xl font-sans font-light text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-foreground/75 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <div className="space-y-3">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                04 // Architectural Standards
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
                What every deployment guarantees
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guarantees.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-6 border border-border/50 bg-card/50 rounded-sm"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-foreground font-sans text-base font-medium">
                      {item.title}
                    </h3>
                    <p className="text-foreground/75 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-10 md:p-14 border border-primary/40 bg-card/85 text-center space-y-8 rounded-sm">
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
                Start With a Working Demo
              </span>
              <h2 className="text-2xl md:text-4xl font-sans font-light text-foreground">
                See Private EOI & Knowledge Retrieval Live
              </h2>
              <p className="text-foreground/75 text-sm md:text-base leading-relaxed">
                Tell me about your document archive, languages, and compliance
                requirements. We will walk through the private stack honestly
                and map what fits your team.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="mailto:alex.seif@gmail.com?subject=Private%20AI%20%26%20EOI%20RAG%20Consultation"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-widest uppercase px-7 py-4 rounded-sm group"
              >
                <Mail className="h-4 w-4" />
                <span>Schedule a Private Demo</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary transition-colors font-mono text-xs tracking-widest uppercase px-7 py-4 rounded-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>Direct WhatsApp</span>
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
