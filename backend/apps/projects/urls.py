from rest_framework.routers import DefaultRouter

from .views import CategoryViewSet, PublishedProjectViewSet, TechnologyViewSet

router = DefaultRouter()
router.register("projects", PublishedProjectViewSet, basename="project")
router.register("categories", CategoryViewSet, basename="category")
router.register("technologies", TechnologyViewSet, basename="technology")

urlpatterns = router.urls
