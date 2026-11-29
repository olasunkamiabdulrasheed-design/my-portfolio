import rawManifest from "./image-manifest.json";
import type {
  ArchitectureNode,
  ImageAsset,
  Project,
  ProjectInventoryItem,
} from "@/types";

const manifest = rawManifest as Record<string, ImageAsset>;

const browserNode = (detail: string, tags: string[]): ArchitectureNode => ({
  id: "browser",
  kind: "client",
  kicker: "01 / Client",
  label: "Browser",
  detail,
  tags,
});

const interfaceNode = (detail: string, tags: string[]): ArchitectureNode => ({
  id: "interface",
  kind: "interface",
  kicker: "02 / Interface",
  label: "Interface layer",
  detail,
  tags,
});

const applicationNode = (label: string, detail: string, tags: string[]): ArchitectureNode => ({
  id: "application",
  kind: "application",
  kicker: "03 / Application",
  label,
  detail,
  tags,
});

const dataNode = (detail: string, tags: string[]): ArchitectureNode => ({
  id: "data",
  kind: "data",
  kicker: "04 / Data",
  label: "Relational data",
  detail,
  tags,
});

const noteNode = (detail: string): ArchitectureNode => ({
  id: "note",
  kind: "note",
  kicker: "Open item",
  label: "Not documented",
  detail,
  tags: [],
});

export const projects: Project[] = [
  {
    slug: "fashion-design-website",
    order: "01",
    title: "Fashion Design Website",
    category: "Commerce / Brand",
    summary:
      "Modern e-commerce platform for fashion brands with product showcase and shopping cart.",
    description:
      "A brand-led storefront presented in the source portfolio as a modern e-commerce platform for fashion brands. The screenshot shows a full-bleed editorial hero, commerce navigation, and a clear collection call to action. Product data, checkout flow, and live deployment details were not documented.",
    scope: ["Brand-led storefront", "Product showcase", "Shopping cart"],
    tags: ["Tailwind CSS", "Python", "Django"],
    stack: {
      frontend: ["HTML", "CSS", "Tailwind CSS"],
      backend: ["Python", "Django"],
      database: [],
      integrations: [],
    },
    role: "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
    status: "Not documented",
    signals: ["Editorial commerce", "Brand system", "Django delivery"],
    image: manifest.fashion,
    accent: "#f472b6",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The source portfolio provided a screenshot and one-line summary only. No live URL, repository, implementation notes, or outcome metrics were included.",
    architecture: [
      browserNode("Responsive storefront surface for browsing collections and products.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("Tailwind-styled presentation layer for the brand experience.", [
        "Tailwind CSS",
      ]),
      applicationNode("Django application", "Python and Django application layer reported by the source portfolio.", [
        "Python",
        "Django",
      ]),
      noteNode("The source portfolio did not document the database, cart implementation, or payment provider."),
    ],
  },
  {
    slug: "logistics-website",
    order: "02",
    title: "Logistics Website",
    category: "Operations / Data",
    summary:
      "Track shipments, manage deliveries, and real-time logistics dashboard.",
    description:
      "A logistics platform presented with shipment tracking, delivery management, and a real-time dashboard. The screenshot shows a freight-forwarding hero with shipment and package-tracking calls to action. Operational data sources and deployment details were not documented.",
    scope: ["Shipment tracking", "Delivery management", "Real-time dashboard"],
    tags: ["Tailwind CSS", "Python", "SQL"],
    stack: {
      frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
      backend: ["Python"],
      database: ["SQL (engine unverified)"],
      integrations: [],
    },
    role: "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
    status: "Not documented",
    signals: ["Operational UX", "Dashboard thinking", "Data-backed workflows"],
    image: manifest.logistics,
    accent: "#38bdf8",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The source portfolio provided a screenshot and one-line summary only. No live URL, repository, implementation notes, or outcome metrics were included.",
    architecture: [
      browserNode("Customer-facing tracking and logistics interface.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("Tailwind-styled dashboard and marketing surface.", ["Tailwind CSS"]),
      applicationNode("Python application", "Python application layer reported by the source portfolio.", [
        "Python",
      ]),
      dataNode("Relational data layer reported by the source portfolio.", ["SQL"]),
    ],
  },
  {
    slug: "portfolio-website",
    order: "03",
    title: "Portfolio Website",
    category: "Personal / Frontend",
    summary:
      "Personal portfolio showcasing skills, projects, and professional experience.",
    description:
      "The personal portfolio project from the source site, shown in an earlier design iteration. It presents skills, projects, and professional positioning in a single-page format. The current build is a new React and TypeScript implementation with a different architecture.",
    scope: ["Personal positioning", "Project showcase", "Responsive interface"],
    tags: ["HTML/CSS", "Tailwind CSS", "JavaScript"],
    stack: {
      frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
      backend: [],
      database: [],
      integrations: [],
    },
    role: "Personal build reported by the source portfolio. The current site is a separate implementation.",
    status: "Earlier version documented",
    signals: ["Personal brand", "Frontend craft", "Responsive systems"],
    image: manifest.portfolio,
    accent: "#a78bfa",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The screenshot is an earlier version of this portfolio. The current site is a separate implementation and is not presented as the original project deliverable.",
    architecture: [
      browserNode("Single-page portfolio experience with anchor navigation.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("Tailwind utility layer with custom gradient and motion treatments.", [
        "Tailwind CSS",
      ]),
      noteNode("No backend, database, or API was documented for the original portfolio."),
    ],
  },
  {
    slug: "phone-gadget-store",
    order: "04",
    title: "Phone & Gadget Store",
    category: "Retail / Commerce",
    summary:
      "E-commerce platform for smartphones, accessories, and electronics.",
    description:
      "A gadget storefront for phones, accessories, and electronics, shown with a dark product-led hero and an admin entry point. The catalogue, cart, and payment details were not documented in the source portfolio.",
    scope: ["Product catalogue", "Accessories and electronics", "Storefront"],
    tags: ["JavaScript", "SQL", "Tailwind CSS", "Django"],
    stack: {
      frontend: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
      backend: ["Django"],
      database: ["SQL (engine unverified)"],
      integrations: [],
    },
    role: "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
    status: "Not documented",
    signals: ["Product merchandising", "Dark UI", "Storefront structure"],
    image: manifest.gadget,
    accent: "#facc15",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The source portfolio provided a screenshot and one-line summary only. No live URL, repository, implementation notes, or outcome metrics were included.",
    architecture: [
      browserNode("Product-led storefront with a dark visual system.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("Tailwind-styled catalogue and product presentation.", ["Tailwind CSS"]),
      applicationNode("Django application", "Django application layer reported by the source portfolio.", [
        "Django",
      ]),
      dataNode("SQL-backed product and store data reported by the source portfolio.", ["SQL"]),
    ],
  },
  {
    slug: "ecommerce-platform",
    order: "05",
    title: "Full E-commerce Platform",
    category: "Commerce / Platform",
    summary:
      "Complete online store with cart, checkout, payment integration, and admin panel.",
    description:
      "A full e-commerce platform presented with cart, checkout, payment integration, and an admin panel. The screenshot shows a fashion storefront with a bold editorial layout. Payment providers, operational status, and implementation details were not documented.",
    scope: ["Cart and checkout", "Payment integration", "Admin panel"],
    tags: ["Python", "Django", "JavaScript", "SQL"],
    stack: {
      frontend: ["HTML", "CSS", "JavaScript"],
      backend: ["Python", "Django"],
      database: ["SQL (engine unverified)"],
      integrations: ["Payment provider not documented"],
    },
    role: "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
    status: "Not documented",
    signals: ["End-to-end commerce", "Admin workflows", "Payment surface"],
    image: manifest.ecommerce,
    accent: "#fb7185",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The source portfolio provided a screenshot and one-line summary only. No live URL, repository, payment provider, or outcome metrics were included.",
    architecture: [
      browserNode("Shopping experience spanning product discovery through checkout.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("JavaScript-assisted storefront interactions and presentation.", [
        "JavaScript",
      ]),
      applicationNode("Django application", "Python and Django application layer reported by the source portfolio.", [
        "Python",
        "Django",
      ]),
      dataNode("SQL-backed commerce data reported by the source portfolio.", ["SQL"]),
    ],
  },
  {
    slug: "barber-shop-website",
    order: "06",
    title: "Barber Shop Website",
    category: "Services / Booking",
    summary:
      "Booking system, service showcase, and appointment management for barbers.",
    description:
      "A barber-shop site presented with a booking system, service showcase, and appointment management. The screenshot shows a grooming brand hero with a booking call to action. Scheduling logic and backend details were not documented.",
    scope: ["Booking system", "Service showcase", "Appointment management"],
    tags: ["HTML/CSS", "JavaScript"],
    stack: {
      frontend: ["HTML", "CSS", "JavaScript"],
      backend: [],
      database: [],
      integrations: ["Booking backend not documented"],
    },
    role: "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
    status: "Not documented",
    signals: ["Service booking", "Local business UX", "Appointment flow"],
    image: manifest.barber,
    accent: "#e7c27d",
    links: { live: null, repo: null, extra: [] },
    evidenceNote:
      "The source portfolio provided a screenshot and one-line summary only. No live URL, repository, implementation notes, or outcome metrics were included.",
    architecture: [
      browserNode("Service-led marketing and booking surface.", [
        "HTML",
        "CSS",
        "JavaScript",
      ]),
      interfaceNode("Responsive visual system for services and appointments.", [
        "HTML/CSS",
        "JavaScript",
      ]),
      noteNode("The source portfolio did not document a booking backend, calendar integration, or data layer."),
    ],
  },
];

export const projectSlugs = projects.map((project) => project.slug);

/**
 * Projects named in the current brief that do not yet have verified source
 * material. They are listed on /work so they are not lost, but no description,
 * stack, role, or URL is invented for them. Update this list (or promote an
 * entry into `projects` above) once the details are confirmed.
 */
export const projectInventory: ProjectInventoryItem[] = [
  {
    slug: "learnbridge",
    title: "LearnBridge",
    note: "Description, role, stack, screenshots, and links still need verification.",
    status: "Needs verification",
  },
  {
    slug: "faspas-schools",
    title: "FASPAS Schools / FASPAS Campus",
    note: "Confirm whether these are one product or two, then add role, stack, and links.",
    status: "Possible alias",
  },
  {
    slug: "idle2use",
    title: "Idle2Use",
    note: "Description, contribution, stack, and deployment details still need verification.",
    status: "Needs verification",
  },
  {
    slug: "mycelium",
    title: "Mycelium",
    note: "Project purpose, role, stack, and repository still need verification.",
    status: "Needs verification",
  },
  {
    slug: "rescuegrid",
    title: "RescueGrid",
    note: "Confirm whether this was a hackathon build or a product, then add verified details.",
    status: "Needs verification",
  },
  {
    slug: "guardly",
    title: "Guardly",
    note: "Description, role, stack, and live/repository links still need verification.",
    status: "Needs verification",
  },
  {
    slug: "techsphere",
    title: "TechSphere",
    note: "Project scope, contribution, stack, and links still need verification.",
    status: "Needs verification",
  },
  {
    slug: "beta-modehus",
    title: "Beta Modehus",
    note: "Confirm the project name, purpose, role, and stack before publishing a case study.",
    status: "Needs verification",
  },
  {
    slug: "truly-asake",
    title: "Truly Asake",
    note: "Possible alias of the Fashion Design Website. Confirm before merging the entries.",
    status: "Possible alias",
  },
  {
    slug: "educore",
    title: "EduCore",
    note: "Description, role, stack, and links still need verification.",
    status: "Needs verification",
  },
  {
    slug: "proofpilot",
    title: "ProofPilot",
    note: "Project purpose, contribution, stack, and deployment details still need verification.",
    status: "Needs verification",
  },
];
