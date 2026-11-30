from django.db import models


class Inquiry(models.Model):
    class InquiryType(models.TextChoices):
        PROJECT = "project", "New project"
        COLLABORATION = "collaboration", "Collaboration"
        ROLE = "role", "Hiring / role"
        GENERAL = "general", "General"

    class Status(models.TextChoices):
        NEW = "new", "New"
        READ = "read", "Read"
        REPLIED = "replied", "Replied"
        ARCHIVED = "archived", "Archived"

    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    inquiry_type = models.CharField(
        max_length=20, choices=InquiryType.choices, default=InquiryType.PROJECT
    )
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "inquiries"

    def __str__(self) -> str:
        return f"{self.name} — {self.subject}"
