# Plan: Document Packing Representations Case Study

## Objective
Document `https://packingrep.com/` (`2026-packing-representations`) in the Symfony MySQL portfolio database with its official vector logo (`packingrep.svg`), following `project-narrator` anti-AI copy standards and displaying it in the Homepage Trust Bar and `/case-studies`.

## Tasks
1. Copy `Assets/logo.svg` into `backend/public/uploads/logos/packingrep.svg`, add idempotent Doctrine seed migration `backend/migrations/Version20261223123000.php`, update `LIGHT_PLATE_FILES` in `frontend/components/EntityLogo.tsx`, run migrations, verify API, HTTP 200 logo delivery, TypeScript, Next.js build, and zero em dashes, commit and check off.
