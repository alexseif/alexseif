# System Bible Spec: alexseif.com

This file inherits from and references the root `/var/www/alexseif.com/SPEC.md`.

## Key Architectural Invariants
- **Framework**: Next.js App Router (`frontend/app/`) + Symfony API backend (`backend/`).
- **Styling**: Tailwind CSS, generous whitespace, visual storytelling on scroll (avoid crowded cards, duplicate stat bars, and tag-pill clutter on the homepage), Lucide icons.
- **Copywriting**: Plain, human English for normal decision-makers (zero em dashes, no stiff jargon such as "Live platforms in active stewardship", "Architectural Vault", or "Engineering Dossier" on the homepage). Deep engineering details belong on inner pages (`/private-ai`, `/services`, `/technical-partner`, `/case-studies/[slug]`).
- **Structure**:
  - Dedicated service and landing pages live under `frontend/app/` (`/private-ai`, `/services`, `/technical-partner`, `/ngo-technical-partner`, `/case-studies`).
  - Portfolio projects and logos are seeded via idempotent Doctrine migrations in `backend/migrations/` and served from `backend/public/uploads/logos/`.
  - JSON-LD structured data included inline via `<script type="application/ld+json">`.
  - Routes registered in `frontend/app/sitemap.ts`.
  - Local frontend runs via `alexseif-frontend.service` (restart with `sudo systemctl restart alexseif-frontend.service` after `npm run build`).
