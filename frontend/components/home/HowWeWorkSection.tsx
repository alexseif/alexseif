import React from "react";
import Link from "next/link";
import { Building2, Briefcase, ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Honest Conversation",
    description:
      "We start with a clear look at what you are trying to build or fix. If a simpler tool or a different approach fits better, I will tell you upfront.",
  },
  {
    step: "02",
    title: "Clean Build",
    description:
      "Fast, solid systems built cleanly from the start so your team is not stuck with fragile plugins or surprise monthly lock-in.",
  },
  {
    step: "03",
    title: "Long-Term Support",
    description:
      "A smooth handover to your staff or ongoing monthly care through Sandcastle Holdings: updates, backups, security, and steady improvements.",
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
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                How We Work
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
                Calm process. Direct accountability.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                No account managers in the middle. You speak directly with the
                person designing, building, and maintaining your system.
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
            <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
              Ways to Engage
            </p>
            <h3 className="text-2xl md:text-3xl font-sans font-light text-foreground">
              Two simple ways to work together.
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Pathway 1: Sandcastle Holdings B2B */}
            <div className="p-8 border border-primary/45 bg-card/85 rounded-sm flex flex-col justify-between space-y-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Projects & Retainers
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/55">
                    Sandcastle Holdings LLC
                  </span>
                </div>

                <h4 className="text-xl md:text-2xl font-sans font-light text-foreground">
                  Fixed-Scope Builds or Monthly Partnership
                </h4>
                <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                  For businesses, law firms, NGOs, and independent practices
                  that want a fixed-scope project or a dependable monthly
                  technical retainer with clear corporate invoicing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/40">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/technical-partner"
                  className="inline-flex items-center gap-2 border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-5 py-3 rounded-sm"
                >
                  <span>Monthly Partnership</span>
                </Link>
              </div>
            </div>

            {/* Pathway 2: Direct Hire */}
            <div className="p-8 border border-border/70 bg-card/65 rounded-sm flex flex-col justify-between space-y-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-border/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-primary">
                      Direct Hire & Advisory
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-foreground/55">
                    Remote or EU / NL
                  </span>
                </div>

                <h4 className="text-xl md:text-2xl font-sans font-light text-foreground">
                  Principal Architect or Fractional CTO
                </h4>
                <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                  For engineering teams and growing companies looking for a
                  hands-on senior architect to lead system design, modernize
                  older platforms, or join full-time remotely or in the EU.
                </p>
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
