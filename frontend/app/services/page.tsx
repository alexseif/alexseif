import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Server,
  Code2,
  Database,
  Mail,
  MessageSquare,
  FileText,
  Clock,
  KeyRound,
  Landmark,
  ArrowRight,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Engagement Models",
  description:
    "Private AI knowledge systems, Drupal, Moodle LMS, WordPress, and Symfony / PHP 8 engineering, plus ongoing technical retainers via Sandcastle Holdings.",
  alternates: {
    canonical: "https://alexseif.com/services",
  },
  openGraph: {
    title: "Services & Engagement Models | Alex Seif",
    description:
      "Direct hire leadership or corporate B2B engineering through Sandcastle Holdings LLC (CR #62661 / Tax ID: 783-874-197).",
    url: "https://alexseif.com/services",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Alex Seif | Sandcastle Holdings" }],
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://alexseif.com/#alexseif",
        name: "Alex Seif",
        jobTitle: "Software Architect, Technical Partner & Founder",
        url: "https://alexseif.com",
        sameAs: [
          "https://github.com/alexseif",
          "https://github.com/sandcastle-holdings",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://alexseif.com/#sandcastle-holdings",
        name: "Sandcastle Holdings LLC",
        taxID: "783-874-197",
        identifier: "CR #62661",
        url: "https://alexseif.com/services",
        founder: { "@id": "https://alexseif.com/#alexseif" },
      },
      {
        "@type": "Service",
        name: "Private AI, Software Architecture & Technical Partnership",
        provider: { "@id": "https://alexseif.com/#sandcastle-holdings" },
        description:
          "Private AI Knowledge and EOI/Proposal systems, Drupal, Moodle (LMS / e-learning), WordPress, and Symfony / PHP 8 engineering, Linux/Nginx/Cloudflare infrastructure, and managed technical retainers for NGOs and practitioners.",
        areaServed: ["Netherlands", "Europe", "United Kingdom", "Middle East", "Worldwide"],
      },
    ],
  };

  const sandcastleOfferings = [
    {
      icon: Database,
      title: "Private AI: Train an AI as One of Your Own Staff",
      desc: "Save senior staff days searching multilingual archives with zero folder rewriting, draft verified EOIs and proposals in minutes, and onboard new staff and interns in hours using citation-locked RAG, MCP, and GDPR-aligned EU privacy.",
      href: "/private-ai",
    },
    {
      icon: Code2,
      title: "Drupal, Moodle LMS, WordPress & Symfony / PHP 8",
      desc: "Full multi-CMS, e-learning (Moodle LMS), and custom PHP 8 / Symfony engineering for NGOs, universities, institutions, and European digital agencies.",
      href: "/case-studies",
    },
    {
      icon: Server,
      title: "Linux, Nginx & Cloudflare Infrastructure",
      desc: "Hardened servers, edge security, database indexing, off-site encrypted backups, and verified speed gains (98/100 mobile on nancyzein.com, +11% mobile on nsce-inter.com).",
      href: "/case-studies",
    },
    {
      icon: Landmark,
      title: "Technical Partner for Practitioners & NGOs",
      desc: "Online booking that just works, smooth Stripe payments, automated client CRM & newsletters (Brevo), faster pages that lift bookings, reliable multilingual publishing (EN/AR/FR), and zero tech headaches.",
      href: "/ngo-technical-partner",
    },
    {
      icon: KeyRound,
      title: "Technical Webmastering & Asset Custody",
      desc: "Accountable stewardship of domains, DNS, SSL certificates, hosting environments, and access governance so critical platforms never lapse.",
    },
    {
      icon: Clock,
      title: "Architecture & Requirements Diagnostic Sprint",
      desc: "Focused scoping before code is written: relational schemas, API boundaries, infrastructure specs, and build-ready documentation.",
      href: "/requirements-elicitation",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background text-foreground blueprint-grid py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary transition-colors font-mono text-xs tracking-widest uppercase group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>

          <div className="space-y-5 max-w-4xl border-b border-border/50 pb-12">
            <span className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
              Services & Engagement Models
            </span>
            <h1 className="text-3xl md:text-5xl font-sans font-light tracking-tight text-foreground">
              Two ways to work together.
            </h1>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed max-w-3xl">
              Work with Alex Seif directly as an embedded Software Architect or
              contract through Sandcastle Holdings LLC for Private AI
              deployments, enterprise platform builds, and ongoing technical
              custody.
            </p>
          </div>

          {/* Pathway 1: Sandcastle Holdings LLC */}
          <section className="p-8 md:p-12 border border-primary/45 bg-card/80 rounded-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/50 pb-6">
              <div className="flex items-center gap-3">
                <Building2 className="h-6 w-6 text-primary" />
                <div>
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">
                    Pathway 01 · Corporate B2B & Retainers
                  </span>
                  <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                    Sandcastle Holdings LLC
                  </h2>
                </div>
              </div>
              <div className="md:text-right font-mono text-xs text-foreground/65">
                <p className="text-primary">Official Corporate Entity</p>
                <p>CR #62661 | Tax ID: 783-874-197</p>
              </div>
            </div>

            <p className="text-foreground/80 text-sm md:text-base leading-relaxed max-w-3xl">
              Built for consulting firms, NGOs, cultural institutions, and
              independent practitioners that need private AI systems, custom
              platforms, or accountable monthly stewardship.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
              {sandcastleOfferings.map((offering, idx) => {
                const IconComponent = offering.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 border border-border/60 bg-background/70 rounded-sm flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <IconComponent className="h-4 w-4 text-primary shrink-0" />
                        <h3 className="text-foreground text-base font-sans font-normal">
                          {offering.title}
                        </h3>
                      </div>
                      <p className="text-foreground/75 text-sm leading-relaxed">
                        {offering.desc}
                      </p>
                    </div>
                    {offering.href && (
                      <Link
                        href={offering.href}
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary hover:underline underline-offset-4"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/40">
              <a
                href="mailto:alex.seif@gmail.com?subject=Sandcastle%20Holdings%20B2B%20Consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Request B2B Consultation</span>
              </a>

              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/35 hover:border-primary text-foreground transition-colors font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>Direct WhatsApp</span>
              </a>
            </div>
          </section>

          {/* Pathway 2: Direct Hire */}
          <section className="p-8 md:p-12 border border-border/70 bg-card/65 rounded-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/50 pb-6">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-primary" />
                <div>
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">
                    Pathway 02 · Direct Hire & Embedded Leadership
                  </span>
                  <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                    Principal Architect or Fractional CTO
                  </h2>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1 bg-background border border-border/70 text-foreground/75 uppercase tracking-wider rounded-xs w-fit">
                Remote or EU / NL Relocation
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-primary uppercase tracking-widest">
                  Target Roles & Terms
                </h3>
                <ul className="space-y-2.5 text-foreground/85">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Software Architect / Principal Engineer</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>
                      Lead Backend & CMS/LMS Architect (Symfony / Drupal /
                      Moodle / WordPress / Python)
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Fractional CTO & Technical Advisor</span>
                  </li>
                </ul>
                <p className="text-foreground/75 leading-relaxed pt-2">
                  Available for full-time employment (including relocation to
                  the Netherlands or European Union), specialist contracts, or
                  retained advisory.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-mono text-primary uppercase tracking-widest">
                  What Alex Delivers Directly
                </h3>
                <ul className="space-y-2.5 text-foreground/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Hands-on architecture ownership, normalized database
                      schemas, and clean API contracts
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Zero-downtime legacy modernization and high-concurrency
                      performance optimization
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Engineering mentorship, PR review standards, and defensive
                      deployment practices
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/40">
              <a
                href="mailto:alex.seif@gmail.com?subject=Software%20Architect%20Role%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Discuss an Executive Role</span>
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 bg-background border border-border/70 hover:border-primary text-foreground transition-colors font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm"
              >
                <FileText className="h-4 w-4 text-primary" />
                <span>Review Full CV</span>
              </Link>
            </div>
          </section>

          <section className="p-8 md:p-10 border border-border/50 bg-card/50 rounded-sm space-y-3">
            <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4" />
              <span>Direct, Confidential, Zero Sales Pressure</span>
            </div>
            <p className="text-foreground/75 text-sm md:text-base leading-relaxed max-w-3xl">
              All discussions are direct with Alex Seif. We assess your
              technical constraints honestly. If another approach or team fits
              better, I will tell you plainly.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
