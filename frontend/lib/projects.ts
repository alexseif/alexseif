import { cache } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.alexseif.com";

export function resolveLogoUrl(logo?: string | null): string | undefined {
  if (!logo) return undefined;
  const trimmed = logo.trim();
  if (!trimmed) return undefined;
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `${API_BASE.replace(/\/$/, "")}/uploads/logos/${trimmed}`;
}

export interface ClientData {
  id: number;
  name: string;
  slug: string;
  client_type?: string;
  industry?: string;
  website?: string;
  logo?: string;
  primary_role?: string;
  start_year?: number;
  end_year?: number;
  employment_type?: string;
}

export interface ProjectData {
  id?: number;
  slug: string;
  title: string;
  year: number;
  url?: string;
  logo?: string;
  client_logo?: string;
  client_name?: string;
  client_type?: string;
  industry?: string;
  agency?: string;
  project_role?: string;
  subtitle?: string;
  tech_stack?: string[];
  selected?: boolean;
  created_at?: string;
  content: string;
}

function mapApiProject(item: any): ProjectData {
  return {
    id: typeof item.id === "number" ? item.id : 0,
    slug: item.slug,
    title: item.title,
    year: item.year || 0,
    url: item.client?.website || "",
    logo: resolveLogoUrl(item.logo),
    client_logo: resolveLogoUrl(item.client?.logo),
    client_name: item.client_name || item.client?.name || item.title,
    client_type: item.client_type || item.client?.client_type || "",
    industry: item.industry || item.client?.industry || "",
    agency: item.client?.primary_role || item.project_role || "",
    project_role: item.project_role || item.client?.primary_role || "",
    subtitle: item.subtitle || "",
    tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack : [],
    selected: Boolean(item.selected),
    created_at: item.created_at || "",
    content: item.content || "",
  };
}

function mapApiClient(item: any): ClientData {
  return {
    id: typeof item.id === "number" ? item.id : 0,
    name: item.name || "",
    slug: item.slug || "",
    client_type: item.client_type || "",
    industry: item.industry || "",
    website: item.website || "",
    logo: resolveLogoUrl(item.logo),
    primary_role: item.primary_role || "",
    start_year: item.start_year || undefined,
    end_year: item.end_year || undefined,
    employment_type: item.employment_type || "",
  };
}

function compareProjectsNewestFirst(a: ProjectData, b: ProjectData): number {
  if (b.year !== a.year) return b.year - a.year;
  const aTime = a.created_at ? Date.parse(a.created_at) : 0;
  const bTime = b.created_at ? Date.parse(b.created_at) : 0;
  if (bTime !== aTime) return bTime - aTime;
  return (b.id || 0) - (a.id || 0);
}

export const fetchProjectsFromApi = cache(async (): Promise<ProjectData[]> => {
  try {
    const res = await fetch(`${API_BASE}/api/projects`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 300 },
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
    next: { revalidate: 300 },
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
    .sort(compareProjectsNewestFirst);
}

export async function getArchiveProjects(): Promise<ProjectData[]> {
  const projects = await fetchProjectsFromApi();
  return projects
    .filter((p) => !p.selected)
    .sort(compareProjectsNewestFirst);
}

export async function getAllProjects(): Promise<ProjectData[]> {
  const projects = await fetchProjectsFromApi();
  return [...projects].sort(compareProjectsNewestFirst);
}

export const fetchClientsFromApi = cache(async (): Promise<ClientData[]> => {
  try {
    const res = await fetch(`${API_BASE}/api/clients`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`Failed to fetch clients: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    if (!Array.isArray(data)) {
      return [];
    }

    return data.map(mapApiClient);
  } catch (error) {
    console.error("Error connecting to clients API:", error);
    return [];
  }
});

export async function getAllClients(): Promise<ClientData[]> {
  return fetchClientsFromApi();
}
