# Todo: Website SEO, GEO, Page Speed & LLM Discoverability Remediation

**Spec:** [seo-geo-perf-remediation-spec.md](../spec/seo-geo-perf-remediation-spec.md)  
**Plan:** [seo-geo-perf-remediation-plan.md](../plan/seo-geo-perf-remediation-plan.md)  
**Build Discipline:** 4-phase `/build` loop (`Implement -> Verify -> Commit -> Check-off`) with 3 parallel subagents over disjoint file scopes.

---

- [ ] **Task 1: Core Web Vitals, Amiri `.woff2` Subsetting, Homepage ISR & Security Headers (Subagent 1)**
  - **Pre-requisites:** Option A approved by user.
  - **Scope:**
    - Generate `frontend/public/fonts/Amiri_Regular.woff2` and `Amiri_Bold.woff2` preserving full Arabic script glyphs.
    - Remove SSR `opacity: 0` FCP/LCP blocking from `frontend/app/template.tsx` and `frontend/components/home/HeroSection.tsx` while keeping identical visuals.
    - Change `frontend/app/page.tsx` from `force-dynamic` to `export const revalidate = 300`.
    - Add security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) in `frontend/next.config.mjs`.
  - **Validation Steps:** Verify `.woff2` sizes (< 120 KB total), zero em dashes, clean TypeScript check, atomic commit.

- [ ] **Task 2: OG Preview Images, SSR Root JSON-LD, AI Crawler `robots.ts`, `llms.txt` & `llms-full.txt` (Subagent 2)**
  - **Pre-requisites:** Option A approved by user.
  - **Scope:**
    - Generate `frontend/public/og/og-default.png`, `og-private-ai.png`, `og-private-ai-ngo.png`, `og-private-ai-law.png` (`1200x630`).
    - Update `frontend/app/layout.tsx` to use `.woff2` Amiri fonts, SSR `<script type="application/ld+json">` `@graph`, and default `og:image` / `twitter:image`.
    - Update `frontend/app/robots.ts` with explicit AI crawler allow rules (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
    - Rewrite `frontend/public/llms.txt` and create `frontend/public/llms-full.txt`.
  - **Validation Steps:** Verify PNG dimensions (`1200x630`), valid JSON-LD, zero em dashes, clean TypeScript check, atomic commit.

- [ ] **Task 3: Private AI SERP Metadata, Hero LCP Fix, Compact FAQs, `BreadcrumbList` & `FAQPage` Schema (Subagent 3)**
  - **Pre-requisites:** Option A approved by user.
  - **Scope:**
    - Create `frontend/components/private-ai/PrivateAiFaqSection.tsx` (collapsed native `<details>` blueprint accordion).
    - Update `frontend/app/private-ai/page.tsx`, `ngo-eoi/page.tsx`, and `law-firms/page.tsx`: remove hero `<Reveal>` `opacity: 0`, trim title (`<= 60` chars) & description (`145 to 155` chars), wire page-specific OG images, and add `BreadcrumbList` + `FAQPage` JSON-LD + compact collapsed FAQs.
  - **Validation Steps:** Verify title/description lengths, valid `@graph` JSON-LD, zero em dashes, zero pricing, clean TypeScript check, atomic commit.

- [ ] **Task 4: Production Build, Local Reload & Full Empirical SEO / GEO / CWV Verification**
  - **Pre-requisites:** Tasks 1, 2, and 3 committed cleanly.
  - **Scope:**
    - Run `cd frontend && npx tsc --noEmit && npm run build`, sync `.standalone`, restart `alexseif-frontend.service`.
    - Verify HTTP 200 across all routes + `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, and all 4 `/og/*.png` assets.
    - Verify security headers, SSR JSON-LD on every page, trimmed title/description lengths, `og:image` on every page, reduced font payload, and headless Chrome mobile/desktop CWV + visual parity (`overflow=0px`, `CLS=0.000`, `console_errors=0`).
    - Mark plan complete and commit todo check-off.
