---
objective: ai-work/OBJECTIVE.md
spec: ai-work/spec/private-ai-visual-story-spec.md
status: in progress
author: Alex Seif
organization: Sandcastle Holdings LLC
date: 2026-12-29
---

# Plan: Private AI Visual Story & Animated Diagram

## Description

Implement a buyer-first visual narrative and shared scenario-driven animated diagram across all three Private AI pages (`/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms`). The diagram communicates the "Locked Research Room" mental model in plain English (ELI5) by default while offering an optional Technical View toggle for IT/CTO reviewers, alongside live verified citation and honest refusal states, empirical visual proof comparisons, and the restored GDPR-aligned architecture badge. Pricing numbers are intentionally excluded in this batch to leave room for the upcoming Estimator and Executive Briefs integration.

---

## Phased Plan

### Phase 1: Core Animated Story Diagram Component
- **Scope:** Create `frontend/components/private-ai/PrivateAiStoryDiagram.tsx` implementing the 3-zone responsive animated SVG + Framer Motion diagram with:
  - Scenario switcher (`general`, `ngo`, `law`) with realistic files and padlocked restricted cabinets.
  - Audience mode toggle (`Plain English (ELI5)` default vs. `Technical View (IT / CTO)` containing the engineering contract from the legacy pipeline).
  - Sealed boundary chamber with animated `BLOCKED: 0% LEAKED` barrier toward Public Cloud AI.
  - Interactive Answer Card toggling between `Verified Citation` (`[Document, Page]` with expandable source preview) and `Honest Refusal` (`[NOT IN YOUR FILES]` / `غير وارد في المستندات`).
  - Full `useReducedMotion()` support and ARIA keyboard semantics.
- **Acceptance Criteria:**
  - Component compiles cleanly under `npx tsc --noEmit`.
  - All 3 scenarios, both audience modes, and both proof states render without overlap or layout shift on desktop and mobile widths.
  - Zero em dashes in code or copy.

### Phase 2: Visual Proof & Workflow Contrast Components
- **Scope:** Create `frontend/components/private-ai/PrivateAiVisualProof.tsx` exporting:
  - `PublicVsPrivateComparison`: Side-by-side visual contrast of Public Cloud AI / Naive RAG (`1/4` buried-fact recall, external cloud exposure, invented facts) vs. Sandcastle Private AI (`0%` external training, `4/4` verified recall, `100%` honest refusal, exact `[Document, Page]` citations).
  - `WorkflowContrastStrip`: Before vs. After visual timeline strip tailored to Consultancies & NGOs (days of folder hunting vs. minutes to cited EOI) and Law Firms (hours of manual bundle tracing vs. seconds to cross-exhibit timeline verification).
- **Acceptance Criteria:**
  - Component compiles cleanly under `npx tsc --noEmit`.
  - Plain-English copy with zero pricing numbers and zero em dashes.

### Phase 3: Integrate Visual Story Across All 3 Pages & Clean Up Legacy Pipeline
- **Scope:**
  - Update `frontend/app/private-ai/page.tsx`: Embed `<PrivateAiStoryDiagram defaultScenario="general" allowScenarioSwitch />`, `<PublicVsPrivateComparison />`, and restore `<GdprBadge />`.
  - Update `frontend/app/private-ai/ngo-eoi/page.tsx`: Embed `<PrivateAiStoryDiagram defaultScenario="ngo" allowScenarioSwitch={false} />`, `<WorkflowContrastStrip variant="ngo" />`, restore `<GdprBadge compact />`, and reinforce Trust-First Stage A ("Shadow & Reproduce", zero inbox scanning).
  - Update `frontend/app/private-ai/law-firms/page.tsx`: Embed `<PrivateAiStoryDiagram defaultScenario="law" allowScenarioSwitch={false} />`, `<WorkflowContrastStrip variant="law" />`, and restore `<GdprBadge compact />`.
  - Confirm zero remaining imports of `ArchitecturePipeline.tsx` and remove the orphaned file.
- **Acceptance Criteria:**
  - All 3 pages preserve existing metadata, canonical tags, and valid `Service` JSON-LD.
  - `npm run build` succeeds with zero TypeScript or Next.js build errors.
  - Zero em dashes and zero pricing text introduced across all modified files.

### Phase 4: Local Deployment Sync & Empirical Browser Verification
- **Scope:**
  - Build Next.js production bundle, sync standalone output (if configured on local runtime), and reload local PM2 (`alexseif-frontend`).
  - Verify HTTP 200 on `/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms` at `http://alexseif.local`.
  - Run headless browser verification (desktop and mobile viewports) checking:
    - Zero console errors and zero React hydration warnings.
    - Interactive state transitions for Scenario Tabs, ELI5 vs. Technical View toggle, and Verified Citation vs. Honest Refusal toggle.
    - Presence of `GdprBadge` on all 3 pages and intact JSON-LD scripts.
- **Acceptance Criteria:**
  - All automated and browser checks pass empirically.
  - Every task committed cleanly under the 4-phase `/build` loop and checked off in `private-ai-visual-story-todo.md`.
  - Stop before any remote push or production deploy until explicitly approved.

---

## Cost Estimates

| Phase | Description | Est. Input Tokens | Est. Output Tokens | Est. Cost (USD) |
| :--- | :--- | :---: | :---: | :---: |
| Phase 1 | Build `PrivateAiStoryDiagram.tsx` + TypeScript check | ~22,000 | ~6,500 | ~$0.18 |
| Phase 2 | Build `PrivateAiVisualProof.tsx` + TypeScript check | ~14,000 | ~3,200 | ~$0.10 |
| Phase 3 | Update 3 Private AI pages, restore `GdprBadge`, remove legacy file | ~26,000 | ~4,800 | ~$0.16 |
| Phase 4 | Production build, local PM2 reload, headless browser verification | ~18,000 | ~2,500 | ~$0.10 |
| **Total** | **End-to-end visual story build & local verification** | **~80,000** | **~17,000** | **~$0.54** |

---

## Precedence Graph

```mermaid
flowchart TD
    T1["Task 1: Build PrivateAiStoryDiagram component"] --> T3["Task 3: Wire visual story into /private-ai hub"]
    T2["Task 2: Build PrivateAiVisualProof component"] --> T3
    T1 --> T4["Task 4: Wire visual story into /private-ai/ngo-eoi"]
    T2 --> T4
    T1 --> T5["Task 5: Wire visual story into /private-ai/law-firms and remove legacy ArchitecturePipeline"]
    T2 --> T5
    T3 --> T6["Task 6: Production build, local reload, and headless browser verification"]
    T4 --> T6
    T5 --> T6
```
