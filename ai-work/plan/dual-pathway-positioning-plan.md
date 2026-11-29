---
objective: ai-work/OBJECTIVE.md
spec: ai-work/spec/dual-pathway-positioning-spec.md
status: complete
---

# Plan: Dual-Pathway Positioning and Client Comfort Alignment

## Description
Execute the business positioning realignments specified in `ai-work/spec/dual-pathway-positioning-spec.md`. The plan updates the homepage hero section, refines the client continuity metrics, builds the "Two Ways to Work Together" dual-pathway component, creates the dedicated `/services` page with Sandcastle Holdings LLC corporate credentials, registers routes in sitemap and navigation, and empirically verifies the build.

## Precedence Graph
```mermaid
graph TD
    T1[Task 1: Update HeroSection.tsx] --> T2[Task 2: Refine StatCounterSection.tsx Copy]
    T2 --> T3[Task 3: Build WaysToWorkTogetherSection Component]
    T3 --> T4[Task 4: Build Dedicated /services Page]
    T4 --> T5[Task 5: Integrate Section in Homepage & Dock]
    T5 --> T6[Task 6: Update Footer and Sitemap Routes]
    T6 --> T7[Task 7: Build Verification and Typecheck]
    T7 --> T8[Task 8: Per-Task Git Commit and Sign-Off]
```

## Phased Plan

### Phase 1: Hero & Metric Realignment
- Refactor `frontend/components/home/HeroSection.tsx`:
  - Set title to `Software Architect | Full-Stack Developer (20+ Years Web Engineering)`.
  - Set headline to `Software Architecture Built to Endure`.
  - Set subhead highlighting 20+ years of steady internet delivery across PHP, MySQL, Symfony, Drupal, WordPress, DevOps, and multi-year stewardship.
  - Remove joke ("20 years of Web Development copy-pasting until AI came along").
  - Configure primary buttons: "Ways to Work Together" (anchors to `#ways-to-work`) and "View Case Studies" (links to `/case-studies`).
- Update `frontend/components/home/StatCounterSection.tsx`:
  - Update continuity subtext: "Proud of my multi-year relationships taking custody of digital platforms and keeping them running smoothly."
- Acceptance Criteria: Hero reflects calm pride and authority, zero jokes, zero em dashes.

### Phase 2: Dual Pathway Section (`WaysToWorkTogetherSection.tsx`)
- Implement `frontend/components/home/WaysToWorkTogetherSection.tsx`:
  - Responsive two-column grid (`grid-cols-1 lg:grid-cols-2`).
  - Column 1: Direct Hire (Employment & Embedded Leadership) detailing roles, structure, deliverables, and CTAs (Brevo chat/email and `/resume` link).
  - Column 2: Corporate B2B Contract (Sandcastle Holdings LLC, CR #62661 / Tax ID: 783-874-197) detailing managed operations, retainers, SLAs, software engineering, and CTAs (Brevo chat/email and `/services` link).
  - Low-friction contact points with direct channels.
- Acceptance Criteria: Clean dark-mode card styling, matching brand typography, accessible anchor id `ways-to-work`.

### Phase 3: Dedicated `/services` Standalone Page
- Create `frontend/app/services/page.tsx`:
  - Full breakdown of both engagement models.
  - Clear presentation of Sandcastle Holdings LLC legal and tax credentials.
  - Detailed service breakdowns: Bespoke Engineering, 24/7 DevOps, Asset Custody & Webmastering, High-Speed Hosting, Practical AI.
  - Structured JSON-LD metadata for `Service`, `Organization`, and `Person`.
- Acceptance Criteria: Valid page with full corporate details, zero em dashes, and functional contact triggers.

### Phase 4: Layout, Navigation & Route Registration
- Mount `WaysToWorkTogetherSection` inside `frontend/app/page.tsx` directly following `StatCounterSection`.
- Add link to `/services` in `frontend/components/Footer.tsx`.
- Register `/services` in `frontend/app/sitemap.ts` (`priority: 0.85`, `changeFrequency: weekly`).
- Acceptance Criteria: Route navigable, sitemap updated, smooth scroll functioning.

### Phase 5: Empirical Verification & Git Commit
- Run `npm run build` in `frontend/`.
- Validate zero TypeScript errors, clean route generation, and zero em dashes in generated artifacts.
- Execute git commit documenting the delivery.
- Acceptance Criteria: `npm run build` exits with code 0, clean git status on `master`.

## Cost Estimates
| Phase | Estimated Tokens | Estimated Cost (USD) |
|---|---|---|
| Phase 1: Hero & Stats Alignment | ~2,500 | ~$0.010 |
| Phase 2: WaysToWork Component | ~3,500 | ~$0.014 |
| Phase 3: /services Dedicated Page | ~4,000 | ~$0.016 |
| Phase 4: Layout, Nav & Sitemap | ~1,500 | ~$0.006 |
| Phase 5: Build Verification & Commit | ~1,500 | ~$0.006 |
| **Total** | **~13,000** | **~$0.052** |
