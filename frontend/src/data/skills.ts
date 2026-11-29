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

export const currentStack = ["React", "TypeScript", "Next.js", "Tailwind CSS"];
