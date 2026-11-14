import fs from "fs";
import path from "path";
import matter from "gray-matter";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.alexseif.com";

export interface ProjectData {
  slug: string;
  title: string;
  year: number;
  url?: string;
  client_name?: string;
  client_type?: string;
  industry?: string;
  agency?: string;
  project_role?: string;
  subtitle?: string;
  tech_stack?: string[];
  selected?: boolean;
  content: string;
}

// In-memory cache for API results within process execution
let apiProjectsCache: ProjectData[] | null = null;

function getBaseProjectsDir(): string {
  const cwd = process.cwd();
  const p1 = path.join(cwd, "projects");
  if (fs.existsSync(/* turbopackIgnore: true */ p1)) {
    return p1;
  }
  const p2 = path.join(cwd, "../projects");
  if (fs.existsSync(/* turbopackIgnore: true */ p2)) {
    return p2;
  }
  return p1;
}

function getDirs() {
  const baseDir = getBaseProjectsDir();
  const selectedDir = path.join(baseDir, "selected");
  return { baseDir, selectedDir };
}

function mapApiProject(item: any): ProjectData {
  return {
    slug: item.slug,
    title: item.title,
    year: item.year || 0,
    url: item.client?.website || "",
    client_name: item.client?.name || item.title,
    client_type: item.client?.client_type || "",
    industry: item.client?.industry || "",
    agency: item.client?.primary_role || item.project_role || "",
    project_role: item.project_role || item.client?.primary_role || "",
    subtitle: item.subtitle || "",
    tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack : [],
    selected: Boolean(item.selected),
    content: item.content || "",
  };
}

async function fetchProjectsFromApi(): Promise<ProjectData[] | null> {
  if (apiProjectsCache !== null) {
    return apiProjectsCache;
  }

  try {
    const res = await fetch(`${API_BASE}/api/projects`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    if (!Array.isArray(data)) {
      return null;
    }

    apiProjectsCache = data.map(mapApiProject);
    return apiProjectsCache;
  } catch {
    return null;
  }
}

function getProjectFromFiles(slug: string): ProjectData {
  const realSlug = slug.replace(/\.(md|yaml)$/, "");
  const { baseDir, selectedDir } = getDirs();

  let fullPath = path.join(selectedDir, `${realSlug}.md`);
  let isSelected = true;

  if (!fs.existsSync(/* turbopackIgnore: true */ fullPath)) {
    fullPath = path.join(baseDir, `${realSlug}.md`);
    isSelected = false;
  }

  if (!fs.existsSync(/* turbopackIgnore: true */ fullPath)) {
    throw new Error(`Project not found: ${realSlug}`);
  }

  const fileContents = fs.readFileSync(/* turbopackIgnore: true */ fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const title = data.title || data.client_name || realSlug.replace(/-/g, " ");
  const year = data.year || 0;
  const client_type = data.client_type || "";
  const industry = data.industry || client_type || "";
  const agency = data.project_role || data.agency || "";
  const subtitle = data.subtitle || "";
  const tech_stack = Array.isArray(data.tech_stack) ? data.tech_stack : [];

  return {
    slug: realSlug,
    title,
    year,
    url: data.url || "",
    client_name: data.client_name || title,
    client_type,
    industry,
    agency,
    project_role: data.project_role || agency,
    subtitle,
    tech_stack,
    selected: data.selected !== undefined ? Boolean(data.selected) : isSelected,
    content,
  };
}

export async function getProjectSlugs(): Promise<string[]> {
  const apiProjects = await fetchProjectsFromApi();
  if (apiProjects) {
    return apiProjects.map((p) => p.slug);
  }

  try {
    const { baseDir, selectedDir } = getDirs();
    const mainFiles = fs.existsSync(/* turbopackIgnore: true */ baseDir)
      ? fs.readdirSync(/* turbopackIgnore: true */ baseDir, { withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith(".md")).map((d) => d.name)
      : [];
    const selectedFiles = fs.existsSync(/* turbopackIgnore: true */ selectedDir)
      ? fs.readdirSync(/* turbopackIgnore: true */ selectedDir, { withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith(".md")).map((d) => d.name)
      : [];

    return Array.from(new Set([...selectedFiles, ...mainFiles].map((f) => f.replace(/\.md$/, ""))));
  } catch (e) {
    console.error("Error reading project slugs:", e);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectData> {
  const realSlug = slug.replace(/\.(md|yaml)$/, "");
  try {
    const res = await fetch(`${API_BASE}/api/projects/${realSlug}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const item = await res.json();
      return mapApiProject(item);
    }
  } catch {
    // fallback below
  }

  return getProjectFromFiles(realSlug);
}

export async function getSelectedProjects(): Promise<ProjectData[]> {
  const apiProjects = await fetchProjectsFromApi();
  if (apiProjects) {
    return apiProjects
      .filter((p) => p.selected)
      .sort((a, b) => (a.year > b.year ? -1 : 1));
  }

  try {
    const { selectedDir } = getDirs();
    if (!fs.existsSync(/* turbopackIgnore: true */ selectedDir)) return [];
    const files = fs
      .readdirSync(/* turbopackIgnore: true */ selectedDir, { withFileTypes: true })
      .filter((d) => d.isFile() && d.name.endsWith(".md"))
      .map((d) => d.name);

    return files.map((file) => getProjectFromFiles(file)).sort((a, b) => (a.year > b.year ? -1 : 1));
  } catch (e) {
    console.error("Error fetching selected projects:", e);
    return [];
  }
}

export async function getArchiveProjects(): Promise<ProjectData[]> {
  const apiProjects = await fetchProjectsFromApi();
  if (apiProjects) {
    return apiProjects
      .filter((p) => !p.selected)
      .sort((a, b) => (a.year > b.year ? -1 : 1));
  }

  try {
    const { baseDir, selectedDir } = getDirs();
    if (!fs.existsSync(/* turbopackIgnore: true */ baseDir)) return [];

    const selectedFiles = new Set(
      fs.existsSync(/* turbopackIgnore: true */ selectedDir)
        ? fs.readdirSync(/* turbopackIgnore: true */ selectedDir, { withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith(".md")).map((d) => d.name)
        : []
    );

    const mainFiles = fs
      .readdirSync(/* turbopackIgnore: true */ baseDir, { withFileTypes: true })
      .filter((d) => d.isFile() && d.name.endsWith(".md"))
      .map((d) => d.name);

    return mainFiles
      .filter((f) => !selectedFiles.has(f))
      .map((file) => getProjectFromFiles(file))
      .sort((a, b) => (a.year > b.year ? -1 : 1));
  } catch (e) {
    console.error("Error fetching archive projects:", e);
    return [];
  }
}

export async function getAllProjects(): Promise<ProjectData[]> {
  const apiProjects = await fetchProjectsFromApi();
  if (apiProjects) {
    return [...apiProjects].sort((a, b) => (a.year > b.year ? -1 : 1));
  }

  const slugs = await getProjectSlugs();
  return slugs.map((slug) => getProjectFromFiles(slug)).sort((a, b) => (a.year > b.year ? -1 : 1));
}
