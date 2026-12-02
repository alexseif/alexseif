# Plan: Document Nancy Zein Project Case Study (`2026-nancyzein`)

> **Plan File:** `ai-work/plan/nancyzein-case-study-plan.md`  
> **Topic:** `nancyzein` | **Action:** `case-study`

## Objective
Document the completed `nancyzein.com` WordPress FSE migration and booking platform as a featured (`selected = true`) architectural case study on `alexseif.com`, including the live brand emblem logo, live homepage screenshot, and userflow architecture diagram, using an idempotent Doctrine migration for repeatable local and production deployment.

## Tasks
1. **Task 1: Visual Assets (`frontend/public/case-studies/nancyzein/`)**
   - Package Nancy Zein's live circular dark-earth emblem (`svg-image-2.svg`) into `frontend/public/case-studies/nancyzein/logo.svg`.
   - Capture a clean `1440x900` no-scrollbar screenshot of `https://nancyzein.com/` and convert it to WebP (`frontend/public/case-studies/nancyzein/homepage-desktop.webp`).
   - Visually inspect both assets and commit.

2. **Task 2: Case Study Markdown Image Renderer (`frontend/app/case-studies/[slug]/page.tsx`)**
   - Add a custom `img` handler inside the `react-markdown` `components` map to render logo badges (`title === "logo"`) in a compact framed strip and screenshots in a blueprint viewport frame.
   - Verify with `npm run build` and commit.

3. **Task 3: Doctrine Data Migration (`backend/migrations/Version20261202120000.php`)**
   - Create an idempotent Doctrine migration inserting/updating `2026-nancyzein` under `independent-consultancy` with `selected = 1`, `interview_completed = 1`, verified higher PageSpeed figures (Mobile 98 / Desktop 97, 130ms TTFB, 1.3s LCP, 0.004 CLS, 0ms TBT), logo, screenshot, and ASCII userflow diagram.
   - Run `php bin/console doctrine:migrations:migrate --no-interaction`, verify via `http://api.alexseif.local/api/projects/2026-nancyzein`, verify frontend build/rendering, and commit.

4. **Task 4: Checklist Finalization**
   - Finalize `ai-work/todo/nancyzein-case-study-todo.md` and commit.
