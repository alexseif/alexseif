"use client";

import React from "react";
import { openBrevo } from "./utils";

interface BrevoButtonProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  title?: string;
  fallbackHref?: string;
}

export function BrevoButton({
  children,
  className,
  ariaLabel,
  title,
  fallbackHref,
}: BrevoButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => openBrevo(e, fallbackHref)}
      className={className}
      aria-label={ariaLabel}
      title={title}
    >
      {children}
    </button>
  );
}
