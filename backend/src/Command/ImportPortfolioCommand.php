<?php

namespace App\Command;

use App\Entity\Client;
use App\Entity\Project;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\String\Slugger\AsciiSlugger;
use Symfony\Component\Yaml\Yaml;

#[AsCommand(
    name: 'app:import-portfolio',
    description: 'Import portfolio projects from markdown and experiences from YAML into the MySQL database'
)]
class ImportPortfolioCommand extends Command
{
    public function __construct(
        private EntityManagerInterface $em,
        private \Symfony\Component\HttpKernel\KernelInterface $kernel
    ) {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $slugger = new AsciiSlugger();
        $rootPath = dirname($this->kernel->getProjectDir());

        $experiencesDir = $rootPath . '/experiences';
        $projectsDir = $rootPath . '/projects';
        $selectedDir = $rootPath . '/projects/selected';

        $io->title('Migrating Portfolio to MySQL Database');

        // --- Step 1: Import Experiences (Clients / Agencies) ---
        $clientsBySlug = [];
        $clientsByName = [];

        // Preload existing clients
        $existingClients = $this->em->getRepository(Client::class)->findAll();
        foreach ($existingClients as $c) {
            $clientsBySlug[$c->getSlug()] = $c;
            $clientsByName[mb_strtolower($c->getName())] = $c;
        }

        if (is_dir($experiencesDir)) {
            $experienceFiles = glob($experiencesDir . '/*.yaml') ?: [];
            $io->section(sprintf('Importing %d Experiences from %s', count($experienceFiles), $experiencesDir));

            foreach ($experienceFiles as $file) {
                $yamlData = Yaml::parseFile($file);
                if (!is_array($yamlData) || empty($yamlData['company_agency'])) {
                    continue;
                }

                $name = trim($yamlData['company_agency']);
                $slug = strtolower($slugger->slug($name)->toString());

                $client = $clientsBySlug[$slug] ?? $clientsByName[mb_strtolower($name)] ?? new Client();
                $client->setName($name);
                $client->setSlug($slug);

                if (!empty($yamlData['employment_type'])) {
                    $client->setEmploymentType($yamlData['employment_type']);
                }
                if (!empty($yamlData['primary_role'])) {
                    $client->setPrimaryRole($yamlData['primary_role']);
                }
                if (!empty($yamlData['timeline']['start_year'])) {
                    $client->setStartYear((int)$yamlData['timeline']['start_year']);
                }
                if (!empty($yamlData['timeline']['end_year'])) {
                    $client->setEndYear((int)$yamlData['timeline']['end_year']);
                }
                if (!empty($yamlData['agency_level_impact']) && is_array($yamlData['agency_level_impact'])) {
                    $client->setAgencyLevelImpact($yamlData['agency_level_impact']);
                }

                $this->em->persist($client);
                $clientsBySlug[$slug] = $client;
                $clientsByName[mb_strtolower($name)] = $client;
                $io->writeln(sprintf('  [Client Experience] %s (slug: %s)', $name, $slug));
            }
            $this->em->flush();
        }

        // --- Step 2: Import Projects ---
        $selectedFiles = [];
        if (is_dir($selectedDir)) {
            foreach (glob($selectedDir . '/*.md') ?: [] as $f) {
                $base = basename($f, '.md');
                $selectedFiles[$base] = $f;
            }
        }

        $allProjectFiles = [];
        if (is_dir($projectsDir)) {
            foreach (glob($projectsDir . '/*.md') ?: [] as $f) {
                $base = basename($f, '.md');
                $allProjectFiles[$base] = $f;
            }
        }

        // Merge selected into all files so we process all unique project slugs
        $mergedSlugs = array_unique(array_merge(array_keys($allProjectFiles), array_keys($selectedFiles)));
        sort($mergedSlugs);

        $io->section(sprintf('Importing %d Unique Project Dossiers', count($mergedSlugs)));

        $importedCount = 0;
        foreach ($mergedSlugs as $slug) {
            $isFeatured = isset($selectedFiles[$slug]);
            $filePath = $isFeatured ? $selectedFiles[$slug] : $allProjectFiles[$slug];

            $rawContent = file_get_contents($filePath);
            $frontmatter = [];
            $markdownBody = $rawContent;

            if (str_starts_with($rawContent, '---')) {
                $parts = explode('---', $rawContent, 3);
                if (count($parts) >= 3) {
                    $parsed = Yaml::parse($parts[1]);
                    if (is_array($parsed)) {
                        $frontmatter = $parsed;
                    }
                    $markdownBody = trim($parts[2]);
                }
            }

            $title = $frontmatter['title'] ?? $frontmatter['client_name'] ?? str_replace('-', ' ', $slug);
            $year = !empty($frontmatter['year']) ? (int)$frontmatter['year'] : 0;
            $clientName = !empty($frontmatter['client_name']) ? trim($frontmatter['client_name']) : $title;
            $clientSlug = strtolower($slugger->slug($clientName)->toString());

            // Associate or create Client
            $client = $clientsBySlug[$clientSlug] ?? $clientsByName[mb_strtolower($clientName)] ?? null;
            if (!$client) {
                // Check if agency or parent company matches
                $client = new Client();
                $client->setName($clientName);
                $client->setSlug($clientSlug);
                if (!empty($frontmatter['client_type'])) {
                    $client->setClientType($frontmatter['client_type']);
                }
                if (!empty($frontmatter['industry'])) {
                    $client->setIndustry($frontmatter['industry']);
                }
                if (!empty($frontmatter['project_role'])) {
                    $client->setPrimaryRole($frontmatter['project_role']);
                }
                if ($year > 0) {
                    $client->setStartYear($year);
                    $client->setEndYear($year);
                }
                $this->em->persist($client);
                $this->em->flush(); // flush so client gets an ID
                $clientsBySlug[$clientSlug] = $client;
                $clientsByName[mb_strtolower($clientName)] = $client;
            } else {
                if (empty($client->getClientType()) && !empty($frontmatter['client_type'])) {
                    $client->setClientType($frontmatter['client_type']);
                }
                if (empty($client->getIndustry()) && !empty($frontmatter['industry'])) {
                    $client->setIndustry($frontmatter['industry']);
                }
            }

            // Find or create Project
            $project = $this->em->getRepository(Project::class)->findOneBy(['slug' => $slug]) ?? new Project();
            $project->setClient($client);
            $project->setSlug($slug);
            $project->setTitle($title);
            $project->setYear($year);

            if (!empty($frontmatter['project_role'])) {
                $project->setProjectRole($frontmatter['project_role']);
            }
            if (!empty($frontmatter['subtitle'])) {
                $project->setSubtitle($frontmatter['subtitle']);
            }
            if (!empty($frontmatter['tech_stack']) && is_array($frontmatter['tech_stack'])) {
                $project->setTechStack(array_values($frontmatter['tech_stack']));
            }
            if (!empty($frontmatter['tags']) && is_array($frontmatter['tags'])) {
                $project->setTags(array_values($frontmatter['tags']));
            }
            $project->setSelected($isFeatured || !empty($frontmatter['selected']));
            $project->setInterviewCompleted(!empty($frontmatter['interview_completed']));
            $project->setContent($markdownBody);

            $this->em->persist($project);
            $importedCount++;

            $io->writeln(sprintf(
                '  [%s] %s (%d) -> Client: %s',
                $project->isSelected() ? 'FEATURED' : 'ARCHIVE ',
                $title,
                $year,
                $client->getName()
            ));
        }

        $this->em->flush();

        $io->success(sprintf('Successfully imported %d clients and %d projects into MySQL!', count($clientsBySlug), $importedCount));

        return Command::SUCCESS;
    }
}
