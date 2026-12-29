# Spec: Website SEO, GEO, Page Speed & LLM Discoverability Remediation

**Date:** 2026-12-29  
**Slug:** `seo-geo-perf-remediation`  
**Author:** Alex Seif (Sandcastle Holdings LLC)  
**Target Workspace:** `/var/www/alexseif.com/frontend`  
**Status:** Approved for Execution (Option A)

---

## 1. Objective & Strict Visual Parity Constraint

Resolve the empirical Page Speed, SEO, GEO, and LLM discoverability gaps uncovered in the 2026-12-29 audit while keeping the rendered website **visually identical** to the current design.

### Non-Negotiable Constraints
- **Visual Parity**: Preserve typography, layout, colors (`#050505`, `#B8860B`, `#1B3A5C`, `#E8E8E8`), spacing, and visual hierarchy across `/` and all `/private-ai` routes.
- **Zero Pricing**: Keep pricing numbers off the website (reserved for the upcoming Estimator & Executive Briefs batch).
- **Zero Em Dashes**: No Unicode U+2014 characters anywhere in copy, schema, comments, or documentation.

---

## 2. Workstream 1: Core Web Vitals & Page Speed (Performance Subagent)

1. **Eliminate SSR `opacity: 0` FCP/LCP Blocker**:
   - `frontend/app/template.tsx`: Stop rendering `initial={{ opacity: 0 }}` on the root wrapper so server-rendered HTML paints immediately without waiting for React/Framer Motion hydration.
   - `frontend/components/home/HeroSection.tsx`: Keep exact hero layout and styling while removing `initial={{ opacity: 0 }}` on the hero `<h1>` and lead paragraph so LCP paints on first frame.
2. **Compress Global Arabic Font Payload (~807 KB -> ~100 KB)**:
   - Subset and compress `Amiri_Regular.ttf` (412 KB) and `Amiri_Bold.ttf` (395 KB) into `Amiri_Regular.woff2` and `Amiri_Bold.woff2` using `fontTools` + `brotli`, preserving full Arabic script ranges (`U+0600-06FF`, `U+0750-077F`, `U+08A0-08FF`, `U+FB50-FDFF`, `U+FE70-FEFF`) plus basic Latin punctuation/digits so every Arabic string renders identically.
3. **Homepage ISR Caching**:
   - `frontend/app/page.tsx`: Replace `export const dynamic = "force-dynamic"` with `export const revalidate = 300` so `/` caches cleanly instead of hitting `api.alexseif.com` on every cold request.
4. **Security Response Headers**:
   - `frontend/next.config.mjs`: Add `headers()` returning `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

---

## 3. Workstream 2: Site-Wide SEO, OG Media & LLM Manifests (SEO & Media Subagent)

1. **OpenGraph & Twitter Social Preview Cards (`1200x630` PNG)**:
   - Generate 4 crisp dark-blueprint cards in `frontend/public/og/`:
     - `og-default.png` (Alex Seif | Sandcastle Holdings LLC)
     - `og-private-ai.png` (Sandcastle Private AI | Private AI Trained on Your Own Files)
     - `og-private-ai-ngo.png` (Private AI for Consultancies & NGOs | EOIs & Proposals)
     - `og-private-ai-law.png` (Private AI for Law Firms & Arbitration | Air-Gapped & Cited)
2. **SSR Root JSON-LD & Font Wiring (`frontend/app/layout.tsx`)**:
   - Switch `_amiri` `localFont` sources from `.ttf` to `.woff2`.
   - Replace `<Script id="schema-org" type="application/ld+json" strategy="afterInteractive">` with a server-rendered `<script type="application/ld+json" dangerouslySetInnerHTML={...} />` containing a unified `@graph` linking `Person` (`#alexseif`), `Organization` (`#sandcastle-holdings`, CR #62661, Tax ID 783-874-197, UNGM #1324157, Arabic legal name), and `WebSite`, with explicit `sameAs` links and disambiguation for Sandcastle Private AI.
   - Add default `openGraph.images` and `twitter.images` (`/og/og-default.png`).
3. **Explicit AI Crawler Rules (`frontend/app/robots.ts`)**:
   - Explicitly allow `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, and `*`, with `disallow: "/private/"` and `sitemap: "https://alexseif.com/sitemap.xml"`.
4. **Up-to-Date LLM Manifests (`frontend/public/llms.txt` & `frontend/public/llms-full.txt`)**:
   - Rewrite `llms.txt` (concise index) and create `llms-full.txt` (comprehensive factual reference) covering `/private-ai`, `/private-ai/ngo-eoi`, `/private-ai/law-firms`, `/technical-partner`, `/services`, `/case-studies`, `/resume`, Egypt PDPL Law No. 151 of 2020, GDPR / EU AI Act alignment, CRCICA/ICC/ICSID/LCIA, UN/GIZ/EU/AfDB EOIs, air-gapped on-premise deployments, empirical `4/4` recall & `100%` refusal metrics, and clear disambiguation separating Sandcastle Holdings LLC's Sandcastle Private AI from unrelated open-source packages. Remove retired buzzwords ("Architectural Vault").

---

## 4. Workstream 3: Private AI Vertical GEO, SERP Metadata & Compact FAQs (Private AI GEO Subagent)

1. **Minimal Collapsible FAQ Component (`frontend/components/private-ai/PrivateAiFaqSection.tsx`)**:
   - Clean native `<details>` accordion styled in the exact dark blueprint card language (`border-border/70 bg-card/65 rounded-sm`), collapsed by default above the closing Demo CTA so visual pacing stays calm and native while remaining 100% visible in SSR HTML for Google & AI crawlers.
2. **Update All 3 Private AI Pages (`/private-ai`, `/private-ai/ngo-eoi`, `/private-ai/law-firms`)**:
   - Remove `<Reveal>` `opacity: 0` wrapper from the hero `<h1>` block on each page so LCP renders immediately without changing visual layout.
   - Trim `<title>` (`<= 60` chars rendered) and `<meta name="description">` (`145 to 155` chars) for clean SERP display.
   - Wire page-specific `openGraph.images` and `twitter.images` (`/og/og-private-ai*.png`).
   - Upgrade JSON-LD to `@graph` combining `Service`, `BreadcrumbList`, and `FAQPage` matching the visible FAQs on each page.
   - Target real business search terms naturally in FAQs:
     - Hub: Private AI vs. public ChatGPT, zero external training, air-gapped vs. EU server, MCP connectors, Sandcastle Holdings LLC disambiguation.
     - NGOs: UN/GIZ/EU/AfDB EOIs, multilingual EN/AR/FR CV matching, GDPR & Egypt PDPL compliance, zero-anxiety Shadow & Reproduce audit.
     - Law Firms: Egypt PDPL Law No. 151 of 2020 & bar privilege, 100% air-gapped office box, CRCICA/ICC/ICSID/LCIA bilingual bundles, verbatim citations & `غير وارد في المستندات` refusal.

---

## 5. Verification Gates
- `npx tsc --noEmit` and `npm run build` pass cleanly.
- Zero em dashes across all modified/created files.
- Restart local `alexseif-frontend.service` and verify empirically:
  - All 3 Private AI pages + `/` return HTTP 200 with valid SSR JSON-LD (`Service`, `BreadcrumbList`, `FAQPage`, `Person`, `Organization`), `og:image`, trimmed titles/descriptions, and security headers.
  - `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/llms-full.txt` return HTTP 200.
  - Font payload drops from `1,124.8 KB` to `< 500 KB`; local mobile FCP/LCP drop cleanly with `CLS = 0.000`, `overflow = 0px`, `console_errors = 0`.
