from rest_framework import serializers

from .models import Experience, Profile, Skill


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        exclude = ["id"]


class SkillSerializer(serializers.ModelSerializer):
    category_label = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Skill
        fields = ["id", "name", "category", "category_label", "description", "display_order"]


class ExperienceSerializer(serializers.ModelSerializer):
    type_label = serializers.CharField(source="get_experience_type_display", read_only=True)

    class Meta:
        model = Experience
        fields = [
            "id",
            "role",
            "organization",
            "description",
            "experience_type",
            "type_label",
            "start_date",
            "end_date",
            "is_current",
            "display_order",
        ]
