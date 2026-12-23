<?php

namespace App\Controller\Admin;

use App\Entity\Project;
use EasyCorp\Bundle\EasyAdminBundle\Config\Crud;
use EasyCorp\Bundle\EasyAdminBundle\Config\Filters;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\ArrayField;
use EasyCorp\Bundle\EasyAdminBundle\Field\AssociationField;
use EasyCorp\Bundle\EasyAdminBundle\Field\BooleanField;
use EasyCorp\Bundle\EasyAdminBundle\Field\CodeEditorField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IdField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ImageField;
use EasyCorp\Bundle\EasyAdminBundle\Field\IntegerField;
use EasyCorp\Bundle\EasyAdminBundle\Field\SlugField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextareaField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use Symfony\Component\Validator\Constraints\File;

class ProjectCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Project::class;
    }

    public function configureCrud(Crud $crud): Crud
    {
        return $crud
            ->setEntityLabelInSingular('Portfolio Project')
            ->setEntityLabelInPlural('Portfolio Projects')
            ->setDefaultSort(['year' => 'DESC', 'title' => 'ASC'])
            ->setPaginatorPageSize(40);
    }

    public function configureFilters(Filters $filters): Filters
    {
        return $filters
            ->add('selected')
            ->add('year')
            ->add('client');
    }

    public function configureFields(string $pageName): iterable
    {
        yield IdField::new('id')->hideOnForm();
        yield ImageField::new('logo', 'Entity Logo')
            ->setBasePath('/uploads/logos')
            ->setUploadDir('public/uploads/logos')
            ->setUploadedFileNamePattern('[slug]-[timestamp].[extension]')
            ->setFileConstraints(new File(
                maxSize: '2M',
                mimeTypes: ['image/svg+xml', 'image/png', 'image/webp', 'image/jpeg'],
            ))
            ->mimeTypes('.svg,.png,.webp,.jpg,.jpeg')
            ->setRequired(false);
        yield TextField::new('title', 'Project Title');
        yield SlugField::new('slug')->setTargetFieldName('title');
        yield AssociationField::new('client', 'Experience / Agency');
        yield TextField::new('client_name', 'End Client / Brand');
        yield IntegerField::new('year', 'Year');
        yield TextField::new('project_role', 'Engineering Role');
        yield TextField::new('client_type', 'Client Type')->hideOnIndex();
        yield TextField::new('industry', 'Industry')->hideOnIndex();
        yield BooleanField::new('selected', 'Featured / Selected');
        yield BooleanField::new('interview_completed', 'Interview Done')->hideOnIndex();
        yield TextareaField::new('subtitle', 'Subtitle / Headline')->hideOnIndex();
        yield ArrayField::new('tech_stack', 'Tech Stack')->hideOnIndex();
        yield ArrayField::new('tags', 'Tags')->hideOnIndex();
        yield CodeEditorField::new('content', 'Markdown Dossier Body')
            ->setLanguage('markdown')
            ->hideOnIndex();
    }
}
