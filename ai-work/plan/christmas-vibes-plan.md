# Plan: Christmas Vibes ("Winter Blueprint")

## Objective
Add tasteful, reversible Christmas vibes to `alexseif.com` on a dedicated branch (`feat/christmas-vibes`) that align with the `#050505` dark charcoal and `#B8860B` burnished gold architectural design system.

## Design Decisions
1. **Auto-Scheduled + Visitor Toggle**:
   - Automatically enabled from Dec 15 through Jan 7.
   - Supports `?christmas=1` and `?christmas=0` URL overrides for testing anytime.
   - Persists visitor preference in `localStorage` (`alexseif-christmas-vibes`) via a compact snowflake toggle button in the header.
   - Hydration-safe: renders inactive on initial SSR pass, activates smoothly after client mount.
2. **Excluded Routes & Print Safety**:
   - Disabled on `/resume` and hidden in `print:hidden` (matching `BlueprintBackdrop`).
3. **Visual Elements**:
   - **SnowfallBackdrop**: Lightweight GPU-composited `<canvas>` with subtle frosted white and faint burnished gold flakes, organic sine sway, visibility-change pause, and `prefers-reduced-motion` support.
   - **HeaderFairyLights**: Minimalist architectural catenary wire along the bottom border of `SiteHeader` with warm champagne gold, burnished gold, amber, muted crimson, and winter pine micro-LED bulbs using pure CSS staggered twinkle keyframes.
   - **Hero Seasonal Badge**: Minimalist `Season's Greetings` monospace pill in `HeroSection` when festive mode is active.
4. **Zero New Dependencies**: Pure React, Tailwind CSS, inline SVG, HTML5 Canvas, and existing `lucide-react`.

## Tasks
1. Create `ChristmasProvider`, `SnowfallBackdrop`, `HeaderFairyLights`, and `ChristmasToggle` under `frontend/components/christmas/`, plus CSS twinkle keyframes in `frontend/app/globals.css`. Verify TypeScript, commit, check off.
2. Wire `ChristmasProvider` and `SnowfallBackdrop` in `frontend/app/layout.tsx`, `ChristmasToggle` and `HeaderFairyLights` in `frontend/components/SiteHeader.tsx`, and the seasonal badge in `frontend/components/home/HeroSection.tsx`. Verify TypeScript and Next.js production build, commit, check off.
3. Run live preview verification (HTTP 200 checks on `/` and `/resume`, verify clean build output, zero em dashes), commit final todo check-off.
