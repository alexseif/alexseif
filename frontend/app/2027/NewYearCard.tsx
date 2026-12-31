"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Share2, Sparkles, X } from "lucide-react";

interface NewYearCardProps {
  initialName: string;
  initialFrom: string;
  initialMode: "warm" | "friend";
  initialLang: "en" | "ar";
  initialQuoteIdx: number;
}

interface QuoteItem {
  en: string;
  ar: string;
  authorEn: string;
  authorAr: string;
}

const QUOTES: QuoteItem[] = [
  {
    en: "Wear gratitude like a cloak and it will feed every corner of your life.",
    ar: "«ارتدِ الامتنانَ كعباءة، وسيُغذي كلَّ ركنٍ في حياتك.»",
    authorEn: "Rumi",
    authorAr: "جلال الدين الرومي",
  },
  {
    en: "Pray and scroll. The answer is in the Algorithm.",
    ar: "«ادعي واعمِل سكرول.. الإجابة في الألجوريزم.»",
    authorEn: "Alex Seif",
    authorAr: "أليكس سيف",
  },
  {
    en: "Not every thought I have comes from AI.",
    ar: "«مش كل فكرة في دماغي جاية من الذكاء الاصطناعي.»",
    authorEn: "Alex Seif",
    authorAr: "أليكس سيف",
  },
];

const isArabicText = (text: string) => /[\u0600-\u06FF]/.test(text);

export function NewYearCard({
  initialName,
  initialFrom,
  initialMode,
  initialLang,
  initialQuoteIdx,
}: NewYearCardProps) {
  const [lang, setLang] = useState<"en" | "ar">(initialLang);
  const [shareOpen, setShareOpen] = useState(false);

  // Share modal state
  const [friendName, setFriendName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [shareQuote, setShareQuote] = useState(initialQuoteIdx);
  const [copied, setCopied] = useState(false);

  const quote = QUOTES[initialQuoteIdx] || QUOTES[0];
  const isAr = lang === "ar";
  const cleanName = initialName.trim();
  const cleanFrom = initialFrom.trim();
  const displaySender = cleanFrom || "Alex Seif";
  const isFromAlex =
    !cleanFrom || /^alex(\s+seif)?$/i.test(cleanFrom) || cleanFrom === "أليكس سيف";

  // Close modal on Escape
  useEffect(() => {
    if (!shareOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShareOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shareOpen]);

  const generatedUrl = useMemo(() => {
    const params = new URLSearchParams();
    const toVal = friendName.trim();
    const fromVal = senderName.trim();
    if (toVal) params.set("for", toVal);
    if (fromVal) params.set("from", fromVal);
    if (toVal && isArabicText(toVal)) params.set("lang", "ar");
    if (shareQuote !== 0) params.set("q", String(shareQuote));
    const qs = params.toString();
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://alexseif.com";
    return `${origin}/2027${qs ? `?${qs}` : ""}`;
  }, [friendName, senderName, shareQuote]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(generatedUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const shareWhatsAppHref = useMemo(() => {
    const trimmed = friendName.trim();
    const text =
      trimmed && isArabicText(trimmed)
        ? `كل سنة وإنت طيب يا ${trimmed}\n${generatedUrl}`
        : trimmed
          ? `Happy New Year, ${trimmed}!\n${generatedUrl}`
          : `Happy New Year!\n${generatedUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [friendName, generatedUrl]);

  const sayHiHref = `https://wa.me/201004006332?text=${encodeURIComponent(
    isAr ? "كل سنة وإنت طيب يا أليكس!" : "Happy New Year, Alex!"
  )}`;

  const wishLine = isAr
    ? initialMode === "friend"
      ? "مبسوط إنك في حياتي. يا رب ٢٠٢٧ تكون أخف وأحلى."
      : "يا رب ٢٠٢٧ تكون سنة خير وراحة بال وأيام حلوة."
    : initialMode === "friend"
      ? "Glad to have you in my corner. Here's to a great 2027."
      : "Wishing you a good, calm 2027 with the people who matter.";

  return (
    <main className="h-[100dvh] w-full flex flex-col items-center justify-center px-3.5 py-3 sm:px-6 sm:py-5 relative overflow-hidden">
      {/* Soft warm gold ambient glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center"
      >
        <div
          className="w-[480px] h-[480px] rounded-full opacity-20 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(212, 162, 58, 0.55) 0%, rgba(184, 134, 11, 0.14) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* Main Single-Viewport Card */}
      <article className="relative z-10 w-full max-w-[580px] rounded-md border border-primary/20 bg-card/85 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col">
        {/* Hero Artwork with Integrated Top & Bottom Text */}
        <div className="relative w-full h-[215px] sm:h-[260px] shrink-0 overflow-hidden bg-background">
          <Image
            src="/ny-2027-lighthouse.jpg"
            alt="Warm golden lighthouse light over calm night water"
            fill
            priority
            sizes="(max-width: 600px) 100vw, 580px"
            className="object-cover object-center"
          />

          {/* Top & bottom dark vignettes for crisp text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,5,0.62) 0%, rgba(5,5,5,0.12) 28%, rgba(10,10,10,0.12) 56%, rgba(10,10,10,0.92) 90%, #0A0A0A 100%)",
            }}
          />

          {/* Arabic greeting floating cleanly in the open starry sky right of the lighthouse */}
          <p
            className="absolute top-6 sm:top-8 right-5 sm:right-8 text-right text-xl sm:text-2xl text-primary drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
            style={{ fontFamily: "var(--font-arabic)", fontWeight: 700 }}
            dir="rtl"
          >
            {initialMode === "friend" ? "كل سنة وإنت طيب" : "كل عام وأنتم بخير"}
          </p>

          {/* Subtle language switch in top-left corner */}
          <button
            type="button"
            onClick={() => setLang(isAr ? "en" : "ar")}
            className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/65 backdrop-blur-md border border-primary/30 text-[11px] text-foreground/85 hover:text-primary hover:border-primary/60 transition-colors cursor-pointer"
            style={isAr ? undefined : { fontFamily: "var(--font-arabic)" }}
          >
            {isAr ? "EN" : "عربي"}
          </button>

          {/* Main headline integrated at the bottom edge of the image */}
          <div
            dir={isAr ? "rtl" : "ltr"}
            className="absolute bottom-1.5 sm:bottom-2 inset-x-5 text-center"
          >
            {isAr ? (
              <h1
                className="text-2xl sm:text-3xl text-foreground leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
                style={{ fontFamily: "var(--font-arabic)", fontWeight: 700 }}
              >
                {cleanName ? (
                  <>
                    سنة جديدة سعيدة يا{" "}
                    <span className="text-primary">{cleanName}</span>
                  </>
                ) : (
                  <>
                    أهلاً بسنة <span className="text-primary">٢٠٢٧</span>
                  </>
                )}
              </h1>
            ) : (
              <h1 className="text-2xl sm:text-[2.15rem] font-sans font-light tracking-tight text-foreground leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {cleanName ? (
                  <>
                    Happy New Year,{" "}
                    <span className="text-primary font-normal">{cleanName}.</span>
                  </>
                ) : (
                  <>
                    Here&apos;s to a bright{" "}
                    <span className="text-primary font-normal">2027.</span>
                  </>
                )}
              </h1>
            )}
          </div>
        </div>

        {/* Compact Warm Body */}
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="px-6 sm:px-9 pt-2.5 pb-5 sm:pb-6 text-center flex flex-col items-center gap-3.5 sm:gap-4"
        >
          {/* Short Human Wish */}
          <p
            className={`max-w-md text-foreground/80 leading-relaxed ${
              isAr ? "text-base sm:text-lg" : "text-sm sm:text-[15.5px] font-light"
            }`}
            style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}
          >
            {wishLine}
          </p>

          {/* Soft Gold Divider */}
          <div className="flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/40" />
            <Sparkles className="h-3 w-3 text-primary/70" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          {/* Quote */}
          <blockquote className="max-w-md space-y-1.5">
            <p
              className="text-lg sm:text-xl text-foreground/95 leading-relaxed"
              style={{ fontFamily: "var(--font-arabic)" }}
              dir="rtl"
            >
              {quote.ar}
            </p>
            {!isAr && (
              <p className="text-xs sm:text-sm italic font-light text-foreground/65 leading-relaxed">
                &ldquo;{quote.en}&rdquo;
              </p>
            )}
            <footer className="text-[11px] text-primary/80">
              <span style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}>
                {isAr ? quote.authorAr : quote.authorEn}
              </span>
            </footer>
          </blockquote>

          {/* Sign-off & Actions */}
          <div className="pt-1 flex flex-col items-center gap-3.5 w-full">
            <span
              className="text-sm font-normal tracking-wide text-foreground/90"
              style={isArabicText(displaySender) ? { fontFamily: "var(--font-arabic)" } : undefined}
            >
              {displaySender}
            </span>

            <div className="flex items-center justify-center gap-2.5 flex-wrap">
              {isFromAlex && (
                <a
                  href={sayHiHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-primary/50 bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground transition-colors text-xs sm:text-sm"
                  style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}
                >
                  <span>{isAr ? "ابعتلي كلمة حلوة" : "Say hi"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border transition-colors text-xs sm:text-sm cursor-pointer ${
                  isFromAlex
                    ? "border-border bg-background/60 text-foreground/75 hover:text-primary hover:border-primary/45"
                    : "border-primary/50 bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
                style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{isAr ? "شاركها مع صديق" : "Share with a friend"}</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Quiet link home */}
      <div className="relative z-10 mt-2.5 shrink-0">
        <Link
          href="/"
          className="text-[11px] text-foreground/35 hover:text-primary transition-colors tracking-wider"
        >
          alexseif.com
        </Link>
      </div>

      {/* Share With a Friend Modal */}
      {shareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setShareOpen(false)}
        >
          <div
            dir={isAr ? "rtl" : "ltr"}
            className="w-full max-w-md rounded-md border border-primary/30 bg-card p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShareOpen(false)}
              aria-label="Close"
              className={`absolute top-4 ${isAr ? "left-4" : "right-4"} text-foreground/50 hover:text-foreground transition-colors cursor-pointer`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-1">
              <h2
                id="share-modal-title"
                className="text-lg font-normal text-foreground"
                style={isAr ? { fontFamily: "var(--font-arabic)", fontWeight: 700 } : undefined}
              >
                {isAr ? "ابعت البطاقة لصديق" : "Share with a friend"}
              </h2>
              <p
                className="text-xs text-foreground/60"
                style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}
              >
                {isAr
                  ? "اكتب اسمه واسمك واختار المقولة عشان تعمل لينك مخصوص."
                  : "Add their name, your name, and a quote for a personal 2027 link."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  autoFocus
                  value={friendName}
                  onChange={(e) => setFriendName(e.target.value)}
                  placeholder={isAr ? "إلى (اسم صديقك)" : "To (friend's name)"}
                  className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 focus:outline-none focus:border-primary/60"
                />
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={isAr ? "من (اسمك)" : "From (your name)"}
                  className="w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 focus:outline-none focus:border-primary/60"
                />
              </div>

              <select
                value={shareQuote}
                onChange={(e) => setShareQuote(Number(e.target.value))}
                aria-label="Quote"
                className="w-full rounded-sm border border-border bg-background px-3 py-2.5 text-xs sm:text-sm text-foreground/90 focus:outline-none focus:border-primary/60 cursor-pointer"
                style={isAr ? { fontFamily: "var(--font-arabic)" } : undefined}
              >
                {QUOTES.map((qItem, idx) => (
                  <option key={idx} value={idx}>
                    {isAr
                      ? `${qItem.ar} (${qItem.authorAr})`
                      : `"${qItem.en}" (${qItem.authorEn})`}
                  </option>
                ))}
              </select>

              <div
                dir="ltr"
                className="rounded-sm border border-border/70 bg-background/70 px-3 py-2 text-[11px] font-mono text-foreground/65 truncate"
              >
                {generatedUrl}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-sm border border-primary/50 bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground transition-colors text-xs font-medium cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ اللينك" : "Copy link")}</span>
              </button>

              <a
                href={shareWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-xs font-medium"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
