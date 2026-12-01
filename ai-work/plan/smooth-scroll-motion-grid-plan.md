# Plan: Smooth Scrolling, Architectural Motion, and Still Blueprint Grid

## Objective
Upgrade the `alexseif.com` frontend experience with:
1. Inertial smooth scrolling via `lenis` (wheel, trackpad, and anchor links), respecting `prefers-reduced-motion` and excluding `/resume`.
2. Restrained, architectural Framer Motion animations across the homepage and shared route transitions.
3. A fixed, GPU-composited viewport blueprint grid backdrop that stays completely still while page content scrolls over it.

## Architecture & Scope
- **New Files**:
  - `frontend/components/BlueprintBackdrop.tsx`: Fixed viewport grid backdrop (`z-0`, `pointer-events-none`, `print:hidden`, disabled on `/resume`).
  - `frontend/components/SmoothScrollProvider.tsx`: Client-side Lenis smooth scrolling provider with anchor link handling, route reset, `/resume` opt-out, and reduced-motion guard.
  - `frontend/components/motion/MotionPrimitives.tsx`: Reusable Framer Motion primitives (`MotionProvider`, `Reveal`, `StaggerContainer`, `StaggerItem`, `Hairline`, `CountUpValue`).
- **Modified Files**:
  - `frontend/package.json` & `frontend/package-lock.json`: Add `lenis`.
  - `frontend/app/globals.css`: Fixed backdrop grid styles, transparent `.blueprint-grid` container override, and Lenis CSS rules.
  - `frontend/app/layout.tsx`: Mount `BlueprintBackdrop`, `MotionProvider`, and `SmoothScrollProvider`.
  - `frontend/app/template.tsx`: Smooth Framer Motion route entrance over the fixed backdrop.
  - `frontend/components/home/HeroSection.tsx`: Choreographed hero entrance and subtle scroll indicator motion.
  - `frontend/components/home/StatCounterSection.tsx`: Translucent background for fixed grid visibility + scroll-triggered count-up animations.
  - `frontend/components/home/WaysToWorkTogetherSection.tsx`: Translucent background for fixed grid visibility + staggered pathway card reveals and hover lift.
  - `frontend/components/home/CaseStudiesSection.tsx` & `frontend/components/home/TechStackGrid.tsx`: Staggered case study card and stack icon reveals.
  - `frontend/components/home/SpecializedOfferingsSection.tsx`: Staggered 3-column engagement card reveals.
  - `frontend/components/home/FloatingActionDock.tsx`: Delayed smooth slide-up entrance.
- **Preserved Assets**:
  - `frontend/app/resume/page.tsx`: Untouched for clean printing and PDF generation.
  - Interior pages (`/services`, `/case-studies`, `/ai-systems`, `/ngo-technical-partner`, `/requirements-elicitation`, `/php-emergency-patch`): Automatically inherit the fixed backdrop via `.blueprint-grid` and shared route transition via `template.tsx` without per-page edits.

## Tasks
1. **Task 1: Fixed GPU-Composited Blueprint Grid Backdrop**
   - Add `BlueprintBackdrop.tsx`, mount in `layout.tsx`, update `.blueprint-grid` in `globals.css`, and make `StatCounterSection` and `WaysToWorkTogetherSection` translucent.
   - Acceptance Criteria: Blueprint grid stays still on scroll across all non-resume pages, remains visible behind every homepage section, and builds cleanly.
2. **Task 2: Inertial Smooth Scrolling with Lenis**
   - Install `lenis`, create `SmoothScrollProvider.tsx`, add Lenis CSS rules in `globals.css`, and wrap app content in `layout.tsx`.
   - Acceptance Criteria: Wheel and `#ways-to-work` anchor scrolling glide smoothly; `/resume` and `prefers-reduced-motion: reduce` opt out cleanly; build passes.
3. **Task 3: Architectural Motion Primitives & Shared Route Transition**
   - Create `MotionPrimitives.tsx`, wrap app in `MotionProvider` (`reducedMotion="user"`), and upgrade `template.tsx` route entrance.
   - Acceptance Criteria: Shared primitives typecheck cleanly and route entrance glides smoothly over the still backdrop.
4. **Task 4: Choreographed Homepage Animations**
   - Integrate motion choreography into `HeroSection`, `StatCounterSection`, `WaysToWorkTogetherSection`, `CaseStudiesSection`, `TechStackGrid`, `SpecializedOfferingsSection`, and `FloatingActionDock`.
   - Acceptance Criteria: All homepage sections animate smoothly on load/scroll with `once: true` and honor reduced motion; zero layout shifts or TypeScript errors.
5. **Task 5: Final Empirical Verification**
   - Execute `npx tsc --noEmit` and `npm run build` in `frontend/`.
   - Acceptance Criteria: Exit code 0 for TypeScript and Next.js production build.
