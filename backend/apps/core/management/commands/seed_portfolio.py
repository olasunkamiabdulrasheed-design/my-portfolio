"""Seed the portfolio database with the verified content from the repo.

Only information already present in the existing frontend content is written.
Projects without verified details are created as unpublished drafts so nothing
is lost and nothing is fabricated.
"""
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.projects.models import Category, Project, Technology
from apps.profile.models import Experience, Profile, Skill

TECHNOLOGIES = {
    "frontend": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    "backend": ["Python", "Django", "Django REST Framework", "Flask", "Node.js"],
    "mobile": ["React Native", "Expo"],
    "databases": ["SQL", "SQLite", "MySQL", "PostgreSQL", "NoSQL"],
    "tools": ["Git", "GitHub", "Docker", "Postman", "Vercel", "npm"],
}

CATEGORIES = [
    ("Commerce", "Brand, retail, and online store experiences."),
    ("Operations", "Logistics, dashboards, and data-backed workflows."),
    ("Personal", "Personal and portfolio-focused work."),
    ("Services", "Local business and service booking experiences."),
    ("Full-Stack Development", "End-to-end application work."),
    ("Unverified Inventory", "Named projects awaiting verified details."),
]

PROJECTS = [
    {
        "slug": "fashion-design-website",
        "title": "Fashion Design Website",
        "category": "Commerce",
        "short_description": "Modern e-commerce platform for fashion brands with product showcase and shopping cart.",
        "full_description": "A brand-led storefront presented in the source portfolio as a modern e-commerce platform for fashion brands. Product data, checkout flow, and live deployment details were not documented.",
        "status": "not_documented",
        "role": "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
        "technologies": ["HTML", "CSS", "Tailwind CSS", "Python", "Django"],
        "featured": True,
        "display_order": 1,
    },
    {
        "slug": "logistics-website",
        "title": "Logistics Website",
        "category": "Operations",
        "short_description": "Track shipments, manage deliveries, and real-time logistics dashboard.",
        "full_description": "A logistics platform presented with shipment tracking, delivery management, and a real-time dashboard. Operational data sources and deployment details were not documented.",
        "status": "not_documented",
        "role": "Personal build reported by the source portfolio. Detailed responsibilities were not documented.",
        "technologies": ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Python", "SQL"],
        "featured": True,
        "display_order": 2,
    },
    {
        "slug": "portfolio-website",
        "title": "Portfolio Website",
        "category": "Personal",
        "short_description": "Personal portfolio showcasing skills, projects, and professional experience.",
        "full_description": "The personal portfolio project from the source site, shown in an earlier design iteration. The current build is a new React and TypeScript implementation with a different architecture.",
        "status": "completed",
        "role": "Personal build reported by the source portfolio. The current site is a separate implementation.",
        "technologies": ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
        "featured": True,
        "display_order": 3,
    },
    {
        "slug": "phone-gadget-store",
        "title": "Phone & Gadget Store",
        "category": "Commerce",
        "short_description": "E-commerce platform for smartphones, accessories, and electronics.",
        "full_description": "A gadget storefront for phones, accessories, and electronics, shown with a dark product-led hero and an admin entry point. The catalogue, cart, and payment details were not documented.",
        "status": "not_documented",
        "role": "Personal build reported by the source portfolio.",
        "technologies": ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Django", "SQL"],
        "display_order": 4,
    },
    {
        "slug": "ecommerce-platform",
        "title": "Full E-commerce Platform",
        "category": "Commerce",
        "short_description": "Complete online store with cart, checkout, payment integration, and admin panel.",
        "full_description": "A full e-commerce platform presented with cart, checkout, payment integration, and an admin panel. Payment providers, operational status, and implementation details were not documented.",
        "status": "not_documented",
        "role": "Personal build reported by the source portfolio.",
        "technologies": ["HTML", "CSS", "JavaScript", "Python", "Django", "SQL"],
        "display_order": 5,
    },
    {
        "slug": "barber-shop-website",
        "title": "Barber Shop Website",
        "category": "Services",
        "short_description": "Booking system, service showcase, and appointment management for barbers.",
        "full_description": "A barber-shop site presented with a booking system, service showcase, and appointment management. Scheduling logic and backend details were not documented.",
        "status": "not_documented",
        "role": "Personal build reported by the source portfolio.",
        "technologies": ["HTML", "CSS", "JavaScript"],
        "display_order": 6,
    },
]

INVENTORY = [
    ("learnbridge", "LearnBridge", "Description, role, stack, screenshots, and links still need verification."),
    ("faspas-schools", "FASPAS Schools / FASPAS Campus", "Confirm whether these are one product or two, then add role, stack, and links."),
    ("idle2use", "Idle2Use", "Description, contribution, stack, and deployment details still need verification."),
    ("mycelium", "Mycelium", "Project purpose, role, stack, and repository still need verification."),
    ("rescuegrid", "RescueGrid", "Confirm whether this was a hackathon build or a product, then add verified details."),
    ("guardly", "Guardly", "Description, role, stack, and live/repository links still need verification."),
    ("techsphere", "TechSphere", "Project scope, contribution, stack, and links still need verification."),
    ("beta-modehus", "Beta Modehus", "Confirm the project name, purpose, role, and stack before publishing a case study."),
    ("truly-asake", "Truly Asake", "Possible alias of the Fashion Design Website. Confirm before merging the entries."),
    ("educore", "EduCore", "Description, role, stack, and links still need verification."),
    ("proofpilot", "ProofPilot", "Project purpose, contribution, stack, and deployment details still need verification."),
]

SKILLS = [
    ("HTML", "frontend", "Semantic document structure."),
    ("CSS", "frontend", "Layout, responsive design, and visual systems."),
    ("JavaScript", "frontend", "Interaction and browser behaviour."),
    ("TypeScript", "frontend", "Typed application code."),
    ("React", "frontend", "Component-driven interfaces."),
    ("Next.js", "frontend", "App Router, routing, and rendering."),
    ("Tailwind CSS", "frontend", "Utility-first styling systems."),
    ("React Native", "mobile", "Cross-platform mobile interfaces."),
    ("Expo", "mobile", "Mobile build and tooling."),
    ("Python", "backend", "Server-side application logic."),
    ("Django", "backend", "Full-stack web framework."),
    ("Django REST Framework", "backend", "Typed JSON APIs."),
    ("Flask", "backend", "Lightweight Python services."),
    ("Node.js", "backend", "JavaScript server runtime."),
    ("SQL", "databases", "Relational querying."),
    ("SQLite", "databases", "Local relational storage."),
    ("MySQL", "databases", "Relational database."),
    ("PostgreSQL", "databases", "Production relational database."),
    ("NoSQL", "databases", "Non-relational storage."),
    ("Git", "tools", "Version control."),
    ("GitHub", "tools", "Repositories and collaboration."),
    ("Docker", "tools", "Containerised environments."),
    ("Postman", "tools", "API testing."),
    ("Vercel", "tools", "Frontend deployment."),
    ("npm", "tools", "JavaScript package management."),
]


class Command(BaseCommand):
    help = "Seed verified portfolio content (idempotent)."

    @transaction.atomic
    def handle(self, *args, **options):
        profile = Profile.load()
        profile.full_name = "Eddie Mich"
        profile.headline = "Modern, scalable web applications."
        profile.short_bio = (
            "I build modern web and mobile applications with React, Next.js, "
            "TypeScript, Django, and Python."
        )
        profile.full_bio = (
            "Hi, I'm Eddie Mich — a full-stack developer building modern web and "
            "mobile applications. I work across React, Next.js, TypeScript, Django, "
            "Python, and Tailwind CSS, with React Native and Expo for mobile.\n\n"
            "I love turning complex problems into simple, beautiful, and intuitive "
            "designs. My work sits where interface craft, application logic, and "
            "clear product thinking meet."
        )
        profile.location = "Remote"
        profile.email = "eddiemich3@gmail.com"
        profile.phone = "0911 472 5046"
        profile.whatsapp_url = "https://wa.me/2349114725046"
        profile.availability = "Available for select work"
        profile.save()

        for group, names in TECHNOLOGIES.items():
            for order, name in enumerate(names, start=1):
                Technology.objects.update_or_create(
                    name=name, defaults={"group": group, "display_order": order}
                )

        for order, (name, description) in enumerate(CATEGORIES, start=1):
            Category.objects.update_or_create(
                name=name, defaults={"description": description, "display_order": order}
            )

        for order, (name, category, description) in enumerate(SKILLS, start=1):
            Skill.objects.update_or_create(
                name=name,
                category=category,
                defaults={"description": description, "display_order": order},
            )

        projects = [
            {"period": "Present", "role": "Independent full-stack developer", "org": "Independent practice"},
            {"period": "Current", "role": "Portfolio rebuild", "org": "Personal engineering project"},
        ]
        for order, entry in enumerate(projects, start=1):
            Experience.objects.update_or_create(
                role=entry["role"],
                organization=entry["org"],
                defaults={"description": "", "is_current": True, "display_order": order},
            )

        tech_by_name = {t.name: t for t in Technology.objects.all()}
        for data in PROJECTS:
            category = Category.objects.get(name=data["category"])
            project, _ = Project.objects.update_or_create(
                slug=data["slug"],
                defaults={
                    "title": data["title"],
                    "short_description": data["short_description"],
                    "full_description": data.get("full_description", ""),
                    "category": category,
                    "status": data["status"],
                    "role": data.get("role", ""),
                    "featured": data.get("featured", False),
                    "published": True,
                    "display_order": data.get("display_order", 0),
                },
            )
            project.technologies.set(
                [tech_by_name[name] for name in data["technologies"] if name in tech_by_name]
            )

        unverified = Category.objects.get(name="Unverified Inventory")
        for order, (slug, title, note) in enumerate(INVENTORY, start=1):
            Project.objects.update_or_create(
                slug=slug,
                defaults={
                    "title": title,
                    "short_description": note[:280],
                    "full_description": note,
                    "category": unverified,
                    "status": "not_documented",
                    "published": False,
                    "display_order": 100 + order,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {Project.objects.count()} projects "
                f"({Project.objects.filter(published=True).count()} published), "
                f"{Technology.objects.count()} technologies, "
                f"{Skill.objects.count()} skills."
            )
        )
