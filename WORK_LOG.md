# Engineering & Architecture Work Log

**Session Date:** 2026-08-25  
**Primary Objective:** Position Alex Seif for permanent Senior Software Architect / Principal Systems Engineer roles in the Netherlands / EU (€90k–€120k+ tier), establish `alexseif.com` as the single source of truth, and optimize performance for Google PageSpeed 90+.

---

## 1. Summary of Work Accomplished

### A. Migration from YAML to Markdown Project Dossiers
- **Frontmatter Automation:** Built [`scripts/inject_frontmatter.py`](file:///var/www/alexseif.com/scripts/inject_frontmatter.py) to parse legacy YAML files and inject standardized YAML frontmatter (`slug`, `title`, `year`, `client_name`, `client_type`, `project_role`, `subtitle`, `tech_stack`, `selected`) across all 55 case studies in [`projects/hsm_exports/`](file:///var/www/alexseif.com/projects/hsm_exports) and [`projects/selected/hsm_exports/`](file:///var/www/alexseif.com/projects/selected/hsm_exports).
- **Compilation Scripts:** Updated [`compile_hsm.sh`](file:///var/www/alexseif.com/projects/compile_hsm.sh) and [`compile_selected_hsm.sh`](file:///var/www/alexseif.com/projects/compile_selected_hsm.sh) to automatically run frontmatter injection on subsequent export runs.
- **Frontend Data Layer:** Rewrote [`frontend/lib/projects.ts`](file:///var/www/alexseif.com/frontend/lib/projects.ts) to parse markdown files with `gray-matter` with caching and dynamic slug routing.

### B. Portfolio & Case Studies UI Overhaul
- **Two-Tier Case Studies Page ([`frontend/app/case-studies/page.tsx`](file:///var/www/alexseif.com/frontend/app/case-studies/page.tsx)):** Featured Architectural Engagements at the top, followed by the complete chronological Project Vault archive.
- **Case Study Detail Pages ([`frontend/app/case-studies/[slug]/page.tsx`](file:///var/www/alexseif.com/frontend/app/case-studies/[slug]/page.tsx)):** Added Monospace Blueprint Terminal frames (`<pre>` container with Geist Mono styling, scroll, and copy) to render ASCII/text architecture diagrams cleanly, plus markdown table rendering.
- **Homepage Project Selection ([`frontend/app/page.tsx`](file:///var/www/alexseif.com/frontend/app/page.tsx)):** Dynamically selects 4 random projects from the curated pool of selected dossiers for fresh showcase rendering.

### C. ATS & Human-Optimized Dutch HSM Executive CV & PDF Pipeline
- **Positioning:** Reframed content as Senior Software Architect & Principal Systems Engineer targeting the Netherlands (€90k–€120k+ tier).
- **Single Source of Truth:** Removed LinkedIn and GitHub from resume header and web view; established `alexseif.com` and `alexseif.com/case-studies` as the canonical destination.
- **PAR/STAR Methodology:** Replaced fragmented dots/snippets with complete, un-truncated architectural deep dives (`barincairo`, `Greek Community of Alexandria`, `NSCE`, `Wallety`) and quantified corporate experience (`iSoft`, `MITCHDesigns`).
- **Programmatic Headless Chrome PDF Generator ([`scripts/generate_pdf.py`](file:///var/www/alexseif.com/scripts/generate_pdf.py)):** Automated A4 PDF generation via Google Chrome Headless, outputting verified selectable PDFs to [`Alex_Seif_Software_Architect_CV.pdf`](file:///var/www/alexseif.com/Alex_Seif_Software_Architect_CV.pdf) and [`frontend/public/Alex_Seif_Software_Architect_CV.pdf`](file:///var/www/alexseif.com/frontend/public/Alex_Seif_Software_Architect_CV.pdf).

### D. Homepage Copy & Service Architecture
- **Hero Section ([`frontend/components/home/HeroSection.tsx`](file:///var/www/alexseif.com/frontend/components/home/HeroSection.tsx)):**
  - Clean authoritative greeting (`أهلاً و سهلاً` / `WELCOME` / `ALEX SEIF`).
  - Direct, minimal copy: *"20 years of hands-on software architecture. Specializing in high-concurrency PHP/Symfony ecosystems, distributed database optimization, and hostile-environment infrastructure. // Pragmatic engineering. Zero downtime."*
  - Direct CTA action buttons: `Explore Case Studies` and `Executive CV (PDF)`.
- **Stats Counter ([`frontend/components/home/StatCounterSection.tsx`](file:///var/www/alexseif.com/frontend/components/home/StatCounterSection.tsx)):** Replaced `9 Countries` with `55+ Architectural Systems`.
- **Core Services Grid ([`frontend/components/home/TechnicalGridSection.tsx`](file:///var/www/alexseif.com/frontend/components/home/TechnicalGridSection.tsx)):** Explicitly grounded in websites, custom web apps, and digital platforms:
  1. *Custom Web Apps & New Platforms* (SaaS, Web Apps, Portals)
  2. *Website Modernization & Speed* (CMS Decoupling, Performance, Zero Downtime)
  3. *Fractional Web Tech Lead* (Fractional CTO, Agency Oversight, Web Security)
- **New Requirements Elicitation Landing Page ([`frontend/app/requirements-elicitation/page.tsx`](file:///var/www/alexseif.com/frontend/app/requirements-elicitation/page.tsx)):** Standalone diagnostic consultation sprint, highlighting that *"Sound architecture decisions help most when the end goal is vague."*
- **NGO Partner Section ([`frontend/components/home/NGOPartnerSection.tsx`](file:///var/www/alexseif.com/frontend/components/home/NGOPartnerSection.tsx)):** Streamlined 4-card layout focusing on UN/GIZ/EU donor compliance, agency auditing, and fixed retainer partnerships.

### E. CI/CD & Performance Engineering
- **GitHub Actions Pipeline ([`.github/workflows/ci-cd.yml`](file:///var/www/alexseif.com/.github/workflows/ci-cd.yml)):** Automated Python frontmatter injection, resume compilation, Next.js build verification, and automated SSH deployment trigger.
- **Server Safeguards ([`deployer.sh`](file:///var/www/alexseif.com/deployer.sh)):** Added automated port cleanup (`fuser -k 3000/tcp`) and PM2 restart stability.
- **PageSpeed & Lighthouse Optimizations:**
  - Deferred Google Tag Manager to `strategy="lazyOnload"` to eliminate Total Blocking Time (TBT).
  - Added `display: "swap"` to Google Fonts (`Amiri`, `Inter`, `Playfair_Display`).
  - Removed dynamic import hydration waterfalls in `HomeClient.tsx` to improve FCP/LCP and eliminate CLS.

---

## 2. Verified Git Commits Pushed to `origin/master`
1. `41830934` — `feat: migrate project architecture, add requirements elicitation landing, and configure GitHub Actions CI/CD`
2. `b90da381` — `perf: optimize font loading, defer GTM to lazyOnload, and eliminate hydration waterfalls`

---

## 3. Backlog & Agenda for Tomorrow

1. **Production Deployment Execution:**
   - Run `bash deployer.sh` on the production server.
   - Run Google PageSpeed & Lighthouse tests on mobile/desktop to verify the 90+ score.
2. **Further Homepage Polish (Optional):**
   - Review "The Honest Version" / `PathDiscoverySection.tsx` copy.
   - Fine-tune any additional metadata / SEO descriptions.
3. **Outreach & Job Application Strategy:**
   - Prepare Dutch recruiter cover notes and personalized application blurbs tailored to the new CV and `alexseif.com` case studies.

---

# Session Log: 2026-12-29 to 2026-12-30

**Primary Objective:** Ship a buyer-first animated visual story across all three Private AI pages, pass SEO / GEO / LLM / Core Web Vitals checks while keeping the visual design identical, deploy live to `alexseif.com`, diagnose CI/CD auto-deploy, and start Tier 1 entity profiles (GitHub + LinkedIn).

## 1. Private AI Visual Story & Animated Diagram
- **Spec, Plan & Todo:** [`ai-work/spec/private-ai-visual-story-spec.md`](file:///var/www/alexseif.com/ai-work/spec/private-ai-visual-story-spec.md), [`ai-work/plan/private-ai-visual-story-plan.md`](file:///var/www/alexseif.com/ai-work/plan/private-ai-visual-story-plan.md), [`ai-work/todo/private-ai-visual-story-todo.md`](file:///var/www/alexseif.com/ai-work/todo/private-ai-visual-story-todo.md) (`e34a99a6`, `86bb7c1b`).
- **Interactive Animated Diagram ([`PrivateAiStoryDiagram.tsx`](file:///var/www/alexseif.com/frontend/components/private-ai/PrivateAiStoryDiagram.tsx), `cf8b6a39`):** Shared 3-zone Framer Motion + SVG "Locked Research Room" visual story with `Plain English` (ELI5 default) vs. `Technical View` toggle, scenario switcher (`General`, `NGOs`, `Law Firms`) on `/private-ai`, padlocked restricted cabinets, animated `BLOCKED: 0% LEAKED` barrier, clickable `[Document, Page]` citations, and live `[NOT IN YOUR FILES]` / `غير وارد في المستندات` honest refusal demo.
- **Visual Proof & Before/After Strips ([`PrivateAiVisualProof.tsx`](file:///var/www/alexseif.com/frontend/components/private-ai/PrivateAiVisualProof.tsx), `c4adfe69`):** Empirical `1/4` naive vs. `4/4` tuned recall and `0%` external training comparison, plus NGO and Law workflow contrast strips.
- **Page Integrations & Cleanup (`b5587729`, `fb9b9214`, `66b1fab7`):** Integrated diagrams, visual proof, and restored [`GdprBadge.tsx`](file:///var/www/alexseif.com/frontend/components/private-ai/GdprBadge.tsx) across `/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms`; removed orphaned `ArchitecturePipeline.tsx`.

## 2. SEO, GEO, Page Speed & LLM Remediation (Option A)
- **Spec, Plan & Todo:** [`ai-work/spec/seo-geo-perf-remediation-spec.md`](file:///var/www/alexseif.com/ai-work/spec/seo-geo-perf-remediation-spec.md), [`ai-work/plan/seo-geo-perf-remediation-plan.md`](file:///var/www/alexseif.com/ai-work/plan/seo-geo-perf-remediation-plan.md), [`ai-work/todo/seo-geo-perf-remediation-todo.md`](file:///var/www/alexseif.com/ai-work/todo/seo-geo-perf-remediation-todo.md) (`acb4fecc`, `47729883`).
- **Performance (`bc93ac27`, `9ffdc2ee`):**
  - Converted/subsetted `Amiri_Regular.ttf` and `Amiri_Bold.ttf` (`807 KB` total) to `.woff2` (`~218 KB` total, `-588 KB`/load) with full Arabic shaping preserved.
  - Removed SSR `opacity: 0` FCP/LCP blocks in `template.tsx`, `HeroSection.tsx`, and all 3 Private AI heroes (local mobile LCP improved from `952ms` to `156-160ms`, `CLS = 0.000`).
  - Converted homepage `/` and `lib/projects.ts` from `force-dynamic` / `no-store` to `300s` ISR.
  - Added 5 security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) in `next.config.mjs`.
- **SEO, OG Cards & LLM Manifests (`1452b79e`, `3cf74be1`, `9999bb88`, `5fca426c`):**
  - Generated 4 crisp `1200x630` dark-blueprint OG PNGs (`frontend/public/og/*.png`) and wired `og:image` across all 9 audited routes.
  - Moved root JSON-LD in `layout.tsx` to SSR `<script type="application/ld+json">` (`@graph`: `Person`, `Organization`, `WebSite` with `sameAs` and brand disambiguation).
  - Updated `robots.ts` to explicitly allow `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended`.
  - Rewrote `public/llms.txt` and created `public/llms-full.txt` covering Egypt PDPL (Law No. 151 of 2020), GDPR/EU AI Act, CRCICA/ICC/ICSID/LCIA, UN/GIZ/EU/AfDB EOIs, and brand disambiguation from PyPI `sandcastle-ai`.
  - Trimmed Private AI SERP titles (`51-54` chars) and descriptions (`150-152` chars), and added `BreadcrumbList` + `FAQPage` JSON-LD backed by collapsed native `<details>` FAQs ([`PrivateAiFaqSection.tsx`](file:///var/www/alexseif.com/frontend/components/private-ai/PrivateAiFaqSection.tsx)).

## 3. Production Deployment, CI/CD Root Cause & Tier 1 Entity Profiles
- **Production Live (`139.59.152.188`):** Deployed via `./deployer.sh` and verified HTTP `200` on `/`, `/private-ai`, `/private-ai/ngo-eoi`, `/private-ai/law-firms`, `/llms-full.txt`, `/og/og-private-ai*.png`, SSR FAQs, animated diagram, GDPR badge, and HSTS header.
- **CI/CD Auto-Deploy Fixed & Verified:** Updated GitHub secret `SSH_HOST` to `139.59.152.188` and switched [`.github/workflows/deploy.yml`](file:///var/www/alexseif.com/.github/workflows/deploy.yml) (`14ec1d4d`) from the multi-connection `ssh-keyscan` + `scp` burst (which tripped `ufw limit 22/tcp`) to single-connection `appleboy/ssh-action@v1.2.0` matching `work.alexseif.com`. Verified green end-to-end production auto-deploy on push (`run 52667534791`, `1m7s`).
- **Tier 1 Entity Profiles & Brand Asset Sync:**
  - **GitHub:** Updated `sandcastle-holdings` org metadata and published `sandcastle-holdings/.github/profile/README.md`.
  - **LinkedIn:** Created `Sandcastle Holdings LLC` Company Page (`https://www.linkedin.com/company/sandcastle-private-ai/`), updated personal headline, and added 3 Private AI Featured links.
  - **Google Business Profile:** Set up `Sandcastle Holdings LLC` with newly generated Architectural Navy (`#1B3A5C`) square logos (`512x512` and `250x250`).
  - **Crunchbase:** Published `https://www.crunchbase.com/organization/sandcastle-holdings-llc` and wired it alongside LinkedIn and GitHub into `sameAs` in `frontend/app/layout.tsx`, `llms.txt`, and `llms-full.txt`.
  - **Asset Organization (`~/Desktop/Alex Seif`):** Synced active Option A navy logos (`sandcastle-private-ai-stacked.svg`, `sandcastle-logo-navy-{512,250}.png`), `1200x630` OG cards (`branding/social-og/`), and plain-text copy kit (`branding/descriptions/LINKEDIN_AND_DIRECTORY_COPY.txt`), updating both `BRAND_KIT.md` and `ASSET_REGISTRY.md`.
  - **Next (User in progress):** Confirm public vendor website on UNGM (`#1324157`), then push `master` to trigger green auto-deploy of the updated `sameAs` graph.

