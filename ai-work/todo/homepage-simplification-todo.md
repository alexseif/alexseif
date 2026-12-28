# Todo: Homepage Simplification & Plain-English Redesign

## Batch 1 (2026-12-26)
- [x] Add `WordPress Optimize` (`2026-wordpress-optimize`) Doctrine migration and `wordpressoptimize.svg` logo (`025f4227`)
- [x] Simplify Beat 1 Hero (`Built for what comes next.` + long-term technical partner subline, spacious layout) (`7a38daa0`)
- [x] Add Beat 2 `Some of my recent clients` section with larger logos (`7a38daa0`)
- [x] Simplify Beat 3 into 3 spacious plain-English blocks (`Private AI`, `Websites & Custom Systems`, `Ongoing Technical Partner`) (`7a38daa0`)
- [x] Create dedicated `/technical-partner` page and register in header, footer, and `sitemap.ts` while keeping `/ngo-technical-partner` intact (`7a38daa0`)
- [x] Strip homepage jargon ("Live platforms in active stewardship", "Engineering Dossier", tag clouds) on Beat 4 (`7a38daa0`)
- [x] Verify Doctrine migration, local API, `tsc`, `npm run build`, SSR HTTP 200, and zero em dashes
- [x] Document internal spec, plan, and todo in `ai-work/`

## Batch 2 (In Progress)
- [x] Redesign `/private-ai` into a plain-English hub with stacked `Sandcastle / Private AI` logo and add dedicated `/private-ai/ngo-eoi` and `/private-ai/law-firms` vertical subpages registered in `sitemap.ts`
- [ ] Restart `alexseif-frontend.service` and review Batch 1 + Private AI pages visually on `http://alexseif.local/`
- [ ] Design and build Beat 4 hover-screenshot project carousel (attractive lead image -> full website screenshot on hover)
- [ ] Audit remaining inner pages (`/services`, `/case-studies`, `/resume`) for plain English and visual pacing
- [ ] Fix Google Search Console `403` indexing alert and bump `vite` (`>= 8.3.7`, CVE-2026-140097)
- [ ] Push `master` and deploy to production (`deployer.sh` + `doctrine:migrations:migrate`)
