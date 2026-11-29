# Todo: Dual-Pathway Positioning and Client Comfort Alignment

- [x] **Task 1: Update HeroSection.tsx Brand Copy & Actions**
  - **Prerequisites**: Approved `ai-work/spec/dual-pathway-positioning-spec.md`.
  - **File**: `frontend/components/home/HeroSection.tsx`
  - **Details**:
    - Update title to `Software Architect | Full-Stack Developer (20+ Years Web Engineering)`.
    - Update headline to `Software Architecture Built to Endure`.
    - Replace self-deprecating joke with grounded subhead emphasizing 20+ years of steady delivery (PHP, MySQL, Symfony, Drupal, WordPress, DevOps) and multi-year client stewardship.
    - Add dual primary buttons: "Ways to Work Together" (anchored to `#ways-to-work`) and "View Case Studies" (linked to `/case-studies`).
  - **Validation**: Inspect `HeroSection.tsx` to confirm copy changes, removal of joke, and zero em dashes.

- [x] **Task 2: Refine Client Continuity Copy in StatCounterSection.tsx**
  - **Prerequisites**: Task 1 complete.
  - **File**: `frontend/components/home/StatCounterSection.tsx`
  - **Details**: Update the Continuity card subtext to: `Proud of my multi-year relationships taking custody of digital platforms and keeping them running smoothly.`
  - **Validation**: Confirm wording exactly matches executive brief in `StatCounterSection.tsx`.

- [x] **Task 3: Build WaysToWorkTogetherSection Component**
  - **Prerequisites**: Task 2 complete.
  - **File**: `frontend/components/home/WaysToWorkTogetherSection.tsx`
  - **Details**:
    - Create responsive 2-column card component with id `ways-to-work`.
    - Card 1: Direct Hire (Employment & Embedded Leadership) detailing roles, engagement terms, deliverables, and CTAs (Brevo chat/email and link to `/resume`).
    - Card 2: Corporate B2B Contract (Sandcastle Holdings LLC, CR #62661 / Tax ID: 783-874-197) detailing software engineering, 24/7 DevOps, asset custody, hosting, practical AI, and CTAs (Brevo chat/email and link to `/services`).
    - Low-friction contact actions with clear indicators.
  - **Validation**: Check component imports, TypeScript props, CSS utility classes, and zero em dashes.

- [x] **Task 4: Build Dedicated /services Standalone Page**
  - **Prerequisites**: Task 3 complete.
  - **File**: `frontend/app/services/page.tsx`
  - **Details**:
    - Build comprehensive services page detailing both direct hire and Sandcastle Holdings B2B engagement models.
    - Include legal entity credentials (Sandcastle Holdings LLC, CR #62661 / Tax ID: 783-874-197).
    - Include detailed SLA terms, asset custody protocols, and direct low-friction contact channels.
    - Add semantic Schema.org JSON-LD for `Service`, `Organization`, and `Person`.
  - **Validation**: File exists, compiles cleanly, and adheres to design system.

- [x] **Task 5: Mount Section into Homepage Layout**
  - **Prerequisites**: Tasks 3 and 4 complete.
  - **File**: `frontend/app/page.tsx`
  - **Details**: Import and render `WaysToWorkTogetherSection` right after `StatCounterSection`.
  - **Validation**: Verify homepage layout order and anchor target `#ways-to-work`.

- [x] **Task 6: Update Footer and Sitemap Routes**
  - **Prerequisites**: Task 5 complete.
  - **Files**: `frontend/components/Footer.tsx`, `frontend/app/sitemap.ts`
  - **Details**:
    - Add `/services` link in `Footer.tsx` alongside `/resume`.
    - Register `/services` in `sitemap.ts` (`priority: 0.85`, `changeFrequency: weekly`).
  - **Validation**: Check that footer links to `/services` and sitemap includes entry.

- [x] **Task 7: Build Verification and TypeScript Typecheck**
  - **Prerequisites**: Tasks 1-6 complete.
  - **Commands**: `npm run build` inside `frontend/`.
  - **Validation**: Zero TypeScript errors, zero lint warnings, and exit code 0.

- [x] **Task 8: Per-Task Git Commit and Sign-Off**
  - **Prerequisites**: Task 7 passes.
  - **Commands**: `git add . && git commit -m "feat(positioning): integrate dual engagement pathways and client comfort messaging"`
  - **Validation**: Clean git working tree on `master`.
