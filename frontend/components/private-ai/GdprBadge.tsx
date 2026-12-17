import React from "react";

interface GdprBadgeProps {
  compact?: boolean;
  className?: string;
}

export function GdprBadge({ compact = false, className = "" }: GdprBadgeProps) {
  return (
    <div
      className={`inline-flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-primary/45 bg-card/85 backdrop-blur-[2px] rounded-sm ${
        compact ? "px-4 py-3" : "px-5 py-4"
      } ${className}`}
      role="region"
      aria-label="GDPR-Aligned Architecture, EU Data Residency, Zero Public Model Training"
    >
      <svg
        width={compact ? 42 : 52}
        height={compact ? 48 : 58}
        viewBox="0 0 56 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Outer architectural shield */}
        <path
          d="M28 3L51 11.5V30.5C51 45.2 41.2 56.1 28 61C14.8 56.1 5 45.2 5 30.5V11.5L28 3Z"
          fill="#050505"
          stroke="#B8860B"
          strokeWidth="1.5"
        />
        {/* Inner precision hairline shield */}
        <path
          d="M28 7.5L46.5 14.4V30.2C46.5 42.3 38.6 51.4 28 55.6C17.4 51.4 9.5 42.3 9.5 30.2V14.4L28 7.5Z"
          fill="#0A0A0A"
          stroke="#B8860B"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        {/* Architectural grid crosshairs */}
        <line
          x1="28"
          y1="10"
          x2="28"
          y2="16"
          stroke="#B8860B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line
          x1="13"
          y1="30"
          x2="18"
          y2="30"
          stroke="#B8860B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line
          x1="38"
          y1="30"
          x2="43"
          y2="30"
          stroke="#B8860B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* EU-inspired geometric dot ring */}
        <circle cx="28" cy="18.5" r="1.15" fill="#B8860B" />
        <circle cx="34.5" cy="20.6" r="1.15" fill="#B8860B" />
        <circle cx="38.5" cy="26" r="1.15" fill="#B8860B" />
        <circle cx="38.5" cy="33" r="1.15" fill="#B8860B" />
        <circle cx="34.5" cy="38.4" r="1.15" fill="#B8860B" />
        <circle cx="28" cy="40.5" r="1.15" fill="#B8860B" />
        <circle cx="21.5" cy="38.4" r="1.15" fill="#B8860B" />
        <circle cx="17.5" cy="33" r="1.15" fill="#B8860B" />
        <circle cx="17.5" cy="26" r="1.15" fill="#B8860B" />
        <circle cx="21.5" cy="20.6" r="1.15" fill="#B8860B" />
        {/* Center cryptographic lock */}
        <path
          d="M24.5 28.5V26.2C24.5 24.3 26.1 22.8 28 22.8C29.9 22.8 31.5 24.3 31.5 26.2V28.5"
          stroke="#E8E8E8"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
        <rect
          x="22.8"
          y="28.5"
          width="10.4"
          height="7.8"
          rx="1"
          fill="#B8860B"
          fillOpacity="0.18"
          stroke="#B8860B"
          strokeWidth="1.3"
        />
        <circle cx="28" cy="32.4" r="1.2" fill="#E8E8E8" />
        {/* Bottom sovereign bar */}
        <line
          x1="21"
          y1="47"
          x2="35"
          y2="47"
          stroke="#B8860B"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
      </svg>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono uppercase tracking-[0.14em] text-foreground">
          <span className="text-primary font-medium">GDPR-Aligned Architecture</span>
          <span className="text-border" aria-hidden="true">|</span>
          <span>EU Data Residency</span>
          <span className="text-border" aria-hidden="true">|</span>
          <span>Zero Public Model Training</span>
        </div>
        {!compact && (
          <p className="text-xs text-foreground/65 leading-relaxed max-w-xl">
            Designed around EU/EFTA hosting, TLS 1.3 / AES-256 encryption, workspace isolation,
            and contractual zero-training API terms (architectural alignment; not a formal EU
            Article 42 certification).
          </p>
        )}
      </div>
    </div>
  );
}
