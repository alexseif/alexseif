# Implementation Plan: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Plan File:** `ai-work/plan/portfolio-db-migration-plan.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  
> **Spec Reference:** `ai-work/spec/portfolio-db-migration-spec.md`  

---

## High-Level Execution Phases

### Phase 1: Database Housekeeping
- Drop obsolete tables: `blog_post`, `diagnostic_submission`, `intake_form_submission`, `messenger_messages`, `doctrine_migration_versions`.
- Verify `user` table remains intact with `alex.seif@gmail.com`.

### Phase 2: Symfony 6.4 Backend Scaffold & Configuration
- Create Symfony 6.4 skeleton inside `/var/www/alexseif.com/backend`.
- Install bundles: Doctrine ORM, Doctrine Migrations, Security, EasyAdmin 4, Nelmio CORS, Pentatrion Vite Bundle, Serializer, Validator.
- Configure `.env.local` for MySQL connection to `alexseif`.
- Configure security firewall, user provider for `User`, password hashing, login throttling, and CORS.

### Phase 3: Doctrine Entities & Migrations
- Model `User`, `Client`, and `Project` entities with Doctrine attributes.
- Generate and execute database migrations.
- Verify foreign key constraints and schema creation in MySQL.

### Phase 4: Vite & EasyAdmin Setup
- Initialize Vite configuration with `pentatrion/vite-bundle`.
- Configure `DashboardController`, `ClientCrudController`, and `ProjectCrudController`.
- Compile assets with Vite and verify EasyAdmin interface loads.

### Phase 5: Data Migration Console Command
- Create `App\Command\ImportPortfolioCommand` (`bin/console app:import-portfolio`).
- Parse `experiences/*.yaml` to seed client tenures.
- Parse `projects/*.md` and `projects/selected/*.md` to seed projects linked to their clients.
- Run migration command and verify record counts and data fidelity.

### Phase 6: REST API Controller
- Create `App\Controller\Api\ProjectApiController` with endpoints:
  - `GET /api/projects`
  - `GET /api/projects/{slug}`
  - `GET /api/clients`
- Verify JSON responses with curl.

### Phase 7: Next.js Frontend Integration & Build Verification
- Update `frontend/lib/projects.ts` to fetch from the Symfony API.
- Maintain fallback support if backend is unreachable during static builds.
- Run `npm run build` and `npm run lint` in `frontend/`.
- Verify `/case-studies`, `/case-studies/[slug]`, and homepage rendering.
