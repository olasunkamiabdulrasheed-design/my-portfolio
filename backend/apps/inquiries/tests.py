from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from .models import Inquiry


@override_settings(
    REST_FRAMEWORK={
        "DEFAULT_PAGINATION_CLASS": "apps.core.pagination.StandardPagination",
        "PAGE_SIZE": 12,
        "DEFAULT_THROTTLE_CLASSES": [],
        "DEFAULT_THROTTLE_RATES": {},
        "EXCEPTION_HANDLER": "apps.core.exceptions.api_exception_handler",
    }
)
class InquiryApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.valid = {
            "name": "Ada Lovelace",
            "email": "ada@example.com",
            "subject": "New storefront",
            "message": "I would like to discuss a new storefront build.",
            "inquiry_type": "project",
        }

    def test_valid_submission_is_saved(self):
        response = self.client.post("/api/v1/inquiries/", self.valid, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Inquiry.objects.count(), 1)

    def test_invalid_email_rejected(self):
        payload = {**self.valid, "email": "not-an-email"}
        response = self.client.post("/api/v1/inquiries/", payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Inquiry.objects.count(), 0)

    def test_honeypot_rejected(self):
        payload = {**self.valid, "website": "http://spam.example"}
        response = self.client.post("/api/v1/inquiries/", payload, format="json")
        self.assertEqual(response.status_code, 400)

    def test_inquiries_are_not_publicly_listed(self):
        response = self.client.get("/api/v1/inquiries/")
        self.assertIn(response.status_code, (404, 405))
