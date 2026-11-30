from rest_framework import serializers

from .models import Category, Project, ProjectLink, Technology


class TechnologySerializer(serializers.ModelSerializer):
    class Meta:
        model = Technology
        fields = ["id", "name", "slug", "group"]


class CategorySerializer(serializers.ModelSerializer):
    project_count = serializers.IntegerField(source="projects.count", read_only=True)

    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description", "project_count"]


class ProjectLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectLink
        fields = ["label", "url"]


class ProjectListSerializer(serializers.ModelSerializer):
    category = serializers.SlugRelatedField(slug_field="name", read_only=True)
    technologies = TechnologySerializer(many=True, read_only=True)
    cover_image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "short_description",
            "category",
            "status",
            "cover_image",
            "live_url",
            "github_url",
            "featured",
            "display_order",
            "technologies",
            "updated_at",
        ]

    def get_cover_image(self, obj: Project):
        if not obj.cover_image:
            return None
        request = self.context.get("request")
        url = obj.cover_image.url
        return request.build_absolute_uri(url) if request else url


class ProjectDetailSerializer(ProjectListSerializer):
    extra_links = ProjectLinkSerializer(many=True, read_only=True)

    class Meta(ProjectListSerializer.Meta):
        fields = ProjectListSerializer.Meta.fields + [
            "full_description",
            "role",
            "responsibilities",
            "problem",
            "solution",
            "architecture",
            "challenges",
            "lessons_learned",
            "extra_links",
            "created_at",
        ]
