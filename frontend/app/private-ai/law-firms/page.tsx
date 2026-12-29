import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  FileSearch,
  FolderLock,
  HardDrive,
  Languages,
  Lock,
  Mail,
  MessageSquare,
  Plug,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BrevoButton } from "@/components/home/BrevoButton";
import { PrivateAiHeaderBar } from "@/components/private-ai/PrivateAiHeaderBar";
import { PrivateAiStoryDiagram } from "@/components/private-ai/PrivateAiStoryDiagram";
import { WorkflowContrastStrip } from "@/components/private-ai/PrivateAiVisualProof";
import { GdprBadge } from "@/components/private-ai/GdprBadge";
import {
  PrivateAiFaqSection,
  type PrivateAiFaqItem,
} from "@/components/private-ai/PrivateAiFaqSection";
import {
  Hairline,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PAGE_TITLE = "Private AI for Law Firms & Arbitration";
const PAGE_DESCRIPTION =
  "Air-gapped private AI for law firms and arbitration (CRCICA, ICC, ICSID, LCIA). Search AR/EN/FR case bundles with verbatim citations and PDPL alignment.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://alexseif.com/private-ai/law-firms",
  },
  openGraph: {
    title: `${PAGE_TITLE} | Alex Seif`,
    description: PAGE_DESCRIPTION,
    url: "https://alexseif.com/private-ai/law-firms",
    type: "website",
    images: [
      {
        url: "/og/og-private-ai-law.png",
        width: 1200,
        height: 630,
        alt: "Private AI for Law Firms & Arbitration Practices",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | Alex Seif`,
    description: PAGE_DESCRIPTION,
    images: ["/og/og-private-ai-law.png"],
  },
};

const DEMO_MAILTO =
  "mailto:alex.seif@gmail.com?subject=Private%20AI%20Demo%20-%20Law%20Firms%20%26%20Arbitration";

const PAIN_POINTS = [
  {
    icon: Lock,
    title: "Bar Confidentiality & Strict Client NDAs",
    desc: "Professional privilege rules and institutional confidentiality agreements prohibit uploading contracts, investigation files, or arbitration exhibits into public cloud AI tools.",
  },
  {
    icon: Scale,
    title: "Generic AI Invents Articles & Dates",
    desc: "Public chat assistants frequently fabricate statutory article numbers, misquote witness statements, or hallucinate case law that cannot survive scrutiny in court or before a tribunal.",
  },
  {
    icon: FileSearch,
    title: "Hours Lost Cross-Checking Dense Case Bundles",
    desc: "Tracing timeline discrepancies across hundreds of pages of police reports, prosecution transcripts, expert opinions, and witness statements consumes senior associate hours before every hearing.",
  },
  {
    icon: Languages,
    title: "Bilingual Legal & Arbitration Libraries",
    desc: "Pleadings, contracts, institutional rules, and cassation precedents are split across Arabic, English, and French files, making consistent research slow under tight filing schedules.",
  },
];

const CAPABILITIES = [
  {
    icon: FileSearch,
    title: "Cross-Document Timeline & Contradiction Checks",
    desc: "Compare dates, statements, and factual assertions across police, prosecution, expert, and witness bundles so counsel can verify inconsistencies rapidly.",
  },
  {
    icon: BookOpen,
    title: "Arabic, English & French Rules and Precedents",
    desc: "Search procedural rules (including CRCICA, ICC, ICSID, and LCIA libraries), statutory texts, cassation rulings, and your firm's internal memos in their original languages.",
  },
  {
    icon: FileCheck2,
    title: "Verbatim [Document, Page] Citations",
    desc: "Every answer, clause summary, or timeline entry links straight to the exact exhibit filename and page number so partners and associates verify sources in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Refusal When a Fact Is Absent",
    desc: "When a requested clause, ruling, or witness detail does not appear in the indexed bundle, the assistant states plainly that it is absent from the record instead of guessing.",
  },
  {
    icon: FolderLock,
    title: "Partner & Associate Workspace Isolation",
    desc: "Keep partner strategy memos, engagement letters, fee schedules, and conflict files strictly separated from associate case archives and matter-specific rooms.",
  },
  {
    icon: Plug,
    title: "Private Office Portal or Approved MCP Access",
    desc: "Operate exclusively inside your firm's private browser portal, or optionally connect to enterprise zero-training Claude, Gemini, or ChatGPT accounts via MCP where firm policy permits.",
  },
];

const AIRGAP_POINTS = [
  "100% On-Premise / Air-Gapped Box option installed physically in your office so zero internet packets ever leave your building.",
  "Dedicated single-tenant European server option (GDPR-aligned) for multi-office arbitration teams requiring secure remote access.",
  "Built by Alex Seif, backed by 20+ years delivering regulated and air-gapped systems, including an air-gapped intranet for the Egyptian Ministry of Interior.",
  "Zero public model training, zero third-party data retention, and complete firm custody of hardware, files, and backups.",
];

const LAW_FAQS: PrivateAiFaqItem[] = [
  {
    question:
      "How does Sandcastle Private AI protect bar privilege and Egypt's PDPL (Law No. 151 of 2020)?",
    answer:
      "Client files, investigation records, and partner memos are never uploaded to public consumer AI tools or shared multi-tenant clouds. Deployments enforce matter-level workspace isolation, local data custody aligned with Egypt's PDPL (Law No. 151 of 2020) and GDPR principles, and contractual zero public model training.",
  },
  {
    question:
      "Can it run on a 100% air-gapped office box with zero outbound internet traffic?",
    answer:
      "Yes. Tier 01 installs dedicated hardware physically inside your law firm's server room or office so zero outbound internet packets leave your building. All indexing, retrieval, and querying execute strictly offline under your firm's physical custody.",
  },
  {
    question:
      "Does it handle bilingual Arabic, English, and French case bundles and CRCICA, ICC, ICSID, and LCIA rules?",
    answer:
      "Yes. The retrieval pipeline indexes scanned and digital Arabic, English, and French pleadings, contracts, police and prosecution transcripts, cassation rulings, and institutional arbitration libraries (CRCICA, ICC, ICSID, and LCIA) in their original languages without losing cross-lingual context.",
  },
  {
    question:
      "How do you prevent hallucinated articles, dates, or witness quotes?",
    answer:
      "Every extracted timeline entry, clause summary, or precedent reference must include a verbatim [Document, Page] citation pointing back to the exact exhibit. When a requested fact, statutory article, or witness detail does not appear in the record, the system refuses to guess and explicitly reports it as absent (غير وارد في المستندات).",
  },
];

export default function LawFirmsPrivateAiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://alexseif.com/private-ai/law-firms#service",
        name: "Sandcastle Private AI for Law Firms & Arbitration Practices",
        serviceType:
          "Air-Gapped & Private AI Case Review, Bilingual Legal Retrieval & Arbitration Research",
        url: "https://alexseif.com/private-ai/law-firms",
        provider: {
          "@type": "Organization",
          "@id": "https://alexseif.com/#sandcastle-holdings",
          name: "Sandcastle Holdings LLC",
          alternateName: "شركة ساند كاسلز هولدنج ش.ذ.م.م",
          identifier: "CR #62661",
          taxID: "783-874-197",
          url: "https://alexseif.com/private-ai",
          founder: {
            "@type": "Person",
            "@id": "https://alexseif.com/#alexseif",
            name: "Alex Seif",
            jobTitle: "Founder & Software Architect",
            url: "https://alexseif.com",
          },
        },
        audience: {
          "@type": "Audience",
          audienceType:
            "Law Firms, Criminal and Cassation Practices, and International Arbitration Counsel",
        },
        description: PAGE_DESCRIPTION,
        areaServed: [
          "Egypt",
          "Middle East",
          "European Union",
          "United Kingdom",
          "Netherlands",
          "Worldwide",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://alexseif.com/private-ai/law-firms#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://alexseif.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Private AI",
            item: "https://alexseif.com/private-ai",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Law Firms & Arbitration",
            item: "https://alexseif.com/private-ai/law-firms",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://alexseif.com/private-ai/law-firms#faq",
        mainEntity: LAW_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background blueprint-grid selection:bg-primary/20 selection:text-primary">
        <div className="max-w-6xl mx-auto px-6 py-14 md:py-24 space-y-28">
          {/* HERO */}
          <section className="space-y-10 border-b border-border/50 pb-20">
            <PrivateAiHeaderBar verticalLabel="Law Firms & Arbitration" />

            <div className="space-y-7 max-w-3xl">
              <p className="text-primary text-xs font-mono tracking-[0.24em] uppercase">
                Criminal & Cassation Litigation · ICC · ICSID · CRCICA · LCIA
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-foreground leading-[1.08]">
                Private AI for privileged case files and{" "}
                <span className="text-primary font-normal">
                  arbitration bundles.
                </span>
              </h1>

              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed font-sans font-light">
                Built for law firms, criminal and cassation litigators, and
                international arbitration teams. Search multi-volume case
                records and bilingual legal libraries with verbatim document and
                page citations, explicit refusal when a fact is absent, and an
                optional air-gapped office installation where zero data leaves
                your building.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-3">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm group"
                >
                  <span>Book a 15-Minute Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <Link
                  href="/private-ai"
                  className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-2 py-2"
                >
                  <span>Compare All Privacy Tiers</span>
                </Link>
              </div>
            </div>
          </section>

          {/* INTERACTIVE ANIMATED STORY DIAGRAM (LAW & ARBITRATION SCENARIO) */}
          <PrivateAiStoryDiagram
            defaultScenario="law"
            allowScenarioSwitch={false}
          />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* BEFORE VS AFTER CASE BUNDLE WORKFLOW VISUAL */}
          <WorkflowContrastStrip variant="law" />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* CORE PAIN POINTS SOLVED */}
          <section className="space-y-12">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Why Public AI Fails Legal Practice
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Privilege, accuracy, and verifiable citations are
                non-negotiable.
              </h2>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.08}
              className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
            >
              {PAIN_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title} className="flex">
                    <article className="w-full p-8 border border-border/70 bg-card/65 rounded-sm space-y-4">
                      <div className="h-10 w-10 bg-primary/10 border border-primary/25 rounded-sm flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-sans font-normal text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* CONCRETE CAPABILITIES */}
          <section className="space-y-12">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Practice Capabilities
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Designed for partners, associates, and arbitration counsel.
              </h2>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.07}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
            >
              {CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title} className="flex">
                    <article className="w-full p-8 border border-border/70 bg-card/70 hover:border-primary/45 transition-colors rounded-sm space-y-4">
                      <Icon className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-sans font-normal text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-foreground/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          {/* HONEST PRIVACY & AIR-GAP ASSURANCE */}
          <section className="p-8 md:p-12 border border-border/75 bg-card/70 rounded-sm space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                  Honest Privacy & Air-Gap Assurance
                </p>
                <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                  Proven experience delivering regulated and air-gapped systems.
                </h2>
                <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                  For practices where client files cannot touch external
                  networks under any circumstance, we deploy Sandcastle Private
                  AI on dedicated hardware inside your office with complete
                  network isolation.
                </p>
              </div>
              <div className="h-12 w-12 bg-[#1B3A5C]/25 border border-[#1B3A5C]/60 rounded-sm flex items-center justify-center shrink-0">
                <HardDrive className="h-6 w-6 text-primary" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-border/45">
              {AIRGAP_POINTS.map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-3 text-sm md:text-base text-foreground/80 leading-relaxed"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border/45">
              <GdprBadge compact className="w-full" />
            </div>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* COMPACT FAQ */}
          <PrivateAiFaqSection
            eyebrow="Common Questions"
            heading="Direct answers on privilege, air-gapping, and citations."
            items={LAW_FAQS}
          />

          {/* STAGE A READINESS AUDIT CTA */}
          <Reveal>
            <section
              id="demo"
              className="p-10 md:p-16 border border-primary/45 bg-card/85 text-center space-y-8 rounded-sm scroll-mt-24"
            >
              <div className="max-w-2xl mx-auto space-y-4">
                <span className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                  Stage A // Readiness Audit
                </span>
                <h2 className="text-3xl md:text-4xl font-sans font-light text-foreground">
                  Evaluate privately with redacted or public files first.
                </h2>
                <p className="text-foreground/75 text-base leading-relaxed">
                  Walk through a 15-minute live demonstration, then verify
                  citation accuracy, bilingual retrieval, and strict refusal on
                  a redacted sample bundle before approving full deployment.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <BrevoButton
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm cursor-pointer group"
                  ariaLabel="Book a 15-Minute Demo for Law Firms and Arbitration Practices"
                  title="Book a 15-Minute Demo"
                  fallbackHref={DEMO_MAILTO}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Book a 15-Minute Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </BrevoButton>

                <a
                  href={DEMO_MAILTO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary hover:text-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-4 rounded-sm"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>alex.seif@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/201004006332"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-background border border-border/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-4 rounded-sm"
                >
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

              <div className="pt-4 border-t border-border/45 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-foreground/65">
                <Link
                  href="/private-ai"
                  className="hover:text-primary transition-colors"
                >
                  Back to Private AI Overview
                </Link>
                <span aria-hidden="true">|</span>
                <Link
                  href="/private-ai/ngo-eoi"
                  className="hover:text-primary transition-colors"
                >
                  See Consultancies & NGOs
                </Link>
                <span aria-hidden="true">|</span>
                <Link
                  href="/#contact"
                  className="hover:text-primary transition-colors"
                >
                  Direct Contact
                </Link>
              </div>

              <p className="text-[11px] font-mono text-foreground/55 leading-relaxed">
                Sandcastle Holdings LLC (شركة ساند كاسلز هولدنج ش.ذ.م.م) | CR
                #62661 | UNGM #1324157 | Alex Seif, Founder & Software Architect
              </p>
            </section>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
