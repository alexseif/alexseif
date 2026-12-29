---
objective: ai-work/OBJECTIVE.md
spec: ai-work/spec/seo-geo-perf-remediation-spec.md
status: in progress
author: Alex Seif
organization: Sandcastle Holdings LLC
date: 2026-12-29
---

# Plan: Website SEO, GEO, Page Speed & LLM Discoverability Remediation

## Description

Execute Option A across three parallel specialized subagents with strictly disjoint file ownership, followed by atomic per-task `/build` verification, commits, local `alexseif-frontend.service` restart, and full Core Web Vitals, SEO, GEO, and visual-parity verification.

---

## Phased Plan

### Phase 1: Core Web Vitals & Security Headers (Subagent 1: Performance Engineer)
- **Scope:** Generate `.woff2` subsets for `Amiri_Regular` and `Amiri_Bold`, remove SSR `opacity: 0` blocking from `template.tsx` and `HeroSection.tsx`, switch `app/page.tsx` from `force-dynamic` to `revalidate = 300`, and add security headers in `next.config.mjs`.
- **Acceptance Criteria:** `Amiri` font payload cut by > 75% with full Arabic glyph fidelity; hero `<h1>` renders at `opacity: 1` in SSR HTML; `next.config.mjs` serves all 5 security headers.

### Phase 2: Site-Wide SEO, OG Media & LLM Manifests (Subagent 2: SEO & Media Engineer)
- **Scope:** Generate 4 `1200x630` dark-blueprint OG PNGs (`frontend/public/og/`), move root JSON-LD in `layout.tsx` to SSR `<script>` and wire `.woff2` fonts + default OG image, update `robots.ts` with explicit AI crawler allow rules, rewrite `llms.txt`, and create `llms-full.txt`.
- **Acceptance Criteria:** Root JSON-LD visible in SSR HTML on every route; `/llms.txt` and `/llms-full.txt` return HTTP 200 with zero legacy buzzwords and full NGO/Law/PDPL/GDPR coverage; all 4 OG PNGs valid `1200x630`.

### Phase 3: Private AI Vertical GEO, SERP Metadata & Compact FAQs (Subagent 3: Private AI GEO Engineer)
- **Scope:** Build `PrivateAiFaqSection.tsx` and update `/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms` to remove hero `<Reveal>` LCP blocking, trim titles/descriptions to SERP limits, wire per-page OG images, and add `BreadcrumbList` + `FAQPage` JSON-LD backed by compact collapsed FAQs.
- **Acceptance Criteria:** Titles `<= 60` chars, descriptions `145 to 155` chars, valid `@graph` JSON-LD on all 3 pages, visual layout preserved, zero pricing and zero em dashes.

### Phase 4: Per-Task Commits, Production Build, Local Reload & Empirical Audit
- **Scope:** Run `npx tsc --noEmit`, `npm run build`, atomic git commits per workstream, check off todo items, restart `alexseif-frontend.service`, and verify Core Web Vitals, headers, JSON-LD, OG images, `llms-full.txt`, and zero visual regressions via Playwright.
- **Acceptance Criteria:** All checks pass empirically with zero console/hydration errors and `0px` horizontal overflow.

---

## Cost Estimates

| Phase | Description | Est. Input Tokens | Est. Output Tokens | Est. Cost (USD) |
| :--- | :--- | :---: | :---: | :---: |
| Phase 1 | Subagent 1: Performance, font subsetting, ISR, headers | ~18,000 | ~3,500 | ~$0.12 |
| Phase 2 | Subagent 2: OG PNGs, SSR root JSON-LD, robots, llms manifests | ~20,000 | ~5,500 | ~$0.16 |
| Phase 3 | Subagent 3: Compact FAQ component + 3 Private AI GEO upgrades | ~24,000 | ~5,000 | ~$0.17 |
| Phase 4 | Build, local service restart, Playwright & SEO audit | ~15,000 | ~2,500 | ~$0.09 |
| **Total** | **Full Option A Remediation** | **~77,000** | **~16,500** | **~$0.54** |

---

## Precedence Graph

```mermaid
flowchart TD
    T1["Task 1: Performance fixes, Amiri woff2, ISR, and headers (Subagent 1)"] --> T4["Task 4: Build, reload local frontend, and run full SEO/GEO/CWV verification"]
    T2["Task 2: OG images, SSR root JSON-LD, robots.ts, llms.txt & llms-full.txt (Subagent 2)"] --> T4
    T3["Task 3: Private AI SERP metadata, hero LCP fix, BreadcrumbList & FAQPage (Subagent 3)"] --> T4
```
