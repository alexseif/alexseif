import React from "react";
import { GitBranch, ArrowUpRight, Code2 } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const OPEN_SOURCE_REPOS = [
  {
    name: "oh-my-agy",
    repoUrl: "https://github.com/sandcastle-holdings/oh-my-agy",
    badge: "CLI / Agentic Tooling",
    description:
      "Native Google Antigravity plugin operating in Tab-Only Mode. Sets dynamic OSC 0 terminal titles from local SQLite session summaries with zero viewport interference and zero token overhead.",
    tags: ["POSIX Bash", "SQLite", "MIT License"],
  },
  {
    name: "sandcastles-performance-pack",
    repoUrl: "https://github.com/sandcastle-holdings/sandcastles-performance-pack",
    badge: "WordPress Performance",
    description:
      "Open-source WordPress stack enforcer that audits and provisions a 6-layer performance and hardening setup: Cache Enabler, Redis Object Cache, Cloudflare, Turnstile, comment removal, and XML-RPC hardening.",
    tags: ["WordPress", "Redis / Cloudflare", "GPLv2"],
  },
  {
    name: "sandcastles-schema-faq",
    repoUrl: "https://github.com/sandcastle-holdings/sandcastles-schema-faq",
    badge: "Gutenberg · SEO & GEO",
    description:
      "Featherweight Gutenberg FAQ accordion block with zero jQuery, full WAI-ARIA keyboard accessibility, and automated server-side FAQPage JSON-LD schema generation for search and AI retrieval.",
    tags: ["Gutenberg Block", "JSON-LD", "GPLv2"],
  },
  {
    name: "sandcastles-skills",
    repoUrl: "https://github.com/sandcastle-holdings/sandcastles-skills",
    badge: "Engineering Standards",
    description:
      "Version-controlled skills, stack governance rules (PHP, Node/TypeScript, Python, Go), and subagent runbooks enforcing empirical verification and scope discipline.",
    tags: ["Skills & Rules", "PHP / TS / Python", "Open Source"],
  },
];

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="py-24 md:py-28 px-6 border-b border-border/50 bg-background/50"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-[0.3em] uppercase">
              <Code2 className="h-3.5 w-3.5" />
              <span>03 // Open Source · Sandcastle Holdings</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
              Public code you can inspect before we speak.
            </h2>
            <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
              We publish the performance, structured-data, and workflow tools we
              rely on in production under Sandcastle Holdings on GitHub.
            </p>
          </div>

          <a
            href="https://github.com/sandcastle-holdings"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 rounded-sm w-fit"
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>github.com/sandcastle-holdings</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {OPEN_SOURCE_REPOS.map((repo) => (
            <StaggerItem key={repo.name} className="flex">
              <a
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full p-7 border border-border/70 bg-card/65 hover:border-primary/50 hover:bg-card/90 rounded-sm flex flex-col justify-between space-y-5 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                      {repo.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-foreground/45 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-lg font-mono text-foreground group-hover:text-primary transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/40">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-background border border-border/60 text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
