<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261202120000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Seed featured 2026-nancyzein portfolio case study with visual assets and userflow diagram';
    }

    public function up(Schema $schema): void
    {
        $slug = '2026-nancyzein';
        $title = 'Nancy Zein Platform Migration & Booking Architecture';
        $clientName = 'Nancy Zein';
        $clientType = 'Independent Wellness Practice (UK)';
        $industry = 'Health, Wellness & Personal Services';
        $year = 2026;
        $projectRole = 'Lead Full-Stack Engineer & Architect';
        $subtitle = 'Migrated a London wellness practice from Wix to a self-hosted WordPress FSE platform with upfront Stripe booking, Nginx FastCGI caching, and 98/97 PageSpeed scores.';
        $techStack = json_encode([
            'WordPress Full Site Editing (FSE)',
            'PHP 8.2-FPM & MySQL 8.0',
            'Nginx FastCGI Cache & Cloudflare',
            'FluentBooking Pro & Stripe Webhooks',
            'Google Calendar OAuth & Brevo SMTP',
            'WP-CLI & Bash Deployment Automation',
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $tags = json_encode(['case-study'], JSON_UNESCAPED_SLASHES);

        $content = <<<'MARKDOWN'
# Lead Full-Stack Engineer & Architect | Nancy Zein | 2026

![Nancy Zein | Shamanic Practice & Sound Healing](/case-studies/nancyzein/logo.svg "logo")

![Nancy Zein Live Portal (nancyzein.com)](/case-studies/nancyzein/homepage-desktop.webp)

### Context & Scale
[Nancy Zein](https://nancyzein.com/) operates an independent shamanic practice and sound healing sanctuary in Battersea, London (SW11) alongside online sessions and international retreats. The previous single-page Wix site locked booking schedules and client data behind recurring SaaS subscriptions (over £556 every two years across Wix Premium and Wix Ascend) and suffered a 55% mobile performance drop-off that contributed to booking abandonment. Retained to architect and execute a full migration to a self-hosted WordPress platform on Nginx, PHP 8.2-FPM, MySQL 8.0, and Cloudflare, delivering independent calendar scheduling, upfront GBP payments, local SEO structure, and full editorial ownership without page builders or WooCommerce bloat.

### User Journey & Booking Flow
The platform consolidates discovery, venue selection (Battersea in-person sanctuary vs. worldwide Zoom), policy consent, and upfront GBP settlement into a single deterministic booking pipeline:

```text
+----------------------------------------------------------------------------+
| 1. HOMEPAGE: INTUITIVE DISCOVERY (nancyzein.com)                           |
|                                                                            |
|   [Visitor Arrives] --> [Lineage & Approach] --> [Consolidated Offerings]  |
|                                                  (Emotion-First CPT Grid)  |
|                                                       |                    |
|         +---------------------------------------------+----------------+   |
|         |                                             |                |   |
|         v                                             v                |   |
|  [Carrying Grief / Stored Patterns]     [Depleted & Overwhelmed]       |   |
|  Shamanic Healing | 2h | GBP 110        1:1 Sound Bath | 75m | GBP 95  |   |
|  Badges: In-Person | Online             Badges: In-Person | Online     |   |
|         |                                             |                |   |
|         +---------------------+-----------------------+                |   |
|                               | Click "Explore & Book"                 |   |
|                               v                                        |   |
+-------------------------------|----------------------------------------|---+
                                |                                        |
                                v                                        v
+-----------------------------------------------------+  +-------------------+
| 2. OFFERING SUBPAGE (/offerings/{slug}/)            |  | 3. SAFETY VALVE   |
|                                                     |  | /alignment-call/  |
|   [Hero Photo, Duration, Exchange & Ritual Summary] |  |                   |
|                         |                           |  | Free 30-Min Call  |
|                         v                           |  | FluentBooking Pro |
|   [In-Depth Narrative & Sandcastles Schema FAQs]    |  | (GBP 0 / No Card) |
|                         |                           |  |         |         |
|                         v                           |  +---------|---------+
|            { Venue Selector Tabs }                  |            |
|               /               \                     |            |
|   In-Person Sanctuary       Online Live (Zoom)      |            |
|   (Battersea, SW11)         (Worldwide)             |            |
|               \               /                     |            |
|                v             v                      |            |
|   [Embedded FluentBooking Pro Real-Time Calendar]   |            |
|     (Two-Way Google Calendar OAuth Conflict Sync)   |            |
|                         |                           |            |
|                         v                           |            |
|   [Slot + Intake Form + Terms/Cancellation Consent] |            |
|                         |                           |            |
|                         v                           |            |
|   [Stripe Upfront Checkout: Card / Apple / Google]  |            |
|     (Webhook: checkout.session.completed)           |            |
|                         |                           |            |
+-------------------------|---------------------------+            |
                          +--------------------+-------------------+
                                               |
                                               v
+----------------------------------------------------------------------------+
| 4. AUTOMATED FULFILLMENT (Brevo SMTP Relay + Google Calendar)              |
|                                                                            |
|   Instant Confirmation Email + .ics Calendar Invite + Sanctuary Address    |
|   or Zoom Link dispatched automatically (Zero manual intervention)         |
+----------------------------------------------------------------------------+
```

### Architectural Decisions
- **Zero-Build WordPress FSE Block Theme:** Built a custom Full Site Editing theme (`nancyzein`) driven by `theme.json`, native Gutenberg block patterns, and modular template parts. Avoided commercial page builders (Elementor, Divi) and frontend build toolchains so the practitioner can edit all copy, pricing, and events directly in the Site Editor.
- **Structured Domain Model (CPTs & REST Meta):** Separated offerings, events/retreats, and client testimonials into dedicated Custom Post Types (`offering`, `event`, `testimonial`) with a custom `offering_feeling` taxonomy and REST-exposed meta fields for GBP pricing, session duration, and dual-venue booking (Battersea in-person vs. Zoom online).
- **Direct Booking & Upfront Payment Pipeline:** Evaluated and transitioned from Simply Schedule Appointments + WP Simple Pay to FluentBooking Pro with two-way Google Calendar OAuth sync and native Stripe checkout (cards, Apple Pay, Google Pay, webhook verification for `checkout.session.completed` and `payment_intent.succeeded`). Enforced mandatory Terms & Conditions and Cancellation Policy consent prior to payment while keeping the 30-minute introductory alignment call friction-free.
- **Origin FastCGI Caching & Edge Delivery:** Configured Nginx FastCGI page caching (`WORDPRESS` cache zone) behind Cloudflare Full (Strict) SSL, replacing redundant plugin-level disk caching and pairing with the open-source `Sandcastles Performance Pack` stack.
- **SEO, GEO & 100% Legacy Link Continuity:** Built a `template_redirect` controller mapping 13 legacy Wix URLs via permanent 301 redirects while preserving query parameters. Integrated the custom `Sandcastles Schema FAQ` Gutenberg block for automated server-side `FAQPage` JSON-LD output, and exposed `/llms.txt` and `/llms-full.txt` discovery endpoints via WordPress rewrite rules.

### Engineering Execution
- **Idempotent WP-CLI Deployment & Seeding:** Authored a Bash deployment script (`deploy-staging.sh`) and PHP WP-CLI seeders for offerings, events, blog posts, legal policies, and booking settings. Included automated cleanup of stale database template-part overrides, duplicate media pruning, and URL search-replace cutover (`138` staging-to-production replacements).
- **Asset & Rendering Optimization:** Reduced theme image payloads by 96%, compressed oversized uploads in place (`3.0MB` to `219KB` and `1.3MB` to `185KB`), added hero LCP preloading and font preconnect hints, and stripped unused WordPress core emoji scripts.
- **Transactional Mail & Anti-Spam Hardening:** Routed WordPress `PHPMailer` through authenticated Brevo SMTP relay for booking confirmations and integrated Brevo newsletter capture. Removed exposed raw email addresses from public templates in favor of structured booking triggers.

### Measurable Impact
- **Mobile & Desktop Speed Recovery:** Raised live Google PageSpeed scores to 98/100 on mobile and 97/100 on desktop, with 130ms TTFB (FastCGI HIT), 1.3s LCP, 0.004 CLS, and 0ms TBT.
- **SaaS Cost Elimination:** Removed over £556 per two-year cycle in Wix Premium and Wix Ascend subscriptions while retaining 100% ownership of client data, domain DNS (Cloudflare), and infrastructure.
- **Zero Broken Links on Cutover:** Preserved search equity and historical client bookmarks across all legacy Wix paths via query-preserving 301 redirects.
- **Autonomous Client Operations:** Delivered live GBP upfront settlement, automated Google Calendar conflict resolution, and complete Site Editor control with zero ongoing developer dependency for routine updates.
MARKDOWN;

        $this->addSql(
            <<<'SQL'
INSERT INTO project (
    client_id,
    slug,
    title,
    client_name,
    client_type,
    industry,
    year,
    project_role,
    subtitle,
    tech_stack,
    tags,
    selected,
    interview_completed,
    content,
    created_at,
    updated_at
)
SELECT
    c.id,
    :slug,
    :title,
    :client_name,
    :client_type,
    :industry,
    :year,
    :project_role,
    :subtitle,
    :tech_stack,
    :tags,
    1,
    1,
    :content,
    NOW(),
    NOW()
FROM client c
WHERE c.slug = 'independent-consultancy'
LIMIT 1
ON DUPLICATE KEY UPDATE
    title = VALUES(title),
    client_name = VALUES(client_name),
    client_type = VALUES(client_type),
    industry = VALUES(industry),
    year = VALUES(year),
    project_role = VALUES(project_role),
    subtitle = VALUES(subtitle),
    tech_stack = VALUES(tech_stack),
    tags = VALUES(tags),
    selected = VALUES(selected),
    interview_completed = VALUES(interview_completed),
    content = VALUES(content),
    updated_at = NOW()
SQL,
            [
                'slug' => $slug,
                'title' => $title,
                'client_name' => $clientName,
                'client_type' => $clientType,
                'industry' => $industry,
                'year' => $year,
                'project_role' => $projectRole,
                'subtitle' => $subtitle,
                'tech_stack' => $techStack,
                'tags' => $tags,
                'content' => $content,
            ]
        );
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DELETE FROM project WHERE slug = :slug', ['slug' => '2026-nancyzein']);
    }
}
