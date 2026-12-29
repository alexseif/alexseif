# Todo: Private AI Visual Story & Animated Diagram

**Spec:** [private-ai-visual-story-spec.md](../spec/private-ai-visual-story-spec.md)  
**Plan:** [private-ai-visual-story-plan.md](../plan/private-ai-visual-story-plan.md)  
**Build Discipline:** Strictly enforce the 4-phase `/build` loop (`Implement -> Verify -> Commit -> Check-off`) on every task.

---

- [x] **Task 1: Build `PrivateAiStoryDiagram.tsx` (Shared Scenario-Driven Animated Diagram)**
  - **Pre-requisites:** Plan approved by user.
  - **Scope:**
    - Create `frontend/components/private-ai/PrivateAiStoryDiagram.tsx` (`"use client"`).
    - Implement 3 scenarios (`general`, `ngo`, `law`) with realistic active files and padlocked restricted cabinets.
    - Implement `Plain English (ELI5)` (default) and `Technical View (IT / CTO)` toggle incorporating the real engineering stack contract.
    - Implement animated SVG + Framer Motion sealed boundary with upward `BLOCKED: 0% LEAKED` barrier toward Public Cloud AI and internal data flow pulses.
    - Implement live Answer Card toggling between `Verified Citation` (`[Document, Page]` clickable source snippet) and `Honest Refusal` (`[NOT IN YOUR FILES]` + `غير وارد في المستندات` for Law).
    - Support `useReducedMotion()`, responsive horizontal desktop / vertical mobile layout, and full ARIA semantics.
  - **Validation Steps:**
    - Run `cd frontend && npx tsc --noEmit` (exit 0).
    - Verify zero em dashes in `PrivateAiStoryDiagram.tsx`.
    - Commit task atomically.

- [x] **Task 2: Build `PrivateAiVisualProof.tsx` (Public vs. Private Proof & Workflow Contrast Strips)**
  - **Pre-requisites:** Plan approved by user (can run after Task 1).
  - **Scope:**
    - Create `frontend/components/private-ai/PrivateAiVisualProof.tsx`.
    - Implement `PublicVsPrivateComparison` showing `0%` external training, `1/4` naive recall vs. `4/4` tuned recall, and `100%` honest refusal in plain English.
    - Implement `WorkflowContrastStrip` with `ngo` and `law` Before vs. After timeline visuals.
    - Keep pricing figures completely absent.
  - **Validation Steps:**
    - Run `cd frontend && npx tsc --noEmit` (exit 0).
    - Verify zero em dashes and zero pricing language in `PrivateAiVisualProof.tsx`.
    - Commit task atomically.

- [x] **Task 3: Integrate Visual Story & Restored `GdprBadge` on `/private-ai` Hub**
  - **Pre-requisites:** Task 1 and Task 2 completed.
  - **Scope:**
    - Update `frontend/app/private-ai/page.tsx` to embed `<PrivateAiStoryDiagram defaultScenario="general" allowScenarioSwitch />`, `<PublicVsPrivateComparison />`, and `<GdprBadge />` in the privacy section.
    - Align section flow with the "Locked Research Room" ELI5 story without altering existing SEO metadata, canonical URL, or JSON-LD structure.
  - **Validation Steps:**
    - Run `cd frontend && npx tsc --noEmit` (exit 0).
    - Verify zero em dashes and valid JSON-LD in `frontend/app/private-ai/page.tsx`.
    - Commit task atomically.

- [x] **Task 4: Integrate Visual Story & Restored `GdprBadge` on `/private-ai/ngo-eoi`**
  - **Pre-requisites:** Task 1 and Task 2 completed.
  - **Scope:**
    - Update `frontend/app/private-ai/ngo-eoi/page.tsx` to embed `<PrivateAiStoryDiagram defaultScenario="ngo" allowScenarioSwitch={false} />`, `<WorkflowContrastStrip variant="ngo" />`, and `<GdprBadge compact />`.
    - Highlight the zero-anxiety Stage A "Shadow & Reproduce" readiness audit (2 to 3 past EOIs, zero email/inbox scanning) without mentioning pricing.
  - **Validation Steps:**
    - Run `cd frontend && npx tsc --noEmit` (exit 0).
    - Verify zero em dashes and intact metadata/JSON-LD in `frontend/app/private-ai/ngo-eoi/page.tsx`.
    - Commit task atomically.

- [x] **Task 5: Integrate Visual Story & Restored `GdprBadge` on `/private-ai/law-firms` and Remove Unused `ArchitecturePipeline.tsx`**
  - **Pre-requisites:** Task 1 and Task 2 completed.
  - **Scope:**
    - Update `frontend/app/private-ai/law-firms/page.tsx` to embed `<PrivateAiStoryDiagram defaultScenario="law" allowScenarioSwitch={false} />`, `<WorkflowContrastStrip variant="law" />`, and `<GdprBadge compact />`.
    - Verify zero imports of `ArchitecturePipeline.tsx` remain anywhere in `frontend/`, then remove `frontend/components/private-ai/ArchitecturePipeline.tsx`.
  - **Validation Steps:**
    - Grep `frontend/` for `ArchitecturePipeline` (zero matches).
    - Run `cd frontend && npx tsc --noEmit` (exit 0).
    - Verify zero em dashes and intact metadata/JSON-LD in `frontend/app/private-ai/law-firms/page.tsx`.
    - Commit task atomically.

- [x] **Task 6: Production Build, Local Runtime Reload & Live Browser Verification**
  - **Pre-requisites:** Tasks 1 through 5 completed and committed.
  - **Scope:**
    - Run `cd frontend && npm run build`.
    - Sync standalone build if used by local PM2 and reload `alexseif-frontend`.
    - Verify HTTP 200 on `http://alexseif.local/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms`.
    - Verify via headless browser (desktop + mobile viewports): zero console errors, zero hydration warnings, interactive toggles functioning (Scenario tabs, ELI5 vs. Technical View, Verified Citation vs. Honest Refusal), `GdprBadge` visible on all 3 pages, and zero em dashes in rendered text.
  - **Validation Steps:**
    - All build, HTTP, and headless browser checks pass with exit code 0.
    - Check off all completed tasks in `ai-work/todo/private-ai-visual-story-todo.md` and commit checklist update locally (do not push/deploy without explicit user approval).
