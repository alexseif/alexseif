<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223105000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add nullable logo column to client and project tables for EasyAdmin entity logos';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE client ADD logo VARCHAR(255) DEFAULT NULL');
        $this->addSql('ALTER TABLE project ADD logo VARCHAR(255) DEFAULT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE client DROP logo');
        $this->addSql('ALTER TABLE project DROP logo');
    }
}
