# Todo: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Todo File:** `ai-work/todo/portfolio-db-migration-todo.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  

- [ ] Task 1: Clean up obsolete tables in `alexseif` MySQL database and verify `user` table integrity
- [ ] Task 2: Initialize Symfony 6.4 backend skeleton in `/var/www/alexseif.com/backend` with Composer dependencies
- [ ] Task 3: Configure backend environment (`.env.local`), database connection, Nelmio CORS, and security firewall with login throttling
- [ ] Task 4: Implement Doctrine entities (`User`, `Client`, `Project`) and execute migrations
- [ ] Task 5: Configure Vite (`pentatrion/vite-bundle`) and EasyAdmin 4 dashboard controllers
- [ ] Task 6: Implement and execute data import command (`bin/console app:import-portfolio`) to migrate all projects and experiences into MySQL
- [ ] Task 7: Implement REST API controller (`/api/projects`, `/api/projects/{slug}`, `/api/clients`) and verify endpoints
- [ ] Task 8: Integrate Next.js frontend (`frontend/lib/projects.ts`) with the Symfony API and run verification builds (`npm run build`, `npm run lint`)
