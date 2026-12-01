# Plan: Tech Stack Grid Expansion (21 Production Technologies)

## Objective
Expand the homepage `Core Technologies & Production Systems` grid (`TechStackGrid.tsx`) from 13 items to a balanced 21-item (3x7) layout incorporating WordPress, Drupal, DigitalOcean, Antigravity (AGY), Nginx, Redis, GitHub Actions, and AWS.

## Architecture & Scope
- **Files to Modify**:
  - `frontend/components/home/TechStackGrid.tsx`: Add 8 verified `24x24` official SVG paths and order all 21 technologies into 3 balanced rows of 7.

## Tasks
1. **Task 1: Expand TechStackGrid Component**
   - Add WordPress, Drupal, Antigravity, Redis, Nginx, DigitalOcean, AWS, and GitHub Actions with official monochrome SVG paths.
   - Acceptance Criteria: `npx tsc --noEmit` passes with exit code 0.
2. **Task 2: Rebuild Production Assets & Restart Local Service**
   - Run `npm run build`, sync `.standalone`, apply `chmod -R a+rX .next .standalone`, restart `alexseif-frontend.service`, and verify live rendering and asset HTTP 200 responses on `https://alexseif.local/`.
   - Acceptance Criteria: Live HTML contains all 8 new technologies and every referenced `/_next/static/chunks/*` asset returns HTTP 200.
