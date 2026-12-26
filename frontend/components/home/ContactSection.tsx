import React from "react";
import { Mail, MessageSquare, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrevoButton } from "./BrevoButton";
import { Reveal } from "@/components/motion/MotionPrimitives";

const INQUIRY_TOPICS = [
  {
    label: "Private AI for Your Team",
    subject: "Private%20AI%20for%20My%20Team",
    note: "Turn your past projects, reports, and files into a private AI assistant your staff can trust",
  },
  {
    label: "Websites & Custom Systems",
    subject: "Website%20or%20Custom%20System%20Inquiry",
    note: "Fast websites, booking engines, and custom platforms built to last",
  },
  {
    label: "Ongoing Technical Partner",
    subject: "Ongoing%20Technical%20Partner%20Inquiry",
    note: "One reliable person looking after your site, bookings, payments, and newsletters every month",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 bg-background/60"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="border border-primary/40 bg-card/85 rounded-sm p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
                Let&apos;s Talk
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground leading-tight">
                Tell me what you need. I will give you an honest plan.
              </h2>
            </div>

            <p className="text-sm md:text-base text-foreground/75 leading-relaxed max-w-xl">
              Skip the long contact forms. Send a quick message about your site,
              idea, or problem, and it comes straight to Alex Seif.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="mailto:alex.seif@gmail.com?subject=Project%20or%20Technical%20Partner%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
              >
                <Mail className="h-4 w-4" />
                <span>alex.seif@gmail.com</span>
              </a>

              <a
                href="https://wa.me/201004006332"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-border/80 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                <span>WhatsApp Direct</span>
              </a>

              <BrevoButton
                className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary transition-colors font-mono text-xs uppercase tracking-[0.14em] px-2 py-2 cursor-pointer"
                ariaLabel="Open live chat or email"
                title="Open live chat"
                fallbackHref="mailto:alex.seif@gmail.com?subject=Quick%20Chat%20Inquiry"
              >
                <span>Quick Chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </BrevoButton>
            </div>

            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-foreground/60">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>
                Direct, confidential, and completely free of sales pressure.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-border/50 pt-8 lg:pt-0 lg:pl-8">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
              Quick Email Starters
            </p>
            <div className="space-y-3">
              {INQUIRY_TOPICS.map((topic) => (
                <a
                  key={topic.label}
                  href={`mailto:alex.seif@gmail.com?subject=${topic.subject}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-4 border border-border/60 bg-background/70 hover:border-primary/50 rounded-sm transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">
                      {topic.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-foreground/45 group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-foreground/65 leading-relaxed">
                    {topic.note}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
