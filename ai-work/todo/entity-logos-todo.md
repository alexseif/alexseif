# Todo: Entity Logos Across Backend CMS & Frontend Showcase

- [x] Task 1: Add nullable `logo` field to `Client` and `Project` entities, configure EasyAdmin `ImageField` uploads (`public/uploads/logos`), create and run Doctrine schema migration, verify `/api/projects` and `/api/clients`, commit.
- [x] Task 2: Collect official logos for curated flagship entities into `backend/public/uploads/logos/`, create and run idempotent Doctrine seed migration updating `client.logo` and `project.logo`, verify API output, commit.
- [x] Task 3: Add `logoUrl` resolution and `getAllClients()` in `frontend/lib/projects.ts`, create `EntityLogo` component, wire homepage trust strip and card/dossier logos, verify TypeScript and Next.js build, commit.
- [x] Task 4: Run end-to-end verification (HTTP 200 on pages and logo assets, zero build/lint errors, zero em dashes), commit final check-off.
- [x] Task 5: Update `deployer.sh` to enforce `backend/public/uploads/logos` Nginx/PHP-FPM permissions and post-deploy HTTP checks, verify syntax, commit.
