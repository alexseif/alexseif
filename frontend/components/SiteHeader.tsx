"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { openBrevo } from "@/components/home/utils";
import { ChristmasToggle } from "@/components/christmas/ChristmasToggle";
import { HeaderFairyLights } from "@/components/christmas/HeaderFairyLights";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/private-ai", label: "Private AI" },
  { href: "/case-studies", label: "Work" },
  { href: "/#open-source", label: "Open Source" },
  { href: "/resume", label: "CV" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="Alex Seif Home"
        >
          <span
            className="font-serif text-xl text-primary leading-none"
            style={{ fontFamily: "var(--font-arabic)" }}
            aria-hidden="true"
          >
            أ. س.
          </span>
          <span className="h-4 w-px bg-border/80" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="text-xs font-mono tracking-[0.2em] uppercase text-foreground group-hover:text-primary transition-colors">
              Alex Seif
            </span>
            <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-foreground/55 hidden sm:inline">
              Sandcastle Holdings
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== "/#services" &&
              item.href !== "/#open-source" &&
              pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-mono tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-foreground/75 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ChristmasToggle />
          <button
            type="button"
            onClick={(e) =>
              openBrevo(
                e,
                "mailto:alex.seif@gmail.com?subject=Start%20a%20Conversation"
              )
            }
            className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-[11px] tracking-[0.14em] uppercase px-4 py-2 rounded-sm cursor-pointer"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ChristmasToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center h-9 w-9 border border-border/70 rounded-sm text-foreground hover:text-primary hover:border-primary/50 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <HeaderFairyLights />

      {mobileOpen && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md px-6 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-mono tracking-[0.18em] uppercase text-foreground/85 hover:text-primary transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-border/50">
              <button
                type="button"
                onClick={(e) => {
                  setMobileOpen(false);
                  openBrevo(
                    e,
                    "mailto:alex.seif@gmail.com?subject=Start%20a%20Conversation"
                  );
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs tracking-[0.14em] uppercase px-4 py-3 rounded-sm cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
