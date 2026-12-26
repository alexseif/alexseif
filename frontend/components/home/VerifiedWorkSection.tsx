import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import type { ProjectData } from "@/lib/projects";
import { EntityLogo } from "@/components/EntityLogo";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface LivePlatform {
  name: string;
  domain: string;
  url: string;
  category: string;
  year: string;
  summary: string;
  dossierSlug?: string;
}

const LIVE_PLATFORMS: LivePlatform[] = [
  {
    name: "Greek Community of Cairo (EKK)",
    domain: "ekkairo.org",
    url: "https://ekkairo.org",
    category: "Cultural Institution",
    year: "2026",
    summary:
      "Rebuilt a historic community website into a fast, modern platform. Migrated 4,870 archive articles safely so staff can publish daily updates in minutes.",
    dossierSlug: "2026-ekkairo-modernization",
  },
  {
    name: "Greek Community of Alexandria (EKA)",
    domain: "ekalexandria.org",
    url: "https://ekalexandria.org",
    category: "Cultural Institution",
    year: "2026",
    summary:
      "Modernized a 15-year community portal into a clean, privacy-friendly website that loads quickly and is easy for the team to manage on their own.",
    dossierSlug: "2026-ekalexandria-modernization",
  },
  {
    name: "North South Consultants Exchange (NSCE)",
    domain: "nsce-inter.com",
    url: "https://nsce-inter.com",
    category: "International Development",
    year: "2025",
    summary:
      "Redesigned an international development portal for UN, GIZ, and EU programs. Organized multilingual project records by region and improved mobile loading speed.",
    dossierSlug: "2025-nsce",
  },
  {
    name: "Nancy Zein",
    domain: "nancyzein.com",
    url: "https://nancyzein.com",
    category: "Wellness Practice · UK",
    year: "2026",
    summary:
      "Moved a London wellness practice off Wix to a fast, self-owned website with online booking, upfront Stripe payments, automatic calendar sync, and client emails.",
    dossierSlug: "2026-nancyzein",
  },
  {
    name: "WordPress Optimize",
    domain: "wordpressoptimize.com",
    url: "https://wordpressoptimize.com",
    category: "Performance Service",
    year: "2026",
    summary:
      "Built a fast, lightweight WordPress performance service site using native blocks, with zero tracking cookies, full accessibility, and built-in Paddle checkout.",
    dossierSlug: "2026-wordpress-optimize",
  },
  {
    name: "Olivia Tawadros Coaching",
    domain: "oliviatawadroscoaching.com",
    url: "https://oliviatawadroscoaching.com",
    category: "Coaching Practice",
    year: "Ongoing",
    summary:
      "Built a fast, self-owned coaching website with automated client newsletters, spam protection, and ongoing monthly technical support.",
  },
];

export function VerifiedWorkSection({
  enterpriseDossiers,
  totalDossierCount,
  logoBySlug = {},
  oliviaLogo,
}: {
  enterpriseDossiers: ProjectData[];
  totalDossierCount: number;
  logoBySlug?: Record<string, string>;
  oliviaLogo?: string;
}) {
  return (
    <section
      id="work"
      className="py-24 md:py-32 px-6 border-b border-border/50 bg-card/10"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Selected Work */}
        <div className="space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Selected Work
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Recent projects built and maintained for real teams.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                Live websites and platforms you can visit in your browser today.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {LIVE_PLATFORMS.map((item) => {
              const cardLogo = item.dossierSlug
                ? logoBySlug[item.dossierSlug]
                : oliviaLogo;

              return (
                <StaggerItem key={item.domain} className="flex">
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

                    {item.dossierSlug && (
                      <div className="pt-4 border-t border-border/40">
                        <Link
                          href={`/case-studies/${item.dossierSlug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-foreground hover:text-primary transition-colors group"
                        >
                          <span>View project</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    )}
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* More Case Studies */}
        {enterpriseDossiers.length > 0 && (
          <div className="space-y-8 pt-12 border-t border-border/50">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-primary font-mono text-xs uppercase tracking-[0.26em]">
                  More Case Studies
                </p>
                <h3 className="text-2xl font-sans font-light text-foreground">
                  Large-scale platforms, fintech, and public systems.
                </h3>
              </div>

              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-primary hover:text-foreground transition-colors group"
              >
                <span>
                  See all {totalDossierCount > 0 ? totalDossierCount : 53} case
                  studies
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
