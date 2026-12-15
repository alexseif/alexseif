import React from "react";
import Link from "next/link";
import {
  Database,
  Server,
  Landmark,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    eyebrow: "Sandcastle Holdings · Featured",
    icon: Database,
    title: "Private AI Knowledge & EOI/Proposal Systems (RAG)",
    summary:
      "Built for consulting firms and NGOs that assemble recurring Expressions of Interest, donor proposals, and technical bids from years of internal CVs, past wins, and guidelines.",
    highlights: [
      "Multilingual retrieval across English, Arabic, and French documents",
      "Verifiable inline source citations with strict [GAP] refusal against hallucinations",
      "Model-agnostic architecture deployed on private EU infrastructure for GDPR compliance",
      "Workspace isolation so sensitive bids and client records never leak to public models",
    ],
    tags: ["Private RAG", "EN / AR / FR", "Source Citations", "GDPR-Ready"],
    ctaLabel: "Explore Private AI Architecture",
    ctaHref: "/ai-systems",
    featured: true,
  },
  {
    index: "02",
    eyebrow: "Core Engineering",
    icon: Server,
    title: "Software Architecture & Enterprise Systems",
    summary:
      "Hands-on system design and production modernization for platforms that cannot afford downtime, slow queries, or brittle agency handoffs.",
    highlights: [
      "PHP 8 / Symfony backends, decoupled APIs, and normalized relational databases",
      "Block-native WordPress Full Site Editing (FSE) and VIP-grade custom platforms",
      "Zero-downtime legacy migrations, AST content transformations, and Drupal Enterprise",
      "Linux, Nginx FastCGI, Redis object caching, and Cloudflare edge hardening",
    ],
    tags: ["PHP / Symfony", "WordPress FSE", "Nginx / Redis", "Cloudflare"],
    ctaLabel: "View Services & Engagement Models",
    ctaHref: "/services",
    featured: false,
  },
  {
    index: "03",
    eyebrow: "Ongoing Retainers",
    icon: Landmark,
    title: "Technical Partner for NGOs & Practitioners",
    summary:
      "One accountable senior engineer who knows your system, handles integrations cleanly, and keeps your platform fast, secure, and under your ownership.",
    highlights: [
      "Ongoing retainers covering updates, encrypted backups, uptime, and asset custody",
      "Clean payment, CRM, and booking integrations including Stripe and Brevo",
      "Donor transparency portals, multilingual publishing, and Core Web Vitals speed",
      "Independent technical review of third-party agencies and vendor deliverables",
    ],
    tags: ["NGO Portals", "Practitioners", "Stripe & Brevo", "Retainers"],
    ctaLabel: "Explore Technical Partnership",
    ctaHref: "/ngo-technical-partner",
    featured: false,
  },
];

export function ServicePillarsSection() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 border-b border-border/50 bg-background/40"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
              01 // Core Services
            </p>
            <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
              Three disciplines. Zero agency bloat.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
              Every engagement focuses on durable architecture, verified
              performance, and total data privacy. You work directly with the
              architect building and maintaining your system.
            </p>
          </div>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.index} className="flex">
                <article
                  className={`w-full p-8 border rounded-sm flex flex-col justify-between space-y-8 transition-all duration-300 hover:-translate-y-1 ${
                    pillar.featured
                      ? "border-primary/55 bg-card/90 shadow-[0_12px_40px_rgba(184,134,11,0.09)]"
                      : "border-border/70 bg-card/65 hover:border-primary/40"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-border/50 pb-4">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-primary" />
                        <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-primary">
                          {pillar.eyebrow}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-foreground/45">
                        {pillar.index}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xl md:text-2xl font-sans font-light text-foreground leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-foreground/75 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-border/40">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs md:text-[13px] text-foreground/85 leading-relaxed"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5 pt-4 border-t border-border/40">
                    <div className="flex flex-wrap gap-2">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-border/60 bg-background/80 text-foreground/75 rounded-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={pillar.ctaHref}
                      className={`w-full inline-flex items-center justify-between px-4 py-3 rounded-sm font-mono text-[11px] tracking-[0.14em] uppercase transition-colors group ${
                        pillar.featured
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-background/80 border border-border/70 text-foreground hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
