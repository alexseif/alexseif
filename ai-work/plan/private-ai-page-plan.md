# Plan: Dedicated Private AI Solution Page (`/private-ai`)

**Slug:** `private-ai-page`  
**Selected Route Strategy:** Option A (Canonical `/private-ai` + permanent 301 redirect from `/ai-systems`)  
**Target Site:** `alexseif.com` (`/var/www/alexseif.com/frontend`)  
**Author:** Alex Seif (Sandcastle Holdings LLC)  
**Status:** Approved Scope (Option A)

---

## Source-of-Truth References
1. `/home/alexseif/dev/sandcastles-rag-eoi/docs/retrieval-tuning-and-uvp.md`
2. `/home/alexseif/dev/sandcastles-rag-eoi/ai-work/spec/mcp-bridge-option-a-spec.md`
3. `/home/alexseif/dev/sandcastles-rag-eoi/docs/adr-002-anythingllm-backend-tradeoffs.md` (commit `65b1461`)
4. `/home/alexseif/Desktop/Alex Seif/03-Initiatives/rag-eoi-nsce/01-feasibility-and-architecture.md`
5. `/home/alexseif/Desktop/Alex Seif/Sandcastle Holdings/branding/profile/Sandcastle_Holdings_Company_Profile.pdf`

---

## Implementation Tasks (4-Phase `/build` Loop)

### Task 1: Build Private AI Visual Components
- Create `frontend/components/private-ai/GdprBadge.tsx`: Custom crisp SVG architectural shield badge stating `GDPR-Aligned Architecture | EU Data Residency | Zero Public Model Training` (explicitly no Article 42 certification claim).
- Create `frontend/components/private-ai/ArchitecturePipeline.tsx`: Client component with Framer Motion + SVG animated 5-stage architecture diagram:
  1. Existing Multilingual Archive (`PDF/Word/CVs, zero rewriting`)
  2. Sandcastle Tuning Layer (`Multilingual Embeddings, Overlap & Contextual Headers`)
  3. Swappable Private Core (`AnythingLLM / RAGFlow / pgvector`)
  4. Sandcastle MCP Server (`Adapter Pattern + Deterministic Citation Verifier`)
  5. Your Team's Native AI Client (`Claude Desktop / Gemini` with Inline `[Source]` Citations & `[GAP]` Refusals)
- Verify TypeScript compilation (`npx tsc --noEmit`) and zero em dashes, then commit.

### Task 2: Build `/private-ai` Solution Page
- Create `frontend/app/private-ai/page.tsx`:
  - Commercial naming: **Private AI** ("Train an AI as one of your own staff").
  - Broadly multilingual copy (not restricted to EN/AR/FR).
  - Double-assignment buyer outcomes + technical rigor (citation-locked RAG, MCP, model-agnostic & backend-agnostic).
  - Animated 5-stage architecture pipeline + interactive MCP tool & slash-command clarity.
  - Empirical Proof section (`1/4` vs `4/4` recall, `61ms [GAP]` refusal, 3-iteration table, 4-layer retrieval UVP table).
  - Honest Phase 1 (AnythingLLM) vs Tier 2 (RAGFlow / PostgreSQL `pgvector` + FTS + RLS) scope boundary from ADR-002.
  - Custom GDPR-Aligned Privacy Badge + EU-resident options matrix.
  - CTAs (`"Request a 15-Minute Walkthrough"`) wired to `openBrevo` + `mailto:` with `target="_blank"`.
  - SEO/GEO: self-referencing canonical (`https://alexseif.com/private-ai`), clean `<title>`, meta description (145 to 155 chars), `Service` JSON-LD.
- Verify Next.js build (`npm run build`) and zero em dashes, then commit.

### Task 3: Wire Internal Links, 301 Redirect, Sitemap, `/llms.txt`, and Live Local Verification
- Update `frontend/next.config.mjs`: add permanent redirect `/ai-systems` -> `/private-ai`.
- Update `frontend/app/sitemap.ts` and `frontend/public/llms.txt`: point canonical Private AI entry to `/private-ai` with broad multilingual copy.
- Update `frontend/components/SiteHeader.tsx`, `frontend/components/Footer.tsx`, `frontend/components/home/HeroSection.tsx`, `frontend/components/home/ServicePillarsSection.tsx`, `frontend/components/home/SpecializedOfferingsSection.tsx`, and `frontend/app/services/page.tsx` to link cleanly to `/private-ai` and use broad multilingual Private AI copy.
- Build Next.js, sync `.standalone`, reload local PM2 (`alexseif-frontend`), and verify live on `http://alexseif.local/`:
  - HTTP 200 on `/private-ai`, `/`, `/services`, `/llms.txt`, `/sitemap.xml`
  - HTTP 308/301 redirect from `/ai-systems` -> `/private-ai`
  - Headless browser check on `http://alexseif.local/private-ai`, `/`, `/services` confirming zero console errors and zero hydration warnings
  - Automated check confirming meta description is 145 to 155 chars, canonical is self-referencing, JSON-LD parses cleanly, and zero em dashes exist across all modified/created files
- Commit locally and stop for user approval before any remote push/deploy.
