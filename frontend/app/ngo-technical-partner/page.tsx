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
import { BrevoButton } from "@/components/home/BrevoButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Partner for NGOs & Practitioners",
  description:
    "Ongoing technical partner for NGOs and practitioners: reliable booking, Stripe payments, Brevo newsletters, EN/AR/FR publishing, and zero tech headaches.",
  alternates: {
    canonical: "https://alexseif.com/ngo-technical-partner",
  },
  openGraph: {
    title: "Technical Partner for NGOs & Practitioners | Alex Seif",
    description:
      "One accountable senior partner for booking, Stripe payments, Brevo newsletters, multilingual NGO portals, private AI, and zero tech headaches.",
    url: "https://alexseif.com/ngo-technical-partner",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Alex Seif | Sandcastle Holdings" }],
  },
};

export default function NGOPartnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Technical Partner for NGOs & Independent Practitioners",
    serviceType: "Technical Partnership & Ongoing Retainer",
    provider: {
      "@type": "Person",
      name: "Alex Seif",
      jobTitle: "Software Architect & Technical Partner",
      url: "https://alexseif.com",
    },
    description:
      "Ongoing technical partnership for international NGOs, cultural institutions, and independent practitioners covering online booking, Stripe payments, Brevo CRM and newsletters, multilingual publishing (EN/AR/FR), GDPR compliance, and private AI workflows.",
    areaServed: ["Netherlands", "Europe", "United Kingdom", "Middle East", "Worldwide"],
  };

  const overviewCards = [
    {
      icon: CreditCard,
      title: "Online Booking & Smooth Stripe Payments",
      desc: "Clients pick a slot, pay upfront via Stripe, and get instant calendar invites without manual back-and-forth or broken checkout links.",
    },
    {
      icon: FileCheck,
      title: "Brevo Client CRM & Multilingual Publishing",
      desc: "Automated client follow-ups, newsletters that reach the inbox, and reliable publishing across English, Arabic, and French.",
    },
    {
      icon: Bot,
      title: "Train an AI as One of Your Own Staff",
      desc: "Cut donor proposal research from days to minutes and onboard new staff or interns in hours with exact source citations and zero public data training.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Tech Headaches & Vendor Oversight",
      desc: "Updates, backups, uptime, spam protection, and honest technical review of outside agencies before you sign off on their invoices.",
    },
  ];

  const liveProof = [
    {
      name: "Nancy Zein",
      domain: "nancyzein.com",
      url: "https://nancyzein.com",
      role: "Independent Wellness Practice · London, UK",
      desc: "Moved off Wix to a fast, self-owned booking platform with upfront Stripe payments, automatic Google Calendar sync, automated Brevo client emails, and a verified 98/100 Mobile PageSpeed score.",
      slug: "2026-nancyzein",
    },
    {
      name: "North South Consultants Exchange (NSCE)",
      domain: "nsce-inter.com",
      url: "https://nsce-inter.com",
      role: "International Development / UN, GIZ & EU Programs",
      desc: "Unified multilingual program records for donors, added regional filtering across Egypt, and achieved a verified +11% mobile speed gain.",
      slug: "2025-nsce",
    },
    {
      name: "Greek Community of Cairo (EKK) & Alexandria (EKA)",
      domain: "ekkairo.org / ekalexandria.org",
      url: "https://ekkairo.org",
      role: "Historic Cultural Institutions · 10+ Years Stewardship",
      desc: "Modernized decades of multilingual archives into fast, GDPR-compliant community portals that staff can publish to daily without waiting on a developer.",
      slug: "2026-ekkairo-modernization",
    },
    {
      name: "Olivia Tawadros Coaching",
      domain: "oliviatawadroscoaching.com",
      url: "https://oliviatawadroscoaching.com",
      role: "Transformational Coaching Practice",
      desc: "Fast, self-owned coaching platform integrated with Brevo newsletters, spam protection, and ongoing monthly technical custody.",
    },
  ];

  const deliverables = [
    {
      title: "Online Booking That Just Works",
      desc: "Upfront Stripe payment, automatic calendar syncing, clear confirmation emails, and zero double-bookings.",
    },
    {
      title: "Automated Client CRM & Newsletters (Brevo)",
      desc: "Clean signup forms, reliable inbox delivery, automated onboarding messages, and spam defense built in.",
    },
    {
      title: "Faster Pages That Turn Visitors Into Bookings",
      desc: "Lean, mobile-first sites built to load quickly on phones so visitors stay, read, and book instead of bouncing.",
    },
    {
      title: "Reliable Multilingual Publishing (EN/AR/FR)",
      desc: "Publish updates, articles, and donor reports across English, Arabic (RTL), and French without breaking layouts.",
    },
    {
      title: "Private AI Trained on Your Own Work",
      desc: "Draft EOIs and proposals in minutes and coach new staff in hours on private EU servers with exact source citations.",
    },
    {
      title: "Zero Tech Headaches & Full Ownership",
      desc: "You own your domain, website, client list, and encrypted backups, backed by one reachable senior partner since 2004.",
    },
  ];

  const outcomeHighlights = [
    {
      value: "98/100 Mobile",
      label: "nancyzein.com verified mobile speed for higher booking conversion",
    },
    {
      value: "+11% Faster",
      label: "nsce-inter.com verified mobile speed gain for donor visitors",
    },
    {
      value: "Days -> Minutes",
      label: "Private AI proposal lookup & hours-to-onboard new staff",
    },
    {
      value: "20+ Years",
      label: "Accountable technical stewardship since 2004",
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
              agency or confusing technical jargon. You need online booking that
              just works, smooth Stripe payments, automated Brevo newsletters,
              faster loading pages that turn visitors into bookings, reliable
              multilingual publishing (EN/AR/FR), and zero tech headaches.
            </p>
          </section>

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 md:p-8 border border-primary/35 bg-card/75 rounded-sm">
            {outcomeHighlights.map((item) => (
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
                  Clean, self-owned websites instead of slow rental builders
                  with rising monthly fees and surprise feature paywalls.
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
                  Fast, Safe & Backed Up Daily
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  Pages that load quickly on mobile phones, automatic spam
                  protection, and encrypted off-site backups handled for you.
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
                Whether you want smooth online booking with Stripe and Brevo, a
                faster multilingual NGO site, or a private AI trained on your
                own archives, let us talk directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <BrevoButton
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-widest uppercase px-7 py-4 rounded-sm group cursor-pointer"
                ariaLabel="Start a Conversation"
                title="Start a Conversation"
                fallbackHref="mailto:alex.seif@gmail.com?subject=Technical%20Partner%20Inquiry"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </BrevoButton>

              <a
                href="mailto:alex.seif@gmail.com?subject=Technical%20Partner%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary transition-colors font-mono text-xs tracking-widest uppercase px-7 py-4 rounded-sm"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>Email Alex Seif</span>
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
