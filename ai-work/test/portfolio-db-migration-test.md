# Test Suite: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Test File:** `ai-work/test/portfolio-db-migration-test.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  

## 1. Database Integrity Tests
- [x] Obsolete tables (`blog_post`, `diagnostic_submission`, `intake_form_submission`, `messenger_messages`, `doctrine_migration_versions`) dropped.
- [x] `user` table exists with `alex.seif@gmail.com` preserved and `ROLE_ADMIN`.
- [x] `client` table exists with proper indexes (`slug` UNIQUE).
- [x] `project` table exists with foreign key `client_id` pointing to `client.id`.

## 2. Backend & Security Tests
- [x] Symfony console boots without errors (`bin/console about`).
- [x] Doctrine mapping validation passes (`bin/console doctrine:schema:validate`).
- [x] Security firewall throttles brute force attempts on `/login`.
- [x] EasyAdmin dashboard accessible at `/admin`.
- [x] Vite compiles admin assets successfully (`npm run build`).

## 3. Data Migration Verification
- [x] All 51 projects (including 17 selected/featured) imported into `project` table.
- [x] Unique clients (52) created in `client` table with appropriate tenures.
- [x] All frontmatter attributes (tags, tech_stack, subtitle, selected) intact in database.
- [x] Markdown bodies preserved with zero character truncation.

## 4. API & Frontend Verification
- [x] `GET /api/projects` returns 200 OK with valid JSON array.
- [x] `GET /api/projects/2026-barincairo` returns 200 OK with expected content.
- [x] `GET /api/clients` returns 200 OK with client list.
- [x] Next.js `npm run build` succeeds in `frontend/` (62/62 routes generated).
- [x] TypeScript validation (`npx tsc --noEmit`) passes with zero errors.
