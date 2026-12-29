import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Gauge,
  HardDriveDownload,
  Landmark,
  Mail,
  MessageSquare,
  Scale,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BrevoButton } from "@/components/home/BrevoButton";

export const metadata: Metadata = {
  title: "Ongoing Technical Partner",
  description:
    "One reliable senior technical partner looking after your website, online bookings, payments, newsletters, security, and backups every month.",
  alternates: {
    canonical: "https://alexseif.com/technical-partner",
  },
  openGraph: {
    title: "Ongoing Technical Partner | Alex Seif",
    description:
      "Monthly technical partnership for businesses, independent practitioners, law firms, and NGOs. No agencies, no chasing freelancers, no broken updates.",
    url: "https://alexseif.com/technical-partner",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Alex Seif | Sandcastle Holdings" }],
  },
};

const WHO_ITS_FOR = [
  {
    icon: Building2,
    title: "Growing Businesses",
    desc: "Teams that rely on their website and online tools every day, and want one steady person responsible for keeping everything fast and working.",
  },
  {
    icon: Users,
    title: "Independent Practitioners",
    desc: "Coaches, therapists, consultants, and clinics who need smooth online booking, upfront payments, and client newsletters without fighting software.",
  },
  {
    icon: Scale,
    title: "Law & Advisory Firms",
    desc: "Practices where privacy, reliability, and professional presentation matter, and where broken pages or email issues cannot wait a week.",
  },
  {
    icon: Landmark,
    title: "NGOs & Cultural Institutions",
    desc: "Organizations managing multilingual sites, donor reports, and long-term archives that need dependable stewardship year after year.",
    linkHref: "/ngo-technical-partner",
    linkLabel: "See NGO details",
  },
];

const INCLUDED_ITEMS = [
  {
    icon: Gauge,
    title: "Speed & Uptime Monitoring",
    desc: "Your site stays fast on phones and desktops, with continuous uptime checks so issues are caught and fixed before your visitors notice.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Safe Updates",
    desc: "Regular software, server, and plugin updates tested carefully before going live, alongside spam protection and SSL/DNS management.",
  },
  {
    icon: CalendarCheck,
    title: "Bookings & Payments",
    desc: "Online appointment booking, calendar sync, and Stripe or Paddle payment flows kept working cleanly so you never lose a paying client.",
  },
  {
    icon: Mail,
    title: "Newsletters & Client Email",
    desc: "Brevo newsletters, automated follow-ups, signup forms, and proper email authentication so your messages land in inboxes, not spam.",
  },
  {
    icon: HardDriveDownload,
    title: "Daily Backups & Full Ownership",
    desc: "Automated encrypted backups stored safely off-site. You always keep full ownership of your domain, website, client list, and files.",
  },
  {
    icon: UserCheck,
    title: "Direct Senior Access",
    desc: "Talk directly to the person doing the work. Get plain-English answers, quick small improvements, and honest advice before you buy new tools.",
  },
];

const RETAINER_STEPS = [
  {
    step: "01",
    title: "Health Check & Clean Handover",
    desc: "We start by reviewing your current website, hosting, backups, bookings, and email setup. Anything fragile gets stabilized first so we have a clean baseline.",
  },
  {
    step: "02",
    title: "Quiet, Predictable Monthly Care",
    desc: "One simple monthly retainer covers updates, security, monitoring, backups, and a set bank of hands-on hours for changes, new pages, or troubleshooting.",
  },
  {
    step: "03",
    title: "Steady Improvements Over Time",
    desc: "As your business grows, your site grows with it. Add new services, payment flows, or private AI tools without starting over from scratch.",
  },
];

export default function TechnicalPartnerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ongoing Technical Partner",
    serviceType: "Monthly Technical Retainer & Website Stewardship",
    provider: {
      "@type": "Person",
      name: "Alex Seif",
      jobTitle: "Software Architect & Technical Partner",
      url: "https://alexseif.com",
    },
    description:
      "Monthly technical partnership for businesses, independent practitioners, law firms, and NGOs covering website speed, security, online bookings, payments, newsletters, daily backups, and direct senior access.",
    areaServed: ["Netherlands", "Europe", "United Kingdom", "Middle East", "Worldwide"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background blueprint-grid selection:bg-primary/20 selection:text-primary">
        <div className="max-w-6xl mx-auto px-6 py-14 md:py-24 space-y-24">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary font-mono text-xs uppercase tracking-widest transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Hero */}
          <section className="space-y-8 max-w-3xl border-b border-border/50 pb-16">
            <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
              Ongoing Technical Partner
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-light tracking-tight text-foreground leading-[1.08]">
              One reliable person looking after your tech every month.
            </h1>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              Most businesses, independent practitioners, law firms, and NGOs do
              not need an agency on speed dial. You just need your website fast,
              your bookings and payments working, your newsletters reaching
              inboxes, and someone you trust when something needs to change.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <BrevoButton
                className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm group cursor-pointer"
                ariaLabel="Let's Talk about an ongoing technical partnership"
                title="Let's Talk"
                fallbackHref="mailto:alex.seif@gmail.com?subject=Ongoing%20Technical%20Partner"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </BrevoButton>
              <a
                href="#whats-included"
                className="text-xs font-mono uppercase tracking-[0.14em] text-foreground/70 hover:text-primary transition-colors px-2 py-2"
              >
                See what&apos;s included
              </a>
            </div>
          </section>

          {/* Who this is for */}
          <section className="space-y-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Who I Work With
              </p>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                Built for teams that want calm, dependable support.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WHO_ITS_FOR.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-8 border border-border/65 bg-card/65 rounded-sm flex flex-col justify-between space-y-5 hover:border-primary/40 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="h-10 w-10 bg-primary/10 border border-primary/25 rounded-sm flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-sans font-light text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    {item.linkHref && item.linkLabel && (
                      <Link
                        href={item.linkHref}
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary hover:underline underline-offset-4"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* What's Included */}
          <section id="whats-included" className="space-y-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                What Is Included
              </p>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                No agencies, no chasing freelancers, no broken updates.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INCLUDED_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-7 border border-border/65 bg-card/55 rounded-sm space-y-4 hover:border-primary/40 transition-colors"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-sans font-normal text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* How Monthly Retainers Work */}
          <section className="p-8 md:p-12 border border-border/65 bg-card/60 rounded-sm space-y-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                How Retainers Work
              </p>
              <h2 className="text-2xl md:text-3xl font-sans font-light text-foreground">
                Simple monthly terms with zero lock-in.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {RETAINER_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="space-y-3 border-l border-primary/35 pl-5"
                >
                  <span className="text-xs font-mono tracking-[0.2em] text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-sans font-normal text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-foreground/80">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>Predictable monthly billing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>You own all domains, code, and data</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span>Pause or cancel with 30 days notice</span>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="p-10 md:p-16 border border-primary/40 bg-card/85 text-center space-y-7 rounded-sm">
            <div className="max-w-2xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-4xl font-sans font-light text-foreground">
                Ready for one less thing to worry about?
              </h2>
              <p className="text-foreground/75 text-base leading-relaxed">
                Tell me what you are running today and what is giving you a
                headache. I will give you a straightforward answer on how I can
                help.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <BrevoButton
                className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 rounded-sm group cursor-pointer"
                ariaLabel="Let's Talk"
                title="Let's Talk"
                fallbackHref="mailto:alex.seif@gmail.com?subject=Ongoing%20Technical%20Partner"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </BrevoButton>

              <a
                href="mailto:alex.seif@gmail.com?subject=Ongoing%20Technical%20Partner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-4 rounded-sm"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>alex.seif@gmail.com</span>
              </a>

              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background border border-primary/35 text-foreground hover:border-primary transition-colors font-mono text-xs tracking-[0.16em] uppercase px-6 py-4 rounded-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>WhatsApp</span>
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
