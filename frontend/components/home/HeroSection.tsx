"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MessageSquare, ArrowRight } from "lucide-react";
import { BrevoButton } from "./BrevoButton";
import {
  ARCHITECTURAL_EASE,
  Hairline,
} from "@/components/motion/MotionPrimitives";

export const HeroSection = () => {
  return (
    <header className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-28 pb-16">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: ARCHITECTURAL_EASE }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      </motion.div>

      <div className="text-center space-y-8 max-w-4xl relative z-10">
        {/* Arabic Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.05, ease: ARCHITECTURAL_EASE }}
          className="space-y-3"
        >
          <p
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-tight"
            style={{
              fontFamily: "var(--font-arabic)",
              fontWeight: 700,
              textShadow: "0 0 8px rgba(184, 134, 11, 0.35)",
            }}
            dir="rtl"
          >
            أهلاً و سهلاً
          </p>
          <p className="text-foreground tracking-[0.4em] uppercase font-sans text-xs">
            Welcome
          </p>
        </motion.div>

        {/* Name & Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: ARCHITECTURAL_EASE }}
          className="space-y-4 pt-2"
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <Hairline
              origin="right"
              onScroll={false}
              delay={0.28}
              duration={0.8}
              className="h-px w-12 bg-primary/50"
            />
            <h1 className="text-foreground text-3xl md:text-4xl tracking-[0.2em] font-sans font-light uppercase">
              ALEX SEIF
            </h1>
            <Hairline
              origin="left"
              onScroll={false}
              delay={0.28}
              duration={0.8}
              className="h-px w-12 bg-primary/50"
            />
          </div>
          <p className="text-foreground text-xs md:text-sm tracking-[0.2em] uppercase text-center font-mono">
            Software Architect | Full-Stack Developer (20+ Years Web Engineering)
          </p>
        </motion.div>

        {/* Headline & Grounded Subhead */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: ARCHITECTURAL_EASE }}
          className="space-y-4 pt-2 pb-2 max-w-2xl mx-auto"
        >
          <h2 className="text-foreground text-2xl md:text-3xl font-sans font-light tracking-wide text-center">
            Software Architecture Built to Endure
          </h2>
          <p className="text-foreground text-sm md:text-base leading-relaxed font-mono text-center">
            20+ years of web development across PHP, MySQL, Symfony, Drupal, WordPress, and DevOps. Hands-on system custody and long-term stewardship, serving solopreneurs, government-grade institutions, and modern tech ventures.
          </p>
        </motion.div>

        {/* Dual Primary Call-to-Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <a
            href="#ways-to-work"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary/15 text-primary hover:bg-primary/25 hover:-translate-y-0.5 border border-primary/40 transition-all duration-300 font-mono text-xs tracking-wider uppercase px-6 py-3 rounded-sm shadow-sm group"
          >
            <span>Ways to Work Together</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <Link
            href="/case-studies"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-card/70 text-foreground hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 border border-border/60 transition-all duration-300 font-mono text-xs tracking-wider uppercase px-6 py-3 rounded-sm"
          >
            <span>View Case Studies</span>
          </Link>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: ARCHITECTURAL_EASE }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2"
        >
          <BrevoButton
            className="group flex items-center gap-2 text-foreground hover:text-primary transition-colors cursor-pointer"
            ariaLabel="Let's Talk"
            title="Let's Talk"
          >
            <div className="h-7 w-7 rounded-full border border-border group-hover:border-primary/50 flex items-center justify-center transition-colors">
              <MessageSquare className="h-3 w-3" />
            </div>
            <span className="text-xs font-mono tracking-[0.2em] uppercase">
              Let's Talk
            </span>
          </BrevoButton>

          <a
            href="mailto:alex.seif@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label="Contact Alex Seif via Email"
            title="Email Alex Seif"
          >
            <div className="h-7 w-7 rounded-full border border-border group-hover:border-primary/50 flex items-center justify-center transition-colors">
              <Mail className="h-3 w-3" />
            </div>
            <span className="text-xs font-mono tracking-[0.2em] uppercase">
              Email
            </span>
          </a>

          <a
            href="https://wa.me/201004006332"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label="Contact Alex Seif via WhatsApp"
            title="WhatsApp Alex Seif"
          >
            <div className="h-7 w-7 rounded-full border border-border group-hover:border-primary/50 flex items-center justify-center transition-colors">
              <MessageSquare className="h-3 w-3" />
            </div>
            <span className="text-xs font-mono tracking-[0.2em] uppercase">
              WhatsApp
            </span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65, ease: ARCHITECTURAL_EASE }}
          className="pt-10 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-foreground tracking-[0.3em] uppercase font-mono">
            Scroll
          </span>
          <div className="w-px h-12 bg-border/40 relative overflow-hidden">
            <motion.div
              aria-hidden="true"
              className="w-full h-1/2 bg-gradient-to-b from-transparent via-primary to-primary/40"
              animate={{ y: ["-100%", "200%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.3,
              }}
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
};
