# Spec: Private AI Visual Story & Animated Diagram

**Date:** 2026-12-29  
**Slug:** `private-ai-visual-story`  
**Author:** Alex Seif (Sandcastle Holdings LLC)  
**Target Workspace:** `/var/www/alexseif.com/frontend`  
**Status:** Ready for Implementation Plan

---

## 1. Objective & Context

Following the multi-page Private AI restructuring (`/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms`), the three pages carry clean plain-English copy but rely purely on static text cards. The legacy technical diagram (`ArchitecturePipeline.tsx`) and compliance badge (`GdprBadge.tsx`) were dropped during the rewrite.

This specification defines a cohesive, buyer-focused **visual story** and a **shared scenario-driven animated diagram** across all three Private AI pages so that:
- Non-technical buyers (managing partners, NGO directors, founders) understand the value and safety immediately in plain English (ELI5).
- Technical reviewers (IT leads, CTOs, DPOs) can inspect the real engineering contract via an optional **Technical View** toggle without cluttering the executive story.
- Empirical trust proofs (`0%` public training, `4/4` tuned recall vs `1/4` naive defaults, `100%` honest refusal, and GDPR-aligned architecture) are shown visually rather than buried in prose.

### Explicit Scope Boundaries
- **No pricing numbers or commercial credit language** on the web pages in this batch. Pricing calculators (`Sandcastle_Private_AI_Estimator.html`) and downloadable executive briefs (`Sandcastle_Private_AI_Brochure.pdf`) are reserved for a subsequent batch. Keep page layouts clean so an Estimator / Brief CTA bar can slot in later without refactoring.
- **No em dashes** anywhere in copy, code comments, or documentation.
- **No external animation libraries** beyond existing `framer-motion` and inline SVG.

---

## 2. Core ELI5 Narrative ("The Locked Research Room")

All three pages anchor on one intuitive mental model for non-technical readers:
- **Public AI** is like photocopying confidential files and handing them to a stranger in a public cafe who sometimes invents answers when unsure.
- **Sandcastle Private AI** is like hiring a permanent senior researcher who works inside a **locked room containing only your filing cabinets**:
  1. Reads years of PDFs, Word files, spreadsheets, and CVs in any language without renaming or reorganizing folders.
  2. Never leaves the room (`0%` data sent to public AI clouds or external model training).
  3. Attaches an exact source note to every statement (`[Document, Page]`).
  4. Says **"Not in your files"** (`[GAP]` / `غير وارد في المستندات`) instead of guessing.
  5. Uses separate keys for sensitive cabinets (isolating Executive Pricing, Payroll, or Partner Strategy from BD or Associates).

---

## 3. Component 1: `<PrivateAiStoryDiagram />`

**File:** `frontend/components/private-ai/PrivateAiStoryDiagram.tsx` (`"use client"`)

### Props & Configuration
- `defaultScenario?: "general" | "ngo" | "law"` (defaults to `"general"`)
- `allowScenarioSwitch?: boolean` (true on `/private-ai`, false on `/private-ai/ngo-eoi` and `/private-ai/law-firms`)

### Controls
1. **Scenario Tabs** (shown when `allowScenarioSwitch` is true):
   - `General Organization`
   - `Consultancies & NGOs`
   - `Law Firms & Arbitration`
2. **Audience Mode Toggle** (top-right segmented control):
   - `Plain English (ELI5)` (default): Uses accessible everyday titles and explanations ("Your Filing Cabinets", "Locked Private Room", "Cited Answer or Honest Refusal").
   - `Technical View (IT / CTO)`: Displays the underlying engineering contract (read-only SHA-256 ingestion, long-context multilingual embeddings + overlap tuning, swappable AnythingLLM / RAGFlow / pgvector core, Model Context Protocol adapter + deterministic numeric/citation verifier, zero-training API or local open-weight LLM). This supersedes the orphaned `ArchitecturePipeline.tsx`.
3. **Answer Proof Toggle** (inside Zone 3, with gentle auto-play step highlight that pauses on user interaction and disables under `prefers-reduced-motion`):
   - `Verified Citation`: Shows a grounded answer with clickable `[Document, Page]` citation chips revealing the exact source snippet.
   - `Honest Refusal`: Shows a deliberate trap query where the fact does not exist in the archive, returning an explicit `[NOT IN YOUR FILES]` refusal (plus `غير وارد في المستندات` in the Law Firm scenario).

### Visual Layout (3 Animated Zones)
- **Desktop (`lg:` and up)**: 3-column horizontal animated SVG + card pipeline with animated gold data pulses along connecting paths.
- **Mobile (`< lg`)**: Vertical stacked flow with downward animated connectors.

#### Zone 1 (Left): Your Private Filing Cabinets
- Shows 3 scenario-relevant active documents entering the private vault:
  - *General*: `Annual_Report_2024.pdf`, `Client_Contract_FR.docx`, `SOP_Operations.pdf`
  - *NGO / EOI*: `GIZ_Water_Completion_2023.pdf`, `CV_Dr_Hassan_FR.docx`, `EU_Past_EOI_2024.docx`
  - *Law Firms*: `Exhibit_B_Police_Report.pdf`, `Expert_Opinion_AR.pdf`, `CRCICA_Rules_2024.pdf`
- Below a subtle divider, shows a **Padlocked Restricted Cabinet** badge (`Isolated / No Access`):
  - *General*: `HR & Board Financials`
  - *NGO / EOI*: `Executive Pricing & Payroll`
  - *Law Firms*: `Partner Strategy & Fees`

#### Zone 2 (Center): The Sealed Boundary
- Framed with an animated architectural border (`#B8860B` gold + `#1B3A5C` navy accent) representing either a **100% Air-Gapped Office Box** (highlighted on Law Firms) or **Dedicated Single-Tenant EU Server / Office Box** (General & NGOs).
- **Zero-Leak Visual Barrier**: An upward dashed SVG path points toward a muted `Public Cloud AI / External Training` node, intercepted by an animated shield/barrier labeled **`BLOCKED: 0% LEAKED`**.
- Inside the sealed boundary, animated data packets travel horizontally from **Read & Index** -> **Cross-Check & Cite** -> **Answer Check**.
- In `Technical View`, displays concise technical badges inside the chamber (`SHA-256 Read-Only`, `Multilingual Embeddings`, `Swappable Core`, `MCP + Deterministic Verifier`).

#### Zone 3 (Right): Live Answer Card
- Displays the active scenario's sample prompt and toggles between:
  - **Verified Answer** with exact `[Document, Page]` source badges and an expandable/inline verified snippet preview.
  - **Honest Refusal** showing the assistant refusing to fabricate missing facts:
    - *General*: Missing ISO certification -> `[NOT IN YOUR FILES] No ISO 27001 certificate found in the indexed archive.`
    - *NGO / EOI*: Missing local country office required by TOR -> `[GAP / NOT IN ARCHIVE] No active Kenya country office found in past project files or registrations.`
    - *Law Firms*: Asking for an unfiled witness statement / non-existent clause -> `[NOT IN THE RECORD | غير وارد في المستندات] No witness statement dated March 14 appears in the indexed case bundle.`

### Accessibility & Performance
- Strictly honors `useReducedMotion()` from `framer-motion` (disables traveling dots and auto-cycling when reduced motion is preferred).
- Full keyboard navigation and `aria-pressed` / `role="tablist"` semantics on all toggles.
- Zero layout shift between ELI5 and Technical View toggles.

---

## 4. Component 2: `<PrivateAiVisualProof />`

**File:** `frontend/components/private-ai/PrivateAiVisualProof.tsx`

Provides two lightweight, reusable visual story blocks that replace dry walls of text:

1. **`PublicVsPrivateComparison`** (used on `/private-ai`, adaptable via `variant: "general" | "law"`):
   - Visual 2-column comparison with clean metric bars/badges:
     - **Public Cloud AI & Default RAG**: Uploads files externally (`Shared Cloud`), drops 3 of 4 buried facts (`1/4 Recall`), and invents dates or articles when facts are missing.
     - **Sandcastle Private AI**: Stays inside your office or EU server (`0% External Training`), retrieves buried facts reliably (`4/4 Verified Recall`), cites `[Document, Page]` verbatim, and gives `100% Honest Refusal` when evidence is absent.

2. **`WorkflowContrastStrip`** (used on `/private-ai/ngo-eoi` and `/private-ai/law-firms`):
   - **NGO / EOI variant**: Visual timeline bar contrasting *Before* (`2 to 4 Days`: senior directors pulled off billable work digging through nested EN/AR/FR folders before an EOI deadline) vs. *With Sandcastle Private AI* (`Minutes`: cited project references, matched multilingual CVs, and junior BD coordinators productive on day one).
   - **Law Firms variant**: Visual timeline bar contrasting *Before* (`Hours of Manual Bundle Review`: tracing dates across dense Arabic/English police, prosecution, and witness files with zero tolerance for invented articles) vs. *With Sandcastle Private AI* (`Seconds`: cross-exhibit timeline check with verbatim `[Exhibit, Page]` proof inside an air-gapped room).

---

## 5. Page-by-Page Story Arc & Restoration

### A. Hub: `frontend/app/private-ai/page.tsx` (`/private-ai`)
1. **Hero**: Existing plain-English headline, subhead, and Demo CTA.
2. **Animated Story Diagram**: `<PrivateAiStoryDiagram defaultScenario="general" allowScenarioSwitch />` (ELI5 default + Technical View toggle).
3. **Choose Your Practice**: Existing 2 vertical cards (`/private-ai/ngo-eoi`, `/private-ai/law-firms`).
4. **Why Public AI Fails vs. Private AI**: `<PublicVsPrivateComparison variant="general" />` (empirical `0%`, `1/4 vs 4/4`, `100%` refusal visual proof).
5. **How It Works**: Existing 3 plain steps, aligned with the Locked Research Room language.
6. **Three Honest Privacy Tiers + Restored `<GdprBadge />`**: Existing 3 tier cards followed by the full `<GdprBadge />` compliance shield.
7. **Simple 3-Stage Rollout (No Pricing)**: Stage A Readiness Audit, Stage B Production Deployment, Stage C Managed or BYOK Care.
8. **Closing Demo CTA**: Existing Brevo + Mailto + WhatsApp strip.

### B. Vertical 1: `frontend/app/private-ai/ngo-eoi/page.tsx` (`/private-ai/ngo-eoi`)
1. **Hero**: Existing NGO / EOI headline and CTA.
2. **Animated Story Diagram**: `<PrivateAiStoryDiagram defaultScenario="ngo" allowScenarioSwitch={false} />`.
3. **Before vs. After EOI Deadline Visual**: `<WorkflowContrastStrip variant="ngo" />`.
4. **The Bidding Bottleneck** & **What Your Team Gets**: Existing structured sections.
5. **Donor Privacy & Residency + Restored `<GdprBadge compact />`**: Existing assurances plus compact GDPR shield.
6. **Stage A Trust-First Discovery ("Shadow & Reproduce") + Demo CTA**: Emphasize zero-anxiety validation on 2 to 3 past EOIs with zero email/inbox scanning.

### C. Vertical 2: `frontend/app/private-ai/law-firms/page.tsx` (`/private-ai/law-firms`)
1. **Hero**: Existing Law Firms & Arbitration headline and CTA.
2. **Animated Story Diagram**: `<PrivateAiStoryDiagram defaultScenario="law" allowScenarioSwitch={false} />`.
3. **Before vs. After Case Bundle Visual**: `<WorkflowContrastStrip variant="law" />` + concise Public AI Risk vs. Verbatim Legal Proof strip.
4. **Why Public AI Fails Legal Practice** & **Practice Capabilities**: Existing structured sections.
5. **Honest Privacy & Air-Gap Assurance + Restored `<GdprBadge compact />`**: Existing air-gap proof (20+ years, MoI air-gapped intranet) plus compact GDPR shield.
6. **Stage A Private Evaluation (Redacted/Public Files First) + Demo CTA**.

### D. Legacy Component Cleanup
- Delete unused `frontend/components/private-ai/ArchitecturePipeline.tsx` once all its technical contract details are represented inside the `Technical View` toggle of `PrivateAiStoryDiagram.tsx` (verify zero remaining imports across the repo first).

---

## 6. Verification & Acceptance Criteria
- `npx tsc --noEmit` passes with zero errors in `frontend/`.
- `npm run build` succeeds cleanly in `frontend/`.
- Zero em dashes (Unicode U+2014) across all created and modified files.
- No pricing figures or pricing claims introduced.
- Existing SEO metadata, canonical URLs, and `Service` JSON-LD schemas remain intact and valid on all 3 routes.
- Live verification on `http://alexseif.local/private-ai`, `/private-ai/ngo-eoi`, and `/private-ai/law-firms` confirms HTTP 200, zero console/hydration errors, clean mobile/desktop layout, and working interactive toggles (Scenario Switcher, ELI5 vs. Technical View, Verified Citation vs. Honest Refusal).
