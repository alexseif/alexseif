# Plan: Entity Logos Across Backend CMS & Frontend Showcase

## Objective
Add first-class entity logo management to the Symfony 6.4 backend (`Client` and `Project` entities + EasyAdmin upload fields + REST API), collect official logos for a curated set of flagship clients, institutions, live platforms, and agencies, and display them cleanly across the homepage trust strip, live platform cards, enterprise dossier rows, `/case-studies`, and `/case-studies/[slug]`.

## Design Decisions
1. **Curated Flagship & Active Set (~21 entities):**
   - Live Platforms (5): Greek Community of Cairo (EKK), Greek Community of Alexandria (EKA), NSCE, Nancy Zein, Olivia Tawadros Coaching.
   - Flagship Institutions, Enterprise & Media (11): SASO, Egyptian Ministry of Interior, Dubai Police Academy, Salama Cooperative Insurance, Ajel.sa, 218TV, Information Technology Institute (ITI), El Alsson School, SOHO Square Sharm El Sheikh, Cafe Supreme, barincairo.com.
   - Agencies & Experiences (5): iSoft (IdealSoft Emirates), Meem Development / SEF Academy, NileTech, MITCHDesigns, Wallety (if recoverable).
2. **Backend Storage & CMS Management (Symfony + EasyAdmin):**
   - Add nullable `logo` (`VARCHAR(255)`) column to `client` and `project` tables.
   - Expose `logo` in serializer groups (`project:read`, `client:read`).
   - Add EasyAdmin `ImageField::new('logo')` with `setBasePath('/uploads/logos')` and `setUploadDir('public/uploads/logos')` on both `ClientCrudController` and `ProjectCrudController`.
   - Store curated initial logos in `backend/public/uploads/logos/` and seed database columns via an idempotent Doctrine migration.
3. **Frontend Presentation (Dark-Mode Blueprint Aesthetic):**
   - Resolve `logoUrl` in `frontend/lib/projects.ts` from `project.logo` (or fallback to `project.client.logo`) and add `getAllClients()` for experience/agency logos.
   - Render via a reusable `EntityLogo` component with clean dark-mode medallion framing so dark and light brand marks remain legible on `#050505`.
   - Display a monochrome-to-color trust logo strip inside `VerifiedWorkSection.tsx`, plus entity logos on Live Platform cards, Enterprise Dossier rows, `/case-studies` cards, and `/case-studies/[slug]` sidebar headers.

## Tasks
1. **Task 1 (Backend Schema, EasyAdmin & API):** Add `logo` property to `Client` and `Project`, expose in EasyAdmin CRUD controllers, create and run Doctrine schema migration, verify API JSON responses, commit, check off.
2. **Task 2 (Logo Collection & Seed Migration):** Collect official logos from live sites into `backend/public/uploads/logos/`, report any unavailable logos for manual upload, create and run idempotent Doctrine data migration seeding `client.logo` and `project.logo`, verify API output, commit, check off.
3. **Task 3 (Frontend Integration & Trust Bar):** Update `frontend/lib/projects.ts`, create `EntityLogo` component, wire trust bar and card/dossier logos into `VerifiedWorkSection.tsx`, `app/page.tsx`, `app/case-studies/page.tsx`, and `app/case-studies/[slug]/page.tsx`, verify `tsc` and `npm run build`, commit, check off.
4. **Task 4 (End-to-End Verification & Check-off):** Verify rendered HTML and HTTP 200 logo responses against local API, confirm zero build errors and zero em dashes, commit final check-off.
