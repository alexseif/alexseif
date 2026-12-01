import React from "react";
import Link from "next/link";
import { Terminal, Landmark, Cpu, ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const SpecializedOfferingsSection = () => {
  return (
    <section className="py-16 px-6 relative bg-card/10 border-t border-border/30">
      <div className="max-w-6xl mx-auto space-y-8">
        <Reveal className="text-center space-y-3">
          <p className="text-primary text-xs tracking-[0.4em] uppercase font-mono">
            // Specialized Engagements
          </p>
          <h2 className="text-foreground text-2xl md:text-3xl tracking-[0.2em] font-sans font-light uppercase">
            Architectural Consulting & Governance
          </h2>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.11}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Card 1: Requirements Elicitation */}
          <StaggerItem className="flex">
            <div className="w-full p-8 md:p-10 border border-border/50 bg-background/75 backdrop-blur-[2px] rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(184,134,11,0.08)] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    Diagnostic Sprint
                  </span>
                </div>
                <h3 className="text-foreground text-xl md:text-2xl font-sans font-light tracking-wide">
                  Requirements Elicitation & Architecture Consultation
                </h3>
                <p className="text-foreground text-sm md:text-base font-mono leading-relaxed">
                  Eliminate costly architectural guesswork upfront. A focused sprint establishing decoupled system boundaries, data schemas, and build-ready blueprints before development begins.
                </p>
              </div>

              <div>
                <Link
                  href="/requirements-elicitation"
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm group"
                >
                  Explore Consultation
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: NGO Technical Partner */}
          <StaggerItem className="flex">
            <div className="w-full p-8 md:p-10 border border-border/50 bg-background/75 backdrop-blur-[2px] rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(184,134,11,0.08)] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Landmark className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    Institutional Governance
                  </span>
                </div>
                <h3 className="text-foreground text-xl md:text-2xl font-sans font-light tracking-wide">
                  NGO Technical Partner & Civic Platforms
                </h3>
                <p className="text-foreground text-sm md:text-base font-mono leading-relaxed">
                  Hands-on architectural ownership for donor transparency portals and civic systems. Ensuring multilingual data sovereignty, UN/EU/GIZ compliance, and independent vendor oversight.
                </p>
              </div>

              <div>
                <Link
                  href="/ngo-technical-partner"
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm group"
                >
                  Explore Partnership
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: Enterprise AI Architecture */}
          <StaggerItem className="flex">
            <div className="w-full p-8 md:p-10 border border-border/50 bg-background/75 backdrop-blur-[2px] rounded-sm flex flex-col justify-between space-y-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(184,134,11,0.08)] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-primary" />
                  <span className="text-primary text-xs font-mono tracking-widest uppercase">
                    Autonomous Systems
                  </span>
                </div>
                <h3 className="text-foreground text-xl md:text-2xl font-sans font-light tracking-wide">
                  Enterprise AI Architecture & Agentic Systems
                </h3>
                <p className="text-foreground text-sm md:text-base font-mono leading-relaxed">
                  Grounded RAG pipelines, data-sovereign knowledge bases, and deterministic multi-agent automations engineered to survive hostile enterprise production constraints.
                </p>
              </div>

              <div>
                <Link
                  href="/ai-systems"
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/40 hover:bg-primary/20 transition-all font-mono text-xs tracking-widest uppercase px-6 py-3.5 rounded-sm shadow-sm group"
                >
                  Explore AI Systems
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
};
