# Specification: Portfolio Database Migration (Symfony 6.4 + MySQL + Vite)

> **Specification File:** `ai-work/spec/portfolio-db-migration-spec.md`  
> **Topic:** `portfolio` | **Action:** `db-migration`  
> **Status:** APPROVED  

---

## 1. Objective & Context
Migrate the portfolio architecture of `alexseif.com` from flat file storage (`projects/*.md`, `projects/selected/*.md`, and `experiences/*.yaml`) to a robust relational database backend using MySQL and Symfony 6.4 LTS.
The backend will live in `/var/www/alexseif.com/backend`, utilize Doctrine ORM, provide an EasyAdmin 4 interface with Vite (`pentatrion/vite-bundle`) asset bundling, and expose decoupled JSON REST API endpoints consumed by the Next.js 16 frontend (`frontend/`).

---

## 2. Description of Specifications

### 2.1 Database Entities & Schema (`alexseif` database)
The MySQL database is `alexseif`.

#### 1. `User` Entity (Existing Table Preserved & Hardened)
- **Table:** `user`
- **Fields:**
  - `id` (INT AUTO_INCREMENT PRIMARY KEY)
  - `email` (VARCHAR(180) UNIQUE NOT NULL)
  - `roles` (JSON NOT NULL)
  - `password` (VARCHAR(255) NOT NULL)
- **Security:**
  - Password hashed with standard Symfony password hasher (Bcrypt / Argon2id).
  - Login throttling enabled (max 5 attempts per 15 minutes).
  - CSRF protection enabled.
  - Secured firewall protecting `/admin` routes.

#### 2. `Client` Entity
- **Table:** `client`
- **Purpose:** Represents the client / company organization and records Alex's experience and tenure with them ("how much worked for a client").
- **Fields:**
  - `id` (INT AUTO_INCREMENT PRIMARY KEY)
  - `name` (VARCHAR(255) NOT NULL)
  - `slug` (VARCHAR(150) UNIQUE NOT NULL)
  - `client_type` (VARCHAR(255) NULL)
  - `industry` (VARCHAR(255) NULL)
  - `website` (VARCHAR(255) NULL)
  - `primary_role` (VARCHAR(255) NULL)
  - `start_year` (INT NULL)
  - `end_year` (INT NULL)
  - `employment_type` (VARCHAR(100) NULL)
  - `agency_level_impact` (JSON NULL)
  - `created_at` (DATETIME IMMUTABLE NOT NULL)
  - `updated_at` (DATETIME NULL)

#### 3. `Project` Entity
- **Table:** `project`
- **Purpose:** Represents what was engineered for the client ("what actually did for the client").
- **Fields:**
  - `id` (INT AUTO_INCREMENT PRIMARY KEY)
  - `client_id` (INT NOT NULL, FOREIGN KEY -> `client.id` ON DELETE RESTRICT)
  - `slug` (VARCHAR(150) UNIQUE NOT NULL)
  - `title` (VARCHAR(255) NOT NULL)
  - `year` (INT NOT NULL)
  - `project_role` (VARCHAR(255) NULL)
  - `subtitle` (TEXT NULL)
  - `tech_stack` (JSON NULL)
  - `tags` (JSON NULL)
  - `selected` (BOOLEAN DEFAULT FALSE NOT NULL)
  - `interview_completed` (BOOLEAN DEFAULT FALSE NOT NULL)
  - `content` (LONGTEXT NOT NULL)
  - `created_at` (DATETIME IMMUTABLE NOT NULL)
  - `updated_at` (DATETIME NULL)

---

## 3. Utilities to Use
- **PHP**: 8.2+
- **Backend Framework**: Symfony 6.4 LTS
- **Database**: MySQL 8.0 (`alexseif`)
- **ORM / Migrations**: Doctrine ORM & Doctrine Migrations Bundle
- **Admin**: EasyAdmin 4
- **Asset Bundler**: Vite via `pentatrion/vite-bundle`
- **API**: Symfony REST Controllers (`NelmioCorsBundle`, `Symfony Serializer`)
- **Frontend**: Next.js 16 (`frontend/lib/projects.ts`)
- **Web Server / Proxy**: Nginx (handling `api.alexseif.com` -> `/var/www/alexseif.com/backend/public`)

---

## 4. Scope Boundaries

### ✅ Do's
- Drop obsolete tables: `blog_post`, `diagnostic_submission`, `intake_form_submission`, `messenger_messages`, `doctrine_migration_versions`.
- Keep existing `user` record (`alex.seif@gmail.com`).
- Scaffold Symfony 6.4 in `/var/www/alexseif.com/backend`.
- Create a migration command `bin/console app:import-portfolio` to ingest all projects from `projects/` and `projects/selected/` and YAML experiences from `experiences/`.
- Expose REST endpoints: `GET /api/projects`, `GET /api/projects/{slug}`, `GET /api/clients`.
- Update `frontend/lib/projects.ts` to consume the API while maintaining fallback compatibility.
- Ensure all frontend pages build and render without regression.

### ❌ Don'ts
- Do NOT delete the original markdown files in `projects/` until verification is 100% complete.
- Do NOT alter the visual styling, theme, or Next.js App Router layout.
- Do NOT commit plaintext credentials or bypass security firewalls.
