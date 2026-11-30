from django.contrib import admin

from .models import Experience, Profile, Skill


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("full_name", "headline", "email", "location", "updated_at")

    def has_add_permission(self, request):
        # Singleton: block a second row, but allow editing the first.
        return not Profile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "display_order")
    list_filter = ("category",)
    search_fields = ("name",)
    list_editable = ("display_order",)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "organization", "experience_type", "is_current", "display_order")
    list_filter = ("experience_type", "is_current")
    search_fields = ("role", "organization")
    list_editable = ("display_order",)
