<?php

namespace App\Controller\Admin;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class AdminRootController extends AbstractController
{
    #[Route('/', name: 'admin_root')]
    public function root(): Response
    {
        return $this->redirectToRoute('admin');
    }
}
