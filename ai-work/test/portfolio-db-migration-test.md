# Test Suite: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Test File:** `ai-work/test/portfolio-db-migration-test.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  

## 1. Database Integrity Tests
- [ ] Obsolete tables (`blog_post`, `diagnostic_submission`, `intake_form_submission`, `messenger_messages`, `doctrine_migration_versions`) dropped.
- [ ] `user` table exists with `alex.seif@gmail.com` preserved and `ROLE_ADMIN`.
- [ ] `client` table exists with proper indexes (`slug` UNIQUE).
- [ ] `project` table exists with foreign key `client_id` pointing to `client.id`.

## 2. Backend & Security Tests
- [ ] Symfony console boots without errors (`bin/console about`).
- [ ] Doctrine mapping validation passes (`bin/console doctrine:schema:validate`).
- [ ] Security firewall throttles brute force attempts on `/login`.
- [ ] EasyAdmin dashboard accessible at `/admin`.
- [ ] Vite compiles admin assets successfully (`npm run build`).

## 3. Data Migration Verification
- [ ] All 34 projects and 17 selected projects imported into `project` table.
- [ ] Unique clients created in `client` table with appropriate tenures.
- [ ] All frontmatter attributes (tags, tech_stack, subtitle, selected) intact in database.
- [ ] Markdown bodies preserved with zero character truncation.

## 4. API & Frontend Verification
- [ ] `GET /api/projects` returns 200 OK with valid JSON array.
- [ ] `GET /api/projects/2026-barincairo` returns 200 OK with expected content.
- [ ] `GET /api/clients` returns 200 OK with client list.
- [ ] Next.js `npm run build` succeeds in `frontend/`.
- [ ] Next.js `npm run lint` succeeds in `frontend/`.
