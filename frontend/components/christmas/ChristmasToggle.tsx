"use client";

import React from "react";
import { Snowflake } from "lucide-react";
import { useChristmas } from "./ChristmasProvider";

export function ChristmasToggle() {
  const { enabled, mounted, isSuppressed, toggle } = useChristmas();

  if (!mounted || isSuppressed) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Disable festive holiday theme" : "Enable festive holiday theme"}
      title={enabled ? "Festive mode: On (click to disable)" : "Festive mode: Off (click to enable)"}
      className={`inline-flex items-center justify-center h-8 w-8 rounded-sm border transition-colors cursor-pointer ${
        enabled
          ? "border-primary/60 bg-primary/10 text-primary hover:bg-primary/20"
          : "border-border/70 bg-transparent text-foreground/55 hover:text-primary hover:border-primary/40"
      }`}
    >
      <Snowflake className="h-3.5 w-3.5" />
    </button>
  );
}
