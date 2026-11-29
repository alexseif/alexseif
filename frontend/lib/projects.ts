import { cache } from "react";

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

function mapApiProject(item: any): ProjectData {
  return {
    slug: item.slug,
    title: item.title,
    year: item.year || 0,
    url: item.client?.website || "",
    client_name: item.client_name || item.client?.name || item.title,
    client_type: item.client_type || item.client?.client_type || "",
    industry: item.industry || item.client?.industry || "",
    agency: item.client?.primary_role || item.project_role || "",
    project_role: item.project_role || item.client?.primary_role || "",
    subtitle: item.subtitle || "",
    tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack : [],
    selected: Boolean(item.selected),
    content: item.content || "",
  };
}

export const fetchProjectsFromApi = cache(async (): Promise<ProjectData[]> => {
  try {
    const res = await fetch(`${API_BASE}/api/projects`, {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`Failed to fetch projects: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    if (!Array.isArray(data)) {
      return [];
    }

    return data.map(mapApiProject);
  } catch (error) {
    console.error("Error connecting to projects API:", error);
    return [];
  }
});

export const getProjectBySlug = cache(async (slug: string): Promise<ProjectData> => {
  const realSlug = slug.replace(/\.(md|yaml)$/, "");
  const res = await fetch(`${API_BASE}/api/projects/${realSlug}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Project not found: ${realSlug}`);
  }

  const item = await res.json();
  return mapApiProject(item);
});

export async function getProjectSlugs(): Promise<string[]> {
  const projects = await fetchProjectsFromApi();
  return projects.map((p) => p.slug);
}

export async function getSelectedProjects(): Promise<ProjectData[]> {
  const projects = await fetchProjectsFromApi();
  return projects
    .filter((p) => p.selected)
    .sort((a, b) => (a.year > b.year ? -1 : 1));
}

export async function getArchiveProjects(): Promise<ProjectData[]> {
  const projects = await fetchProjectsFromApi();
  return projects
    .filter((p) => !p.selected)
    .sort((a, b) => (a.year > b.year ? -1 : 1));
}

export async function getAllProjects(): Promise<ProjectData[]> {
  const projects = await fetchProjectsFromApi();
  return [...projects].sort((a, b) => (a.year > b.year ? -1 : 1));
}
