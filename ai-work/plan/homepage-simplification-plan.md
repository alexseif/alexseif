# Plan: Homepage Simplification & Plain-English Redesign

**Spec:** `ai-work/spec/homepage-simplification-spec.md`  
**Status:** Batch 1 Complete (Local Committed); Batch 2 Queued

## Batch 1: Foundation, Plain-English Homepage, `/technical-partner`, and WordPress Optimize (Done)
1. Seed `WordPress Optimize` (`2026-wordpress-optimize`) in Symfony backend via `backend/migrations/Version20261226140000.php` and vector mark `backend/public/uploads/logos/wordpressoptimize.svg` (commit `025f4227`).
2. Simplify homepage Beats 1 to 4 (`HeroSection`, new `ClientLogosSection` with larger logos, `ServicePillarsSection`, `VerifiedWorkSection`, `HowWeWorkSection`, `ContactSection`), add dedicated `/technical-partner` page, update metadata and sitemap (commit `7a38daa0`).
3. Verify locally (`php -l`, Doctrine migration + schema validate, `tsc --noEmit`, `npm run build`, SSR HTTP 200 checks, zero em dashes).

## Batch 2: Visual Showcase & Inner-Page Polish (Next)
1. Review live Batch 1 on `http://alexseif.local/` after restarting `alexseif-frontend.service` and capture copy/spacing refinements.
2. Build Beat 4 visual project carousel (curated hero image per project with full website screenshot preview on hover).
3. Review inner pages (`/services`, `/private-ai`, `/case-studies`, `/resume`) for plain-English consistency and generous spacing.
4. Resolve open maintenance items (GSC `403` check + `vite` Dependabot bump to `>= 8.3.7`).
5. Push `master` and run production deployment (`deployer.sh` + Doctrine migrations).
