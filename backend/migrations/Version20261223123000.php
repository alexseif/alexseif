<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223123000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Seed 2026-packing-representations portfolio case study with vector logo';
    }

    public function up(Schema $schema): void
    {
        $slug = '2026-packing-representations';
        $title = 'Packing Representations (Industrial Machinery Authority Portal)';
        $clientName = 'Packing Representations';
        $clientType = 'Industrial Machinery Representation (Egypt / MENA)';
        $industry = 'Industrial Manufacturing, Paper & Pulp Machinery';
        $year = 2026;
        $projectRole = 'Software Architect & Full-Stack Developer';
        $logo = 'packingrep.svg';
        $subtitle = 'Built a custom WordPress Full Site Editing Gutenberg theme for an industrial machinery agency representing European paper and pulp OEMs, scoring 100/100 on Mobile and Desktop PageSpeed.';
        $techStack = json_encode([
            'WordPress Full Site Editing (FSE)',
            'Custom Gutenberg Block Theme (theme.json)',
            'Nginx',
            'PHP & MySQL',
            'SVG Partner Showcase & Asset Optimization',
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $tags = json_encode(['case-study', 'wordpress', 'fse'], JSON_UNESCAPED_SLASHES);

        $content = <<<'MARKDOWN'
# Software Architect & Full-Stack Developer | Packing Representations (2026)

## Overview
Contracted by [Packing Representations](https://packingrep.com/) (led by CEO Andreas Vafiadis) to build a web presence structured around the Key Person of Influence (KPI) positioning strategy. Operating for over 25 years across Egypt and the Middle East, the agency connects European paper, pulp, tissue, converting, and textile machinery manufacturers (including Bellmer-Cellwood, Deublin, Mario Cotta, Azmec, Binet, Devasol, Fibertech, Inox BF, Italmatic, Svecom, and Tecnomec) with regional mill operators.

Delivered over two months (April to June 2026) on WordPress and Nginx using a custom lightweight Full Site Editing Gutenberg block theme (`flagship-installer`) driven by `theme.json` design tokens with zero page-builder bloat. The site pairs vector OEM partner showcases with machinery documentation and direct inquiry routing, scoring 100/100 on Google PageSpeed Insights for both Mobile (1.2s FCP, 1.4s LCP, 20ms TBT, 0 CLS) and Desktop (0.5s FCP, 0.5s LCP, 0 CLS).

## Key Technologies & Tools
* WordPress Full Site Editing (FSE) & Gutenberg Block Architecture
* Custom Block Theme (`flagship-installer` with `theme.json` Design Tokens)
* Nginx & PHP / MySQL Stack
* Vector SVG Partner Asset Pipeline & Core Web Vitals Optimization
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
            'slug' => '2026-packing-representations',
        ]);
    }
}
