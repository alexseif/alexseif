import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Server,
  Code2,
  Cpu,
  Mail,
  MessageSquare,
  FileText,
  Clock,
  KeyRound,
  FileCheck,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engagement Pathways & Corporate Services | Alex Seif & Sandcastle Holdings",
  description:
    "Explore engagement models: Direct hire for Software Architecture and Fractional CTO leadership, or corporate B2B engineering and managed web operations through Sandcastle Holdings LLC.",
  openGraph: {
    title: "Engagement Pathways & Corporate Services | Alex Seif & Sandcastle Holdings",
    description:
      "Direct hire executive leadership or SLA-backed corporate contracting through Sandcastle Holdings LLC (CR #62661 / Tax ID: 783-874-197).",
    url: "https://alexseif.com/services",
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
        jobTitle: "Software Architect | Full-Stack Developer",
        url: "https://alexseif.com",
        sameAs: ["https://github.com/alexseif"],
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
        name: "Software Architecture & Managed Digital Operations",
        provider: { "@id": "https://alexseif.com/#sandcastle-holdings" },
        description:
          "Enterprise software architecture, B2B engineering retainers, DevOps infrastructure, and technical webmastering custody.",
        areaServed: ["Netherlands", "Europe", "Middle East", "Worldwide"],
      },
    ],
  };

  const sandcastleOfferings = [
    {
      icon: Code2,
      title: "Bespoke Software Engineering",
      desc: "Robust backends and decoupled web architectures engineered in Symfony, Drupal Enterprise, and high-performance WordPress. Clean data schemas, optimized query execution, and defensive validation.",
    },
    {
      icon: Server,
      title: "DevOps & 24/7 Infrastructure",
      desc: "Cloud infrastructure setup, continuous server monitoring, automated security updates, off-site encrypted backups, and rapid disaster recovery to guarantee rock-solid platform uptime.",
    },
    {
      icon: KeyRound,
      title: "Webmastering & Asset Custody",
      desc: "Full administrative stewardship taking custody of domain renewals, SSL certificates, access governance, DNS routing, and third-party vendor accounts so platforms never lapse.",
    },
    {
      icon: Clock,
      title: "High-Speed Web & Managed Hosting",
      desc: "Fine-tuned hosting configurations delivering sub-second load times, Varnish caching layers, and dedicated environments optimized for high-traffic enterprise portals.",
    },
    {
      icon: Cpu,
      title: "Practical AI Solutions",
      desc: "Production-ready agentic automations and data-sovereign RAG pipelines built on real business data without bloated dependencies or unpredictable hallucinations.",
    },
    {
      icon: FileCheck,
      title: "Guaranteed SLAs & Retainers",
      desc: "Transparent monthly retainers backed by written service level agreements. Direct access to principal engineering support with defined emergency response windows.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-background text-foreground blueprint-grid py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Back Navigation */}
          <div>
            <Link
              href="/#ways-to-work"
              className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-mono text-xs tracking-widest uppercase group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Return to Home
            </Link>
          </div>

          {/* Hero Header */}
          <div className="space-y-6 max-w-4xl">
            <span className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
              // Engagement Framework
            </span>
            <h1 className="text-3xl md:text-5xl font-sans font-light tracking-wide text-foreground uppercase">
              Two Ways to Work Together
            </h1>
            <p className="text-foreground font-mono text-sm md:text-base leading-relaxed">
              Complete comfort whether your organization needs an experienced technical leader directly on your internal team, or an official corporate partner to take custody of engineering, hosting, and platform uptime.
            </p>
          </div>

          {/* Pathway 1: Direct Hire */}
          <section className="p-8 md:p-12 border border-border/60 bg-card/70 rounded-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-6">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-primary" />
                <div>
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">
                    Pathway 01
                  </span>
                  <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                    Direct Hire & Embedded Leadership
                  </h2>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1 bg-background border border-border/70 text-foreground uppercase tracking-wider rounded-xs w-fit">
                Employment or Specialist Contract
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-sm">
              <div className="space-y-4">
                <h3 className="text-base text-primary uppercase tracking-wide">
                  Target Roles
                </h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Software Architect</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Lead Backend Engineer (PHP / Symfony / Node.js)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>Fractional CTO & Technical Advisor</span>
                  </li>
                </ul>

                <h3 className="text-base text-primary uppercase tracking-wide pt-4">
                  Engagement Structures
                </h3>
                <p className="text-foreground text-xs md:text-sm leading-relaxed">
                  Full-time employment, high-skilled specialist contract, or retained advisory. Ready for remote leadership worldwide or relocation placement in the Netherlands and European Union.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-base text-primary uppercase tracking-wide">
                  What Alex Delivers Directly
                </h3>
                <ul className="space-y-2.5 text-foreground text-xs md:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Hands-on architectural leadership, schema design, and decoupled API boundaries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Decoupling monolithic legacy platforms under live production traffic without downtime</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Engineering team mentorship, PR quality gates, and defensive coding standards</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/40">
              <a
                href="mailto:alex.seif@gmail.com?subject=Discuss%20an%20Executive%20Role%20Inquiry"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Discuss an Executive Role</span>
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 bg-background border border-border/70 hover:border-primary text-foreground transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm"
              >
                <FileText className="h-4 w-4 text-primary" />
                <span>Review Full CV</span>
              </Link>
            </div>
          </section>

          {/* Pathway 2: Sandcastle Holdings LLC */}
          <section className="p-8 md:p-12 border border-primary/40 bg-card/70 rounded-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-6">
              <div className="flex items-center gap-3">
                <Building2 className="h-6 w-6 text-primary" />
                <div>
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">
                    Pathway 02
                  </span>
                  <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                    Sandcastle Holdings LLC
                  </h2>
                </div>
              </div>
              <div className="text-right font-mono text-xs text-muted-foreground">
                <p className="text-primary font-semibold">Corporate B2B Contracting</p>
                <p>CR #62661 | Tax ID: 783-874-197</p>
              </div>
            </div>

            <p className="text-foreground font-mono text-sm md:text-base leading-relaxed">
              An official corporate partner for businesses, NGOs, digital agencies, and independent practices that need external engineering delivery, managed hosting, or ongoing platform custody under formal contractual guarantees.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {sandcastleOfferings.map((offering, idx) => {
                const IconComponent = offering.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 border border-border/50 bg-background/60 rounded-sm space-y-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent className="h-4 w-4 text-primary" />
                      <h3 className="text-foreground text-sm font-sans tracking-wide">
                        {offering.title}
                      </h3>
                    </div>
                    <p className="text-foreground text-xs font-mono leading-relaxed">
                      {offering.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/40">
              <a
                href="mailto:alex.seif@gmail.com?subject=Sandcastle%20Holdings%20B2B%20Architecture%20Consultation"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Request B2B Architecture Consultation</span>
              </a>

              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/30 hover:border-primary text-foreground transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </section>

          {/* Reassurance & Operating Philosophy */}
          <section className="p-8 md:p-10 border border-border/40 bg-background/50 rounded-sm space-y-4">
            <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4" />
              <span>Direct, Confidential, Zero Sales Pressure</span>
            </div>
            <p className="text-foreground font-mono text-sm leading-relaxed max-w-3xl">
              All discussions are direct with Alex Seif. We evaluate technical reality, operational constraints, and genuine fit honestly. If another approach or team is better suited for your project, we state it transparently.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
