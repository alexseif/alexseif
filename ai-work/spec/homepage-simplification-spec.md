# Spec: Homepage Simplification, Plain-English Copy & Multi-Page Architecture

**Date:** 2026-12-26  
**Scope:** `/var/www/alexseif.com` (Next.js frontend + Symfony portfolio backend)

## 1. Core Principles
- **Spacious Visual Story on Scroll:** Keep one clear thought per scroll band with generous whitespace (inspired by the clean pacing of `alessiofleites.com`). Avoid repeating the same services or stats across multiple homepage blocks.
- **Plain, Human English:** Write for normal business owners, executives, and founders. Ban exaggerated or robotic labels on the homepage (no "Live platforms in active stewardship", no "Architectural Vault", no "Engineering Dossier", no "Zero inflated claims", no heavy technical jargon or tag clouds).
- **Use Dedicated Pages for Depth:** Keep the homepage focused on story, trust, and clear pathways; move detailed technical explanations and specifications onto dedicated pages (`/private-ai`, `/services`, `/technical-partner`, `/case-studies/[slug]`).
- **Zero Em Dashes:** Never use em dashes anywhere in copy, code comments, migrations, or docs.

## 2. Homepage Story Arc (Beats)
1. **Beat 1 (Opening Hero):** Forward-looking headline (`Built for what comes next.`), plain-English subline emphasizing a long-term direct technical partner relationship, primary CTA (`Let's Talk`) + quiet secondary link (`See My Work`). No side info cards or duplicate stat strips.
2. **Beat 2 (Client Logos):** Plain heading (`Some of my recent clients`) with larger logos (`xl` sizing) and generous spacing.
3. **Beat 3 (How I Help):** Three spacious plain-English blocks without tag clouds:
   - `Private AI for Your Team` -> `/private-ai`
   - `Websites & Custom Systems` -> `/services`
   - `Ongoing Technical Partner` -> `/technical-partner` (dedicated page inside `alexseif.com`; `/ngo-technical-partner` kept intact)
4. **Beat 4 (Selected Work):**
   - Batch 1: Plain-English headings (`Selected Work`, `Recent projects built and maintained for real teams.`, `View project ->`), clean 3x2 grid including `WordPress Optimize` (`2026-wordpress-optimize`).
   - Batch 2 (Planned): Visual carousel inspired by Dutch agency reference, showing one strong curated visual per project and revealing the full website screenshot on hover.
5. **Beat 5 (Closing CTA):** Simple human closing (`Let's Talk`).

## 3. Portfolio & Technical Backlog Notes
- `WordPress Optimize` (`https://wordpressoptimize.com`, slug `2026-wordpress-optimize`) is a core portfolio case study seeded via `backend/migrations/Version20261226140000.php` with vector logo `backend/public/uploads/logos/wordpressoptimize.svg`.
- Track open maintenance items separately in future batches:
  - Google Search Console `403` indexing diagnostic on `alexseif.com`.
  - GitHub Dependabot critical `vite` bump (`>= 8.3.7`, CVE-2026-140097).
  - Production deployment (`deployer.sh` + Doctrine migration `Version20261226140000`).
