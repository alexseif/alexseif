import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Layers } from "lucide-react";
import type { ProjectData } from "@/lib/projects";
import { EntityLogo } from "@/components/EntityLogo";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export interface TrustLogoItem {
  name: string;
  logo: string;
  href?: string;
  external?: boolean;
}

interface LivePlatform {
  name: string;
  domain: string;
  url: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  dossierSlug?: string;
}

const LIVE_PLATFORMS: LivePlatform[] = [
  {
    name: "Greek Community of Cairo (EKK)",
    domain: "ekkairo.org",
    url: "https://ekkairo.org",
    category: "Institution · WordPress FSE",
    year: "2026",
    summary:
      "Modernized an enterprise community portal into block-native WordPress FSE on PHP 8.2. Engineered an AST parser to migrate 4,870 legacy entries with zero data loss and added Redis caching for sub-200ms TTFB.",
    stack: ["WordPress FSE", "PHP 8.2", "AST Migration", "Redis"],
    dossierSlug: "2026-ekkairo-modernization",
  },
  {
    name: "Greek Community of Alexandria (EKA)",
    domain: "ekalexandria.org",
    url: "https://ekalexandria.org",
    category: "Institution · WordPress FSE",
    year: "2026",
    summary:
      "Rebuilt a 15-year institutional portal into a clean, GDPR-compliant Full Site Editing block theme on PHP 8.2, migrating legacy shortcodes and archives with Nginx media streaming.",
    stack: ["WordPress FSE", "PHP 8.2", "GDPR", "Nginx"],
    dossierSlug: "2026-ekalexandria-modernization",
  },
  {
    name: "North South Consultants Exchange (NSCE)",
    domain: "nsce-inter.com",
    url: "https://nsce-inter.com",
    category: "International NGO / Development",
    year: "2025",
    summary:
      "Modernized an institutional transparency portal supporting UN, GIZ, and EU development programs. Normalized multilingual records, added Egypt governorate filtering, and delivered a +11% mobile speed gain.",
    stack: ["Multilingual", "+11% Mobile Speed", "Donor Portal", "WordPress"],
    dossierSlug: "2025-nsce",
  },
  {
    name: "Nancy Zein",
    domain: "nancyzein.com",
    url: "https://nancyzein.com",
    category: "Practitioner Platform · UK",
    year: "2026",
    summary:
      "Moved a London wellness practice off Wix to a fast, self-owned booking platform with smooth upfront Stripe payments, automatic Google Calendar sync, automated Brevo client emails, 98/100 Mobile PageSpeed, and 130ms TTFB.",
    stack: ["98/100 Mobile", "130ms TTFB", "Stripe Booking", "Brevo CRM"],
    dossierSlug: "2026-nancyzein",
  },
  {
    name: "Olivia Tawadros Coaching",
    domain: "oliviatawadroscoaching.com",
    url: "https://oliviatawadroscoaching.com",
    category: "Practitioner Platform",
    year: "Ongoing",
    summary:
      "Fast, self-owned website for a transformational coaching practice with automated Brevo client newsletters, reliable spam defense, and continuous managed technical partnership with zero tech headaches.",
    stack: ["Brevo CRM", "Cloudflare", "Managed Retainer", "Zero Tech Headaches"],
  },
];

export function VerifiedWorkSection({
  enterpriseDossiers,
  totalDossierCount,
  trustLogos = [],
  logoBySlug = {},
  oliviaLogo,
}: {
  enterpriseDossiers: ProjectData[];
  totalDossierCount: number;
  trustLogos?: TrustLogoItem[];
  logoBySlug?: Record<string, string>;
  oliviaLogo?: string;
}) {
  return (
    <section
      id="work"
      className="py-24 md:py-32 px-6 border-b border-border/50 bg-card/10"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Verified Entity Trust Bar */}
        {trustLogos.length > 0 && (
          <Reveal className="space-y-5 pb-12 border-b border-border/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-primary">
                Institutions, Ministries & Partners
              </p>
              <span className="text-[11px] font-mono text-foreground/55">
                Selected organizations engineered directly or via partner agencies
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {trustLogos.map((item) => {
                const content = (
                  <div
                    title={item.name}
                    className="group flex flex-col items-center justify-center gap-2 p-3 border border-border/60 bg-background/70 rounded-sm hover:border-primary/45 transition-colors h-full"
                  >
                    <EntityLogo
                      src={item.logo}
                      alt={item.name}
                      size="md"
                      muted
                      className="border-transparent"
                    />
                    <span className="text-[10px] font-mono text-foreground/60 group-hover:text-foreground/90 text-center line-clamp-1 transition-colors">
                      {item.name}
                    </span>
                  </div>
                );

                if (item.href && item.external) {
                  return (
                    <a
                      key={item.logo}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {content}
                    </a>
                  );
                }

                if (item.href) {
                  return (
                    <Link key={item.logo} href={item.href}>
                      {content}
                    </Link>
                  );
                }

                return <div key={item.logo}>{content}</div>;
              })}
            </div>
          </Reveal>
        )}

        {/* Live Platforms */}
        <div className="space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
                02 // Verified Production Work
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Live platforms in active stewardship.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                Real institutions, NGOs, and independent practitioners you can
                inspect directly in your browser today. No mockups, no inflated
                client rosters.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
          >
            {LIVE_PLATFORMS.map((item, idx) => {
              const colSpan =
                idx < 3 ? "lg:col-span-2" : "lg:col-span-3";
              const cardLogo = item.dossierSlug
                ? logoBySlug[item.dossierSlug]
                : oliviaLogo;

              return (
                <StaggerItem key={item.domain} className={`flex ${colSpan}`}>
                  <article className="group w-full p-7 border border-border/70 bg-background/85 rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/45 transition-colors">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-mono text-foreground/55 border border-border/70 px-2 py-0.5 rounded-xs">
                          {item.year}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <h3 className="text-lg md:text-xl font-sans font-light text-foreground">
                            {item.name}
                          </h3>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:underline underline-offset-4"
                          >
                            <Globe className="h-3 w-3" />
                            <span>{item.domain}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                        {cardLogo && (
                          <EntityLogo
                            src={cardLogo}
                            alt={`${item.name} logo`}
                            size="sm"
                          />
                        )}
                      </div>

                      <p className="text-sm text-foreground/75 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border/40">
                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-card border border-border/60 text-foreground/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {item.dossierSlug && (
                        <Link
                          href={`/case-studies/${item.dossierSlug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-foreground hover:text-primary transition-colors group"
                        >
                          <span>Read Engineering Dossier</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Selected Enterprise & Public-Sector Dossiers */}
        {enterpriseDossiers.length > 0 && (
          <div className="space-y-8 pt-12 border-t border-border/50">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-[0.25em]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Selected Enterprise & Public-Sector Dossiers</span>
                </div>
                <h3 className="text-2xl font-sans font-light text-foreground">
                  High-concurrency, fintech, and air-gapped systems.
                </h3>
              </div>

              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-primary hover:text-foreground transition-colors group"
              >
                <span>
                  Browse All {totalDossierCount > 0 ? totalDossierCount : 52}{" "}
                  Case Studies
                </span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </Reveal>

            <div className="divide-y divide-border/50 border-y border-border/50">
              {enterpriseDossiers.map((project) => (
                <Link
                  key={project.slug}
                  href={`/case-studies/${project.slug}`}
                  className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-card/40 transition-colors px-3 -mx-3 rounded-sm"
                >
                  <div className="md:col-span-2 flex items-center gap-3">
                    <span className="text-xs font-mono text-primary border border-primary/35 px-2 py-0.5 rounded-xs bg-primary/5">
                      {project.year}
                    </span>
                    <span className="text-[11px] font-mono uppercase text-foreground/55 truncate">
                      {project.industry || "Systems"}
                    </span>
                  </div>

                  <div className="md:col-span-4 flex items-center gap-3.5">
                    {project.logo && (
                      <EntityLogo
                        src={project.logo}
                        alt={`${project.client_name || project.title} logo`}
                        size="sm"
                        muted
                      />
                    )}
                    <h4 className="text-base md:text-lg font-sans font-normal text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm text-foreground/70 line-clamp-2 leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="md:col-span-1 flex md:justify-end">
                    <ArrowRight className="h-4 w-4 text-foreground/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
