from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse
from django.urls import include, path


def api_root(_request):
    return JsonResponse(
        {
            "name": "Eddie Mich Portfolio API",
            "version": "v1",
            "endpoints": {
                "profile": "/api/v1/profile/",
                "skills": "/api/v1/skills/",
                "experience": "/api/v1/experience/",
                "projects": "/api/v1/projects/",
                "project_detail": "/api/v1/projects/{slug}/",
                "categories": "/api/v1/categories/",
                "technologies": "/api/v1/technologies/",
                "inquiries": "/api/v1/inquiries/",
            },
        }
    )


def health(_request):
    return JsonResponse({"status": "ok"})


urlpatterns = [
    path("admin/", admin.site.urls),
    path("health/", health, name="health"),
    path("api/v1/", include("apps.projects.urls")),
    path("api/v1/", include("apps.profile.urls")),
    path("api/v1/", include("apps.inquiries.urls")),
    path("api/v1/", api_root),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
