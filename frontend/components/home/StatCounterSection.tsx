import React from "react";
import {
  CountUpValue,
  Hairline,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface Stat {
  count: string;
  label: string;
  subtext: string;
}

const stats: Stat[] = [
  {
    count: "3",
    label: "Governments & Nations",
    subtext: "Digital web systems serving citizens directly.",
  },
  {
    count: "20+ Years",
    label: "Production Engineering",
    subtext: "Hands-on delivery across enterprise web and decoupled architectures.",
  },
  {
    count: "40M+",
    label: "Citizens Served Nationwide",
    subtext: "Public sector infrastructure engineered for peak transactional stability.",
  },
  {
    count: "33%",
    label: "National Air Travel",
    subtext: "Solely engineered payment engine processing a third of domestic ticketing.",
  },
  {
    count: "15,800+",
    label: "B2B Products Indexed",
    subtext: "High-volume marketplaces sorted with fast, simple filters.",
  },
  {
    count: "10+ Yrs",
    label: "Continuity",
    subtext: "Proud of my multi-year relationships taking custody of digital platforms and keeping them running smoothly.",
  },
];

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="group flex flex-col space-y-5">
      <div className="flex items-center gap-6">
        <CountUpValue
          value={stat.count}
          className="text-6xl md:text-7xl font-sans font-light text-foreground tracking-tighter"
          style={{ textShadow: "0 4px 24px hsl(var(--primary) / 0.15)" }}
        />
        <Hairline
          origin="left"
          delay={0.15}
          className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent group-hover:from-primary transition-colors duration-500"
        />
      </div>

      <div className="space-y-2 border-l border-primary/20 pl-4 group-hover:border-primary/50 transition-colors duration-500">
        <h3 className="text-lg md:text-xl font-sans text-primary tracking-wide">
          {stat.label}
        </h3>
        <p className="text-[11px] md:text-xs text-foreground font-mono tracking-[0.15em] uppercase leading-relaxed">
          {stat.subtext}
        </p>
      </div>
    </div>
  );
}

export function StatCounterSection() {
  return (
    <section className="py-20 px-6 relative border-t border-border/30 bg-background/30 overflow-hidden">
      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-16 md:space-y-24">
          <Reveal className="text-center space-y-4">
            <p className="text-primary text-xs tracking-[0.4em] uppercase font-mono">// Scale & Impact</p>
            <h3 className="text-foreground text-2xl tracking-[0.2em] font-sans font-light uppercase">
              Executed globally; <br /> Realised by precision;
            </h3>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.09}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 lg:gap-y-20"
          >
            {stats.map((stat, index) => (
              <StaggerItem key={index}>
                <StatCard stat={stat} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
