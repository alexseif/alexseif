<?php

namespace App\Command;

use App\Entity\Client;
use App\Entity\Project;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\String\Slugger\AsciiSlugger;
use Symfony\Component\Yaml\Yaml;

#[AsCommand(
    name: 'app:import-portfolio',
    description: 'Import portfolio experiences and projects into MySQL (idempotent, supports --fresh)'
)]
class ImportPortfolioCommand extends Command
{
    public function __construct(
        private EntityManagerInterface $em,
        private KernelInterface $kernel
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this
            ->addOption('fresh', null, InputOption::VALUE_NONE, 'Empty client and project tables before importing');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $slugger = new AsciiSlugger();
        $rootPath = dirname($this->kernel->getProjectDir());

        $experiencesDir = $rootPath . '/experiences';
        $projectsDir = $rootPath . '/projects';
        $selectedDir = $rootPath . '/projects/selected';

        if ($input->getOption('fresh')) {
            $io->warning('Emptying project and client tables...');
            $connection = $this->em->getConnection();
            $connection->executeStatement('SET FOREIGN_KEY_CHECKS = 0');
            $connection->executeStatement('TRUNCATE TABLE project');
            $connection->executeStatement('TRUNCATE TABLE client');
            $connection->executeStatement('SET FOREIGN_KEY_CHECKS = 1');
            $io->success('Tables emptied.');
        }

        $io->title('Importing Career Experiences as Clients');

        // --- Step 1: Ingest Experiences (The 6 Canonical Employers / Agencies) ---
        $experienceFiles = glob($experiencesDir . '/*.yaml') ?: [];
        $clientsBySlug = [];

        foreach ($experienceFiles as $file) {
            $yamlData = Yaml::parseFile($file);
            if (!is_array($yamlData) || empty($yamlData['company_agency'])) {
                continue;
            }

            $name = trim($yamlData['company_agency']);
            $fileSlug = basename($file, '.yaml'); // e.g. 2006-consultancy, 2020-isoft

            // Canonical slugs for reliable mapping
            $slug = match ($fileSlug) {
                '2006-consultancy' => 'independent-consultancy',
                '2009-mitchdesigns' => 'mitchdesigns',
                '2009-wallety' => 'wallety',
                '2016-niletech' => 'niletech',
                '2020-isoft' => 'isoft',
                '2024-meemdev' => 'meemdev',
                default => strtolower($slugger->slug($name)->toString()),
            };

            $client = $this->em->getRepository(Client::class)->findOneBy(['slug' => $slug]) ?? new Client();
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
            $io->writeln(sprintf('  [Experience Client] %s (%s, %d - %s)', $name, $slug, $client->getStartYear(), $client->getEndYear() ?: 'Present'));
        }

        $this->em->flush();
        $io->success(sprintf('Seeded %d canonical experiences/clients.', count($clientsBySlug)));

        // --- Step 2: Map and Ingest Projects ---
        $selectedFiles = [];
        if (is_dir($selectedDir)) {
            foreach (glob($selectedDir . '/*.md') ?: [] as $f) {
                $selectedFiles[basename($f, '.md')] = $f;
            }
        }

        $allProjectFiles = [];
        if (is_dir($projectsDir)) {
            foreach (glob($projectsDir . '/*.md') ?: [] as $f) {
                $allProjectFiles[basename($f, '.md')] = $f;
            }
        }

        $mergedSlugs = array_unique(array_merge(array_keys($allProjectFiles), array_keys($selectedFiles)));
        sort($mergedSlugs);

        $io->section(sprintf('Importing %d Projects Mapped to Experiences', count($mergedSlugs)));

        $mappingRules = [
            'isoft' => ['isoft', 'saso', 'aman', 'dubai-police', 'moi-egypt', 'salama'],
            'mitchdesigns' => ['mitchdesigns', 'smash', 'agazat', 'bouri', 'resort', 'giftery', 'alsson', 'arts-mart', 'farah', 'mystic', 'myzouk', 'soho', 'jamming', 'yadaweya', 'egyptolution', 'taziry', 'training-staff'],
            'wallety' => ['wallety'],
            'niletech' => ['niletech', '218tv', 'turathuna'],
            'meemdev' => ['meem', 'sef-academy'],
        ];

        $consultancyClient = $clientsBySlug['independent-consultancy'] ?? reset($clientsBySlug);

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

            // Determine which of the 6 experiences owns this project
            $matchedExpSlug = null;
            $slugLower = strtolower($slug);
            $clientNameLower = strtolower($clientName);

            foreach ($mappingRules as $expSlug => $patterns) {
                foreach ($patterns as $pattern) {
                    if (str_contains($slugLower, $pattern) || str_contains($clientNameLower, $pattern)) {
                        $matchedExpSlug = $expSlug;
                        break 2;
                    }
                }
            }

            $targetClient = $matchedExpSlug ? ($clientsBySlug[$matchedExpSlug] ?? $consultancyClient) : $consultancyClient;

            // Find or create Project idempotently
            $project = $this->em->getRepository(Project::class)->findOneBy(['slug' => $slug]) ?? new Project();
            $project->setClient($targetClient);
            $project->setSlug($slug);
            $project->setTitle($title);
            $project->setYear($year);
            $project->setClientName($clientName);

            if (!empty($frontmatter['client_type'])) {
                $project->setClientType($frontmatter['client_type']);
            }
            if (!empty($frontmatter['industry'])) {
                $project->setIndustry($frontmatter['industry']);
            }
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
                '  [%s] %s (%d) -> %s [Client: %s]',
                $project->isSelected() ? 'FEATURED' : 'ARCHIVE ',
                $title,
                $year,
                $targetClient->getName(),
                $clientName
            ));
        }

        $this->em->flush();

        $io->success(sprintf('Successfully imported %d experiences and %d projects into MySQL (zero duplicates).', count($clientsBySlug), $importedCount));

        return Command::SUCCESS;
    }
}
