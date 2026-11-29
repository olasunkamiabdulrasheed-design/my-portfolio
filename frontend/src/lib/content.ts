import { projects } from "@/data/projects";
import type { Project } from "@/types";

/**
 * Temporary local content layer.
 *
 * Phase 2 can replace these function bodies with Django REST API calls
 * without changing the page/component contracts.
 */
export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((project) => project.slug === slug) ?? null;
}
