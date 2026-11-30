from django.core.validators import EmailValidator
from django.db import models


class Profile(models.Model):
    """Singleton profile record managed through Django admin."""

    full_name = models.CharField(max_length=120, default="Eddie Mich")
    headline = models.CharField(max_length=200, blank=True)
    short_bio = models.TextField(blank=True)
    full_bio = models.TextField(blank=True)
    location = models.CharField(max_length=120, blank=True)
    email = models.EmailField(blank=True, validators=[EmailValidator()])
    phone = models.CharField(max_length=40, blank=True)
    whatsapp_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    twitter_url = models.URLField(blank=True)
    portfolio_url = models.URLField(blank=True)
    availability = models.CharField(max_length=120, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profile"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls) -> "Profile":
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self) -> str:
        return self.full_name


class Skill(models.Model):
    class Category(models.TextChoices):
        FRONTEND = "frontend", "Frontend"
        MOBILE = "mobile", "Mobile"
        BACKEND = "backend", "Backend"
        DATABASES = "databases", "Databases"
        TOOLS = "tools", "Tools"

    name = models.CharField(max_length=80)
    category = models.CharField(max_length=20, choices=Category.choices)
    description = models.CharField(max_length=240, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["category", "display_order", "name"]
        unique_together = ("name", "category")

    def __str__(self) -> str:
        return f"{self.name} ({self.get_category_display()})"


class Experience(models.Model):
    class Type(models.TextChoices):
        WORK = "work", "Work"
        PROJECT = "project", "Project"
        VOLUNTEER = "volunteer", "Volunteer"
        EDUCATION = "education", "Education"

    role = models.CharField(max_length=160)
    organization = models.CharField(max_length=160, blank=True)
    description = models.TextField(blank=True)
    experience_type = models.CharField(
        max_length=20, choices=Type.choices, default=Type.PROJECT
    )
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "-start_date"]
        verbose_name_plural = "experience"

    def __str__(self) -> str:
        return f"{self.role} — {self.organization}" if self.organization else self.role
