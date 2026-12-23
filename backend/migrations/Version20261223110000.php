<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223110000 extends AbstractMigration
{
    private const CLIENT_LOGOS = [
        'meemdev' => 'meemdev.png',
        'mitchdesigns' => 'mitchdesigns.webp',
    ];

    private const PROJECT_LOGOS = [
        '2026-ekkairo-modernization' => 'ekkairo.png',
        '2018-the-greek-community-of-cairo' => 'ekkairo.png',
        '2026-ekalexandria-modernization' => 'ekalexandria.png',
        '2015-the-greek-community-of-alexand' => 'ekalexandria.png',
        '2025-nsce' => 'nsce.png',
        '2026-nancyzein' => 'nancyzein.svg',
        '2021-saso' => 'saso.svg',
        '2020-moi-egypt-traffic' => 'moi-egypt.png',
        '2020-aman' => 'moi-egypt.png',
        '2020-dubai-police-academy' => 'dubai-police.svg',
        '2021-salama' => 'salama.png',
        '2017-ajel' => 'ajel.svg',
        '2017-startup-workshops' => 'iti.png',
        '2012-soho-square' => 'soho-square.png',
        '2024-sef-academy-sea' => 'meemdev.png',
    ];

    public function getDescription(): string
    {
        return 'Seed curated official entity logos for flagship clients and portfolio projects';
    }

    public function up(Schema $schema): void
    {
        foreach (self::CLIENT_LOGOS as $slug => $logo) {
            $this->addSql(
                'UPDATE client SET logo = :logo WHERE slug = :slug AND (logo IS NULL OR logo = \'\')',
                ['logo' => $logo, 'slug' => $slug]
            );
        }

        foreach (self::PROJECT_LOGOS as $slug => $logo) {
            $this->addSql(
                'UPDATE project SET logo = :logo WHERE slug = :slug AND (logo IS NULL OR logo = \'\')',
                ['logo' => $logo, 'slug' => $slug]
            );
        }
    }

    public function down(Schema $schema): void
    {
        foreach (self::CLIENT_LOGOS as $slug => $logo) {
            $this->addSql(
                'UPDATE client SET logo = NULL WHERE slug = :slug AND logo = :logo',
                ['logo' => $logo, 'slug' => $slug]
            );
        }

        foreach (self::PROJECT_LOGOS as $slug => $logo) {
            $this->addSql(
                'UPDATE project SET logo = NULL WHERE slug = :slug AND logo = :logo',
                ['logo' => $logo, 'slug' => $slug]
            );
        }
    }
}
