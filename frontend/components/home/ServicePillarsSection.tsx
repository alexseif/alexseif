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
    title: "Train an AI as one of your own staff.",
    summary:
      "Give your consulting firm or NGO a private AI trained on your own past proposals, project folders, CVs, and reports. Keep every file confidential on EU servers with zero public data training.",
    highlights: [
      "Save senior staff days of digging through old project folders and scattered reports",
      "Draft donor EOIs and technical proposals in minutes instead of days across EN, AR, and FR",
      "Onboard and coach new staff and interns in hours using a private model trained on your real work",
      "Exact inline source citations and strict [GAP] flags so nothing is ever invented",
    ],
    tags: ["Private AI", "EN / AR / FR", "Source Citations", "Zero Data Leakage"],
    ctaLabel: "See How Private AI Works",
    ctaHref: "/ai-systems",
    featured: true,
  },
  {
    index: "02",
    eyebrow: "Enterprise & Agency Architecture",
    icon: Server,
    title: "Drupal, Moodle, WordPress & Symfony Architecture",
    summary:
      "Multi-CMS, e-learning (LMS), and custom PHP 8 engineering for institutions, NGOs, and European agencies that need fast, reliable platforms without brittle handoffs.",
    highlights: [
      "Drupal Enterprise, Moodle (LMS / e-learning), WordPress, and Symfony / PHP 8 systems",
      "Zero-downtime legacy migrations, complex data modeling, and clean API integrations",
      "Linux, Nginx, and Cloudflare infrastructure hardened for traffic spikes and security",
      "Direct principal-level execution for agencies, universities, and public-sector teams",
    ],
    tags: ["Drupal", "Moodle LMS", "WordPress", "Symfony / PHP 8", "Linux / Nginx / Cloudflare"],
    ctaLabel: "View Services & Engagement Models",
    ctaHref: "/services",
    featured: false,
  },
  {
    index: "03",
    eyebrow: "Practitioners & NGOs",
    icon: Landmark,
    title: "Technical Partner for Practitioners & NGOs",
    summary:
      "Skip the agency bloat and broken plugins. Get one accountable senior partner who keeps your bookings, payments, emails, and multilingual site running smoothly.",
    highlights: [
      "Online booking that just works with smooth Stripe payments and automatic calendar sync",
      "Automated client CRM and newsletters (Brevo) that stay out of spam folders",
      "Faster loading pages that keep mobile visitors engaged and turn visits into bookings",
      "Reliable multilingual publishing (EN/AR/FR), backups, and zero tech headaches",
    ],
    tags: ["Online Booking", "Stripe & Brevo", "Multilingual EN/AR/FR", "Zero Tech Headaches"],
    ctaLabel: "Explore Technical Partnership",
    ctaHref: "/ngo-technical-partner",
    featured: false,
  },
];

const OUTCOME_STATS = [
  {
    metric: "98/100 Mobile",
    context: "nancyzein.com · 130ms TTFB",
    detail:
      "Faster page loads reduce mobile bounce rates and help turn more visitors into confirmed bookings.",
  },
  {
    metric: "+11% Mobile Speed",
    context: "nsce-inter.com · Donor Portal",
    detail:
      "Measurable mobile performance lift across multilingual international development records.",
  },
  {
    metric: "Days -> Minutes",
    context: "Private AI Knowledge Benchmark",
    detail:
      "Cut internal archive lookup from days to minutes and onboard new staff and interns in hours.",
  },
  {
    metric: "20+ Years",
    context: "Since 2004 · 52 Archived Dossiers",
    detail:
      "Proven delivery across NGOs, universities, independent practices, and national systems.",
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

        {/* Grounded Outcome & Conversion Stats Strip */}
        <Reveal className="border border-primary/35 bg-card/75 rounded-sm p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/50 pb-4">
            <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-primary">
              Verified Client Metrics & Operational Outcomes
            </span>
            <span className="text-[11px] font-mono text-foreground/60">
              Real production numbers · Zero inflated claims
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OUTCOME_STATS.map((stat) => (
              <div
                key={stat.metric}
                className="space-y-1.5 border-l border-primary/35 pl-4"
              >
                <p className="text-xl md:text-2xl font-sans font-normal text-foreground tracking-tight">
                  {stat.metric}
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-primary">
                  {stat.context}
                </p>
                <p className="text-xs text-foreground/75 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
