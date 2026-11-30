from django.contrib import admin

from .models import Category, Project, ProjectLink, Technology


class ProjectLinkInline(admin.TabularInline):
    model = ProjectLink
    extra = 1


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "status",
        "featured",
        "published",
        "display_order",
        "updated_at",
    )
    list_filter = ("published", "featured", "status", "category", "technologies__group")
    search_fields = ("title", "short_description", "full_description")
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ("technologies",)
    inlines = [ProjectLinkInline]
    list_editable = ("featured", "published", "display_order")
    fieldsets = (
        (
            "Core",
            {
                "fields": (
                    "title",
                    "slug",
                    "short_description",
                    "full_description",
                    "category",
                    "status",
                    "featured",
                    "published",
                    "display_order",
                )
            },
        ),
        (
            "Case study",
            {
                "fields": (
                    "role",
                    "responsibilities",
                    "problem",
                    "solution",
                    "architecture",
                    "challenges",
                    "lessons_learned",
                )
            },
        ),
        (
            "Media & links",
            {"fields": ("cover_image", "live_url", "github_url", "technologies")},
        ),
    )


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "display_order")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Technology)
class TechnologyAdmin(admin.ModelAdmin):
    list_display = ("name", "group", "display_order")
    list_filter = ("group",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}
