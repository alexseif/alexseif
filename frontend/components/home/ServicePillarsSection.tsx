import React from "react";
import Link from "next/link";
import { Database, Layers, ShieldCheck, ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const HELP_BLOCKS = [
  {
    icon: Database,
    title: "Private AI for Your Team",
    copy: "Turn your company's past projects, reports, and files into a private AI assistant your staff can trust. Every answer points back to the exact source file, and nothing leaves your private servers.",
    ctaLabel: "Explore Private AI",
    ctaHref: "/private-ai",
  },
  {
    icon: Layers,
    title: "Websites & Custom Systems",
    copy: "Fast websites, booking engines, and custom platforms built to last. Clean design on the front, solid engineering underneath, and simple for your team to run.",
    ctaLabel: "See Services",
    ctaHref: "/services",
  },
  {
    icon: ShieldCheck,
    title: "Ongoing Technical Partner",
    copy: "One reliable person looking after your website, online bookings, payments, and newsletters every month. No agencies, no chasing freelancers, no broken updates.",
    ctaLabel: "How Partnership Works",
    ctaHref: "/technical-partner",
  },
];

export function ServicePillarsSection() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 border-b border-border/50 bg-background/40"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <Reveal className="space-y-3 max-w-2xl">
          <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
            How I Help
          </p>
          <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
            Clear work, built to last.
          </h2>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
        >
          {HELP_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <StaggerItem key={block.title} className="flex">
                <article className="w-full p-8 md:p-10 border border-border/70 bg-card/70 hover:border-primary/45 rounded-sm flex flex-col justify-between space-y-10 transition-all duration-300 hover:-translate-y-1">
                  <div className="space-y-5">
                    <div className="h-11 w-11 bg-primary/10 border border-primary/25 rounded-sm flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-2xl font-sans font-light text-foreground leading-snug">
                      {block.title}
                    </h3>
                    <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                      {block.copy}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-border/40">
                    <Link
                      href={block.ctaHref}
                      className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.14em] uppercase text-primary hover:text-foreground transition-colors group"
                    >
                      <span>{block.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
