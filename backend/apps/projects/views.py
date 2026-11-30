from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Category, Project, Technology
from .serializers import (
    CategorySerializer,
    ProjectDetailSerializer,
    ProjectListSerializer,
    TechnologySerializer,
)


class PublishedProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """Public, read-only access to published projects."""

    permission_classes = [AllowAny]
    lookup_field = "slug"
    search_fields = ["title", "short_description", "full_description", "technologies__name"]
    filterset_fields = ["featured", "category__slug", "status"]
    ordering_fields = ["display_order", "created_at", "title"]
    ordering = ["display_order", "title"]

    def get_queryset(self):
        return (
            Project.objects.filter(published=True)
            .select_related("category")
            .prefetch_related("technologies", "extra_links")
        )

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProjectDetailSerializer
        return ProjectListSerializer


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = "slug"
    pagination_class = None


class TechnologyViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    queryset = Technology.objects.all()
    serializer_class = TechnologySerializer
    lookup_field = "slug"
    filterset_fields = ["group"]
    pagination_class = None
