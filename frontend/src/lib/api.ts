import type {
  ApiCategory,
  ApiExperience,
  ApiPaginated,
  ApiProfile,
  ApiProjectDetail,
  ApiProjectListItem,
  ApiSkill,
  ApiTechnology,
  InquiryPayload,
  InquiryResponse,
} from "./api-types";

/**
 * Central API integration layer.
 *
 * Set NEXT_PUBLIC_API_URL (e.g. http://localhost:8000/api/v1) to connect the
 * portfolio to the Django backend. When unset, callers fall back to the local
 * content layer so the site keeps working during the transition.
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

export const isApiConfigured = API_URL.length > 0;

const DEFAULT_TIMEOUT = 8000;

function timeoutSignal(ms: number): AbortSignal | undefined {
  if (typeof AbortSignal !== "undefined" && "timeout" in AbortSignal) {
    return AbortSignal.timeout(ms);
  }
  return undefined;
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!isApiConfigured) {
    throw new Error("API is not configured");
  }

  const controller = timeoutSignal(DEFAULT_TIMEOUT);
  const requestInit: RequestInit & { next?: { revalidate: number } } = {
    ...init,
    signal: init.signal ?? controller,
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
    next:
      init.method && init.method !== "GET" ? undefined : { revalidate: 60 },
  };
  const response = await fetch(`${API_URL}${path}`, requestInit);

  if (!response.ok) {
    throw new Error(`API ${response.status} for ${path}`);
  }

  return (await response.json()) as T;
}

// --- Read endpoints ----------------------------------------------------

export function fetchProjects(): Promise<ApiPaginated<ApiProjectListItem>> {
  return apiFetch<ApiPaginated<ApiProjectListItem>>("/projects/");
}

export function fetchProjectBySlug(slug: string): Promise<ApiProjectDetail> {
  return apiFetch<ApiProjectDetail>(`/projects/${encodeURIComponent(slug)}/`);
}

export function fetchSkills(): Promise<ApiSkill[]> {
  return apiFetch<ApiSkill[]>("/skills/");
}

export function fetchTechnologies(): Promise<ApiTechnology[]> {
  return apiFetch<ApiTechnology[]>("/technologies/");
}

export function fetchExperience(): Promise<ApiExperience[]> {
  return apiFetch<ApiExperience[]>("/experience/");
}

export function fetchProfile(): Promise<ApiProfile> {
  return apiFetch<ApiProfile>("/profile/");
}

export function fetchCategories(): Promise<ApiCategory[]> {
  return apiFetch<ApiCategory[]>("/categories/");
}

// --- Write endpoints ---------------------------------------------------

export function submitInquiry(
  payload: InquiryPayload,
): Promise<InquiryResponse> {
  return apiFetch<InquiryResponse>("/inquiries/", {
    method: "POST",
    body: JSON.stringify(payload),
    cache: "no-store",
  });
}

export function inquiryTypeFromLabel(label: string): string {
  const normalized = label.toLowerCase();
  if (normalized.includes("hiring") || normalized.includes("role")) return "role";
  if (normalized.includes("collaboration")) return "collaboration";
  if (normalized.includes("frontend")) return "project";
  if (normalized.includes("django") || normalized.includes("api")) return "project";
  if (normalized.includes("rescue")) return "project";
  return "general";
}
