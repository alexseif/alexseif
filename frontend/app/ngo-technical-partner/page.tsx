import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  Lock,
  Clock,
  ArrowRight,
  MessageSquare,
  Mail,
  Landmark,
  ArrowUpRight,
  Bot,
  Shield,
  CreditCard,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Partner for NGOs & Practitioners | Alex Seif",
  description:
    "Ongoing technical retainers, WordPress FSE modernization, Stripe and Brevo integrations, GDPR compliance, and private AI EOI/proposal support for NGOs, cultural institutions, and practitioners.",
  openGraph: {
    title: "Technical Partner for NGOs & Practitioners | Alex Seif",
    description:
      "One accountable senior architect for donor portals, practitioner platforms, Stripe/Brevo integrations, speed, and private AI proposal systems.",
    url: "https://alexseif.com/ngo-technical-partner",
  },
};

export default function NGOPartnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Technical Partner for NGOs & Independent Practitioners",
    serviceType: "Technical Architecture & Ongoing Retainer",
    provider: {
      "@type": "Person",
      name: "Alex Seif",
      jobTitle: "Software Architect & Technical Partner",
      url: "https://alexseif.com",
    },
    description:
      "Ongoing technical partnership for international NGOs, cultural institutions, and independent practitioners covering WordPress FSE, Stripe and Brevo integrations, GDPR compliance, and private AI EOI/proposal systems.",
    areaServed: ["Netherlands", "Europe", "United Kingdom", "Middle East", "Worldwide"],
  };

  const overviewCards = [
    {
      icon: Bot,
      title: "Private AI EOI & Proposal Retrieval",
      desc: "Turn years of past winning proposals, CVs, and donor guidelines into cited drafts across EN, AR, and FR without exposing sensitive files to public AI.",
    },
    {
      icon: FileCheck,
      title: "Donor & Institutional Portals",
      desc: "Clean, fast WordPress FSE and multilingual transparency portals aligned with UN, GIZ, and EU institutional reporting expectations.",
    },
    {
      icon: CreditCard,
      title: "Practitioner Platforms & Integrations",
      desc: "Move off expensive, slow SaaS builders to self-hosted platforms with upfront Stripe booking, Brevo email/CRM, and fast mobile Core Web Vitals.",
    },
    {
      icon: ShieldCheck,
      title: "Retained Custody & Vendor Oversight",
      desc: "Updates, backups, uptime, security hardening, and honest technical review of external agencies before you sign off on deliverables.",
    },
  ];

  const liveProof = [
    {
      name: "North South Consultants Exchange (NSCE)",
      domain: "nsce-inter.com",
      url: "https://nsce-inter.com",
      role: "International Development / UN, GIZ & EU Programs",
      desc: "Normalized multilingual database records, built Egypt governorate filtering, and indexed MySQL queries for an institutional transparency platform.",
      slug: "2025-nsce",
    },
    {
      name: "Greek Community of Cairo (EKK) & Alexandria (EKA)",
      domain: "ekkairo.org / ekalexandria.org",
      url: "https://ekkairo.org",
      role: "Historic Cultural Institutions · 10+ Years Stewardship",
      desc: "Modernized legacy institutional portals into lightweight, GDPR-compliant WordPress FSE themes on PHP 8.2 with Redis caching and sub-200ms TTFB.",
      slug: "2026-ekkairo-modernization",
    },
    {
      name: "Nancy Zein",
      domain: "nancyzein.com",
      url: "https://nancyzein.com",
      role: "Independent Wellness Practice · London, UK",
      desc: "Migrated from Wix to self-hosted WordPress FSE with upfront Stripe booking, Google Calendar OAuth, Brevo SMTP, Nginx FastCGI cache, and 98/97 PageSpeed scores.",
      slug: "2026-nancyzein",
    },
    {
      name: "Olivia Tawadros Coaching",
      domain: "oliviatawadroscoaching.com",
      url: "https://oliviatawadroscoaching.com",
      role: "Transformational Coaching Practice",
      desc: "Custom block-based WordPress FSE theme integrated with Brevo, Cloudflare, and Turnstile bot defense under ongoing managed technical partnership.",
    },
  ];

  const deliverables = [
    {
      title: "Private AI Proposal & Knowledge Base",
      desc: "Dedicated EU-hosted RAG workspaces grounded in your past bids and CVs with inline source citations and [GAP] refusal controls.",
    },
    {
      title: "Self-Hosted WordPress FSE Platforms",
      desc: "Fast, page-builder-free WordPress Full Site Editing themes you actually own, engineered for clean editorial control and high PageSpeed scores.",
    },
    {
      title: "Stripe, Brevo & Calendar Integrations",
      desc: "Reliable upfront booking flows, transactional email delivery, CRM capture, and Turnstile spam protection without plugin bloat.",
    },
    {
      title: "GDPR & Data Residency Hygiene",
      desc: "Clear access governance, EU-aligned hosting options, encrypted off-site backups, and zero reliance on leaky third-party trackers.",
    },
    {
      title: "Independent Vendor & Code Audits",
      desc: "Objective review of external agency codebases, hosting bills, and milestone deliveries before your team approves invoices.",
    },
    {
      title: "Predictable Monthly Stewardship",
      desc: "One reachable principal engineer who understands your stack across multi-year grant cycles and practice growth.",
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
              <Landmark className="h-5 w-5 text-primary" />
              <span className="text-primary text-xs font-mono tracking-[0.28em] uppercase">
                NGOs, Institutions & Independent Practitioners
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-foreground leading-tight">
              Your Technical Partner for the Long Term
            </h1>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
              Most NGOs and independent practices do not need a bloated digital
              agency. They need one experienced architect who keeps platforms
              fast, secure, and integrated cleanly with Stripe, Brevo, and
              private AI workflows, and who is reachable when it matters.
            </p>
          </section>

          <section className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                01 // Practical Support
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                Built for directors, grant teams, and solo practitioners
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {overviewCards.map((card, idx) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 border border-border/60 bg-card/65 rounded-sm space-y-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="h-10 w-10 bg-primary/10 flex items-center justify-center rounded-sm border border-primary/25">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-foreground font-sans text-base font-medium">
                      {card.title}
                    </h3>
                    <p className="text-foreground/75 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="p-8 md:p-12 border border-primary/40 bg-card/75 rounded-sm space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider">
                <Shield className="h-4 w-4" />
                <span>02 // Privacy & Data Ownership</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                GDPR-aligned, self-hosted, and audit-ready
              </h2>
            </div>
            <p className="text-foreground/80 text-sm md:text-base leading-relaxed max-w-3xl">
              Whether handling donor program data or private client bookings,
              you retain full ownership of your domain, database, and backups.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-2 border-l border-primary/35 pl-4">
                <h3 className="text-foreground font-sans text-sm font-semibold">
                  Zero Platform Lock-In
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Clean, standards-based WordPress FSE and Linux stacks instead
                  of brittle proprietary builders with rising SaaS fees.
                </p>
              </div>
              <div className="space-y-2 border-l border-primary/35 pl-4">
                <h3 className="text-foreground font-sans text-sm font-semibold">
                  Private, Cited AI
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Proposals, CVs, and internal correspondence stay in private
                  EU-hosted workspaces and never train public AI models.
                </p>
              </div>
              <div className="space-y-2 border-l border-primary/35 pl-4">
                <h3 className="text-foreground font-sans text-sm font-semibold">
                  Measured Speed & Security
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Nginx FastCGI caching, Redis, Cloudflare Turnstile, and
                  automated encrypted backups included as baseline engineering.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <div className="space-y-2">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                03 // Live Platforms & Proof
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                Real organizations we support today
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {liveProof.map((item) => (
                <div
                  key={item.name}
                  className="p-7 border border-border/70 bg-card/65 rounded-sm flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                      {item.role}
                    </span>
                    <h3 className="text-xl font-sans font-light text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm text-foreground/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/40 text-xs font-mono uppercase tracking-wider">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
                    >
                      <span>{item.domain}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {item.slug && (
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="inline-flex items-center gap-1 text-foreground/80 hover:text-primary transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 md:p-12 border border-border/60 bg-card/50 space-y-8 rounded-sm">
            <div className="space-y-2">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                04 // What Your Retainer or Build Covers
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                Concrete deliverables, plain language
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 border border-border/50 bg-background/70 rounded-sm"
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
                Start a Conversation
              </span>
              <h2 className="text-2xl md:text-4xl font-sans font-light text-foreground">
                Discuss Your Platform or Program
              </h2>
              <p className="text-foreground/75 text-sm md:text-base leading-relaxed">
                Whether you need a private AI proposal system, a clean WordPress
                FSE migration with Stripe and Brevo, or a reliable monthly
                technical partner, let us talk directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="mailto:alex.seif@gmail.com?subject=Technical%20Partner%20Inquiry"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-widest uppercase px-7 py-4 rounded-sm group"
              >
                <Mail className="h-4 w-4" />
                <span>Email Alex Seif</span>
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
