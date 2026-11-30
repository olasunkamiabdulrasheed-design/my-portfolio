from django.test import TestCase
from rest_framework.test import APIClient

from .models import Category, Project, Technology


class ProjectApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = Category.objects.create(name="Web Development")
        self.tech = Technology.objects.create(name="Django", group="backend")
        self.published = Project.objects.create(
            title="Published Project",
            slug="published-project",
            short_description="A published project.",
            category=self.category,
            published=True,
        )
        self.published.technologies.add(self.tech)
        self.draft = Project.objects.create(
            title="Draft Project",
            slug="draft-project",
            short_description="A draft project.",
            published=False,
        )

    def test_list_only_returns_published(self):
        response = self.client.get("/api/v1/projects/")
        self.assertEqual(response.status_code, 200)
        slugs = [item["slug"] for item in response.json()["results"]]
        self.assertIn("published-project", slugs)
        self.assertNotIn("draft-project", slugs)

    def test_detail_by_slug(self):
        response = self.client.get("/api/v1/projects/published-project/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["title"], "Published Project")

    def test_draft_detail_is_404(self):
        response = self.client.get("/api/v1/projects/draft-project/")
        self.assertEqual(response.status_code, 404)

    def test_filter_featured(self):
        self.published.featured = True
        self.published.save()
        response = self.client.get("/api/v1/projects/?featured=true")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()["results"]), 1)

    def test_search(self):
        response = self.client.get("/api/v1/projects/?search=Draft")
        self.assertEqual(response.status_code, 200)
        # Draft is published-only, so no public result should leak.
        self.assertEqual(len(response.json()["results"]), 0)
