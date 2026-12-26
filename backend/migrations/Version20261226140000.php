<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261226140000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Seed 2026-wordpress-optimize portfolio case study with vector logo';
    }

    public function up(Schema $schema): void
    {
        $slug = '2026-wordpress-optimize';
        $title = 'WordPress Optimize';
        $clientName = 'WordPress Optimize';
        $clientType = 'WordPress Performance Service & Platform';
        $industry = 'Web Performance & WordPress Engineering';
        $year = 2026;
        $projectRole = 'Founder, Software Architect & Full-Stack Developer';
        $logo = 'wordpressoptimize.svg';
        $subtitle = 'A fast, zero-bloat WordPress performance service and site built with native blocks, zero tracking cookies, accessibility standards, and built-in Paddle checkout.';
        $techStack = json_encode([
            'WordPress Full Site Editing (FSE)',
            'Custom Block Theme (wpopt / theme.json)',
            'SCSS & 0ms Local Font Stack',
            'Paddle Billing (Merchant of Record)',
            'WCAG 2.2 AA & Zero-Cookie GDPR',
            'Nginx, PHP 8.2-FPM & Automated deploy.sh',
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $tags = json_encode(['case-study', 'wordpress', 'fse', 'performance', 'paddle'], JSON_UNESCAPED_SLASHES);

        $content = <<<'MARKDOWN'
# Founder & Software Architect | WordPress Optimize (2026)

## Overview
Built and launched [WordPress Optimize](https://wordpressoptimize.com), a specialized WordPress performance engineering service and storefront serving businesses, agencies, and online stores across the European Union, Egypt, and the GCC.

Rather than relying on heavy page builders or bloated marketing stacks, the platform itself serves as live proof of its engineering standards. Every page loads quickly on mobile and desktop with zero third-party tracking cookies, full accessibility support, and direct self-serve checkout for speed diagnostics, monthly care retainers, custom builds, and WooCommerce performance overhauls.

## Technical Architecture & Engineering Details
* **Native WordPress Full Site Editing (FSE)**: Built a custom zero-bloat block theme (`wpopt`) driven by `theme.json` design tokens, native block templates, and modular SCSS compiled locally (`npm run sass:compressed`) so production requires zero Node.js dependencies.
* **Core Web Vitals & Core Bloat Removal**: Engineered for zero layout shift (CLS), fast TTFB on Nginx HTTP/2 and PHP 8.2-FPM, and stripped legacy WordPress overhead (`wp-emoji`, `wp-embed`, and XML-RPC disabled in `functions.php`).
* **0ms Local Font Stack & True Zero-Cookie GDPR**: Removed all external Google Fonts calls in favor of a 0ms local system font stack and eliminated third-party marketing trackers, removing the need for intrusive cookie consent banners.
* **WCAG 2.2 AA Accessibility**: Implemented keyboard navigability, screen-reader skip-to-content links, explicit ARIA landmarks, visible focus rings, and high-contrast color tokens.
* **Merchant of Record Checkout (Paddle Billing)**: Integrated a structured Paddle Billing product catalog covering one-time Performance Diagnostics, monthly Performance Care Retainers, custom FSE builds, and high-concurrency WooCommerce speed suites.
* **Privacy-Safe Intake & AI Agent Readiness**: Wired Flamingo-persisted intake workflows with zero raw exposed `mailto:` addresses on the public frontend, alongside root `/llms.txt` and `ProfessionalService` JSON-LD schemas for search engines and AI agents.
* **Automated Pull-Based Deployment**: Packaged configuration, forms, and metadata sync into an idempotent `bin/post-deploy.php` script executed automatically by `deploy.sh` with cache flushing on every release.

## Key Technologies & Tools
* WordPress Full Site Editing (FSE) & Custom Block Theme (`wpopt` with `theme.json`)
* Modular SCSS Pipeline & 0ms Local System Font Stack
* Paddle Billing (Merchant of Record Checkout & Subscriptions)
* WCAG 2.2 AA Accessibility & Zero-Cookie GDPR Architecture
* Nginx HTTP/2, PHP 8.2-FPM, MySQL & Automated `deploy.sh` Release Workflow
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
                logo,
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
                :logo,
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
              AND NOT EXISTS (SELECT 1 FROM project p WHERE p.slug = :slug)
            LIMIT 1
            SQL,
            [
                'slug' => $slug,
                'title' => $title,
                'client_name' => $clientName,
                'client_type' => $clientType,
                'industry' => $industry,
                'logo' => $logo,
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
        $this->addSql('DELETE FROM project WHERE slug = :slug', [
            'slug' => '2026-wordpress-optimize',
        ]);
    }
}
