import React from "react";
import Link from "next/link";
import { Briefcase, Building2, CheckCircle2, ArrowRight, Mail, MessageSquare } from "lucide-react";
import { BrevoButton } from "./BrevoButton";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const WaysToWorkTogetherSection = () => {
  return (
    <section id="ways-to-work" className="py-20 px-6 relative bg-background/30 border-t border-border/30">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <Reveal className="text-center space-y-3">
          <p className="text-primary text-xs tracking-[0.4em] uppercase font-mono">
            // Engagement Pathways
          </p>
          <h2 className="text-foreground text-2xl md:text-3xl tracking-[0.2em] font-sans font-light uppercase">
            Two Ways to Work Together
          </h2>
          <p className="text-foreground text-sm md:text-base font-mono max-w-2xl mx-auto leading-relaxed">
            Direct executive employment or corporate B2B engineering. Total reassurance and flexibility tailored to your organizational structure.
          </p>
        </Reveal>

        {/* Dual Pathway Comparison Grid */}
        <StaggerContainer
          staggerDelay={0.12}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
        >
          {/* Pathway 1: Direct Hire */}
          <StaggerItem className="flex">
            <div className="w-full p-8 md:p-10 border border-border/50 bg-card/75 backdrop-blur-[2px] rounded-sm flex flex-col justify-between space-y-8 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(184,134,11,0.08)] transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    Pathway 01: Direct Hire
                  </span>
                </div>
                <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                  Individual Placement
                </span>
              </div>

              <div>
                <h3 className="text-foreground text-xl md:text-2xl font-sans font-light tracking-wide">
                  Employment & Embedded Leadership
                </h3>
                <p className="text-foreground text-sm font-mono mt-2 leading-relaxed">
                  For scale-ups, technology firms, and enterprises needing a seasoned technical leader to join their core team and anchor engineering standards.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">
                  Available Roles & Terms:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Software Architect
                  </span>
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Lead Backend Engineer
                  </span>
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Fractional CTO
                  </span>
                </div>
                <p className="text-xs font-mono text-muted-foreground leading-relaxed pt-1">
                  Full-time employment, high-skilled specialist contract, or retained advisory.
                </p>
              </div>

              <div className="space-y-3 border-t border-border/30 pt-4">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">
                  What I Deliver Directly:
                </p>
                <ul className="space-y-2.5 text-xs md:text-sm font-mono text-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Hands-on architectural leadership and decoupled system designs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Relational database modeling, query tuning, and stable API contracts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Engineering mentorship, code quality standards, and defensive architectures</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border/40 flex flex-wrap items-center gap-4">
              <BrevoButton
                className="inline-flex items-center gap-2 bg-primary/15 text-primary border border-primary/40 hover:bg-primary/25 transition-all font-mono text-xs tracking-wider uppercase px-5 py-3 rounded-sm shadow-sm cursor-pointer"
                ariaLabel="Discuss an Executive Role"
                title="Discuss an Executive Role"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Discuss an Executive Role</span>
              </BrevoButton>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 bg-background/80 text-foreground hover:text-primary hover:border-primary/40 border border-border/60 transition-all font-mono text-xs tracking-wider uppercase px-5 py-3 rounded-sm"
              >
                <span>Review Full CV</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          </StaggerItem>

          {/* Pathway 2: Corporate B2B Contract */}
          <StaggerItem className="flex">
            <div className="w-full p-8 md:p-10 border border-primary/30 bg-card/75 backdrop-blur-[2px] rounded-sm flex flex-col justify-between space-y-8 hover:border-primary/60 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(184,134,11,0.1)] transition-all duration-300 relative">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-4">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    Pathway 02: Corporate B2B
                  </span>
                </div>
                <span className="text-[11px] font-mono text-primary/80 uppercase tracking-wider">
                  Sandcastle Holdings LLC
                </span>
              </div>

              <div>
                <h3 className="text-foreground text-xl md:text-2xl font-sans font-light tracking-wide">
                  Sandcastle Holdings LLC
                </h3>
                <p className="text-xs font-mono text-muted-foreground mt-1">
                  CR #62661 | Tax ID: 783-874-197
                </p>
                <p className="text-foreground text-sm font-mono mt-2 leading-relaxed">
                  For businesses, NGOs, digital agencies, and independent practices requiring external project delivery, SLA-backed retainers, and total infrastructure custody.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">
                  Engagement Structures:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Corporate B2B Contract
                  </span>
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Monthly Managed Retainers
                  </span>
                  <span className="px-2.5 py-1 bg-background/80 border border-border/60 rounded-xs text-foreground">
                    Guaranteed SLAs
                  </span>
                </div>
              </div>

              <div className="space-y-3 border-t border-border/30 pt-4">
                <p className="text-xs font-mono text-primary uppercase tracking-widest">
                  What Sandcastle Holdings Delivers:
                </p>
                <ul className="space-y-2.5 text-xs md:text-sm font-mono text-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Bespoke Engineering: Drupal, Moodle (LMS / e-learning), WordPress, and Symfony / PHP 8 systems</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>DevOps & Infrastructure: 24/7 monitoring, security updates, disaster recovery</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>Asset Custody: Stewardship of domains, SSL, access governance, and vendor accounts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>High-Speed Managed Hosting and deterministic, production-tested AI pipelines</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border/40 flex flex-wrap items-center gap-4">
              <a
                href="mailto:alex.seif@gmail.com?subject=Sandcastle%20Holdings%20B2B%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary/15 text-primary border border-primary/40 hover:bg-primary/25 transition-all font-mono text-xs tracking-wider uppercase px-5 py-3 rounded-sm shadow-sm"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request B2B Consultation</span>
              </a>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-background/80 text-foreground hover:text-primary hover:border-primary/40 border border-border/60 transition-all font-mono text-xs tracking-wider uppercase px-5 py-3 rounded-sm"
              >
                <span>Explore Services & SLAs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
};
