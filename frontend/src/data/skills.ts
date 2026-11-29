import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "interface",
    label: "Interface",
    description: "Structure, style, and interaction for the browser.",
    icon: "code",
    items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "application",
    label: "Application",
    description: "Server-side logic and application structure.",
    icon: "server",
    items: ["Python", "Django"],
  },
  {
    id: "data",
    label: "Data",
    description: "Relational storage and query thinking.",
    icon: "database",
    items: ["SQL"],
  },
  {
    id: "tooling",
    label: "Tooling",
    description: "Version control and day-to-day engineering workflow.",
    icon: "git",
    items: ["Git"],
  },
];

export const serviceGroups: SkillGroup[] = [
  {
    id: "commerce",
    label: "Commerce storefronts",
    description:
      "Brand-led product showcases, catalogues, carts, and checkout surfaces.",
    icon: "layers",
    items: ["Tailwind CSS", "Django", "SQL"],
  },
  {
    id: "operations",
    label: "Operational dashboards",
    description:
      "Tracking, delivery, and data-backed workflows for service businesses.",
    icon: "database",
    items: ["Python", "Tailwind CSS", "SQL"],
  },
  {
    id: "booking",
    label: "Booking and service sites",
    description:
      "Service showcases and appointment flows for local businesses.",
    icon: "server",
    items: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "brand",
    label: "Portfolio and brand sites",
    description:
      "Personal and brand sites built around clear positioning and responsive layouts.",
    icon: "code",
    items: ["HTML/CSS", "Tailwind CSS", "JavaScript"],
  },
];

export const currentStack = ["React", "TypeScript", "Next.js", "Tailwind CSS"];
