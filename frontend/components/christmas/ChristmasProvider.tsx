"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "alexseif-christmas-vibes";

interface ChristmasContextValue {
  enabled: boolean;
  mounted: boolean;
  isSuppressed: boolean;
  isActive: boolean;
  toggle: () => void;
}

const ChristmasContext = createContext<ChristmasContextValue>({
  enabled: false,
  mounted: false,
  isSuppressed: false,
  isActive: false,
  toggle: () => {},
});

function isWithinHolidayWindow(date: Date): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return (month === 11 && day >= 15) || (month === 0 && day <= 7);
}

export function ChristmasProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const isSuppressed = Boolean(pathname?.startsWith("/resume"));

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryOverride = params.get("christmas");

    if (queryOverride === "1" || queryOverride === "true") {
      setEnabled(true);
      setMounted(true);
      return;
    }

    if (queryOverride === "0" || queryOverride === "false") {
      setEnabled(false);
      setMounted(true);
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "on") {
        setEnabled(true);
      } else if (saved === "off") {
        setEnabled(false);
      } else {
        setEnabled(isWithinHolidayWindow(new Date()));
      }
    } catch {
      setEnabled(isWithinHolidayWindow(new Date()));
    }

    setMounted(true);
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage write errors in restricted browsing modes
      }
      return next;
    });
  }, []);

  const isActive = mounted && enabled && !isSuppressed;

  return (
    <ChristmasContext.Provider
      value={{ enabled, mounted, isSuppressed, isActive, toggle }}
    >
      {children}
    </ChristmasContext.Provider>
  );
}

export function useChristmas() {
  return useContext(ChristmasContext);
}
