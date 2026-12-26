import React from "react";
import Link from "next/link";
import { EntityLogo } from "@/components/EntityLogo";
import { Reveal } from "@/components/motion/MotionPrimitives";

export interface TrustLogoItem {
  name: string;
  logo: string;
  href?: string;
  external?: boolean;
}

export function ClientLogosSection({
  trustLogos = [],
}: {
  trustLogos?: TrustLogoItem[];
}) {
  if (trustLogos.length === 0) return null;

  return (
    <section
      aria-label="Recent clients"
      className="py-20 md:py-28 px-6 border-b border-border/50 bg-card/15"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <Reveal className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
            Some of my recent clients
          </h2>
        </Reveal>

        <Reveal className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {trustLogos.map((item) => {
            const card = (
              <div
                title={item.name}
                className="group flex flex-col items-center justify-center gap-3.5 p-5 sm:p-6 border border-border/60 bg-background/75 rounded-sm hover:border-primary/45 transition-colors h-full"
              >
                <EntityLogo
                  src={item.logo}
                  alt={item.name}
                  size="xl"
                  muted
                  className="border-transparent"
                />
                <span className="text-xs font-sans text-foreground/65 group-hover:text-foreground/95 text-center line-clamp-1 transition-colors">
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
                  {card}
                </a>
              );
            }

            if (item.href) {
              return (
                <Link key={item.logo} href={item.href}>
                  {card}
                </Link>
              );
            }

            return <div key={item.logo}>{card}</div>;
          })}
        </Reveal>
      </div>
    </section>
  );
}
