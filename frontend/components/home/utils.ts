import React from "react";

export const openBrevo = (
  e?: React.MouseEvent,
  fallbackHref: string = "mailto:alex.seif@gmail.com?subject=Technical%20Architecture%20Inquiry"
) => {
  e?.preventDefault();
  if (typeof window !== "undefined") {
    const brevo = (window as unknown as { BrevoConversations?: (...args: unknown[]) => void })
      .BrevoConversations;
    if (typeof brevo === "function") {
      brevo("openChat", true);
      return false;
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      return false;
    }
    window.location.href = fallbackHref;
  }
  return false;
};
