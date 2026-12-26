import React from "react";
import { cn } from "@/lib/utils";

const LIGHT_PLATE_FILES = ["nsce.png", "packingrep.svg", "wordpressoptimize.svg"];

function needsLightPlate(src: string): boolean {
  const lower = src.toLowerCase();
  return LIGHT_PLATE_FILES.some((file) => lower.endsWith(`/${file}`) || lower === file);
}

interface EntityLogoProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  muted?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<"sm" | "md" | "lg" | "xl", { frame: string; img: string }> = {
  sm: {
    frame: "h-10 w-16 px-2 py-1.5",
    img: "max-h-7 max-w-full",
  },
  md: {
    frame: "h-12 w-24 px-2.5 py-2",
    img: "max-h-8 max-w-full",
  },
  lg: {
    frame: "h-16 w-32 px-3 py-2.5",
    img: "max-h-11 max-w-full",
  },
  xl: {
    frame: "h-20 w-40 px-4 py-3",
    img: "max-h-14 max-w-full",
  },
};

export function EntityLogo({
  src,
  alt,
  size = "md",
  muted = false,
  className,
}: EntityLogoProps) {
  if (!src) return null;

  const lightPlate = needsLightPlate(src);
  const dims = SIZE_CLASSES[size];

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center shrink-0 rounded-sm border transition-all duration-300 overflow-hidden",
        lightPlate
          ? "bg-foreground/95 border-border/80"
          : "bg-card/80 border-border/70",
        dims.frame,
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          "object-contain w-auto h-auto transition-all duration-300",
          dims.img,
          muted &&
            "opacity-80 grayscale-[45%] group-hover:opacity-100 group-hover:grayscale-0"
        )}
      />
    </span>
  );
}
