import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechStackGrid } from "@/components/home/TechStackGrid";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const CaseStudiesSection = ({ eliteProjects }: { eliteProjects: any[] }) => {
  return (
    <section className="py-20 px-6 relative border-t border-border/30 bg-card/10">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          <Reveal className="space-y-6">
            <h2 className="text-foreground text-2xl md:text-3xl tracking-[0.2em] font-sans font-light uppercase">
              SELECTED WORK
            </h2>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {eliteProjects.map((project) => (
              <StaggerItem key={project.slug} className="h-full">
                <Link href={`/case-studies/${project.slug}`} className="block h-full">
                  <div className="group block border border-border bg-background/85 backdrop-blur-[2px] p-8 hover:bg-card/70 hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(184,134,11,0.08)] transition-all duration-300 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-primary text-xs font-mono border border-primary/30 px-2 py-1 rounded-sm bg-primary/5">
                            {project.year}
                          </span>
                          {project.industry && (
                            <span className="text-[11px] font-mono text-foreground tracking-wide uppercase">
                              // {project.industry}
                            </span>
                          )}
                        </div>
                        <ArrowRight className="h-4 w-4 text-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-foreground text-xl font-sans font-light tracking-wide group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-foreground text-sm leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>
                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="pt-6 mt-6 border-t border-border/50 flex flex-wrap gap-2">
                        {project.tech_stack.slice(0, 3).map((tech: string) => (
                          <span
                            key={tech}
                            className="text-[10px] text-foreground font-mono tracking-wider uppercase bg-card px-2 py-1 border border-border/50"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech_stack.length > 3 && (
                          <span className="text-[10px] text-foreground font-mono tracking-wider uppercase px-2 py-1">
                            +{project.tech_stack.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.12} className="flex justify-center pt-4">
            <Link href="/case-studies">
              <Button
                variant="outline"
                className="font-mono text-xs tracking-widest uppercase border-primary/30 text-foreground hover:bg-primary/10 hover:text-primary hover:-translate-y-0.5 transition-all duration-300 px-8 py-6 rounded-sm cursor-pointer"
              >
                Access Complete Vault
              </Button>
            </Link>
          </Reveal>

          {/* Core Architectural Stack & Production Technologies */}
          <div className="pt-12 border-t border-border/40 space-y-6">
            <Reveal className="space-y-1">
              <span className="text-primary text-xs font-mono tracking-widest uppercase">
                // PRODUCTION ARCHITECTURAL STACK
              </span>
              <h3 className="text-foreground text-lg md:text-xl font-sans font-light tracking-wide">
                Core Technologies & Production Systems
              </h3>
            </Reveal>
            <TechStackGrid />
          </div>
        </div>
      </div>
    </section>
  );
};
