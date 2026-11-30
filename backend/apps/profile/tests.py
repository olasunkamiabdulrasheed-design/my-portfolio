from django.test import TestCase
from rest_framework.test import APIClient

from .models import Experience, Profile, Skill


class ProfileApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        Profile.objects.create(full_name="Eddie Mich", email="test@example.com")
        Skill.objects.create(name="Django", category="backend")
        Experience.objects.create(role="Developer", organization="Independent")

    def test_profile_endpoint(self):
        response = self.client.get("/api/v1/profile/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["full_name"], "Eddie Mich")

    def test_skills_endpoint(self):
        response = self.client.get("/api/v1/skills/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]["name"], "Django")

    def test_experience_endpoint(self):
        response = self.client.get("/api/v1/experience/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()), 1)
