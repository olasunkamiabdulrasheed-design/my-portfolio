import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description:
      "Structure, style, and interaction for responsive browser interfaces.",
    icon: "code",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    description:
      "Cross-platform mobile interfaces built with the React ecosystem.",
    icon: "smartphone",
    items: ["React Native", "Expo"],
  },
  {
    id: "backend",
    label: "Backend",
    description:
      "Server-side application logic, APIs, and data-backed workflows.",
    icon: "server",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "Flask",
      "Node.js",
    ],
  },
  {
    id: "data",
    label: "Databases",
    description:
      "Relational and non-relational storage, querying, and schema thinking.",
    icon: "database",
    items: ["SQL", "SQLite", "MySQL", "PostgreSQL", "NoSQL"],
  },
  {
    id: "tooling",
    label: "Tools",
    description:
      "Version control, API testing, containers, and deployment workflow.",
    icon: "git",
    items: ["Git", "GitHub", "Docker", "Postman", "Vercel", "npm"],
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

export const stackApproach =
  "The stack follows the job: React and Next.js for interface-heavy products, Django and DRF for structured APIs, Flask or Node.js for smaller services, React Native and Expo for mobile, and the database the data actually needs — not a template applied to every project.";
