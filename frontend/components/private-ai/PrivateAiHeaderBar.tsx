import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

interface PrivateAiHeaderBarProps {
  verticalLabel?: string;
}

export function PrivateAiHeaderBar({
  verticalLabel,
}: PrivateAiHeaderBarProps) {
  return (
    <div className="space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center justify-between gap-4"
      >
        {verticalLabel ? (
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-foreground/65">
            <Link
              href="/private-ai"
              className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors group"
            >
              <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Private AI</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-foreground/35" aria-hidden="true" />
            <span className="text-primary">{verticalLabel}</span>
          </div>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground/75 hover:text-primary font-mono text-xs uppercase tracking-widest transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        )}
      </nav>

      <div dir="ltr" className="inline-flex items-center gap-4">
        {verticalLabel ? (
          <Link
            href="/private-ai"
            className="inline-block focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-md"
            aria-label="Sandcastle Private AI Overview"
          >
            <img
              src="/sandcastle-private-ai-stacked.svg"
              alt="Sandcastle Private AI"
              width={188}
              height={48}
              className="h-12 w-auto block"
            />
          </Link>
        ) : (
          <img
            src="/sandcastle-private-ai-stacked.svg"
            alt="Sandcastle Private AI"
            width={188}
            height={48}
            className="h-12 w-auto block"
          />
        )}
      </div>
    </div>
  );
}
