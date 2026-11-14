<?php

namespace App\Controller\Admin;

use App\Entity\Client;
use App\Entity\Project;
use App\Entity\User;
use EasyCorp\Bundle\EasyAdminBundle\Attribute\AdminDashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\Dashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\MenuItem;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractDashboardController;
use EasyCorp\Bundle\EasyAdminBundle\Router\AdminUrlGenerator;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[AdminDashboard(routePath: '/admin', routeName: 'admin')]
#[IsGranted('ROLE_ADMIN')]
class DashboardController extends AbstractDashboardController
{
    public function __construct(
        private AdminUrlGenerator $adminUrlGenerator
    ) {
    }

    public function index(): Response
    {
        $url = $this->adminUrlGenerator->setController(ProjectCrudController::class)->generateUrl();
        return $this->redirect($url);
    }

    public function configureDashboard(): Dashboard
    {
        return Dashboard::new()
            ->setTitle('Alex Seif <span class="text-small">Systems</span>')
            ->renderContentMaximized();
    }

    public function configureMenuItems(): iterable
    {
        yield MenuItem::linkToDashboard('Dashboard', 'fa fa-home');

        yield MenuItem::section('Portfolio Management');
        yield MenuItem::linkToCrud('Projects', 'fas fa-layer-group', Project::class);
        yield MenuItem::linkToCrud('Clients & Experiences', 'fas fa-building', Client::class);

        yield MenuItem::section('Access Control');
        yield MenuItem::linkToCrud('Administrators', 'fas fa-user-shield', User::class);

        yield MenuItem::section('Site');
        yield MenuItem::linkToUrl('Live Site', 'fas fa-external-link-alt', 'https://alexseif.com');
        yield MenuItem::linkToRoute('Logout', 'fas fa-sign-out-alt', 'admin_logout');
    }
}
