import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  FolderLock,
  HardDrive,
  Landmark,
  Mail,
  MessageSquare,
  Plug,
  Scale,
  Server,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BrevoButton } from "@/components/home/BrevoButton";
import { PrivateAiHeaderBar } from "@/components/private-ai/PrivateAiHeaderBar";
import { PrivateAiStoryDiagram } from "@/components/private-ai/PrivateAiStoryDiagram";
import { PublicVsPrivateComparison } from "@/components/private-ai/PrivateAiVisualProof";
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

const PAGE_TITLE = "Sandcastle Private AI | Private Files, Never Leaked";
const PAGE_DESCRIPTION =
  "Private AI trained on your own files and never leaked. Search archives with exact page citations, strict refusal, and EU or air-gapped office hosting.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://alexseif.com/private-ai",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://alexseif.com/private-ai",
    type: "website",
    images: [
      {
        url: "/og/og-private-ai.png",
        width: 1200,
        height: 630,
        alt: "Sandcastle Private AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/og/og-private-ai.png"],
  },
};

const DEMO_MAILTO =
  "mailto:alex.seif@gmail.com?subject=Sandcastle%20Private%20AI%2015-Minute%20Live%20Demo";

const VERTICAL_PATHWAYS = [
  {
    icon: Landmark,
    eyebrow: "Vertical 01 // EOIs & Proposals",
    title: "For Consultancies & NGOs",
    subtitle: "Development Consultancies, Engineering Firms & Donor Bids",
    summary:
      "Turn years of past project folders, completion reports, and multilingual expert CVs into verified Expressions of Interest and donor proposals in minutes instead of days.",
    highlights: [
      "Search multilingual project archives (such as English, Arabic, and French) without renaming folders",
      "Match staff and expert CVs against donor Terms of Reference with exact citations",
      "Keep business development folders isolated from executive pricing and payroll files",
    ],
    href: "/private-ai/ngo-eoi",
    ctaLabel: "Explore Consultancies & NGOs",
  },
  {
    icon: Scale,
    eyebrow: "Vertical 02 // Legal & Arbitration",
    title: "For Law Firms & Arbitration Practices",
    subtitle: "Litigation, Criminal & Cassation Counsel, ICC, ICSID, CRCICA & LCIA",
    summary:
      "Review privileged case bundles, cross-check investigation timelines, and retrieve Arabic, English, and French rules or firm precedents without ever uploading a file to public cloud AI.",
    highlights: [
      "Surface timeline gaps and contradictions across police, expert, and witness bundles",
      "Every summary cites the exact exhibit filename and page number verbatim",
      "Optional 100% air-gapped office box so zero internet packets leave your building",
    ],
    href: "/private-ai/law-firms",
    ctaLabel: "Explore Law Firms & Arbitration",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: FolderLock,
    title: "Your Private Archive",
    desc: "We index your existing PDFs, Word files, spreadsheets, and scanned documents across English, Arabic, and French while keeping your original folders untouched and strictly private.",
  },
  {
    step: "02",
    icon: FileSearch,
    title: "Verified Answers or Honest Refusal",
    desc: "Your team asks questions in plain language and receives answers grounded in exact source files and page numbers. When a required fact, date, or credential is missing, the assistant refuses to guess and says so plainly.",
  },
  {
    step: "03",
    icon: Plug,
    title: "Your Own Portal or Existing AI Tools",
    desc: "Use your private assistant inside a dedicated browser portal hosted for your organization, or connect it directly into your commercial Claude, Gemini, or ChatGPT accounts via Model Context Protocol (MCP).",
  },
];

const PRIVACY_TIERS = [
  {
    tier: "Tier 01",
    icon: HardDrive,
    badge: "Maximum Sovereignty",
    title: "100% On-Premise / Air-Gapped Box",
    desc: "Installed physically inside your own office or server room. Zero internet packets leave your building, making it suitable for privileged legal matters, regulated archives, and strict confidentiality mandates.",
    points: [
      "Hardware sits inside your premises under your physical control",
      "Works completely offline with zero external cloud dependency",
      "Backed by 20+ years delivering regulated and air-gapped systems",
    ],
  },
  {
    tier: "Tier 02",
    icon: Server,
    badge: "GDPR-Aligned Cloud",
    title: "Dedicated Single-Tenant Private EU Server",
    desc: "Deployed on isolated European infrastructure dedicated exclusively to your organization. Encrypted storage, strict role-based workspace isolation, and automated private backups keep you in full custody.",
    points: [
      "Single-tenant European hosting with zero shared client data",
      "Your files never train public AI models",
      "Separate workspaces for different departments and partner levels",
    ],
  },
  {
    tier: "Tier 03",
    icon: ShieldCheck,
    badge: "Optional Integration",
    title: "Enterprise MCP Connectors",
    desc: "For teams already using commercial zero-training plans for Claude, Gemini, or ChatGPT, we wire secure MCP connectors so staff can query your private archive right inside the tools they already know.",
    points: [
      "Commercial zero-training enterprise plans only",
      "No per-seat proprietary SaaS lock-in",
      "Switch AI providers anytime without rebuilding your archive",
    ],
  },
];

const ENGAGEMENT_STAGES = [
  {
    stage: "Stage A",
    title: "Readiness Audit",
    desc: "We review your real document types, languages, user permissions, and privacy rules, then prove accuracy live on a small sample of your own files before you commit to full deployment.",
  },
  {
    stage: "Stage B",
    title: "Production Deployment",
    desc: "Full installation on your office hardware or dedicated EU server, clean ingestion of your archive, workspace isolation, citation calibration, and hands-on team onboarding.",
  },
  {
    stage: "Stage C",
    title: "Managed or BYOK Care",
    desc: "Choose ongoing monitoring, backups, and tuning managed by Sandcastle Holdings LLC, or take a clean Bring-Your-Own-Key (BYOK) handover for your internal IT team to operate independently.",
  },
];

const HUB_FAQS: PrivateAiFaqItem[] = [
  {
    question:
      "How is Sandcastle Private AI different from public ChatGPT or Claude?",
    answer:
      "Public consumer AI tools route prompts to shared multi-tenant servers and frequently guess when a document is missing. Sandcastle Private AI indexes only your own private archive, grounds every answer in verbatim [Document, Page] citations, refuses to fabricate missing facts, and never trains public models on your data.",
  },
  {
    question:
      "Where do our files live (Air-Gapped Office Box vs. Dedicated EU Server vs. MCP)?",
    answer:
      "You choose the tier that fits your confidentiality rules: Tier 01 runs on a 100% air-gapped box physically inside your office with zero outbound internet packets; Tier 02 runs on a dedicated single-tenant European server with encrypted storage and role-isolated workspaces; Tier 03 connects your private index into commercial zero-training Claude, Gemini, or ChatGPT accounts via Model Context Protocol (MCP).",
  },
  {
    question:
      "Does Sandcastle Private AI comply with GDPR, the EU AI Act, and Egypt's PDPL (Law No. 151 of 2020)?",
    answer:
      "The architecture is designed around GDPR data minimization, EU/EFTA residency, EU AI Act transparency and human-oversight principles, and Egypt's Personal Data Protection Law (Law No. 151 of 2020) through local custody, encrypted storage, workspace isolation, and zero public model training. On-premise air-gapped deployments keep every byte strictly inside your jurisdiction.",
  },
  {
    question:
      "What happens when a document or fact is missing from our archive?",
    answer:
      "Instead of inventing a date, clause, or project reference, the assistant stops and states plainly that the requested information is not present in the indexed documents. Every response either cites a verified source file and page number or returns an explicit refusal.",
  },
  {
    question:
      "Is Sandcastle Private AI affiliated with open-source Python packages named sandcastle-ai?",
    answer:
      "No. Sandcastle Private AI is not affiliated with any open-source Python package named sandcastle-ai. It is a dedicated private institutional knowledge deployment service delivered by Sandcastle Holdings LLC (CR #62661, UNGM #1324157), founded by Software Architect Alex Seif.",
  },
];

export default function PrivateAIPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://alexseif.com/private-ai#service",
        name: "Sandcastle Private AI",
        alternateName: "Private AI Trained on Your Own Files",
        serviceType: "Private AI Knowledge & Document Retrieval Systems",
        url: "https://alexseif.com/private-ai",
        provider: {
          "@type": "Organization",
          "@id": "https://alexseif.com/#sandcastle-holdings",
          name: "Sandcastle Holdings LLC",
          legalName: "Sandcastle Holdings LLC",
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
        description: PAGE_DESCRIPTION,
        areaServed: [
          "European Union",
          "Netherlands",
          "United Kingdom",
          "Egypt",
          "Middle East",
          "Worldwide",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Sandcastle Private AI Verticals",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Private AI for Consultancies & NGOs (EOIs & Proposals)",
              url: "https://alexseif.com/private-ai/ngo-eoi",
            },
            {
              "@type": "Offer",
              name: "Private AI for Law Firms & Arbitration Practices",
              url: "https://alexseif.com/private-ai/law-firms",
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://alexseif.com/private-ai#breadcrumb",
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
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://alexseif.com/private-ai#faq",
        mainEntity: HUB_FAQS.map((faq) => ({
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
            <PrivateAiHeaderBar />

            <div className="space-y-7 max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-foreground leading-[1.08]">
                Private AI trained on your own files.{" "}
                <span className="text-primary font-normal">Never leaked.</span>
              </h1>

              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed font-sans font-light">
                Give your team a private AI assistant that searches years of
                your own reports, proposals, contracts, and case files in
                seconds. Every answer cites the exact document and page, refuses
                to guess when a fact is missing, and runs strictly inside your
                private office or European server.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-3">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-7 py-4 rounded-sm group"
                >
                  <span>Book a 15-Minute Live Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-2 py-2"
                >
                  <span>Contact Directly</span>
                </Link>
              </div>
            </div>
          </section>

          {/* INTERACTIVE ANIMATED STORY DIAGRAM */}
          <PrivateAiStoryDiagram
            defaultScenario="general"
            allowScenarioSwitch
          />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* TWO VERTICAL PATHWAYS */}
          <section id="verticals" className="space-y-12 scroll-mt-24">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Choose Your Practice
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Purpose-built for high-stakes archives.
              </h2>
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                Select the pathway closest to your organization to see exact
                workflows, privacy safeguards, and real outcomes.
              </p>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.1}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
            >
              {VERTICAL_PATHWAYS.map((pathway) => {
                const Icon = pathway.icon;
                return (
                  <StaggerItem key={pathway.href} className="flex">
                    <article className="w-full p-8 md:p-10 border border-border/75 bg-card/75 hover:border-primary/55 rounded-sm flex flex-col justify-between space-y-8 transition-all duration-300 hover:-translate-y-1">
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="h-12 w-12 bg-[#1B3A5C]/25 border border-[#1B3A5C]/60 rounded-sm flex items-center justify-center">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                            {pathway.eyebrow}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="text-2xl md:text-3xl font-sans font-light text-foreground leading-snug">
                            {pathway.title}
                          </h3>
                          <p className="text-xs font-mono uppercase tracking-[0.12em] text-foreground/55">
                            {pathway.subtitle}
                          </p>
                        </div>

                        <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
                          {pathway.summary}
                        </p>

                        <ul className="space-y-3 pt-2 border-t border-border/45">
                          {pathway.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-foreground/75 leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-5 border-t border-border/45">
                        <Link
                          href={pathway.href}
                          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.16em] uppercase text-primary hover:text-foreground transition-colors group"
                        >
                          <span>{pathway.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* PUBLIC AI VS PRIVATE AI VISUAL PROOF */}
          <PublicVsPrivateComparison />

          <Hairline className="h-px bg-border/60 w-full" />

          {/* HOW IT WORKS (3 PLAIN STEPS) */}
          <section className="space-y-12">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                How It Works
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Three clear steps from scattered folders to trusted answers.
              </h2>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.09}
              className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch"
            >
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.step} className="flex">
                    <div className="w-full p-8 border border-border/70 bg-card/65 rounded-sm space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono tracking-[0.2em] text-primary">
                          STEP {item.step}
                        </span>
                        <Icon className="h-5 w-5 text-primary/90" />
                      </div>
                      <h3 className="text-xl font-sans font-normal text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* THREE HONEST PRIVACY TIERS */}
          <section id="privacy" className="space-y-12 scroll-mt-24">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Three Honest Privacy Tiers
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                You choose exactly where your files live.
              </h2>
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                No vague cloud promises. Every deployment starts by matching the
                infrastructure to your legal, donor, and client confidentiality
                obligations.
              </p>
            </Reveal>

            <StaggerContainer
              staggerDelay={0.09}
              className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
            >
              {PRIVACY_TIERS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.tier} className="flex">
                    <article className="w-full p-8 border border-border/70 bg-card/70 rounded-sm flex flex-col justify-between space-y-6">
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                            {item.tier}
                          </span>
                          <span className="text-[11px] font-mono text-foreground/60">
                            {item.badge}
                          </span>
                        </div>
                        <div className="h-10 w-10 bg-primary/10 border border-primary/25 rounded-sm flex items-center justify-center">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-sans font-normal text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-foreground/75 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <ul className="space-y-2.5 pt-5 border-t border-border/45 text-xs md:text-sm text-foreground/80">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <div className="pt-2">
              <GdprBadge className="w-full" />
            </div>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* SIMPLE 3-STAGE ENGAGEMENT */}
          <section className="space-y-12">
            <Reveal className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                How We Roll Out
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Validate on your own files before committing to rollout.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 md:p-12 border border-border/70 bg-card/60 rounded-sm">
              {ENGAGEMENT_STAGES.map((item) => (
                <div
                  key={item.stage}
                  className="space-y-3 border-l border-primary/40 pl-5"
                >
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                    {item.stage}
                  </span>
                  <h3 className="text-xl font-sans font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Hairline className="h-px bg-border/60 w-full" />

          {/* COMPACT FAQ */}
          <PrivateAiFaqSection
            eyebrow="Common Questions"
            heading="Direct answers on privacy, hosting, and accuracy."
            items={HUB_FAQS}
          />

          {/* CLOSING DEMO CTA */}
          <Reveal>
            <section
              id="demo"
              className="p-10 md:p-16 border border-primary/45 bg-card/85 text-center space-y-8 rounded-sm scroll-mt-24"
            >
              <div className="max-w-2xl mx-auto space-y-4">
                <span className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                  Live Walkthrough
                </span>
                <h2 className="text-3xl md:text-4xl font-sans font-light text-foreground">
                  Book a 15-Minute Live Demo
                </h2>
                <p className="text-foreground/75 text-base leading-relaxed">
                  See Sandcastle Private AI search real files, cite exact pages,
                  and refuse cleanly when information is absent. Bring your
                  privacy rules and working languages, and get a direct, honest
                  assessment from Alex Seif.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <BrevoButton
                  className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm cursor-pointer group"
                  ariaLabel="Book a 15-Minute Live Demo for Sandcastle Private AI"
                  title="Book a 15-Minute Live Demo"
                  fallbackHref={DEMO_MAILTO}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Book a 15-Minute Live Demo</span>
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
