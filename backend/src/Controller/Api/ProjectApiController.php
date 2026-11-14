<?php

namespace App\Controller\Api;

use App\Entity\Client;
use App\Entity\Project;
use App\Repository\ClientRepository;
use App\Repository\ProjectRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;

#[Route('/api', name: 'api_')]
class ProjectApiController extends AbstractController
{
    public function __construct(
        private ProjectRepository $projectRepository,
        private ClientRepository $clientRepository,
        private SerializerInterface $serializer
    ) {
    }

    #[Route('/projects', name: 'projects_list', methods: ['GET'])]
    public function listProjects(Request $request): JsonResponse
    {
        $selectedParam = $request->query->get('selected');
        if ($selectedParam !== null && in_array(strtolower($selectedParam), ['1', 'true', 'yes'], true)) {
            $projects = $this->projectRepository->findSelected();
        } else {
            $projects = $this->projectRepository->findAllOrdered();
        }

        $data = $this->serializer->serialize($projects, 'json', [
            'groups' => ['project:read'],
        ]);

        return new JsonResponse($data, Response::HTTP_OK, [
            'Cache-Control' => 'public, max-age=300, s-maxage=600',
        ], true);
    }

    #[Route('/projects/{slug}', name: 'project_detail', methods: ['GET'])]
    public function projectDetail(string $slug): JsonResponse
    {
        $cleanSlug = preg_replace('/\.(md|yaml)$/', '', $slug);
        $project = $this->projectRepository->findOneBy(['slug' => $cleanSlug]);

        if (!$project) {
            return new JsonResponse([
                'error' => 'Project not found',
                'slug' => $cleanSlug,
            ], Response::HTTP_NOT_FOUND);
        }

        $data = $this->serializer->serialize($project, 'json', [
            'groups' => ['project:read'],
        ]);

        return new JsonResponse($data, Response::HTTP_OK, [
            'Cache-Control' => 'public, max-age=300, s-maxage=600',
        ], true);
    }

    #[Route('/clients', name: 'clients_list', methods: ['GET'])]
    public function listClients(): JsonResponse
    {
        $clients = $this->clientRepository->findBy([], ['start_year' => 'DESC', 'name' => 'ASC']);

        $data = $this->serializer->serialize($clients, 'json', [
            'groups' => ['client:read'],
        ]);

        return new JsonResponse($data, Response::HTTP_OK, [
            'Cache-Control' => 'public, max-age=300, s-maxage=600',
        ], true);
    }
}
