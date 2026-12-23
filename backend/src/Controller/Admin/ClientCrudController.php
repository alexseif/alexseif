<?php

namespace App\Controller\Admin;

use App\Entity\Client;
use EasyCorp\Bundle\EasyAdminBundle\Config\Crud;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\ArrayField;
use EasyCorp\Bundle\EasyAdminBundle\Field\AssociationField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IdField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ImageField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IntegerField;
use EasyCorp\Bundle\EasyAdminBundle\Field\SlugField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Field\UrlField;
use Symfony\Component\Validator\Constraints\File;

class ClientCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Client::class;
    }

    public function configureCrud(Crud $crud): Crud
    {
        return $crud
            ->setEntityLabelInSingular('Client & Experience')
            ->setEntityLabelInPlural('Clients & Experiences')
            ->setDefaultSort(['start_year' => 'DESC', 'name' => 'ASC'])
            ->setPaginatorPageSize(30);
    }

    public function configureFields(string $pageName): iterable
    {
        yield IdField::new('id')->hideOnForm();
        yield ImageField::new('logo', 'Logo')
            ->setBasePath('/uploads/logos')
            ->setUploadDir('public/uploads/logos')
            ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]')
            ->setFileConstraints(new File(
                maxSize: '2M',
                mimeTypes: ['image/svg+xml', 'image/png', 'image/webp', 'image/jpeg'],
            ))
            ->mimeTypes('.svg,.png,.webp,.jpg,.jpeg')
            ->setRequired(false);
        yield TextField::new('name', 'Company / Experience');
        yield SlugField::new('slug')->setTargetFieldName('name');
        yield TextField::new('client_type', 'Organization Type')->hideOnIndex();
        yield TextField::new('industry', 'Industry')->hideOnIndex();
        yield UrlField::new('website', 'Website URL')->hideOnIndex();
        yield TextField::new('primary_role', 'Primary Role');
        yield IntegerField::new('start_year', 'Start Year');
        yield IntegerField::new('end_year', 'End Year (null if ongoing)')->hideOnIndex();
        yield TextField::new('employment_type', 'Engagement Type');
        yield ArrayField::new('agency_level_impact', 'Impact Highlights / Bullets')->hideOnIndex();
        yield AssociationField::new('projects', 'Projects Executed')->hideOnForm();
    }
}
