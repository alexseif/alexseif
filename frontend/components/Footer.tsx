import React from "react";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border/50 bg-background/80">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4" title="إسكندر سيف">
            <div className="flex items-center gap-3">
              <p
                className="font-serif text-2xl text-primary leading-none"
                style={{ fontFamily: "var(--font-arabic)" }}
              >
                أ. س.
              </p>
              <span className="h-4 w-px bg-border/80" aria-hidden="true" />
              <p className="text-foreground text-xs font-mono tracking-[0.2em] uppercase">
                Alex Seif
              </p>
            </div>
            <p className="text-sm text-foreground/70 leading-relaxed max-w-sm">
              Software Architect, Technical Partner, and Founder of Sandcastle
              Holdings LLC. Fast websites, custom platforms, and private AI
              built for what comes next.
            </p>
            <p className="text-[11px] font-mono text-foreground/50">
              Sandcastle Holdings LLC | CR #62661 | Tax ID: 783-874-197
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs font-mono">
            <div className="space-y-3">
              <p className="text-primary tracking-[0.2em] uppercase text-[10px]">
                Navigation
              </p>
              <ul className="space-y-2.5 text-foreground/75">
                <li>
                  <Link href="/private-ai" className="hover:text-primary transition-colors">
                    Private AI
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-primary transition-colors">
                    Services & Pathways
                  </Link>
                </li>
                <li>
                  <Link href="/technical-partner" className="hover:text-primary transition-colors">
                    Technical Partner
                  </Link>
                </li>
                <li>
                  <Link href="/ngo-technical-partner" className="hover:text-primary transition-colors">
                    NGO & Practitioners
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="hover:text-primary transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="hover:text-primary transition-colors">
                    Curriculum Vitae
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-primary tracking-[0.2em] uppercase text-[10px]">
                Direct & Code
              </p>
              <ul className="space-y-2.5 text-foreground/75">
                <li>
                  <a
                    href="mailto:alex.seif@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    alex.seif@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/201004006332"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    WhatsApp Direct
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/sandcastle-holdings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    GitHub / Sandcastle
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/alexseif"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    GitHub / Alex Seif
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/alexseif"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <Image
              src="/Alexandria-Lighthouse.webp"
              alt="Alexandria Lighthouse"
              title="Alexandria Lighthouse"
              width={88}
              height={138}
              className="h-auto w-20 grayscale hover:grayscale-0 opacity-65 hover:opacity-100 transition-all duration-500 rounded-[10px]"
            />
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-mono text-foreground/55">
          <div className="flex items-center gap-5">
            <span title="Egypt">EG</span>
            <span title="United Arab Emirates">UAE</span>
            <span title="Kingdom of Saudi Arabia">KSA</span>
            <span title="Greece">GR</span>
            <span title="Spain">ES</span>
            <span title="Kuwait">KW</span>
            <span title="United Kingdom">UK</span>
          </div>
          <p>© MMXXVI Alex Seif · Sandcastle Holdings</p>
        </div>
      </div>
    </footer>
  );
}
