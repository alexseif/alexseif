# Todo: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Todo File:** `ai-work/todo/portfolio-db-migration-todo.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  

- [x] Task 1: Clean up obsolete tables in `alexseif` MySQL database and verify `user` table integrity
- [x] Task 2: Initialize Symfony 6.4 backend skeleton in `/var/www/alexseif.com/backend` with Composer dependencies
- [x] Task 3: Configure backend environment (`.env.local`), database connection, Nelmio CORS, and security firewall with login throttling
- [x] Task 4: Implement Doctrine entities (`User`, `Client`, `Project`) and execute migrations
- [x] Task 5: Configure Vite (`pentatrion/vite-bundle`) and EasyAdmin 4 dashboard controllers
- [x] Task 6: Implement and execute data import command (`bin/console app:import-portfolio`) to migrate all projects and experiences into MySQL
- [x] Task 7: Implement REST API controller (`/api/projects`, `/api/projects/{slug}`, `/api/clients`) and verify endpoints
- [x] Task 8: Integrate Next.js frontend (`frontend/lib/projects.ts`) with the Symfony API and run verification builds (`npm run build`, `npm run lint`)
- [x] Task 9: Refactor Client/Project domain model so Client records represent the 6 canonical experiences from `experiences/*.yaml` with idempotent ingestion and `--fresh` truncation
- [x] Task 10: Configure EasyAdmin 5 fields, Remember Me authentication, local domain separation, and update `deployer.sh` for automated production deployment
