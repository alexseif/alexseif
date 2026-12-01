"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function BlueprintBackdrop() {
  const pathname = usePathname();

  if (pathname?.startsWith("/resume")) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none print:hidden blueprint-backdrop"
    />
  );
}
