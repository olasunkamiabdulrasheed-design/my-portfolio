// Shapes returned by the Django REST API (/api/v1/).

export interface ApiPaginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiTechnology {
  id: number;
  name: string;
  slug: string;
  group: "frontend" | "backend" | "mobile" | "databases" | "tools";
}

export interface ApiProjectListItem {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  category: string | null;
  status: string;
  cover_image: string | null;
  live_url: string;
  github_url: string;
  featured: boolean;
  display_order: number;
  technologies: ApiTechnology[];
  updated_at: string;
}

export interface ApiProjectDetail extends ApiProjectListItem {
  full_description: string;
  role: string;
  responsibilities: string;
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  lessons_learned: string;
  extra_links: Array<{ label: string; url: string }>;
  created_at: string;
}

export interface ApiSkill {
  id: number;
  name: string;
  category: string;
  category_label: string;
  description: string;
  display_order: number;
}

export interface ApiExperience {
  id: number;
  role: string;
  organization: string;
  description: string;
  experience_type: string;
  type_label: string;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  display_order: number;
}

export interface ApiProfile {
  full_name: string;
  headline: string;
  short_bio: string;
  full_bio: string;
  location: string;
  email: string;
  phone: string;
  whatsapp_url: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  portfolio_url: string;
  availability: string;
  updated_at: string;
}

export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  project_count: number;
}

export interface InquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  inquiry_type: string;
  website?: string;
}

export interface InquiryResponse {
  status: string;
  message: string;
  id: number;
}
