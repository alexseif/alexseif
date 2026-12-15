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
import { BrevoButton } from "@/components/home/BrevoButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Train an AI as One of Your Own Staff | Private AI Knowledge Systems",
  description:
    "Train an AI as one of your own staff. Save senior staff days searching old folders, draft donor EOIs and proposals in minutes, and onboard new staff and interns in hours with exact citations and zero public data training.",
  openGraph: {
    title: "Train an AI as One of Your Own Staff | Private AI Systems | Alex Seif",
    description:
      "Private AI knowledge and proposal systems built for consulting firms and NGOs: days-to-minutes archive research, hours-to-onboard new staff, multilingual EN/AR/FR, inline citations, and EU hosting.",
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
      badge: "Core Outcome",
      title: "Draft Donor EOIs & Proposals in Minutes",
      desc: "Stop losing senior staff for days digging through old project folders, CVs, and donor reports. Ask in plain language and assemble cited EOI and proposal drafts in minutes from your organization's real work.",
      tags: ["Days to Minutes", "EOI & Proposals", "CV & Past-Win Lookup"],
    },
    {
      icon: ShieldCheck,
      badge: "Team Coaching",
      title: "Onboard & Coach New Staff and Interns in Hours",
      desc: "Turn institutional memory into a private colleague. New hires and interns can ask questions about past projects, internal processes, and donor guidelines, getting accurate, cited answers in hours instead of shadowing seniors for weeks.",
      tags: ["Hours to Onboard", "Staff Coaching", "Inline Citations", "[GAP] Refusal"],
    },
    {
      icon: Languages,
      badge: "Multilingual",
      title: "English, Arabic & French Archive Synthesis",
      desc: "Works across mixed-language PDFs, Word documents, and project reports in EN, AR, and FR. Query your archive in one language and draft aligned outputs with exact source references.",
      tags: ["English", "Arabic (RTL)", "French", "Cross-Lingual Search"],
    },
    {
      icon: Cpu,
      badge: "Total Privacy",
      title: "Zero Public Data Training & Private EU Hosting",
      desc: "Deployed on dedicated EU servers over HTTPS with strict workspace isolation. Your CVs, donor budgets, and bids never train public AI models, and you can switch underlying AI models anytime without lock-in.",
      tags: ["Private EU Hosting", "Zero Public Training", "Model-Agnostic", "Workspace Isolation"],
    },
  ];

  const operationalBenchmarks = [
    {
      value: "Days -> Minutes",
      label: "Archive research & donor EOI drafting",
    },
    {
      value: "Hours",
      label: "To onboard & coach new staff and interns",
    },
    {
      value: "100% Cited",
      label: "Exact source files + [GAP] refusal protocol",
    },
    {
      value: "Zero Leakage",
      label: "Private EU hosting, never trains public AI",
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
              Train an AI as one of your own staff.
            </h1>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
              Save senior staff days of digging through old project folders and
              reports. Draft donor EOIs and proposals in minutes instead of
              days, and onboard and coach new staff and interns in hours using a
              private AI already trained on your organization&apos;s real work,
              with exact source citations and zero public data training.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <BrevoButton
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm cursor-pointer"
                ariaLabel="Start a Conversation about Private AI"
                title="Start a Conversation"
                fallbackHref="mailto:alex.seif@gmail.com?subject=Private%20AI%20%26%20EOI%20RAG%20Demo%20Request"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Start a Conversation</span>
              </BrevoButton>
              <a
                href="mailto:alex.seif@gmail.com?subject=Private%20AI%20%26%20EOI%20RAG%20Demo%20Request"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border/80 bg-card/70 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
              >
                <Mail className="h-4 w-4 text-primary" />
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

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 md:p-8 border border-primary/35 bg-card/75 rounded-sm">
            {operationalBenchmarks.map((item) => (
              <div
                key={item.value}
                className="space-y-1 border-l border-primary/35 pl-4"
              >
                <p className="text-xl md:text-2xl font-sans font-normal text-foreground">
                  {item.value}
                </p>
                <p className="text-xs text-foreground/75 leading-relaxed">
                  {item.label}
                </p>
              </div>
            ))}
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
                target="_blank"
                rel="noopener noreferrer"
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
