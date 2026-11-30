from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import ExperienceViewSet, ProfileView, SkillViewSet

router = DefaultRouter()
router.register("skills", SkillViewSet, basename="skill")
router.register("experience", ExperienceViewSet, basename="experience")

urlpatterns = [
    path("profile/", ProfileView.as_view(), name="profile"),
    *router.urls,
]
