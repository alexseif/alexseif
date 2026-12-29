import { ChevronDown } from "lucide-react";

export interface PrivateAiFaqItem {
  question: string;
  answer: string;
}

interface PrivateAiFaqSectionProps {
  eyebrow: string;
  heading: string;
  items: PrivateAiFaqItem[];
  id?: string;
}

export function PrivateAiFaqSection({
  eyebrow,
  heading,
  items,
  id = "faq",
}: PrivateAiFaqSectionProps) {
  return (
    <section id={id} className="space-y-10 scroll-mt-24">
      <div className="space-y-3 max-w-2xl">
        <p className="text-primary text-xs font-mono tracking-[0.26em] uppercase">
          {eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-sans font-light tracking-tight text-foreground">
          {heading}
        </h2>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="group border border-border/70 bg-card/65 hover:border-primary/45 transition-colors rounded-sm"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left list-none [&::-webkit-details-marker]:hidden select-none">
              <span className="text-base md:text-lg font-sans font-normal text-foreground group-hover:text-primary transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-primary/80 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-6 pb-6 pt-3 border-t border-border/45 text-sm md:text-base text-foreground/75 leading-relaxed">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
