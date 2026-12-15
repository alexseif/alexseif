import React from "react";
import Link from "next/link";
import { Building2, Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Honest Diagnosis",
    description:
      "We start by mapping the actual operational bottleneck, data privacy boundary, or legacy constraint. If another tool or team fits better, I tell you upfront.",
  },
  {
    step: "02",
    title: "Architecture & Build",
    description:
      "Clean schemas, documented boundaries, and production code built to survive real traffic without bloated plugin stacks or opaque vendor lock-in.",
  },
  {
    step: "03",
    title: "Long-Term Custody",
    description:
      "Smooth handover to your internal team or ongoing technical stewardship through Sandcastle Holdings: monitoring, security patching, backups, and steady iteration.",
  },
];

export function HowWeWorkSection() {
  return (
    <section
      id="ways-to-work"
      className="py-24 md:py-32 px-6 border-b border-border/50 bg-card/10"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* How We Work */}
        <div className="space-y-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
                04 // How We Work
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Calm process. Direct accountability.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                No account managers translating requirements into guesswork. One
                principal architect stays accountable from scoping to live
                operations.
              </p>
            </div>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/60 border border-border/60"
          >
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step} className="bg-background p-8 space-y-4">
                <span className="text-xs font-mono tracking-[0.25em] text-primary">
                  STEP {item.step}
                </span>
                <h3 className="text-xl font-sans font-light text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Two Ways to Engage */}
        <div className="space-y-8">
          <Reveal className="space-y-2">
            <p className="text-primary text-xs font-mono tracking-[0.3em] uppercase">
              Engagement Models
            </p>
            <h3 className="text-2xl md:text-3xl font-sans font-light text-foreground">
              Two clear ways to work together.
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Pathway 1: Sandcastle Holdings B2B */}
            <div className="p-8 border border-primary/45 bg-card/85 rounded-sm flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Corporate B2B & Retainers
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/55">
                    CR #62661
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl md:text-2xl font-sans font-light text-foreground">
                    Contract via Sandcastle Holdings LLC
                  </h4>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    For consulting firms, NGOs, educational institutions,
                    European agencies, and independent practices needing private
                    AI setups, Drupal / Moodle / WordPress / Symfony builds, or
                    reliable monthly technical partnership.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-foreground/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Private AI trained on your own archives for rapid EOI
                      drafting and fast staff onboarding on EU servers
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Drupal, Moodle (LMS / e-learning), WordPress, and Symfony
                      / PHP 8 builds on Linux, Nginx, and Cloudflare
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Monthly technical retainers, booking & Stripe/Brevo
                      workflows, backups, and vendor oversight
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/40">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>Discuss a B2B Scope</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>Service Details</span>
                </Link>
              </div>
            </div>

            {/* Pathway 2: Direct Hire */}
            <div className="p-8 border border-border/70 bg-card/65 rounded-sm flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Direct Hire & Embedded Lead
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/55">
                    Remote or EU / NL
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl md:text-2xl font-sans font-light text-foreground">
                    Principal Architect or Fractional CTO
                  </h4>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    For engineering leaders and scale-ups seeking a hands-on
                    Software Architect to anchor system design, modernize legacy
                    stacks, and mentor engineers.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-foreground/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Architecture ownership across PHP 8, Symfony, Drupal,
                      Moodle LMS, WordPress, TypeScript, Python, and SQL
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Decoupling high-traffic monoliths without service
                      interruption
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      Available for remote roles or relocation to the
                      Netherlands / EU
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/40">
                <a
                  href="mailto:alex.seif@gmail.com?subject=Software%20Architect%20Role%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-primary/45 bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>Discuss a Role</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>View Full CV</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
