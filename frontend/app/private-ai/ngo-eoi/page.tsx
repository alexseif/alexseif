import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileSearch,
  FolderLock,
  Globe2,
  Languages,
  Lock,
  Mail,
  MessageSquare,
  Plug,
  ShieldCheck,
  Users,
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

const PAGE_TITLE = "Private AI for NGOs & EOI Proposals";
const PAGE_DESCRIPTION =
  "Private AI for NGOs and consultancies bidding on UN, GIZ, EU, and AfDB tenders. Match EN/AR/FR CVs and draft cited EOIs on private EU or office servers.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://alexseif.com/private-ai/ngo-eoi",
  },
  openGraph: {
    title: `${PAGE_TITLE} | Alex Seif`,
    description: PAGE_DESCRIPTION,
    url: "https://alexseif.com/private-ai/ngo-eoi",
    type: "website",
    images: [
      {
        url: "/og/og-private-ai-ngo.png",
        width: 1200,
        height: 630,
        alt: "Private AI for Consultancies & NGOs (EOIs & Proposals)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | Alex Seif`,
    description: PAGE_DESCRIPTION,
    images: ["/og/og-private-ai-ngo.png"],
  },
};

const DEMO_MAILTO =
  "mailto:alex.seif@gmail.com?subject=Private%20AI%20Demo%20-%20Consultancies%20%26%20NGOs%20(EOIs)";

const PAIN_POINTS = [
  {
    icon: Clock,
    title: "Days Lost Hunting Through Past Project Folders",
    desc: "Every time an urgent UN, GIZ, EU, AfDB, or donor Expression of Interest lands, senior directors stop billable work to dig through years of nested folders, completion certificates, and old bid documents.",
  },
  {
    icon: Languages,
    title: "Multilingual Expert CVs Scattered Across Files",
    desc: "Matching key experts across English, Arabic, and French CVs by hand takes hours and frequently overlooks strong regional credentials buried in older project annexes.",
  },
  {
    icon: Users,
    title: "Slow Onboarding for New BD Coordinators",
    desc: "New business development staff and interns often need months of shadowing before they know what the organization delivered five years ago or which past project fits a new tender.",
  },
  {
    icon: Lock,
    title: "Donor Confidentiality & GDPR Data Residency",
    desc: "Pasting staff CVs, partner rates, or client evaluations into public consumer AI chat tools exposes private records and clashes with European privacy standards and donor clauses.",
  },
];

const CAPABILITIES = [
  {
    icon: FileSearch,
    title: "Verified Project Reference Extraction",
    desc: "Pull clean lists of qualifying past projects filtered by sector, country, donor, and year without mixing budgets or timelines between separate engagements.",
  },
  {
    icon: Globe2,
    title: "Multilingual Expert CV Matching",
    desc: "Search staff and consultant CVs across English, Arabic, and French against donor Terms of Reference criteria so the right specialists surface immediately.",
  },
  {
    icon: FileCheck2,
    title: "EOI & Proposal Drafting with Exact Citations",
    desc: "Draft structured capability statements and EOI sections where every project fact carries an exact [Document, Page] citation back to your original archive.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Refusal When a Credential Is Missing",
    desc: "If a tender asks for a country office, certification, or experience window your archive does not contain, the system refuses to invent it and flags the gap plainly before submission.",
  },
  {
    icon: FolderLock,
    title: "Isolated BD vs. Executive & Pricing Workspaces",
    desc: "Keep day-to-day business development and proposal libraries completely separate from restricted financial proposals, fee tables, payroll, and leadership folders.",
  },
  {
    icon: Plug,
    title: "Private Web Portal or Enterprise AI Connectors",
    desc: "Give your bidding team a simple browser portal we host privately, or connect your archive directly into approved commercial Claude, Gemini, or ChatGPT accounts via MCP.",
  },
];

const DEPLOYMENT_ASSURANCES = [
  "Dedicated single-tenant European server (GDPR-aligned) or 100% on-premise office installation.",
  "Existing PDFs, Word documents, spreadsheets, and CVs stay in their original folders with zero manual rewriting.",
  "New BD hires and interns ask plain-language questions about past projects and methodologies from day one.",
  "Contractual zero public model training with full organizational ownership of your indexed archive.",
];

const NGO_FAQS: PrivateAiFaqItem[] = [
  {
    question:
      "How does it help draft UN, GIZ, EU, and AfDB Expressions of Interest (EOIs)?",
    answer:
      "It searches your completed project reports, past EOIs, and completion certificates by sector, country, donor, and timeframe, then drafts structured capability sections where every project fact carries an exact [Document, Page] citation. Budgets and timelines stay tied to their original source files without cross-project mixing.",
  },
  {
    question:
      "Can it match expert CVs across English, Arabic, and French folders?",
    answer:
      "Yes. Your bidding team can query staff and consultant CVs across English, Arabic, and French in a single question against donor Terms of Reference criteria. You do not need to rename legacy folders or reformat existing PDFs and Word files before indexing.",
  },
  {
    question:
      "How does deployment protect donor confidentiality under GDPR and Egypt's PDPL?",
    answer:
      "Archives run either on a dedicated single-tenant European server aligned with GDPR residency rules or on a 100% on-premise office server aligned with Egypt's PDPL (Law No. 151 of 2020). Business development folders remain strictly isolated from restricted pricing, payroll, and executive workspaces, and zero data trains public models.",
  },
  {
    question: "How does the Stage A Shadow & Reproduce Readiness Audit work?",
    answer:
      "Stage A requires zero email inbox scanning and zero broad cloud drive access. You share 2 to 3 past EOIs and a small sample of source documents, and we prove retrieval accuracy, exact [Document, Page] citations, and honest missing-credential refusal live before you commit to full rollout.",
  },
];

export default function NgoEoiPrivateAiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://alexseif.com/private-ai/ngo-eoi#service",
        name: "Sandcastle Private AI for Consultancies & NGOs (EOIs & Proposals)",
        serviceType:
          "Private AI EOI Drafting, Multilingual CV Matching & Donor Archive Search",
        url: "https://alexseif.com/private-ai/ngo-eoi",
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
            "Development Consultancies, Engineering Firms, and International NGOs",
        },
        description: PAGE_DESCRIPTION,
        areaServed: [
          "European Union",
          "Netherlands",
          "United Kingdom",
          "Egypt",
          "Middle East",
          "Africa",
          "Worldwide",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://alexseif.com/private-ai/ngo-eoi#breadcrumb",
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
            name: "Consultancies & NGOs",
            item: "https://alexseif.com/private-ai/ngo-eoi",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://alexseif.com/private-ai/ngo-eoi#faq",
        mainEntity: NGO_FAQS.map((faq) => ({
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
            <PrivateAiHeaderBar verticalLabel="Consultancies & NGOs" />

            <div className="space-y-7 max-w-3xl">
              <p className="text-primary text-xs font-mono tracking-[0.24em] uppercase">
                UN · GIZ · EU · AfDB · USAID & International Donor Bids
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-foreground leading-[1.08]">
                Draft verified EOIs and proposals from your real archive in{" "}
                <span className="text-primary font-normal">
                  minutes, not days.
                </span>
              </h1>

              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed font-sans font-light">
                Built for development consultancies, engineering firms, and NGOs
                managing years of multilingual project records and expert CVs.
                Find exact project references across English, Arabic, and French
                with document and page citations while keeping every file inside
                your private EU or on-premise server.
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

          {/* INTERACTIVE ANIMATED STORY DIAGRAM (NGO / EOI SCENARIO) */}
          <PrivateAiStoryDiagram
            defaultScenario="ngo"
            allowScenarioSwitch={false}
          />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* BEFORE VS AFTER EOI WORKFLOW VISUAL */}
          <WorkflowContrastStrip variant="ngo" />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* CORE PAIN POINTS SOLVED */}
          <section className="space-y-12">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                The Bidding Bottleneck
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Why experienced bidding teams still lose days before every
                deadline.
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
                What Your Team Gets
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Built around real EOI, CV, and donor compliance workflows.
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

          {/* DONOR COMPLIANCE & PRIVACY STRIP */}
          <section className="p-8 md:p-12 border border-border/70 bg-card/65 rounded-sm space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Donor Privacy & Residency
              </p>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                GDPR-aligned European hosting or on-premise control.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {DEPLOYMENT_ASSURANCES.map((line) => (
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
            heading="Direct answers for bidding and proposal teams."
            items={NGO_FAQS}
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
                  Start with a 15-minute live demo and a focused Readiness
                  Audit.
                </h2>
                <p className="text-foreground/75 text-base leading-relaxed">
                  We prove retrieval, exact [Document, Page] citations, and
                  honest refusal using a zero-anxiety Shadow &amp; Reproduce
                  check on 2 to 3 of your own past EOIs, with zero email inbox
                  scanning or broad drive access required before you commit.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <BrevoButton
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm cursor-pointer group"
                  ariaLabel="Book a 15-Minute Demo for Consultancies and NGOs"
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
                  href="/private-ai/law-firms"
                  className="hover:text-primary transition-colors"
                >
                  See Law Firms & Arbitration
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
