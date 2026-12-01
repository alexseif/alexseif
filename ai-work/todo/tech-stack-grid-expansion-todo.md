# Todo: Tech Stack Grid Expansion

- [x] **Task 1: Expand TechStackGrid Component**
  - **Action**: Update `frontend/components/home/TechStackGrid.tsx` with 8 new official SVG icons (21 total, 3x7 layout).
  - **Verification**: `cd frontend && npx tsc --noEmit`
  - **Commit**: `feat(home): expand TechStackGrid to 21 production technologies`

- [x] **Task 2: Rebuild Production Assets & Restart Local Service**
  - **Action**: Rebuild Next.js production assets, sync `.standalone`, fix permissions, restart `alexseif-frontend.service`, and verify live HTML/CSS on `https://alexseif.local/`.
  - **Verification**: `npm run build`, `systemctl is-active alexseif-frontend`, live `curl` verification.
  - **Commit**: `docs(home): finalize tech stack grid expansion checklist`
