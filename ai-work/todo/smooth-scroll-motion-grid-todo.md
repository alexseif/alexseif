# Todo: Smooth Scrolling, Architectural Motion, and Still Blueprint Grid

- [x] **Task 1: Fixed GPU-Composited Blueprint Grid Backdrop**
  - **Action**: Create `frontend/components/BlueprintBackdrop.tsx`, mount in `frontend/app/layout.tsx`, update `frontend/app/globals.css`, and make `StatCounterSection` and `WaysToWorkTogetherSection` backgrounds translucent.
  - **Verification**: `cd frontend && npx tsc --noEmit`
  - **Commit**: `feat(ui): render blueprint grid on fixed GPU-composited backdrop`

- [x] **Task 2: Inertial Smooth Scrolling with Lenis**
  - **Action**: Install `lenis`, create `frontend/components/SmoothScrollProvider.tsx`, add Lenis CSS rules in `frontend/app/globals.css`, and mount in `frontend/app/layout.tsx`.
  - **Verification**: `cd frontend && npx tsc --noEmit`
  - **Commit**: `feat(scroll): add Lenis inertial smooth scrolling provider`

- [x] **Task 3: Architectural Motion Primitives & Shared Route Transition**
  - **Action**: Create `frontend/components/motion/MotionPrimitives.tsx`, mount `MotionProvider` in `frontend/app/layout.tsx`, and update `frontend/app/template.tsx`.
  - **Verification**: `cd frontend && npx tsc --noEmit`
  - **Commit**: `feat(motion): add architectural motion primitives and route transitions`

- [x] **Task 4: Choreographed Homepage Animations**
  - **Action**: Add restrained Framer Motion choreography to `HeroSection`, `StatCounterSection`, `WaysToWorkTogetherSection`, `CaseStudiesSection`, `TechStackGrid`, `SpecializedOfferingsSection`, and `FloatingActionDock`.
  - **Verification**: `cd frontend && npx tsc --noEmit && npm run build`
  - **Commit**: `feat(home): add choreographed architectural animations across homepage`

- [x] **Task 5: Final Empirical Verification**
  - **Action**: Verify clean production build, check git log, and finalize checklist.
  - **Verification**: `cd frontend && npx tsc --noEmit && npm run build`
  - **Commit**: `docs(motion): finalize smooth scroll and animation checklist`
