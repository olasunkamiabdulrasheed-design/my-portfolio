import { projects } from "@/data/projects";
import imageManifest from "@/data/image-manifest.json";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import type { ExperienceEntry, ImageAsset, Project, ProjectStack, SkillGroup } from "@/types";
import type { ApiProjectDetail, ApiProjectListItem, ApiTechnology } from "@/lib/api-types";
import {
  fetchExperience,
  fetchProfile,
  fetchProjectBySlug,
  fetchProjects,
  fetchSkills,
  isApiConfigured,
} from "@/lib/api";

const manifest = imageManifest as Record<string, ImageAsset>;
const fallbackImage: ImageAsset =
  manifest.logo ?? manifest.portfolio ?? { src: "/icon.svg", width: 64, height: 64, blurDataURL: "" };

function groupStack(technologies: ApiTechnology[]): ProjectStack {
  const stack: ProjectStack = {
    frontend: [],
    backend: [],
    database: [],
    integrations: [],
  };
  for (const tech of technologies) {
    if (tech.group === "frontend") stack.frontend.push(tech.name);
    else if (tech.group === "backend") stack.backend.push(tech.name);
    else if (tech.group === "mobile") stack.frontend.push(tech.name);
    else if (tech.group === "databases") stack.database.push(tech.name);
    else stack.integrations.push(tech.name);
  }
  return stack;
}

function orderFor(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function mergeListProject(
  item: ApiProjectListItem,
  index: number,
  local: Project | undefined,
): Project {
  const tags = item.technologies.map((tech) => tech.name);
  if (local) {
    return {
      ...local,
      title: item.title,
      category: item.category ?? local.category,
      summary: item.short_description,
      status: item.status || local.status,
      tags: tags.length ? tags : local.tags,
      stack: tags.length ? groupStack(item.technologies) : local.stack,
      links: {
        live: item.live_url || local.links.live,
        repo: item.github_url || local.links.repo,
        extra: local.links.extra,
      },
      image: item.cover_image
        ? { ...local.image, src: item.cover_image }
        : local.image,
    };
  }

  return {
    slug: item.slug,
    order: orderFor(index),
    title: item.title,
    category: item.category ?? "Project",
    summary: item.short_description,
    description: item.short_description,
    scope: [],
    tags,
    stack: groupStack(item.technologies),
    role: "",
    status: item.status,
    signals: tags.slice(0, 3),
    image: item.cover_image
      ? { ...fallbackImage, src: item.cover_image }
      : fallbackImage,
    accent: "#8d7bff",
    links: {
      live: item.live_url || null,
      repo: item.github_url || null,
      extra: [],
    },
    evidenceNote: "",
    architecture: [],
  };
}

function mergeDetailProject(
  detail: ApiProjectDetail,
  index = 0,
  local: Project | undefined,
): Project {
  const base = mergeListProject(detail, index, local);
  const tags = detail.technologies.map((tech) => tech.name);
  return {
    ...base,
    description: detail.full_description || base.description,
    role: detail.role || base.role,
    tags: tags.length ? tags : base.tags,
    stack: tags.length ? groupStack(detail.technologies) : base.stack,
    links: {
      live: detail.live_url || base.links.live,
      repo: detail.github_url || base.links.repo,
      extra: detail.extra_links?.length ? detail.extra_links : base.links.extra,
    },
    evidenceNote: detail.lessons_learned || base.evidenceNote,
  };
}

/**
 * Temporary local content layer with a backend-first read.
 *
 * When NEXT_PUBLIC_API_URL is set, projects come from Django; when it is not
 * set (or unreachable), the site falls back to the local content so it never
 * breaks during the transition.
 */
export async function getProjects(): Promise<Project[]> {
  if (!isApiConfigured) {
    return projects;
  }
  try {
    const response = await fetchProjects();
    return response.results.map((item, index) =>
      mergeListProject(
        item,
        index,
        projects.find((project) => project.slug === item.slug),
      ),
    );
  } catch {
    return projects;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const local = projects.find((project) => project.slug === slug) ?? null;
  if (!isApiConfigured) {
    return local;
  }
  try {
    const detail = await fetchProjectBySlug(slug);
    return mergeDetailProject(detail, 0, local ?? undefined);
  } catch {
    return local;
  }
}

const localBio = [...profile.bio];

export async function getSkillGroups(): Promise<SkillGroup[]> {
  if (!isApiConfigured) {
    return skillGroups;
  }
  try {
    const apiSkills = await fetchSkills();
    if (!apiSkills.length) {
      return skillGroups;
    }
    return skillGroups.map((group) => {
      const items = apiSkills
        .filter((skill) => skill.category === group.id)
        .sort((a, b) => a.display_order - b.display_order)
        .map((skill) => skill.name);
      return items.length ? { ...group, items } : group;
    });
  } catch {
    return skillGroups;
  }
}

export async function getExperienceEntries(): Promise<ExperienceEntry[]> {
  if (!isApiConfigured) {
    return experience;
  }
  try {
    const apiEntries = await fetchExperience();
    if (!apiEntries.length) {
      return experience;
    }
    return apiEntries.map((entry) => ({
      period: entry.is_current ? "Present" : entry.start_date?.slice(0, 4) ?? "Current",
      role: entry.role,
      org: entry.organization || entry.type_label,
      summary: entry.description,
      highlights: [],
      note: entry.type_label,
    }));
  } catch {
    return experience;
  }
}

export async function getPublicProfile(): Promise<{
  location: string;
  bio: string[];
}> {
  if (!isApiConfigured) {
    return { location: profile.location, bio: localBio };
  }
  try {
    const apiProfile = await fetchProfile();
    const bio = apiProfile.full_bio
      ? apiProfile.full_bio.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean)
      : [];
    return {
      location: apiProfile.location || profile.location,
      bio: bio.length ? bio : localBio,
    };
  } catch {
    return { location: profile.location, bio: localBio };
  }
}
